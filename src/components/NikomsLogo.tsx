import { BRAND } from '../data/venueData';

interface NikomsLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Displays the authentic Nikoms Event Centre circular crest emblem alongside
 * the refined editorial wordmark.
 */
export function NikomsLogo({
  variant = 'dark',
  compact = false,
  className = '',
}: NikomsLogoProps) {
  const textColor = variant === 'light' ? 'text-[#FCF9F4]' : 'text-[#1F1718]';
  const ringBorder =
    variant === 'light'
      ? 'border-[#D4AF62]/85 shadow-[0_2px_10px_rgba(0,0,0,0.35)]'
      : 'border-[#D4AF62] shadow-[0_2px_8px_rgba(54,8,19,0.16)]';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 shrink-0 ${className}`}>
      <span
        className={`inline-flex ${
          compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
        } shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-white ${ringBorder}`}
      >
        <img
          src={BRAND.logoSrc}
          alt="Nikoms Event Centre official logo"
          className="h-full w-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </span>
      <span
        className={`font-serif text-[1.05rem] sm:text-[1.2rem] font-semibold tracking-[0.01em] whitespace-nowrap leading-none ${textColor}`}
      >
        {BRAND.name}
      </span>
    </span>
  );
}
