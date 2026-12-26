import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { BRAND, HERO_IMAGE } from '../data/venueData';
import { VenueImage } from './VenueImage';

interface HeroProps {
  onReserveClick: () => void;
}

export function Hero({ onReserveClick }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Nikoms Event Centre Hero"
      className="relative flex min-h-[80svh] lg:min-h-[84svh] lg:max-h-[780px] w-full flex-col justify-end overflow-hidden bg-[#2B060F] text-[#FCF9F4]"
    >
      {/* Single full-bleed hero photograph */}
      <div className="absolute inset-0">
        <VenueImage
          src={HERO_IMAGE}
          alt="Real photograph of Nikoms Event Centre main hall draped in champagne gold with clear chiavari chairs"
          className="h-full w-full"
          imgClassName="hero-photo-settle object-center"
          priority
          fallbackTitle={BRAND.name}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#21040B]/94 via-[#360813]/45 to-[#1E040A]/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#21040B]/82 via-[#2B060F]/34 to-transparent"
        />
      </div>

      {/* Subtle gold architectural bottom divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 sm:inset-x-8 lg:inset-x-12 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF62]/65 to-transparent"
      />

      {/* Main lockup */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-12 sm:pb-14 lg:pb-16 pt-28">
        <div className="max-w-3xl">
          <div className="hero-enter flex items-center gap-3 text-[0.74rem] sm:text-[0.8rem] font-semibold tracking-[0.22em] uppercase text-[#EAD39B]">
            <span className="gold-rule" aria-hidden="true" />
            <span>Where Celebrations Come Alive</span>
          </div>

          <h1 className="hero-enter-delay-1 mt-4 font-serif text-[clamp(2.45rem,5vw,4.55rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#FCF9F4] drop-shadow-[0_2px_20px_rgba(20,3,8,0.45)]">
            {BRAND.heroHeadline}
          </h1>

          <p className="hero-enter-delay-2 mt-4 max-w-xl text-[0.98rem] sm:text-[1.06rem] leading-[1.64] text-[#F6EFE2]/92">
            {BRAND.heroSubline}
          </p>

          <div className="hero-enter-delay-3 mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <button
              type="button"
              onClick={onReserveClick}
              className="btn-luxe inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#D4AF62] px-7 py-3 text-[0.875rem] font-semibold tracking-[0.025em] text-[#1F1718] shadow-[0_8px_24px_-6px_rgba(212,175,98,0.45)] transition-colors duration-200 hover:bg-[#EAD39B] whitespace-nowrap cursor-pointer"
            >
              <CalendarDays className="h-4 w-4" strokeWidth={1.9} />
              <span>Make a Reservation</span>
            </button>

            <a
              href="#gallery"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#EAD39B]/65 bg-[#2B060F]/45 px-6 py-3 text-[0.875rem] font-medium tracking-[0.025em] text-[#FCF9F4] backdrop-blur-[3px] transition-colors duration-200 hover:border-[#EAD39B] hover:bg-[#5A0F22]/75 hover:text-[#EAD39B] whitespace-nowrap"
            >
              <span>View Photo Gallery</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="hero-enter-delay-3 mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.82rem] text-[#EAD39B]/90">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>{BRAND.address}</span>
            </span>
            <span aria-hidden="true" className="text-[#FCF9F4]/35">
              ·
            </span>
            <span className="tabular-nums text-[#FCF9F4]/90">Up to 1,000 Guests</span>
          </div>
        </div>
      </div>
    </section>
  );
}
