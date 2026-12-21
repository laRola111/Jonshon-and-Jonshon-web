import React, { useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { businessData } from "../data/business";
import logoWine from "../assets/logo-wine.png";
import logoWhite from "../assets/logo-white.png";

const navItems = [
  ["#home", "Home"],
  ["#services", "Services"],
  ["#work", "Portfolio"],
  ["#videos", "Videos"],
  ["#about", "About"],
  ["#contact", "Contact"],
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== isScrolled) setIsScrolled(next);
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Slim Wine-Red Top Utility Bar on desktop */}
      <div
        className={`hidden md:block bg-wine text-white transition-all duration-300 overflow-hidden ${
          isScrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-9 flex items-center justify-between text-xs font-medium">
          <span>{businessData.businessName} - {businessData.location}</span>
          <div className="flex items-center gap-6">
            <a
              href={businessData.phoneHref}
              className="hover:underline underline-offset-4 font-semibold flex items-center gap-1.5"
            >
              <Phone size={13} strokeWidth={2} />
              <span>{businessData.phone}</span>
            </a>
            <a
              href={`mailto:${businessData.email}`}
              className="hover:underline underline-offset-4"
            >
              {businessData.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Light Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? "bg-surface-pure/95 backdrop-blur-md shadow-stone border-line py-2.5"
            : "bg-surface-pure border-line py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-3 group flex-shrink-0"
            aria-label={businessData.businessName}
          >
            <img
              src={logoWine}
              alt={businessData.businessName}
              className="h-10 sm:h-11 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navItems.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-semibold text-ink-secondary hover:text-wine transition-colors whitespace-nowrap"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <a
              href={businessData.phoneHref}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-line-strong text-ink font-bold text-sm hover:border-wine hover:text-wine transition-colors whitespace-nowrap"
            >
              <Phone size={15} className="text-wine" strokeWidth={2} />
              <span>{businessData.phone}</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-wine hover:bg-wine-dark active:scale-[0.98] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all shadow-wine whitespace-nowrap"
            >
              Request Free Estimate
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden p-2.5 rounded-lg border border-line text-ink hover:border-wine hover:text-wine transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-surface-pure border-b border-line shadow-stone-lg"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg font-semibold text-ink hover:bg-surface-tint hover:text-wine transition-colors"
                >
                  {label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-wine hover:bg-wine-dark text-white px-4 py-3 rounded-lg text-center font-bold text-sm"
                >
                  Request Free Estimate
                </a>
                <a
                  href={businessData.phoneHref}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-line-strong text-ink font-bold text-sm hover:border-wine hover:text-wine transition-colors"
                >
                  <Phone size={16} className="text-wine" />
                  <span>{businessData.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Hero() {
  const slides = businessData.heroSlides;
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const reduceMotion = useReducedMotion();

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (reduceMotion || isPaused) return undefined;
    const timer = setInterval(nextSlide, 5200);
    return () => clearInterval(timer);
  }, [nextSlide, reduceMotion, isPaused]);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 42) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
    setTouchStartX(null);
  };

  const currentSlide = slides[active];

  return (
    <section
      id="home"
      className="relative flex items-center pt-24 md:pt-32 pb-12 md:pb-16 lg:min-h-[min(88dvh,760px)] bg-surface-base overflow-x-clip"
    >
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-full lg:w-[46%] h-full bg-surface-muted/80 border-l border-line hidden lg:block"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Crisp Value Proposition (Max 4 stack elements) */}
          <motion.div
            initial={reduceMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 min-w-0 space-y-5 md:space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-tint border border-line-wine text-wine text-xs font-bold">
              <ShieldCheck size={15} strokeWidth={2.2} />
              <span>{businessData.location} Residential Masonry</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold text-ink tracking-[-0.03em] leading-[1.06]">
              Custom Stonework{" "}
              <span className="text-wine">Built to Endure.</span>
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[54ch]">
              Retaining walls, stone mailboxes, outdoor kitchens, firepits, walkways, and custom residential stonework built by{" "}
              <strong className="font-semibold text-ink">
                {businessData.shortName}
              </strong>.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 bg-wine hover:bg-wine-dark active:scale-[0.98] text-white px-7 py-4 rounded-lg font-bold text-base transition-all shadow-wine whitespace-nowrap"
              >
                <span>Request Free Estimate</span>
                <ArrowRight size={18} strokeWidth={2.2} />
              </a>
              <a
                href={businessData.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 bg-surface-pure hover:bg-surface-tint border border-line-strong hover:border-wine text-ink hover:text-wine px-6 py-4 rounded-lg font-bold text-base transition-colors whitespace-nowrap"
              >
                <Phone size={18} className="text-wine" strokeWidth={2.2} />
                <span>{businessData.phone}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Hero Architectural Carousel */}
          <motion.div
            initial={reduceMotion ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 min-w-0"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="bg-surface-pure p-3 sm:p-4 rounded-xl border border-line shadow-stone-lg">
              <div
                className="relative aspect-[4/3] sm:aspect-[16/11] rounded-lg overflow-hidden bg-surface-muted select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <AnimatePresence initial={false} mode="wait">
                  <motion.img
                    key={currentSlide.id}
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? { opacity: 1 } : { opacity: 0.25 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </AnimatePresence>

                {/* Tactile Carousel Arrows */}
                <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous project photo"
                    className="pointer-events-auto w-10 h-10 rounded-lg bg-surface-pure/90 hover:bg-wine text-ink hover:text-white border border-line shadow-stone flex items-center justify-center transition-colors active:scale-95"
                  >
                    <ChevronLeft size={20} strokeWidth={2.2} />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next project photo"
                    className="pointer-events-auto w-10 h-10 rounded-lg bg-surface-pure/90 hover:bg-wine text-ink hover:text-white border border-line shadow-stone flex items-center justify-center transition-colors active:scale-95"
                  >
                    <ChevronRight size={20} strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              {/* Clean Caption Outside Image Frame */}
              <div className="pt-3.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-wine">{currentSlide.category}</p>
                  <p className="font-display text-base sm:text-lg font-bold text-ink truncate">
                    {currentSlide.title}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted line-clamp-1">
                    {currentSlide.detail}
                  </p>
                </div>

                {/* Slide Indicator Bars */}
                <div className="flex items-center gap-1.5 flex-shrink-0" role="tablist" aria-label="Hero project slides">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === active}
                      aria-label={`Show ${slide.title}`}
                      onClick={() => setActive(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === active
                          ? "w-8 bg-wine"
                          : "w-2.5 bg-line-strong hover:bg-wine/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SpecialtiesRibbon({ onSelectCategory }) {
  return (
    <section
      aria-label="Core stonework specialties"
      className="bg-wine text-white border-y border-wine-dark py-5 md:py-6"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 flex-shrink-0">
            <img
              src={logoWhite}
              alt={businessData.shortName}
              className="h-9 w-auto object-contain hidden sm:block"
            />
            <div className="sm:border-l sm:border-white/20 sm:pl-3.5">
              <p className="font-display text-sm font-bold tracking-tight text-white">
                Verified Masonry Scope
              </p>
              <p className="text-xs text-white/80">
                Select a specialty to filter real completed work
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0 lg:flex-wrap lg:justify-end min-w-0 max-w-full">
            {businessData.specialtiesStrip.map((item) => (
              <a
                key={item.label}
                href="#work"
                onClick={() => onSelectCategory?.(item.category)}
                className="px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white hover:text-wine border border-white/20 text-xs font-bold tracking-wide transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
