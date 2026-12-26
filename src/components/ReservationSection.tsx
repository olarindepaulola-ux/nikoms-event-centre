import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Info,
  MessageCircle,
} from 'lucide-react';
import {
  DEMO_DISCLAIMER,
  findFirstAvailableDateKey,
  formatReadableDate,
  getDayAvailability,
  getMonthGrid,
  getTodayMidnight,
  type TimeSlot,
} from '../data/demoAvailability';
import { BRAND, EVENT_CATEGORIES } from '../data/venueData';
import { useReveal } from '../hooks/useReveal';

interface ReservationSectionProps {
  selectedEventType: string;
}

type BookingStep = 1 | 2 | 3;

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  guests: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  guests?: string;
  date?: string;
  time?: string;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MAX_MONTH_OFFSET = 5;

export function ReservationSection({ selectedEventType }: ReservationSectionProps) {
  const { ref, isVisible } = useReveal();

  const today = useMemo(() => getTodayMidnight(), []);
  const baseYear = today.getFullYear();
  const baseMonth = today.getMonth();

  const initialDateKey = useMemo(
    () => findFirstAvailableDateKey(baseYear, baseMonth),
    [baseYear, baseMonth]
  );

  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(initialDateKey);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [step, setStep] = useState<BookingStep>(1);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    eventType: selectedEventType || EVENT_CATEGORIES[0].title,
    guests: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  // Sync event type when user clicks an event card anywhere on the page
  useEffect(() => {
    if (selectedEventType) {
      setForm((prev) => ({ ...prev, eventType: selectedEventType }));
    }
  }, [selectedEventType]);

  const currentMonthDate = useMemo(
    () => new Date(baseYear, baseMonth + monthOffset, 1),
    [baseYear, baseMonth, monthOffset]
  );
  const displayYear = currentMonthDate.getFullYear();
  const displayMonth = currentMonthDate.getMonth();
  const monthLabel = currentMonthDate.toLocaleDateString('en-NG', {
    month: 'long',
    year: 'numeric',
  });

  const calendarCells = useMemo(
    () => getMonthGrid(displayYear, displayMonth),
    [displayYear, displayMonth]
  );

  const selectedDayInfo = useMemo(() => {
    if (!selectedDateKey) return null;
    const [y, m, d] = selectedDateKey.split('-').map(Number);
    if (!y || !m || !d) return null;
    return getDayAvailability(y, m - 1, d);
  }, [selectedDateKey]);

  const selectedSlot: TimeSlot | null = useMemo(() => {
    if (!selectedDayInfo || !selectedSlotId) return null;
    return selectedDayInfo.slots.find((s) => s.id === selectedSlotId) || null;
  }, [selectedDayInfo, selectedSlotId]);

  const handleSelectDate = (dateKey: string, status: string) => {
    if (status === 'past') return;
    setSelectedDateKey(dateKey);
    setSelectedSlotId(null);
    setPreparedUrl(null);
    setErrors((prev) => ({ ...prev, date: undefined, time: undefined }));
    setStep(2);
  };

  const handleSelectSlot = (slot: TimeSlot) => {
    if (slot.status !== 'available') return;
    setSelectedSlotId(slot.id);
    setPreparedUrl(null);
    setErrors((prev) => ({ ...prev, time: undefined }));
  };

  const handleContinueToDetails = () => {
    const nextErrors: FormErrors = {};
    if (!selectedDateKey || selectedDayInfo?.status === 'booked') {
      nextErrors.date = 'Please choose an available date first.';
    }
    if (!selectedSlot || selectedSlot.status !== 'available') {
      nextErrors.time = 'Please select an available time slot to continue.';
    }
    setErrors((prev) => ({ ...prev, ...nextErrors }));
    if (Object.keys(nextErrors).length === 0) {
      setStep(3);
    }
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!selectedDateKey || selectedDayInfo?.status === 'booked') {
      nextErrors.date = 'Please choose an available date.';
    }
    if (!selectedSlot || selectedSlot.status !== 'available') {
      nextErrors.time = 'Please choose an available time slot.';
    }
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.guests.trim()) {
      const count = Number(form.guests);
      if (Number.isNaN(count) || count < 1) {
        nextErrors.guests = 'Enter a valid guest count.';
      } else if (count > BRAND.maxCapacity) {
        nextErrors.guests = `Maximum capacity is ${BRAND.maxCapacity.toLocaleString()} guests.`;
      }
    }
    return nextErrors;
  };

  const buildWhatsAppMessage = () => {
    const formattedDate = selectedDateKey ? formatReadableDate(selectedDateKey) : 'Not selected';
    const formattedTime = selectedSlot
      ? `${selectedSlot.label} (${selectedSlot.timeRange})`
      : 'Not selected';

    const lines = [
      `Hello ${BRAND.name}, I would like to request a reservation.`,
      '',
      `Preferred Date: ${formattedDate}`,
      `Preferred Time: ${formattedTime}`,
      `Event Type: ${form.eventType}`,
      form.guests.trim() ? `Expected Guests: ${form.guests.trim()}` : null,
      '',
      `Full Name: ${form.fullName.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      form.email.trim() ? `Email Address: ${form.email.trim()}` : null,
      form.notes.trim() ? `Additional Information: ${form.notes.trim()}` : null,
      '',
      'Please let me know if this date and time are available.',
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = buildWhatsAppMessage();
    const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
    setPreparedMessage(text);
    setPreparedUrl(url);
    setCopied(false);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'mt-1.5 block w-full min-h-[44px] border border-[#DDD2BE] bg-[#FAF7F2] px-3.5 py-2.5 text-[0.9rem] text-[#20191A] placeholder:text-[#8E8183] transition-colors focus:border-[#4A0E1B] focus:bg-white focus:outline-none';

  return (
    <section
      id="reserve"
      aria-labelledby="reserve-heading"
      className="bg-gradient-to-b from-[#F4EBDC] via-[#EFE3CE] to-[#F4EBDC] border-t border-b border-[#D4AF62]/50 py-14 sm:py-16 lg:py-20"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header + Demo Disclaimer */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-3 text-[0.74rem] font-semibold tracking-[0.2em] uppercase text-[#A67F33]">
              <span className="gold-rule" aria-hidden="true" />
              <span>Availability &amp; Reservations</span>
            </div>
            <h2
              id="reserve-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.08] text-[#1F1718]"
            >
              Reserve Your Date
            </h2>
          </div>

          <div
            role="note"
            className="flex items-start gap-2.5 border border-[#C5A059]/60 bg-[#FAF7F2] px-4 py-3 text-[0.8rem] leading-[1.5] text-[#4E4345] max-w-lg"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9B7A39]" strokeWidth={1.75} />
            <p>
              <span className="font-semibold text-[#4A0E1B]">Demo Mode:</span> {DEMO_DISCLAIMER}
            </p>
          </div>
        </div>

        {/* 3-Step Interactive Progress Bar */}
        <div
          role="tablist"
          aria-label="Reservation steps"
          className="mt-7 grid grid-cols-3 border border-[#DDD2BE] bg-[#FAF7F2]"
        >
          {[
            { num: 1 as BookingStep, label: 'Choose Date', short: 'Date', detail: selectedDateKey ? formatReadableDate(selectedDateKey).replace(/^[A-Za-z]+,\s*/, '') : 'Pick a day' },
            { num: 2 as BookingStep, label: 'Choose Time', short: 'Time', detail: selectedSlot ? selectedSlot.label : 'Pick a slot' },
            { num: 3 as BookingStep, label: 'Your Details', short: 'Details', detail: 'Send via WhatsApp' },
          ].map((item, idx) => {
            const isActive = step === item.num;
            const isDone =
              (item.num === 1 && Boolean(selectedDateKey) && selectedDayInfo?.status !== 'booked') ||
              (item.num === 2 && Boolean(selectedSlot));
            return (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setStep(item.num)}
                className={`flex items-center gap-2.5 sm:gap-3 px-3 sm:px-5 py-3 text-left transition-colors cursor-pointer ${
                  idx > 0 ? 'border-l border-[#DDD2BE]' : ''
                } ${
                  isActive
                    ? 'bg-[#4A0E1B] text-[#FAF7F2]'
                    : 'text-[#4E4345] hover:bg-[#F2ECE1]/80'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center text-[0.75rem] font-semibold tabular-nums border ${
                    isActive
                      ? 'border-[#DFC48C] text-[#DFC48C]'
                      : isDone
                      ? 'border-[#1F6B48] bg-[#E8F4EE] text-[#1F6B48]'
                      : 'border-[#C9BCAA] text-[#5C5052]'
                  }`}
                >
                  {isDone && !isActive ? <Check className="h-3.5 w-3.5" strokeWidth={2.2} /> : item.num}
                </span>
                <div className="min-w-0">
                  <p className="text-[0.8rem] sm:text-[0.85rem] font-medium truncate">
                    <span className="sm:hidden">{item.short}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </p>
                  <p
                    className={`hidden md:block text-[0.72rem] truncate ${
                      isActive ? 'text-[#DFC48C]' : 'text-[#7D7072]'
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Integrated Calendar + Slot/Form Workspace */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Monthly Availability Calendar (Always visible on desktop; primary on Step 1 on mobile) */}
          <div
            className={`lg:col-span-6 border border-[#DDD2BE] bg-[#FAF7F2] p-4 sm:p-6 ${
              step === 1 ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* Month Controls */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E5DCCB]">
              <div>
                <h3 className="font-serif text-[1.55rem] font-medium leading-none text-[#20191A]">
                  {monthLabel}
                </h3>
                <p className="mt-1 text-[0.75rem] text-[#7D7072]">
                  Select a date to view session times
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={monthOffset <= 0}
                  onClick={() => setMonthOffset((prev) => Math.max(0, prev - 1))}
                  aria-label="Previous month"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#DDD2BE] text-[#20191A] transition-colors hover:border-[#4A0E1B] hover:text-[#4A0E1B] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={monthOffset >= MAX_MONTH_OFFSET}
                  onClick={() => setMonthOffset((prev) => Math.min(MAX_MONTH_OFFSET, prev + 1))}
                  aria-label="Next month"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#DDD2BE] text-[#20191A] transition-colors hover:border-[#4A0E1B] hover:text-[#4A0E1B] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Weekday Header */}
            <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[0.72rem] font-medium uppercase tracking-[0.08em] text-[#7D7072]">
              {WEEKDAYS.map((day) => (
                <div key={day} className="py-1.5">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Day Grid */}
            <div className="mt-1 grid grid-cols-7 gap-1.5" role="grid" aria-label={`Availability for ${monthLabel}`}>
              {calendarCells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} aria-hidden="true" className="aspect-square" />;
                }

                const dayNum = Number(cell.dateKey.split('-')[2]);
                const isSelected = cell.dateKey === selectedDateKey;
                const isPast = cell.status === 'past';

                let cellStyle =
                  'bg-[#F4F1EC] text-[#A89E9F] border-transparent cursor-not-allowed line-through decoration-[#A89E9F]/60';
                let indicatorColor = 'bg-transparent';

                if (isSelected) {
                  cellStyle =
                    'bg-[#4A0E1B] text-[#FAF7F2] border-[#C5A059] shadow-sm cursor-pointer';
                  indicatorColor = 'bg-[#DFC48C]';
                } else if (cell.status === 'available') {
                  cellStyle =
                    'bg-[#E8F4EE] text-[#145336] border-[#B6D9C6] hover:border-[#1F6B48] hover:bg-[#D8EDE2] cursor-pointer';
                  indicatorColor = 'bg-[#1F6B48]';
                } else if (cell.status === 'pending') {
                  cellStyle =
                    'bg-[#FDF3DF] text-[#7D4F09] border-[#EED39B] hover:border-[#B87A14] hover:bg-[#F9E8C4] cursor-pointer';
                  indicatorColor = 'bg-[#C48212]';
                } else if (cell.status === 'booked') {
                  cellStyle =
                    'bg-[#FBEAED] text-[#841B2B] border-[#EABBC4] hover:border-[#9B2335] hover:bg-[#F5D6DC] cursor-pointer';
                  indicatorColor = 'bg-[#9B2335]';
                }

                const statusLabel =
                  cell.status === 'past'
                    ? 'Past date'
                    : cell.status === 'available'
                    ? 'Available'
                    : cell.status === 'pending'
                    ? 'Pending'
                    : 'Booked';

                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    disabled={isPast}
                    onClick={() => handleSelectDate(cell.dateKey, cell.status)}
                    aria-label={`${formatReadableDate(cell.dateKey)} — ${statusLabel}`}
                    aria-pressed={isSelected}
                    className={`relative flex aspect-square min-h-[40px] flex-col items-center justify-center border text-[0.85rem] font-medium tabular-nums transition-colors duration-150 ${cellStyle}`}
                  >
                    <span className={cell.status === 'booked' && !isSelected ? 'line-through decoration-[#9B2335]/70' : ''}>
                      {dayNum}
                    </span>
                    {!isPast && (
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 h-1.5 w-1.5 rounded-full ${indicatorColor}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Clear Color Legend */}
            <div
              aria-label="Calendar color legend"
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E5DCCB] pt-4 text-[0.78rem] text-[#4E4345]"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 border border-[#B6D9C6] bg-[#1F6B48]" aria-hidden="true" />
                <span>Available</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 border border-[#EED39B] bg-[#C48212]" aria-hidden="true" />
                <span>Pending</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 border border-[#EABBC4] bg-[#9B2335]" aria-hidden="true" />
                <span>Booked</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 border border-[#C5A059] bg-[#4A0E1B]" aria-hidden="true" />
                <span>Selected</span>
              </span>
            </div>
          </div>

          {/* RIGHT: Step 2 (Time Slots) or Step 3 (Reservation Details Form) */}
          <div
            className={`lg:col-span-6 border border-[#DDD2BE] bg-[#FAF7F2] p-5 sm:p-6 ${
              step === 1 ? 'hidden lg:block' : 'block'
            }`}
          >
            {/* Step 2 Panel: Time Slots */}
            {step !== 3 && (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E5DCCB]">
                  <div>
                    <p className="text-[0.72rem] font-medium tracking-[0.16em] uppercase text-[#9B7A39]">
                      Step 2 · Choose Time Slot
                    </p>
                    <h3 className="mt-1 font-serif text-[1.5rem] font-medium leading-tight text-[#20191A]">
                      {selectedDateKey
                        ? formatReadableDate(selectedDateKey)
                        : 'Select a date on the calendar'}
                    </h3>
                  </div>

                  {selectedDayInfo && selectedDayInfo.status !== 'past' && (
                    <span
                      className={`inline-flex items-center px-2.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.06em] border ${
                        selectedDayInfo.status === 'available'
                          ? 'bg-[#E8F4EE] text-[#145336] border-[#B6D9C6]'
                          : selectedDayInfo.status === 'pending'
                          ? 'bg-[#FDF3DF] text-[#7D4F09] border-[#EED39B]'
                          : 'bg-[#FBEAED] text-[#841B2B] border-[#EABBC4]'
                      }`}
                    >
                      {selectedDayInfo.status}
                    </span>
                  )}
                </div>

                {!selectedDayInfo ? (
                  <p className="py-10 text-center text-[0.9rem] text-[#6A5C5E]">
                    Choose a date from the calendar to see available session times.
                  </p>
                ) : (
                  <>
                    {selectedDayInfo.status === 'booked' && (
                      <div className="mt-4 border border-[#EABBC4] bg-[#FBEAED] p-3.5 text-[0.84rem] text-[#781928]">
                        This demo date is marked as <strong>Booked</strong> with no open time
                        slots. Please select a green date on the calendar, or contact us directly
                        to verify availability.
                      </div>
                    )}

                    {selectedDayInfo.status === 'pending' && (
                      <div className="mt-4 border border-[#EED39B] bg-[#FDF3DF] p-3.5 text-[0.84rem] text-[#734808]">
                        This demo date has <strong>Pending</strong> requests. Any green slot below
                        can still be requested, or pick another available date.
                      </div>
                    )}

                    <div className="mt-4 space-y-2.5">
                      {selectedDayInfo.slots.map((slot) => {
                        const isSelected = selectedSlotId === slot.id;
                        const isAvailable = slot.status === 'available';

                        let slotClass =
                          'border-[#E5DCCB] bg-[#F6F3EE] text-[#8C7E80] cursor-not-allowed';
                        if (isSelected) {
                          slotClass =
                            'border-[#4A0E1B] bg-[#4A0E1B] text-[#FAF7F2] cursor-pointer';
                        } else if (isAvailable) {
                          slotClass =
                            'border-[#B6D9C6] bg-[#FAF7F2] text-[#20191A] hover:border-[#1F6B48] hover:bg-[#E8F4EE]/60 cursor-pointer';
                        } else if (slot.status === 'pending') {
                          slotClass =
                            'border-[#EED39B] bg-[#FDF3DF]/65 text-[#734808] cursor-not-allowed';
                        } else {
                          slotClass =
                            'border-[#EABBC4] bg-[#FBEAED]/65 text-[#841B2B] cursor-not-allowed';
                        }

                        return (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => handleSelectSlot(slot)}
                            className={`flex w-full items-center justify-between gap-3 border p-3.5 text-left transition-colors ${slotClass}`}
                            aria-pressed={isSelected}
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                                <span className="text-[0.92rem] font-semibold">
                                  {slot.label}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 text-[0.78rem] tabular-nums ${
                                    isSelected ? 'text-[#DFC48C]' : 'text-[#5C5052]'
                                  }`}
                                >
                                  <Clock className="h-3 w-3" />
                                  {slot.timeRange}
                                </span>
                              </div>
                              <p
                                className={`mt-0.5 text-[0.78rem] ${
                                  isSelected ? 'text-[#F2ECE1]/85' : 'text-[#6E6062]'
                                }`}
                              >
                                {slot.note}
                              </p>
                            </div>

                            <span
                              className={`shrink-0 text-[0.72rem] font-semibold uppercase tracking-[0.06em] ${
                                isSelected
                                  ? 'text-[#DFC48C]'
                                  : slot.status === 'available'
                                  ? 'text-[#1F6B48]'
                                  : slot.status === 'pending'
                                  ? 'text-[#9A6510]'
                                  : 'text-[#9B2335]'
                              }`}
                            >
                              {isSelected ? 'Selected' : slot.status === 'booked' ? 'Unavailable' : slot.status}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {(errors.date || errors.time) && (
                      <p className="mt-3 text-[0.8rem] text-[#8B1E2E]">
                        {errors.date || errors.time}
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DCCB] pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="lg:hidden inline-flex min-h-[42px] items-center gap-1.5 text-[0.85rem] font-medium text-[#5C5052] hover:text-[#4A0E1B] cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Change Date</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleContinueToDetails}
                        disabled={!selectedSlot || selectedSlot.status !== 'available'}
                        className="ml-auto inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#4A0E1B] px-6 py-2.5 text-[0.85rem] font-medium tracking-[0.02em] text-[#FAF7F2] transition-colors hover:bg-[#631626] disabled:bg-[#B8AAAD] disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                      >
                        <span>Continue to Details</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Step 3 Panel: Reservation Request Form */}
            {step === 3 && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5DCCB]">
                  <div>
                    <p className="text-[0.72rem] font-medium tracking-[0.16em] uppercase text-[#9B7A39]">
                      Step 3 · Reservation Details
                    </p>
                    <h3 className="mt-1 font-serif text-[1.45rem] font-medium leading-tight text-[#20191A]">
                      Complete Your Request
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-[#4A0E1B] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Change Date / Time</span>
                  </button>
                </div>

                {/* Selected Date & Time Summary */}
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border border-[#E5DCCB] bg-[#F2ECE1]/70 px-4 py-2.5 text-[0.82rem] text-[#2D2325]">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#4A0E1B]" />
                    <strong>
                      {selectedDateKey ? formatReadableDate(selectedDateKey) : 'Not chosen'}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-[#4A0E1B]" />
                    <strong>
                      {selectedSlot ? `${selectedSlot.label} (${selectedSlot.timeRange})` : 'Not chosen'}
                    </strong>
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="res-name" className="block text-[0.78rem] font-medium text-[#2D2325]">
                        Full name <span className="text-[#4A0E1B]">*</span>
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Chidi Okafor"
                        className={inputBase}
                        aria-invalid={Boolean(errors.fullName)}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[0.75rem] text-[#8B1E2E]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-phone" className="block text-[0.78rem] font-medium text-[#2D2325]">
                        Phone number <span className="text-[#4A0E1B]">*</span>
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. 0803 000 0000"
                        className={`${inputBase} tabular-nums`}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[0.75rem] text-[#8B1E2E]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="res-email" className="block text-[0.78rem] font-medium text-[#2D2325]">
                        Email address
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className={inputBase}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[0.75rem] text-[#8B1E2E]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-type" className="block text-[0.78rem] font-medium text-[#2D2325]">
                        Event type
                      </label>
                      <select
                        id="res-type"
                        value={form.eventType}
                        onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                        className={inputBase}
                      >
                        {EVENT_CATEGORIES.map((category) => (
                          <option key={category.id} value={category.title}>
                            {category.title}
                          </option>
                        ))}
                        <option value="Other Celebration or Gathering">
                          Other Celebration or Gathering
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="res-guests" className="block text-[0.78rem] font-medium text-[#2D2325]">
                        Number of guests (max 1,000)
                      </label>
                      <input
                        id="res-guests"
                        type="number"
                        min={1}
                        max={BRAND.maxCapacity}
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        placeholder="e.g. 500"
                        className={`${inputBase} tabular-nums`}
                        aria-invalid={Boolean(errors.guests)}
                      />
                      {errors.guests && (
                        <p className="mt-1 text-[0.75rem] text-[#8B1E2E]">{errors.guests}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-notes" className="block text-[0.78rem] font-medium text-[#2D2325]">
                        Additional information
                      </label>
                      <input
                        id="res-notes"
                        type="text"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Seating style, outdoor canopy, questions"
                        className={inputBase}
                      />
                    </div>
                  </div>

                  {(errors.date || errors.time) && (
                    <p className="text-[0.8rem] text-[#8B1E2E]">{errors.date || errors.time}</p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#4A0E1B] px-6 py-3 text-[0.875rem] font-medium tracking-[0.02em] text-[#FAF7F2] transition-colors hover:bg-[#631626] whitespace-nowrap cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                      <span>Send Request via WhatsApp</span>
                    </button>
                  </div>
                  <p className="text-[0.76rem] text-[#6E6062] leading-relaxed">
                    Submitting opens WhatsApp ({BRAND.phoneDisplay}). Your date is not booked
                    until confirmed directly by Nikoms Event Centre.
                  </p>
                </form>

                {preparedUrl && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 border border-[#C5A059] bg-[#F4EDE0]/60 p-4"
                  >
                    <p className="font-serif text-[1.2rem] font-medium text-[#4A0E1B]">
                      Request Ready to Send on WhatsApp
                    </p>
                    <p className="mt-1 text-[0.8rem] leading-relaxed text-[#4E4345]">
                      This is not a confirmed booking. Please send the prepared WhatsApp message
                      so Nikoms Event Centre can confirm availability for your preferred date and
                      time.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a
                        href={preparedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 bg-[#4A0E1B] px-4 py-2 text-[0.8rem] font-medium text-[#FAF7F2] hover:bg-[#631626] transition-colors"
                      >
                        <span>Open WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#C9BCAA] bg-[#FAF7F2] px-4 py-2 text-[0.8rem] font-medium text-[#20191A] hover:border-[#4A0E1B] transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1F6B48]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
