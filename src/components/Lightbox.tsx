import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/venueData';
import { VenueImage } from './VenueImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ items, activeIndex, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-[#160408]/96 backdrop-blur-sm text-[#FCF9F4]"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery photo: ${item.title}`}
      onClick={onClose}
    >
      {/* Top bar — photo counter without category label */}
      <div
        className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#FCF9F4]/12"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-[0.85rem] font-medium text-[#EAD39B] tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center border border-[#D4AF62]/45 text-[#FCF9F4] transition-colors hover:border-[#EAD39B] hover:bg-[#D4AF62] hover:text-[#1F1718] cursor-pointer"
          aria-label="Close image viewer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 sm:px-16 py-6 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={onPrev}
            className="hidden sm:inline-flex absolute left-4 lg:left-8 h-12 w-12 items-center justify-center border border-[#D4AF62]/45 bg-[#2B060F]/75 text-[#FCF9F4] transition-colors hover:border-[#EAD39B] hover:bg-[#D4AF62] hover:text-[#1F1718] cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="flex max-h-full w-full max-w-5xl flex-col items-center justify-center">
          <VenueImage
            src={item.image}
            alt={item.alt}
            className="max-h-[68vh] w-full aspect-[4/3] sm:aspect-[16/10]"
            bgTone="bg-[#1D050A]"
            fit="contain"
            fallbackTitle={item.title}
          />
          <div className="mt-5 max-w-2xl text-center">
            <h3 className="font-serif text-[1.6rem] font-medium leading-tight text-[#FCF9F4]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#F2E8D8]/80">
              {item.caption}
            </p>
          </div>
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={onNext}
            className="hidden sm:inline-flex absolute right-4 lg:right-8 h-12 w-12 items-center justify-center border border-[#D4AF62]/45 bg-[#2B060F]/75 text-[#FCF9F4] transition-colors hover:border-[#EAD39B] hover:bg-[#D4AF62] hover:text-[#1F1718] cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Mobile Previous / Next controls */}
      {items.length > 1 && (
        <div
          className="flex sm:hidden items-center justify-center gap-4 border-t border-[#FCF9F4]/12 px-5 py-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-[#D4AF62]/45 text-[0.875rem] text-[#FCF9F4] hover:border-[#EAD39B] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-[#D4AF62]/45 text-[0.875rem] text-[#FCF9F4] hover:border-[#EAD39B] cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
