import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/studioData';
import { StudioImage } from './StudioImage';

const GALLERY_FILTERS = [
  'All Work',
  'Ceramic & Coatings',
  'Paint Protection Film',
  'Interior Craft',
  'Studio Wash',
] as const;

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof GALLERY_FILTERS)[number]>('All Work');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'All Work') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#0B0B0B] border-t border-[#C6A15B]/15">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#C6A15B]" />
              <span className="text-xs tracking-[0.24em] uppercase text-[#D4AF65] font-medium">
                Studio Portfolio
              </span>
            </div>
            <h2 className="font-serif font-normal text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] text-[#F5F2EB] text-balance">
              RECENT STUDIO
              <br />
              <span className="gold-gradient-text italic">TRANSFORMATIONS.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#C6A15B] text-[#080808] border-[#C6A15B]'
                      : 'bg-[#111111] text-[#F5F2EB]/80 border-[#C6A15B]/20 hover:border-[#D4AF65]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Transformation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative text-left bg-[#111111] border border-[#C6A15B]/20 hover:border-[#D4AF65]/70 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#080808] relative">
                <StudioImage
                  src={item.image}
                  alt={`${item.title} — ${item.vehicle}`}
                  title={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-4 right-4 w-9 h-9 bg-[#080808]/75 border border-[#C6A15B]/40 flex items-center justify-center text-[#D4AF65] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#C6A15B] mb-2">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#88847D] truncate">{item.vehicle}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#F5F2EB] group-hover:text-[#D4AF65] transition-colors mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-[#88847D] leading-relaxed">
                  {item.treatment}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-[#111111] border border-[#C6A15B]/40 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#080808]/85 border border-[#C6A15B]/40 text-[#F5F2EB] hover:text-[#D4AF65] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous transformation"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-[#080808]/80 border border-[#C6A15B]/40 text-[#F5F2EB] hover:text-[#D4AF65] flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next transformation"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-[#080808]/80 border border-[#C6A15B]/40 text-[#F5F2EB] hover:text-[#D4AF65] flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="aspect-[16/10] w-full bg-[#080808] overflow-hidden">
                <StudioImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  title={activeItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#C6A15B]/20">
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#C6A15B] mb-2">
                    <span>{activeItem.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#88847D]">{activeItem.vehicle}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F2EB] mb-2">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-[#F5F2EB]/75 max-w-2xl">
                    {activeItem.description}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#88847D] tabular-nums shrink-0">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
