import { ArrowRight, Check } from 'lucide-react';
import { VENUE_SPACES } from '../data/venueData';
import { useReveal } from '../hooks/useReveal';

interface AboutVenueSectionProps {
  onReserveClick: () => void;
}

export function AboutVenueSection({ onReserveClick }: AboutVenueSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-gradient-to-b from-[#FCF9F4] via-[#FAF5EC] to-[#F2E8D8] py-14 sm:py-16 lg:py-20"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Top About Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[0.74rem] font-semibold tracking-[0.2em] uppercase text-[#A67F33]">
              <span className="gold-rule" aria-hidden="true" />
              <span>About Nikoms Event Centre</span>
            </div>
            <h2
              id="about-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] text-[#1F1718]"
            >
              A Distinguished Yaba Destination Where Every Occasion Shines
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#4E4042] max-w-[60ch]">
              Set at 1, Taylor Off Edmund Crescent in Yaba, Lagos, Nikoms Event Centre pairs
              generous architectural scale with adaptable interior and outdoor spaces. Whether
              hosting a 1,000-guest wedding banquet, milestone birthday, burial reception, or
              corporate conference, our venue provides dependable comfort and poise.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="grid grid-cols-3 gap-4 border-t border-b border-[#D4AF62]/50 py-5">
              <div>
                <p className="font-serif text-[1.75rem] font-semibold leading-none text-[#5A0F22] tabular-nums">
                  1,000
                </p>
                <p className="mt-1 text-[0.76rem] text-[#5C4E50]">Max Guests</p>
              </div>
              <div>
                <p className="font-serif text-[1.75rem] font-semibold leading-none text-[#5A0F22]">
                  Indoor
                </p>
                <p className="mt-1 text-[0.76rem] text-[#5C4E50]">&amp; Canopy Area</p>
              </div>
              <div>
                <p className="font-serif text-[1.75rem] font-semibold leading-none text-[#5A0F22]">
                  Yaba
                </p>
                <p className="mt-1 text-[0.76rem] text-[#5C4E50]">Taylor Drive</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#gallery"
                className="editorial-link inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[#5A0F22] hover:text-[#75172F]"
              >
                <span>Browse Venue Photos</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <button
                type="button"
                onClick={onReserveClick}
                className="editorial-link text-[0.875rem] font-medium text-[#554648] hover:text-[#5A0F22] cursor-pointer"
              >
                Check Availability
              </button>
            </div>
          </div>
        </div>

        {/* Venue Spaces Feature Grid (pure editorial presentation — photos centralized in Gallery) */}
        <div id="venue" className="mt-12 lg:mt-14 pt-8 border-t border-[#E2D4BC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-[#A67F33]">
                Event Spaces
              </p>
              <h3 className="mt-1.5 font-serif text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-tight text-[#1F1718]">
                Spaces Designed Around Your Celebration
              </h3>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VENUE_SPACES.map((space) => (
              <article
                key={space.id}
                className="flex flex-col justify-between border border-[#E2D4BC] bg-[#FCF9F4] p-6 transition-colors duration-200 hover:border-[#D4AF62] shadow-[0_8px_24px_-20px_rgba(54,8,19,0.28)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[0.74rem] font-semibold tracking-[0.18em] text-[#A67F33] tabular-nums">
                      {space.number}
                    </span>
                    <span className="h-[1px] flex-1 bg-[#E2D4BC]" aria-hidden="true" />
                  </div>
                  <h4 className="mt-3 font-serif text-[1.5rem] font-medium leading-tight text-[#1F1718]">
                    {space.title}
                  </h4>
                  <p className="mt-1 text-[0.78rem] font-medium text-[#8C253E]">
                    {space.subtitle}
                  </p>
                  <p className="mt-3 text-[0.87rem] leading-[1.6] text-[#554648]">
                    {space.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-[#EAE0CF] pt-4 text-[0.8rem] text-[#3B3032]">
                  {space.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#A67F33]" strokeWidth={2.2} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
