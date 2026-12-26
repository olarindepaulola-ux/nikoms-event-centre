/**
 * DEMONSTRATION AVAILABILITY DATA ONLY.
 *
 * These dates and time slots are deterministic frontend sample data used solely
 * to demonstrate the interactive calendar and booking request flow. They do NOT
 * represent actual confirmed or pending Nikoms Event Centre bookings.
 */

export type DateStatus = 'available' | 'pending' | 'booked' | 'past';
export type SlotStatus = 'available' | 'pending' | 'booked';

export interface TimeSlot {
  id: string;
  label: string;
  timeRange: string;
  note: string;
  status: SlotStatus;
}

export interface DayAvailability {
  dateKey: string; // YYYY-MM-DD
  status: DateStatus;
  slots: TimeSlot[];
}

export const DEMO_DISCLAIMER =
  'Availability shown is for demonstration purposes. Please contact Nikoms Event Centre to confirm your preferred date and time.';

const BASE_SLOTS: Omit<TimeSlot, 'status'>[] = [
  {
    id: 'morning',
    label: 'Morning Session',
    timeRange: '8:00 AM – 1:00 PM',
    note: 'Ideal for conferences, services & morning ceremonies',
  },
  {
    id: 'afternoon',
    label: 'Afternoon Session',
    timeRange: '2:00 PM – 7:00 PM',
    note: 'Popular for wedding receptions & birthday celebrations',
  },
  {
    id: 'evening',
    label: 'Evening Gala',
    timeRange: '6:00 PM – 11:30 PM',
    note: 'Suited for gala dinners, awards & evening concerts',
  },
  {
    id: 'full-day',
    label: 'Full Day Exclusive',
    timeRange: '8:00 AM – 11:30 PM',
    note: 'All-day indoor & outdoor venue access with setup window',
  },
];

export function formatDateKey(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function formatReadableDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-NG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getTodayMidnight(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/**
 * Deterministic hash so demo availability stays consistent across renders and months
 * without flickering or changing randomly when a user switches months.
 */
function seededValue(dateKey: string): number {
  let hash = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash % 100);
}

export function getDayAvailability(year: number, monthIndex: number, day: number): DayAvailability {
  const dateKey = formatDateKey(year, monthIndex, day);
  const target = new Date(year, monthIndex, day);
  const today = getTodayMidnight();

  if (target < today) {
    return {
      dateKey,
      status: 'past',
      slots: BASE_SLOTS.map((slot) => ({ ...slot, status: 'booked' })),
    };
  }

  const dayOfWeek = target.getDay(); // 0=Sun, 5=Fri, 6=Sat
  const score = seededValue(dateKey);

  // Realistic Lagos event rhythm: Saturdays & Fridays busier, weekdays mostly open
  const isWeekendPeak = dayOfWeek === 6 || dayOfWeek === 5;
  const isSunday = dayOfWeek === 0;

  let dayStatus: Exclude<DateStatus, 'past'> = 'available';
  if (isWeekendPeak) {
    if (score < 42) dayStatus = 'booked';
    else if (score < 68) dayStatus = 'pending';
    else dayStatus = 'available';
  } else if (isSunday) {
    if (score < 24) dayStatus = 'booked';
    else if (score < 46) dayStatus = 'pending';
    else dayStatus = 'available';
  } else {
    if (score < 14) dayStatus = 'booked';
    else if (score < 26) dayStatus = 'pending';
    else dayStatus = 'available';
  }

  // Ensure a nice mix of immediately selectable slots on available days
  let slots: TimeSlot[];
  if (dayStatus === 'booked') {
    slots = BASE_SLOTS.map((slot) => ({ ...slot, status: 'booked' }));
  } else if (dayStatus === 'pending') {
    slots = BASE_SLOTS.map((slot, idx) => ({
      ...slot,
      status: idx === 1 || idx === 3 ? 'pending' : idx === 0 && score % 2 === 0 ? 'available' : 'booked',
    }));
  } else {
    slots = BASE_SLOTS.map((slot, idx) => {
      if (score > 72 && idx === 0) return { ...slot, status: 'booked' };
      if (score > 80 && idx === 2) return { ...slot, status: 'pending' };
      if (isWeekendPeak && idx === 3 && score % 3 === 0) return { ...slot, status: 'booked' };
      return { ...slot, status: 'available' };
    });

    // Guarantee at least 2 open slots on every day labeled 'available'
    const openCount = slots.filter((s) => s.status === 'available').length;
    if (openCount < 2) {
      slots = BASE_SLOTS.map((slot) => ({ ...slot, status: 'available' }));
    }
  }

  return {
    dateKey,
    status: dayStatus,
    slots,
  };
}

export function getMonthGrid(year: number, monthIndex: number): (DayAvailability | null)[] {
  const firstDayOfMonth = new Date(year, monthIndex, 1).getDay(); // 0 (Sun) - 6 (Sat)
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (DayAvailability | null)[] = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(getDayAvailability(year, monthIndex, day));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

export function findFirstAvailableDateKey(startYear: number, startMonthIndex: number): string | null {
  for (let offset = 0; offset < 4; offset++) {
    const ref = new Date(startYear, startMonthIndex + offset, 1);
    const days = new Date(ref.getFullYear(), ref.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= days; d++) {
      const info = getDayAvailability(ref.getFullYear(), ref.getMonth(), d);
      if (info.status === 'available') {
        return info.dateKey;
      }
    }
  }
  return null;
}
