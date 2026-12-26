import { CalendarDays, MapPin, Phone, Users, Wind } from 'lucide-react';
import { BRAND } from '../data/venueData';

interface QuickInfoStripProps {
  onReserveClick: () => void;
}

export function QuickInfoStrip({ onReserveClick }: QuickInfoStripProps) {
  return (
    <section
      aria-label="Quick venue information"
      className="bg-royal-burgundy text-[#FCF9F4] border-t border-b border-[#D4AF62]/40"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-4 sm:py-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-3 text-[0.85rem]">
            <div className="flex items-center gap-2.5">
              <Users className="h-4 w-4 shrink-0 text-[#D4AF62]" strokeWidth={1.8} />
              <span className="tabular-nums font-medium whitespace-nowrap">Up to 1,000 Guests</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Wind className="h-4 w-4 shrink-0 text-[#D4AF62]" strokeWidth={1.8} />
              <span className="font-medium whitespace-nowrap">AC &amp; Backup Power</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#D4AF62]" strokeWidth={1.8} />
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate font-medium hover:text-[#EAD39B] transition-colors"
              >
                Taylor Drive, Yaba
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#D4AF62]" strokeWidth={1.8} />
              <a
                href={`tel:${BRAND.phoneTel}`}
                className="tabular-nums font-medium hover:text-[#EAD39B] transition-colors whitespace-nowrap"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onReserveClick}
            className="btn-luxe inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#D4AF62] bg-[#D4AF62]/14 px-5 py-2 text-[0.82rem] font-semibold text-[#EAD39B] transition-colors hover:bg-[#D4AF62] hover:text-[#1F1718] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>Check Availability</span>
          </button>
        </div>
      </div>
    </section>
  );
}
