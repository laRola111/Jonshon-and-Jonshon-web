import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { businessData } from "../data/business";

export function VideoShowcase() {
  const videos = businessData.videos;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const currentVideo = videos[activeIdx];

  // Track when section enters/leaves viewport for automatic playback
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Sync video element load + automatic play/pause with viewport visibility & active reel
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (isInView && !reduceMotion) {
      el.play().catch(() => {
        // Browser autoplay policy fallback if blocked
      });
    } else {
      el.pause();
    }
  }, [activeIdx, isInView, reduceMotion]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    setProgress((el.currentTime / el.duration) * 100);
  };

  const selectReel = (idx) => {
    setProgress(0);
    setActiveIdx(idx);
  };

  const handleVideoEnded = () => {
    setProgress(0);
    setActiveIdx((prev) => (prev + 1) % videos.length);
  };

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="py-16 md:py-24 bg-surface-pure border-b border-line overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 min-w-0">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-[-0.03em] leading-[1.1] mb-3">
            On-Site <span className="text-wine">Construction Reels</span>
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary">
            Watch real site walkthroughs showing our stone cutting, brick coping, and structural hillside retaining walls in progress.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Vertical 9:16 Auto-Playing Video Player Stage */}
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-5 min-w-0 flex justify-center"
          >
            <div className="w-full max-w-[340px] bg-surface-base p-3 rounded-xl border border-line shadow-stone-lg">
              <div className="relative aspect-[9/16] rounded-lg overflow-hidden bg-ink">
                <video
                  ref={videoRef}
                  key={currentVideo.id}
                  src={currentVideo.src}
                  poster={currentVideo.poster}
                  muted={isMuted}
                  autoPlay={!reduceMotion && isInView}
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleVideoEnded}
                  onClick={togglePlay}
                  className="w-full h-full object-cover cursor-pointer"
                />

                {/* Center Play Overlay when paused */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={`Play ${currentVideo.title}`}
                    className="absolute inset-0 bg-ink/30 hover:bg-ink/40 transition-colors flex items-center justify-center group"
                  >
                    <span className="w-16 h-16 rounded-full bg-wine text-white shadow-wine flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Play size={26} className="ml-1 fill-current" />
                    </span>
                  </button>
                )}

                {/* Bottom Controls Bar */}
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent">
                  <div className="h-1 w-full bg-white/25 rounded-full overflow-hidden mb-2.5">
                    <div
                      className="h-full bg-white rounded-full transition-all duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-md bg-white/15 hover:bg-wine transition-colors"
                    >
                      {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                      <span>{isPlaying ? "Pause" : "Play Reel"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-md bg-white/15 hover:bg-wine transition-colors"
                    >
                      {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                      <span>{isMuted ? "Sound Off" : "Sound On"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Video Reel Selector Carousel */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="bg-surface-tint border border-line-wine rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs font-bold text-wine">
                  Auto-Reel {activeIdx + 1} of {videos.length} - {currentVideo.tag}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      selectReel((activeIdx - 1 + videos.length) % videos.length)
                    }
                    aria-label="Previous video reel"
                    className="w-8 h-8 rounded-lg bg-surface-pure border border-line hover:bg-wine hover:text-white text-ink flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectReel((activeIdx + 1) % videos.length)}
                    aria-label="Next video reel"
                    className="w-8 h-8 rounded-lg bg-surface-pure border border-line hover:bg-wine hover:text-white text-ink flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink mb-2">
                {currentVideo.title}
              </h3>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {currentVideo.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {videos.map((vid, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => selectReel(idx)}
                    className={`text-left flex items-center gap-3.5 p-3 rounded-xl border transition-all ${
                      selected
                        ? "bg-wine text-white border-wine shadow-wine"
                        : "bg-surface-base hover:bg-surface-tint text-ink border-line hover:border-wine/40"
                    }`}
                  >
                    <div className="relative w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-ink">
                      <img
                        src={vid.poster}
                        alt={vid.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute inset-0 bg-ink/30 flex items-center justify-center text-white">
                        <Play size={16} className="fill-current" />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`text-[11px] font-bold block mb-0.5 ${
                          selected ? "text-white/85" : "text-wine"
                        }`}
                      >
                        {vid.tag} ({vid.duration})
                      </span>
                      <p className="font-display text-sm font-bold leading-snug line-clamp-2">
                        {vid.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 bg-wine hover:bg-wine-dark active:scale-[0.98] text-white px-6 py-3.5 rounded-lg font-bold text-sm sm:text-base transition-all shadow-wine"
              >
                <span>Request Free Estimate</span>
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
