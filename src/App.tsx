import { useCallback, useState } from 'react';
import { AboutVenueSection } from './components/AboutVenueSection';
import { EventsFacilitiesSection } from './components/EventsFacilitiesSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { GalleryCarouselSection } from './components/GalleryCarouselSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { LocationSection } from './components/LocationSection';
import { QuickInfoStrip } from './components/QuickInfoStrip';
import { ReservationSection } from './components/ReservationSection';
import { EVENT_CATEGORIES, GALLERY_ITEMS, type GalleryItem } from './data/venueData';

export default function App() {
  const [selectedEventType, setSelectedEventType] = useState<string>(EVENT_CATEGORIES[0].title);
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number | null;
  }>({ items: GALLERY_ITEMS, index: null });

  const scrollToReserve = useCallback(() => {
    const reserveEl = document.getElementById('reserve');
    if (reserveEl) {
      reserveEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectEventType = useCallback(
    (eventTitle: string) => {
      setSelectedEventType(eventTitle);
      scrollToReserve();
    },
    [scrollToReserve]
  );

  const handleOpenLightbox = useCallback((items: GalleryItem[], index: number) => {
    setLightboxState({ items, index });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const handlePrevLightbox = useCallback(() => {
    setLightboxState((prev) => {
      if (prev.index === null || prev.items.length === 0) return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.items.length) % prev.items.length,
      };
    });
  }, []);

  const handleNextLightbox = useCallback(() => {
    setLightboxState((prev) => {
      if (prev.index === null || prev.items.length === 0) return prev;
      return {
        ...prev,
        index: (prev.index + 1) % prev.items.length,
      };
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FCF9F4] text-[#1F1718] flex flex-col">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#5A0F22] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FCF9F4]"
      >
        Skip to main content
      </a>

      <Header onReserveClick={scrollToReserve} />

      <main className="flex-1">
        <Hero onReserveClick={scrollToReserve} />
        <QuickInfoStrip onReserveClick={scrollToReserve} />
        <AboutVenueSection onReserveClick={scrollToReserve} />
        <EventsFacilitiesSection onSelectEventType={handleSelectEventType} />
        <GalleryCarouselSection onOpenLightbox={handleOpenLightbox} />
        <ReservationSection selectedEventType={selectedEventType} />
        <LocationSection />
      </main>

      <Footer onSelectEventType={handleSelectEventType} />

      <FloatingWhatsAppButton />

      <Lightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={handleCloseLightbox}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
      />
    </div>
  );
}
