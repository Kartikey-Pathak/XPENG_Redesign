"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { XPENG_MODELS } from "@/data/xpengModels";
import { useSmoothScroll } from "./SmoothScrollProvider";
import WritingText from "./WritingText";

export default function HeroSection({ onSelectModel, onOpenTestDrive }) {
  const { scrollTo } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef(null);
  const mediaLayerRef = useRef(null);
  const textRef = useRef(null);
  const videoRef = useRef(null);
  const dragState = useRef({
    active: false,
    lockedHorizontal: false,
    startX: 0,
    startY: 0,
    dx: 0,
  });

  const activeModel = XPENG_MODELS[activeIndex];
  const hasVideo = Boolean(activeModel.heroVideo);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !isPlaying || !inView) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [isPlaying, inView, activeIndex]);

  useEffect(() => {
    if (!isPlaying || !inView || isDragging) return;
    const delay = hasVideo ? 16000 : 6500;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % XPENG_MODELS.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [activeIndex, isPlaying, inView, hasVideo, isDragging]);

  useEffect(() => {
    if (!textRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-animate",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.055,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, textRef);
    return () => ctx.revert();
  }, [activeIndex]);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % XPENG_MODELS.length);
  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + XPENG_MODELS.length) % XPENG_MODELS.length);

  const applyDragTransform = (dx, animateBack = false) => {
    const media = mediaLayerRef.current;
    const text = textRef.current;
    if (media) {
      media.style.transition = animateBack
        ? "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
      const scale = animateBack ? 1 : Math.max(0.975, 1 - Math.abs(dx) * 0.00018);
      media.style.transform = `translate3d(${dx * 0.24}px, 0, 0) scale(${scale})`;
    }
    if (text) {
      text.style.transition = animateBack
        ? "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease"
        : "none";
      text.style.transform = `translate3d(${dx * 0.14}px, 0, 0)`;
      text.style.opacity = animateBack ? "1" : String(Math.max(0.6, 1 - Math.abs(dx) / 480));
    }
  };

  const handlePointerDown = (e) => {
    if (e.target.closest("button, a, input")) return;
    dragState.current = {
      active: true,
      lockedHorizontal: false,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
    };
  };

  const handlePointerMove = (e) => {
    const s = dragState.current;
    if (!s.active) return;

    const rawDx = e.clientX - s.startX;
    const rawDy = e.clientY - s.startY;

    if (!s.lockedHorizontal) {
      if (Math.abs(rawDy) > Math.abs(rawDx) && Math.abs(rawDy) > 8) {
        s.active = false;
        return;
      }
      if (Math.abs(rawDx) > 8) {
        s.lockedHorizontal = true;
        setIsDragging(true);
      } else {
        return;
      }
    }

    // Rubber-band resistance for ultra-smooth tactile feel
    const damped = Math.sign(rawDx) * Math.min(180, Math.abs(rawDx) * 0.72);
    s.dx = damped;
    applyDragTransform(damped, false);
  };

  const handlePointerEnd = () => {
    const s = dragState.current;
    if (!s.active) return;
    const finalDx = s.dx;
    const wasHorizontal = s.lockedHorizontal;
    s.active = false;
    s.lockedHorizontal = false;
    s.dx = 0;
    setIsDragging(false);

    if (!wasHorizontal) return;
    applyDragTransform(0, true);
    if (finalDx < -52) nextSlide();
    else if (finalDx > 52) prevSlide();
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerEnd}
      className={`relative h-[94svh] sm:h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#0c0d0f] touch-pan-y select-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Background Cinema Film or Editorial Photo with subtle drag motion */}
      <div
        ref={mediaLayerRef}
        className="absolute inset-0 will-change-transform"
      >
        {hasVideo ? (
          <video
            ref={videoRef}
            key={activeModel.heroVideo}
            src={activeModel.heroVideo}
            poster={activeModel.heroImage}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-center pointer-events-none"
          />
        ) : (
          <Image
            key={activeModel.heroImage}
            src={activeModel.heroImage}
            alt={activeModel.name}
            fill
            preload={activeIndex === 0}
            draggable={false}
            sizes="100vw"
            className="object-cover object-center pointer-events-none transition-transform duration-[8000ms] ease-out scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0f] via-black/25 to-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
      </div>

      {/* Foreground Editorial Controls & Typography */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-14">
        {/* Top Counter & Arrows (Sound icon removed) */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-xs font-medium tracking-[0.22em] text-white/90">
              {activeIndex + 1}/{XPENG_MODELS.length}
            </span>
            <div className="flex items-center gap-1.5">
              {XPENG_MODELS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${m.name}`}
                  className="py-2"
                >
                  <span
                    className={`block h-[2px] transition-all duration-400 ${
                      idx === activeIndex ? "w-9 sm:w-10 bg-white" : "w-4 sm:w-5 bg-white/30"
                    }`}
                  />
                </button>
              ))}
            </div>
            {hasVideo && (
              <span className="hidden sm:inline-block border border-white/20 bg-black/35 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-[#b89b5e]">
                Flagship Film
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="btn-sweep btn-sweep-white flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="btn-sweep btn-sweep-white flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom Editorial Display Headline & Actions */}
        <div ref={textRef} className="grid gap-6 lg:grid-cols-12 lg:items-end will-change-transform">
          <div className="lg:col-span-8">
            <WritingText
              key={`eyebrow-${activeModel.id}`}
              as="p"
              mode="chars"
              trigger="mount"
              stagger={0.018}
              text={activeModel.heroSubtitle}
              className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#b89b5e]"
            />
            <WritingText
              key={`title-${activeModel.id}`}
              as="h1"
              mode="chars"
              trigger="mount"
              delay={0.08}
              stagger={0.032}
              text={activeModel.name}
              className="mt-1.5 font-display text-[clamp(2.9rem,9vw,7.2rem)] font-bold uppercase leading-[0.88] tracking-tight text-white"
            />
            <p className="hero-animate mt-3 sm:mt-4 max-w-lg text-xs sm:text-base text-white/85 leading-relaxed">
              {activeModel.description}
            </p>

            {/* Fluid L->R Sweep Action Buttons */}
            <div className="hero-animate mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectModel(activeModel.id);
                  scrollTo("#models");
                }}
                className="btn-sweep btn-sweep-gold group flex items-center justify-between sm:justify-start bg-white text-black"
              >
                <span className="px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em]">
                  Explore {activeModel.code}
                </span>
                <span className="flex h-full items-center border-l border-black/15 px-4 py-3.5">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>

              <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onSelectModel(activeModel.id);
                    scrollTo("#studio-3d");
                  }}
                  className="btn-sweep btn-sweep-white border border-white/35 px-4 sm:px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white"
                >
                  3D Studio
                </button>

                <button
                  type="button"
                  onClick={onOpenTestDrive}
                  className="btn-sweep btn-sweep-gold border border-white/25 px-4 sm:px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white/90"
                >
                  Enquire
                </button>
              </div>
            </div>
          </div>

          {/* Right Corner Key Figures + Lamborghini Hex Pause/Play */}
          <div className="lg:col-span-4 hidden sm:flex items-end justify-end gap-5">
            <div className="flex items-center gap-6 border-t border-white/20 pt-3 text-right">
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  {activeModel.specs.range}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/55">Range</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  {activeModel.specs.power}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/55">Power</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause showcase" : "Play showcase"}
              className="btn-sweep btn-sweep-white clip-hex flex h-11 w-11 items-center justify-center bg-white/15 text-white"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
