import { useEffect, useState } from 'react';
import { CalendarDays, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/venueData';
import { NikomsLogo } from './NikomsLogo';

interface HeaderProps {
  onReserveClick: () => void;
}

const DESKTOP_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Event Spaces', href: '#venue' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#location' },
];

export function Header({ onReserveClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleReserve = () => {
    setMenuOpen(false);
    onReserveClick();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FCF9F4]/96 backdrop-blur-md border-b border-[#D4AF62]/35 text-[#1F1718] shadow-[0_6px_26px_-14px_rgba(54,8,19,0.35)]'
            : 'bg-gradient-to-b from-[#1D040A]/86 via-[#2B060F]/45 to-transparent text-[#FCF9F4]'
        }`}
      >
        <div className="mx-auto flex h-[4.25rem] lg:h-[4.75rem] max-w-[1360px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-8 lg:px-12">
          {/* Zone 1: Brand Logo & Wordmark */}
          <a
            href="#home"
            className="whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
            aria-label="Nikoms Event Centre Home"
          >
            <NikomsLogo variant={scrolled ? 'dark' : 'light'} />
          </a>

          {/* Zone 2: Refined Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-[0.875rem] font-medium tracking-[0.015em]"
          >
            {DESKTOP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`editorial-link whitespace-nowrap shrink-0 transition-colors ${
                  scrolled
                    ? 'text-[#36292B] hover:text-[#5A0F22]'
                    : 'text-[#FCF9F4]/94 hover:text-[#EAD39B]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Reservation CTA + Three-Line Hamburger Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleReserve}
              className={`btn-luxe hidden sm:inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap shrink-0 px-5 py-2 text-[0.82rem] font-semibold tracking-[0.025em] transition-colors duration-200 cursor-pointer ${
                scrolled
                  ? 'bg-[#5A0F22] text-[#FCF9F4] hover:bg-[#75172F]'
                  : 'bg-[#D4AF62] text-[#1F1718] hover:bg-[#EAD39B]'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
              <span>Make a Reservation</span>
            </button>

            {/* Three-line Hamburger Icon (☰) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`inline-flex lg:hidden h-11 w-11 items-center justify-center border transition-colors cursor-pointer ${
                scrolled
                  ? 'border-[#D4AF62]/55 bg-[#FCF9F4] text-[#5A0F22] hover:bg-[#5A0F22] hover:text-[#FCF9F4]'
                  : 'border-[#D4AF62]/65 bg-[#2B060F]/45 text-[#EAD39B] backdrop-blur-sm hover:bg-[#D4AF62] hover:text-[#1F1718]'
              }`}
              aria-expanded={menuOpen}
              aria-controls="hamburger-drawer"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-in Luxury Hamburger Navigation Panel */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          {/* Dimmed backdrop */}
          <div
            className="backdrop-enter absolute inset-0 bg-[#180308]/72 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-in Burgundy Panel */}
          <nav
            id="hamburger-drawer"
            aria-label="Mobile Navigation"
            className="drawer-enter relative z-10 flex h-full w-[86vw] max-w-[360px] flex-col justify-between bg-royal-burgundy border-l border-[#D4AF62]/45 text-[#FCF9F4] shadow-[-12px_0_40px_rgba(20,3,8,0.55)]"
          >
            {/* Panel Header with Close Icon */}
            <div>
              <div className="flex items-center justify-between border-b border-[#D4AF62]/25 px-6 py-5">
                <NikomsLogo variant="light" compact />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#D4AF62]/45 text-[#EAD39B] transition-colors hover:bg-[#D4AF62] hover:text-[#1F1718] cursor-pointer"
                >
                  <X className="h-5 w-5" strokeWidth={2} />
                </button>
              </div>

              {/* Navigation Links */}
              <ul className="px-6 py-4 divide-y divide-[#FCF9F4]/10">
                {NAV_LINKS.map((link, idx) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={handleLinkClick}
                      className="group flex min-h-[50px] items-center justify-between py-2.5 text-[1.05rem] font-serif font-medium tracking-[0.015em] text-[#FCF9F4] transition-colors hover:text-[#EAD39B]"
                    >
                      <span>{link.label}</span>
                      <span className="text-[0.7rem] font-sans tracking-[0.14em] text-[#D4AF62]/70 group-hover:text-[#EAD39B] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Contact & Reservation CTA */}
            <div className="border-t border-[#D4AF62]/25 bg-[#24040B]/70 px-6 py-6 space-y-4">
              <button
                type="button"
                onClick={handleReserve}
                className="btn-luxe flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D4AF62] px-5 py-3 text-[0.875rem] font-semibold text-[#1F1718] hover:bg-[#EAD39B] transition-colors cursor-pointer"
              >
                <CalendarDays className="h-4 w-4" strokeWidth={1.85} />
                <span>Reserve Your Date</span>
              </button>

              <div className="space-y-2 text-[0.82rem] text-[#F2E8D8]/82">
                <a
                  href={`tel:${BRAND.phoneTel}`}
                  className="flex items-center gap-2.5 hover:text-[#EAD39B] transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF62]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#EAD39B] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D4AF62]" />
                  <span>Chat on WhatsApp</span>
                </a>
                <p className="flex items-start gap-2.5 pt-1 text-[#F2E8D8]/70">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF62]" />
                  <span>{BRAND.address}</span>
                </p>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
