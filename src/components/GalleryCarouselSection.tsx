import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/venueData';
import { useReveal } from '../hooks/useReveal';
import { VenueImage } from './VenueImage';

interface GalleryCarouselSectionProps {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function GalleryCarouselSection({ onOpenLightbox }: GalleryCarouselSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#FCF9F4] py-14 sm:py-16 lg:py-20"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Clean single header — no category filters */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2D4BC] pb-6">
          <div>
            <div className="flex items-center gap-3 text-[0.74rem] font-semibold tracking-[0.2em] uppercase text-[#A67F33]">
              <span className="gold-rule" aria-hidden="true" />
              <span>Photo Gallery</span>
            </div>
            <h2
              id="gallery-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.3vw,2.9rem)] font-medium leading-[1.08] text-[#1F1718]"
            >
              Inside Nikoms Event Centre
            </h2>
            <p className="mt-2 text-[0.94rem] text-[#554648]">
              Select any photograph to view it larger with previous and next navigation.
            </p>
          </div>

          <p className="text-[0.84rem] font-medium text-[#5A0F22] tabular-nums whitespace-nowrap">
            {GALLERY_ITEMS.length} Photographs
          </p>
        </div>

        {/* Balanced responsive grid: 1 col mobile · 2 cols tablet · 3 cols desktop (4 exact rows of 3) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className="group flex flex-col border border-[#E2D4BC] bg-[#FCF9F4] transition-all duration-300 hover:border-[#D4AF62] hover:shadow-[0_14px_32px_-20px_rgba(54,8,19,0.35)]"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(GALLERY_ITEMS, idx)}
                className="relative block w-full overflow-hidden text-left cursor-pointer focus-visible:outline-offset-2"
                aria-label={`View larger photograph: ${item.title}`}
              >
                <VenueImage
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[4/3] w-full"
                  fit={item.fit}
                  bgTone={item.bgTone}
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackTitle={item.title}
                />
                <div className="pointer-events-none absolute inset-0 bg-[#1D040A]/0 transition-colors duration-300 group-hover:bg-[#1D040A]/22" />
                <span className="pointer-events-none absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center border border-[#D4AF62]/60 bg-[#FCF9F4]/95 text-[#5A0F22] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4" strokeWidth={1.85} />
                </span>
              </button>

              <figcaption className="flex flex-1 flex-col justify-between p-4">
                <p className="font-serif text-[1.28rem] font-medium leading-snug text-[#1F1718] group-hover:text-[#5A0F22] transition-colors">
                  {item.title}
                </p>
                <p className="mt-1 text-[0.8rem] leading-[1.48] text-[#554648]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
