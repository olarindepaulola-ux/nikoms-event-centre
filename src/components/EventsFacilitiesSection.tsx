import {
  ArrowUpRight,
  Car,
  Droplets,
  Home,
  ShieldCheck,
  Users,
  Wind,
  Zap,
} from 'lucide-react';
import { AMENITIES, EVENT_CATEGORIES } from '../data/venueData';
import { useReveal } from '../hooks/useReveal';

interface EventsFacilitiesSectionProps {
  onSelectEventType: (eventTitle: string) => void;
}

const AMENITY_ICONS: Record<string, typeof Users> = {
  capacity: Users,
  'air-conditioning': Wind,
  'backup-power': Zap,
  parking: Car,
  water: Droplets,
  'indoor-hall': Home,
  'accessible-parking': ShieldCheck,
};

export function EventsFacilitiesSection({ onSelectEventType }: EventsFacilitiesSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="events"
      aria-labelledby="events-facilities-heading"
      className="bg-royal-burgundy text-[#FCF9F4] py-14 sm:py-16 lg:py-20 border-t border-b border-[#D4AF62]/35"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: 8 Event Categories without duplicate photos */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-3 text-[0.74rem] font-semibold tracking-[0.2em] uppercase text-[#EAD39B]">
              <span className="gold-rule" aria-hidden="true" />
              <span>Events We Host</span>
            </div>
            <h2
              id="events-facilities-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.3vw,2.85rem)] font-medium leading-[1.08] text-[#FCF9F4]"
            >
              Celebrations Brought to Life in Grand Style
            </h2>
            <p className="mt-2.5 text-[0.9rem] text-[#F2E8D8]/82 max-w-xl">
              Select any event type below to open the reservation calendar with that occasion
              pre-selected.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EVENT_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectEventType(category.title)}
                  className="group flex flex-col justify-between border border-[#D4AF62]/32 bg-[#27050D]/72 p-4 sm:p-5 text-left transition-all duration-200 hover:border-[#EAD39B] hover:bg-[#490B1A]/90 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[0.7rem] font-medium tracking-[0.14em] text-[#D4AF62] tabular-nums">
                        {category.number}
                      </span>
                      <h3 className="mt-1 font-serif text-[1.35rem] font-medium leading-snug text-[#FCF9F4] group-hover:text-[#EAD39B] transition-colors">
                        {category.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#D4AF62] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-2 text-[0.8rem] leading-[1.5] text-[#F2E8D8]/76">
                    {category.description}
                  </p>
                  <p className="mt-2.5 text-[0.74rem] font-medium text-[#EAD39B]/85">
                    {category.setupNote}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Crisp Ivory Venue Facilities Card */}
          <div className="lg:col-span-5 bg-[#FCF9F4] text-[#1F1718] border border-[#D4AF62] p-6 sm:p-7 shadow-[0_16px_38px_-18px_rgba(15,2,6,0.55)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[#E2D4BC] pb-3.5">
                <div>
                  <p className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-[#A67F33]">
                    Why Choose Nikoms
                  </p>
                  <h3 className="mt-0.5 font-serif text-[1.65rem] font-medium leading-tight text-[#5A0F22]">
                    Essential Venue Facilities
                  </h3>
                </div>
                <span className="text-[0.76rem] font-semibold text-[#5A0F22] tabular-nums">
                  1,000 Max
                </span>
              </div>

              <ul className="mt-5 space-y-4">
                {AMENITIES.map((amenity) => {
                  const Icon = AMENITY_ICONS[amenity.id] || ShieldCheck;
                  return (
                    <li key={amenity.id} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-[#5A0F22] text-[#EAD39B]">
                        <Icon className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.88rem] font-semibold text-[#1F1718] leading-snug">
                          {amenity.title}
                        </p>
                        <p className="mt-0.5 text-[0.79rem] leading-[1.48] text-[#5C4E50]">
                          {amenity.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E2D4BC]">
              <a
                href="#gallery"
                className="editorial-link inline-flex items-center gap-2 text-[0.84rem] font-semibold text-[#5A0F22] hover:text-[#A67F33]"
              >
                <span>See all venue photographs in Gallery</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
