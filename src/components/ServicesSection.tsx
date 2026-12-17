import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Search, X } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES_CATALOG,
  type ServiceCategory,
  type ServiceItem,
} from '../data/studioData';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  onBookService: (service: ServiceItem) => void;
  selectedCategory: 'All' | ServiceCategory;
  onSelectCategory: (category: 'All' | ServiceCategory) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onBookService,
  selectedCategory,
  onSelectCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES_CATALOG.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All' || service.category === selectedCategory;
      const matchesSearch =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const displayedServices = useMemo(() => {
    if (selectedCategory === 'All' && !searchQuery.trim() && !showAllInAllTab) {
      return filteredServices.slice(0, 12);
    }
    return filteredServices;
  }, [filteredServices, selectedCategory, searchQuery, showAllInAllTab]);

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#0B0B0B] bg-carbon-weave border-t border-[#C6A15B]/15">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#C6A15B]" />
              <span className="text-xs tracking-[0.24em] uppercase text-[#D4AF65] font-medium">
                Studio Menu
              </span>
            </div>
            <h2 className="font-serif font-normal text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] text-[#F5F2EB] text-balance">
              CURATED CARE FOR
              <br />
              <span className="gold-gradient-text italic">EVERY AUTOMOBILE.</span>
            </h2>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="service-search" className="sr-only">
              Search detailing services
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#88847D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="service-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ceramic, PPF, foam wash..."
                className="w-full bg-[#111111] border border-[#C6A15B]/25 focus:border-[#D4AF65] pl-10 pr-9 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#88847D] outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#88847D] hover:text-[#F5F2EB]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#C6A15B]/15 no-scrollbar"
          role="tablist"
          aria-label="Service categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => onSelectCategory('All')}
            className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-all whitespace-nowrap shrink-0 border ${
              selectedCategory === 'All'
                ? 'bg-[#C6A15B] text-[#080808] border-[#C6A15B]'
                : 'bg-[#111111] text-[#F5F2EB]/80 border-[#C6A15B]/20 hover:border-[#D4AF65]/60 hover:text-[#D4AF65]'
            }`}
          >
            All Services ({SERVICES_CATALOG.length})
          </button>

          {SERVICE_CATEGORIES.map((category) => {
            const count = SERVICES_CATALOG.filter((s) => s.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-all whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#C6A15B] text-[#080808] border-[#C6A15B]'
                    : 'bg-[#111111] text-[#F5F2EB]/80 border-[#C6A15B]/20 hover:border-[#D4AF65]/60 hover:text-[#D4AF65]'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        {displayedServices.length === 0 ? (
          <div className="border border-[#C6A15B]/20 bg-[#111111] p-12 text-center">
            <p className="font-serif text-2xl text-[#F5F2EB] mb-2">
              No matching service found
            </p>
            <p className="text-sm text-[#88847D] mb-6">
              Try clearing your search or selecting another category from our complete studio menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('All');
              }}
              className="border border-[#C6A15B] text-[#D4AF65] px-5 py-2 text-xs uppercase tracking-[0.15em] hover:bg-[#C6A15B] hover:text-[#080808] transition-colors"
            >
              Show All Services
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayedServices.map((service) => (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#111111] border border-[#C6A15B]/18 hover:border-[#D4AF65]/65 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Card Photography */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080808]">
                  <StudioImage
                    src={service.image}
                    alt={`${service.name} at TRUE WIPE CAR WASH`}
                    title={service.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent" />
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Zero-Pill Unboxed Metadata */}
                    <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#88847D] mb-2.5">
                      <span className="text-[#C6A15B] truncate">{service.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="whitespace-nowrap shrink-0 tabular-nums">
                        {service.durationEstimate}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-[#F5F2EB] group-hover:text-[#D4AF65] transition-colors mb-2.5 leading-snug">
                      {service.name}
                    </h3>

                    <p className="text-sm text-[#F5F2EB]/75 leading-relaxed mb-6">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Card Footer Interactions */}
                  <div className="pt-4 border-t border-[#C6A15B]/15 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveModalService(service)}
                      className="text-xs font-medium tracking-[0.14em] uppercase text-[#F5F2EB]/80 hover:text-[#D4AF65] transition-colors py-2 whitespace-nowrap shrink-0"
                    >
                      Learn More
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookService(service)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase border border-[#C6A15B]/60 text-[#D4AF65] hover:bg-[#C6A15B] hover:text-[#080808] transition-all whitespace-nowrap shrink-0"
                    >
                      Book This Service
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Expand All Button when in "All" Tab */}
        {selectedCategory === 'All' &&
          !searchQuery.trim() &&
          filteredServices.length > 12 && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setShowAllInAllTab((prev) => !prev)}
                className="inline-flex items-center gap-3 px-8 py-3.5 border border-[#C6A15B]/50 text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF65] hover:bg-[#C6A15B] hover:text-[#080808] transition-all"
              >
                {showAllInAllTab
                  ? 'Show Curated Highlights'
                  : `View All ${filteredServices.length} Studio Services`}
              </button>
            </div>
          )}
      </div>

      {/* Learn More Service Detail Modal */}
      <AnimatePresence>
        {activeModalService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#080808]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveModalService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              className="bg-[#111111] border border-[#C6A15B]/40 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#080808]">
                <StudioImage
                  src={activeModalService.image}
                  alt={activeModalService.name}
                  title={activeModalService.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/35 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  aria-label="Close service details"
                  className="absolute top-4 right-4 w-10 h-10 bg-[#080808]/80 border border-[#C6A15B]/40 text-[#F5F2EB] hover:text-[#D4AF65] flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#C6A15B] mb-2">
                  <span>{activeModalService.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#88847D] tabular-nums">
                    Estimated Studio Time: {activeModalService.durationEstimate}
                  </span>
                </div>

                <h3
                  id="service-modal-title"
                  className="font-serif text-3xl sm:text-4xl text-[#F5F2EB] mb-4"
                >
                  {activeModalService.name}
                </h3>

                <p className="text-sm sm:text-base text-[#F5F2EB]/85 leading-relaxed mb-6">
                  {activeModalService.fullDescription}
                </p>

                <div className="border-t border-[#C6A15B]/20 pt-5 mb-6">
                  <h4 className="text-xs tracking-[0.2em] uppercase text-[#D4AF65] font-semibold mb-4">
                    Studio Process
                  </h4>
                  <ul className="space-y-2.5">
                    {activeModalService.processSteps.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm text-[#F5F2EB]/85"
                      >
                        <Check className="w-4 h-4 text-[#D4AF65] shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#080808] border border-[#C6A15B]/20 p-4 mb-6">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#88847D] mb-1">
                    Recommended For
                  </p>
                  <p className="text-sm text-[#F5F2EB]">{activeModalService.idealFor}</p>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModalService(null)}
                    className="px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-[#88847D] hover:text-[#F5F2EB] transition-colors"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = activeModalService;
                      setActiveModalService(null);
                      onBookService(chosen);
                    }}
                    className="gold-metallic-btn inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
                  >
                    Book {activeModalService.name}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
