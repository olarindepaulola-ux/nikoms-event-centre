import { MapPin, Phone } from 'lucide-react';
import { BRAND, EVENT_CATEGORIES, NAV_LINKS } from '../data/venueData';
import { NikomsLogo } from './NikomsLogo';

interface FooterProps {
  onSelectEventType: (eventTitle: string) => void;
}

export function Footer({ onSelectEventType }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-royal-burgundy text-[#FCF9F4] border-t-2 border-[#D4AF62]/65">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <a href="#home" aria-label="Nikoms Event Centre Home">
              <NikomsLogo variant="light" />
            </a>
            <p className="mt-2.5 font-serif italic text-[1.08rem] text-[#DFC48C]">
              {BRAND.tagline}
            </p>
            <div className="mt-4 space-y-2 text-[0.84rem] text-[#F2ECE1]/80">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A059]" strokeWidth={1.7} />
                <span>{BRAND.address}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" strokeWidth={1.7} />
                <a
                  href={`tel:${BRAND.phoneTel}`}
                  className="hover:text-[#DFC48C] transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#DFC48C]">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-1.5 text-[0.84rem] text-[#F2ECE1]/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#FAF7F2] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#DFC48C]">
              Events We Host
            </h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[0.82rem] text-[#F2ECE1]/80">
              {EVENT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectEventType(category.title)}
                    className="text-left hover:text-[#DFC48C] transition-colors cursor-pointer"
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#DFC48C]">
              Connect
            </h3>
            <ul className="mt-3.5 space-y-1.5 text-[0.84rem] text-[#F2ECE1]/80">
              {BRAND.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    onClick={(e) => {
                      if (social.href === '#') e.preventDefault();
                    }}
                    className="hover:text-[#DFC48C] transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-[#FAF7F2]/14 pt-5 text-[0.78rem] text-[#F2ECE1]/60">
          <p className="tabular-nums">
            © {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <p>Demo availability shown · Contact venue to confirm bookings.</p>
        </div>
      </div>
    </footer>
  );
}
