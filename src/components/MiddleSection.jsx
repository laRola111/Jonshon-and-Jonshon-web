import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Check,
  Maximize2,
  LayoutGrid,
  GalleryHorizontal,
  X,
  Phone,
} from "lucide-react";
import { businessData } from "../data/business";

export function Services({ onQuoteService }) {
  const services = businessData.services;
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const activeService = services[activeIndex];

  const selectService = (idx) => {
    setActiveIndex(idx);
    if (railRef.current) {
      const btn = railRef.current.children[idx];
      if (btn) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
  };

  const prevService = () => {
    selectService((activeIndex - 1 + services.length) % services.length);
  };

  const nextService = () => {
    selectService((activeIndex + 1) % services.length);
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-surface-pure border-b border-line overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 md:px-8 min-w-0">
        {/* Focused Vertical Section Heading */}
        <div className="max-w-2xl mb-10 md:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-[-0.03em] leading-[1.1] mb-4">
            Complete Residential{" "}
            <span className="text-wine">Stonework &amp; Masonry</span>
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Every structure is built on proper footings with clean mortar joints and authentic stone tailored to your home.
          </p>
        </div>

        {/* Interactive Horizontal Carousel Rail of All 9 Official Services */}
        <div className="relative mb-8">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="text-xs font-bold text-ink-muted">
              Explore all {services.length} specialties ({activeIndex + 1} of {services.length})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevService}
                aria-label="Previous specialty"
                className="w-9 h-9 rounded-lg border border-line-strong bg-surface-base hover:bg-wine hover:text-white hover:border-wine text-ink flex items-center justify-center transition-colors active:scale-95"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextService}
                aria-label="Next specialty"
                className="w-9 h-9 rounded-lg border border-line-strong bg-surface-base hover:bg-wine hover:text-white hover:border-wine text-ink flex items-center justify-center transition-colors active:scale-95"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory"
            role="tablist"
            aria-label="Masonry services"
          >
            {services.map((srv, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectService(idx)}
                  className={`snap-start flex-shrink-0 px-4 py-2.5 rounded-lg font-bold text-sm border transition-all whitespace-nowrap ${
                    isSelected
                      ? "bg-wine text-white border-wine shadow-wine"
                      : "bg-surface-base text-ink-secondary border-line hover:border-wine/50 hover:text-ink"
                  }`}
                >
                  {srv.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Service Split Spotlight Stage */}
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={activeService.id}
            initial={reduceMotion ? false : { opacity: 0.4, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0.4, y: -6 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 bg-surface-base rounded-xl border border-line p-4 sm:p-6 lg:p-8 shadow-stone items-center"
          >
            <div className="lg:col-span-6 min-w-0">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-muted border border-line">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-surface-tint border border-line-wine text-wine text-xs font-bold">
                {activeService.shortTag}
              </span>

              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink tracking-[-0.02em] leading-tight">
                {activeService.title}
              </h3>

              <p className="text-base text-ink-secondary leading-relaxed max-w-[60ch]">
                {activeService.description}
              </p>

              <ul className="space-y-2.5 pt-1">
                {activeService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink font-medium">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-wine text-white flex items-center justify-center flex-shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => onQuoteService?.(activeService.title)}
                  className="inline-flex items-center justify-center gap-2 bg-wine hover:bg-wine-dark active:scale-[0.98] text-white px-6 py-3.5 rounded-lg font-bold text-sm sm:text-base transition-all shadow-wine whitespace-nowrap"
                >
                  <span>Request Free Estimate</span>
                  <ArrowRight size={17} />
                </a>
                <a
                  href={businessData.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-surface-pure border border-line-strong hover:border-wine text-ink hover:text-wine font-bold text-sm sm:text-base transition-colors whitespace-nowrap"
                >
                  <Phone size={16} className="text-wine" />
                  <span>{businessData.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quick 3-Card Secondary Preview Strip of Upcoming Services */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((offset) => {
            const nextIdx = (activeIndex + offset) % services.length;
            const item = services[nextIdx];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectService(nextIdx)}
                className="group text-left flex items-center gap-3.5 p-3 rounded-xl bg-surface-base hover:bg-surface-tint border border-line hover:border-wine/40 transition-all"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0 border border-line"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-wine">{item.shortTag}</p>
                  <p className="font-display text-sm font-bold text-ink group-hover:text-wine transition-colors truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-ink-muted">Click to inspect</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PortfolioCarousel({
  activeCategory,
  onCategoryChange,
  onQuoteProject,
}) {
  const categories = businessData.portfolioCategories;
  const allItems = businessData.portfolioItems;

  const filtered =
    activeCategory === "all"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  const [viewMode, setViewMode] = useState("carousel"); // "carousel" | "grid"
  const [visibleGridCount, setVisibleGridCount] = useState(12);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const trackRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  // Automatic smooth advance across all 36 portfolio photos (pauses on hover/touch/lightbox)
  useEffect(() => {
    if (
      reduceMotion ||
      viewMode !== "carousel" ||
      isCarouselPaused ||
      lightboxIndex !== null
    ) {
      return undefined;
    }

    const interval = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 10) return;

      if (el.scrollLeft >= maxScroll - 24) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 395, behavior: "smooth" });
      }
    }, 3600);

    return () => clearInterval(interval);
  }, [reduceMotion, viewMode, isCarouselPaused, lightboxIndex, activeCategory]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [activeCategory]);

  const selectCategory = (catId) => {
    setVisibleGridCount(12);
    setScrollProgress(0);
    onCategoryChange(catId);
  };

  const handleTrackScroll = () => {
    if (!trackRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
    const maxScroll = Math.max(1, scrollWidth - clientWidth);
    setScrollProgress(Math.min(1, Math.max(0, scrollLeft / maxScroll)));
  };

  const scrollByCards = (dir) => {
    if (!trackRef.current) return;
    const amount = Math.max(300, trackRef.current.clientWidth * 0.78);
    trackRef.current.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);
  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, nextLightbox, prevLightbox]);

  return (
    <section id="work" className="py-16 md:py-24 bg-surface-muted border-b border-line overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 md:px-8 min-w-0">
        {/* Heading + View Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-[-0.03em] leading-[1.1] mb-3">
              Completed <span className="text-wine">Stonework Portfolio</span>
            </h2>
            <p className="text-base sm:text-lg text-ink-secondary">
              Browse {allItems.length} real residential masonry installations across Central Texas. Click any photo to inspect full detail.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto bg-surface-pure p-1 rounded-lg border border-line">
            <button
              type="button"
              onClick={() => setViewMode("carousel")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold transition-colors ${
                viewMode === "carousel"
                  ? "bg-wine text-white"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <GalleryHorizontal size={15} />
              <span>Carousel</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold transition-colors ${
                viewMode === "grid"
                  ? "bg-wine text-white"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <LayoutGrid size={15} />
              <span>Grid ({filtered.length})</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
          {categories.map((cat) => {
            const count =
              cat.id === "all"
                ? allItems.length
                : allItems.filter((i) => i.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(cat.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all whitespace-nowrap ${
                  active
                    ? "bg-wine text-white border-wine shadow-wine"
                    : "bg-surface-pure text-ink-secondary border-line hover:border-wine/50 hover:text-ink"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* MODE A: Interactive Horizontal Snap Carousel */}
        {viewMode === "carousel" ? (
          <div
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onTouchStart={() => setIsCarouselPaused(true)}
            onTouchEnd={() => setIsCarouselPaused(false)}
          >
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
            >
              {filtered.map((item, index) => (
                <motion.article
                  key={item.id}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="snap-start flex-shrink-0 w-[82vw] max-w-[350px] sm:w-[350px] lg:w-[380px] bg-surface-pure rounded-xl border border-line shadow-stone overflow-hidden group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted text-left"
                    aria-label={`Inspect ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-surface-pure/90 text-ink group-hover:bg-wine group-hover:text-white border border-line flex items-center justify-center shadow-stone transition-colors">
                      <Maximize2 size={16} />
                    </span>
                  </button>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-ink truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-ink-muted truncate">{item.subtitle}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Carousel Controls + Smooth Progress Track */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="flex-1 max-w-md h-1.5 bg-line rounded-full overflow-hidden">
                <div
                  className="h-full bg-wine rounded-full transition-all duration-200"
                  style={{ width: `${Math.max(12, scrollProgress * 100)}%` }}
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollByCards(-1)}
                  aria-label="Scroll portfolio left"
                  className="w-10 h-10 rounded-lg bg-surface-pure border border-line-strong hover:bg-wine hover:text-white hover:border-wine text-ink flex items-center justify-center transition-colors active:scale-95"
                >
                  <ChevronLeft size={19} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCards(1)}
                  aria-label="Scroll portfolio right"
                  className="w-10 h-10 rounded-lg bg-surface-pure border border-line-strong hover:bg-wine hover:text-white hover:border-wine text-ink flex items-center justify-center transition-colors active:scale-95"
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* MODE B: Full Responsive Architectural Grid */
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.slice(0, visibleGridCount).map((item, index) => (
                <article
                  key={item.id}
                  className="bg-surface-pure rounded-xl border border-line shadow-stone overflow-hidden group"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted block"
                    aria-label={`Inspect ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-surface-pure/90 text-ink group-hover:bg-wine group-hover:text-white border border-line flex items-center justify-center shadow-stone transition-colors">
                      <Maximize2 size={16} />
                    </span>
                  </button>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold text-ink truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-muted truncate">{item.subtitle}</p>
                  </div>
                </article>
              ))}
            </div>

            {visibleGridCount < filtered.length && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleGridCount((c) => c + 12)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-pure border border-line-strong hover:border-wine text-ink hover:text-wine font-bold text-sm transition-colors"
                >
                  Show More Projects ({filtered.length - visibleGridCount} remaining)
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Carousel Inspector */}
      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Project photo inspector"
          >
            <div
              className="relative max-w-4xl w-full bg-surface-pure rounded-xl overflow-hidden shadow-stone-lg border border-line"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-line">
                <div className="min-w-0 pr-4">
                  <p className="font-display text-base sm:text-lg font-bold text-ink truncate">
                    {filtered[lightboxIndex].title}
                  </p>
                  <p className="text-xs text-ink-muted truncate">
                    {filtered[lightboxIndex].subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo inspector"
                  className="w-9 h-9 rounded-lg border border-line hover:bg-wine hover:text-white text-ink flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative bg-ink flex items-center justify-center max-h-[68dvh]">
                <img
                  src={filtered[lightboxIndex].image}
                  alt={filtered[lightboxIndex].title}
                  className="max-h-[68dvh] w-auto object-contain"
                />

                <button
                  type="button"
                  onClick={prevLightbox}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-surface-pure/90 hover:bg-wine text-ink hover:text-white flex items-center justify-center shadow-stone transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={nextLightbox}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-surface-pure/90 hover:bg-wine text-ink hover:text-white flex items-center justify-center shadow-stone transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="px-4 sm:px-6 py-3.5 bg-surface-pure border-t border-line flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-ink-muted">
                  Photo {lightboxIndex + 1} of {filtered.length}
                </span>
                <a
                  href="#contact"
                  onClick={() => {
                    onQuoteProject?.(filtered[lightboxIndex].title);
                    closeLightbox();
                  }}
                  className="inline-flex items-center gap-2 bg-wine hover:bg-wine-dark text-white px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors"
                >
                  <span>Request Free Estimate</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
