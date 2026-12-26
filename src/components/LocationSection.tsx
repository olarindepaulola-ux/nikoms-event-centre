import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../data/venueData';
import { useReveal } from '../hooks/useReveal';

export function LocationSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#FCF9F4] py-14 sm:py-16 lg:py-20"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Contact Details & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-[0.74rem] font-semibold tracking-[0.2em] uppercase text-[#A67F33]">
              <span className="gold-rule" aria-hidden="true" />
              <span>Location &amp; Contact</span>
            </div>

            <h2
              id="location-heading"
              className="mt-3 font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.1] text-[#1F1718]"
            >
              Visit Us on Taylor Drive, Yaba
            </h2>

            <div className="mt-5 space-y-3.5 text-[0.95rem] text-[#3B3032]">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5A0F22]" strokeWidth={1.85} />
                <span className="font-medium text-[#1F1718]">{BRAND.address}</span>
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#5A0F22]" strokeWidth={1.85} />
                <a
                  href={`tel:${BRAND.phoneTel}`}
                  className="font-semibold text-[#1F1718] hover:text-[#5A0F22] transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxe inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#5A0F22] px-5 py-2.5 text-[0.84rem] font-semibold text-[#FCF9F4] transition-colors hover:bg-[#75172F] whitespace-nowrap"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.85} />
              </a>

              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#D4AF62] bg-[#F6EFE2]/70 px-5 py-2.5 text-[0.84rem] font-semibold text-[#5A0F22] transition-colors hover:bg-[#5A0F22] hover:text-[#FCF9F4] whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Card */}
          <div className="lg:col-span-7 flex">
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Nikoms Event Centre location on Google Maps"
              className="group relative flex min-h-[250px] lg:min-h-[270px] w-full flex-col justify-between overflow-hidden border border-[#D4AF62]/55 bg-[#EFE6D6] p-6 transition-colors hover:border-[#5A0F22]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 800 320"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-85 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              >
                <rect width="800" height="320" fill="#F2E8D8" />
                <path d="M90 30L340 20L365 135L125 155Z" fill="#E6D8C2" />
                <path d="M410 25L700 55L670 150L395 130Z" fill="#E6D8C2" />
                <path d="M125 185L365 165L395 295L105 305Z" fill="#E6D8C2" />
                <path d="M430 165L685 190L665 300L415 290Z" fill="#E6D8C2" />
                <path d="M-20 168 Q 260 150 820 146" stroke="#FCF9F4" strokeWidth="14" fill="none" />
                <path d="M385 -15 L 402 335" stroke="#FCF9F4" strokeWidth="12" fill="none" />
                <path d="M-20 168 Q 260 150 820 146" stroke="#D4AF62" strokeWidth="1.4" strokeOpacity="0.8" fill="none" />
                <text x="510" y="138" fill="#5C4E50" fontSize="11" fontFamily="DM Sans, sans-serif" letterSpacing="2">
                  TAYLOR DRIVE
                </text>
                <text x="418" y="88" fill="#78676A" fontSize="10" fontFamily="DM Sans, sans-serif" letterSpacing="2.2">
                  YABA, LAGOS
                </text>
                <circle cx="394" cy="158" r="28" fill="#5A0F22" fillOpacity="0.12" />
                <circle cx="394" cy="158" r="15" fill="#5A0F22" fillOpacity="0.2" />
                <circle cx="394" cy="158" r="7" fill="#5A0F22" stroke="#FCF9F4" strokeWidth="2.5" />
              </svg>

              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-[#FCF9F4]/95 px-3 py-1 text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-[#5A0F22]">
                  Yaba, Lagos
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center bg-[#5A0F22] text-[#EAD39B] transition-transform group-hover:scale-105">
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.85} />
                </span>
              </div>

              <div className="relative z-10 max-w-sm bg-[#FCF9F4]/96 px-4 py-3 border border-[#D4AF62]/50">
                <p className="font-serif text-[1.25rem] font-medium leading-tight text-[#1F1718]">
                  {BRAND.name}
                </p>
                <p className="mt-0.5 text-[0.78rem] text-[#554648]">{BRAND.address}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
