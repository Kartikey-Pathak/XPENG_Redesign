"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, ChevronLeft, ChevronRight, Mail, SlidersHorizontal } from "lucide-react";
import { XPENG_MODELS } from "@/data/xpengModels";
import { useSmoothScroll } from "./SmoothScrollProvider";
import WritingText from "./WritingText";

export default function ModelsCarousel({ selectedModelId, onSelectModel, onOpenTestDrive }) {
  const { scrollTo } = useSmoothScroll();
  const carStageRef = useRef(null);
  const carWrapperRef = useRef(null);
  const watermarkRef = useRef(null);
  const swipeDirRef = useRef(1);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef({
    active: false,
    lockedHorizontal: false,
    startX: 0,
    startY: 0,
    dx: 0,
  });

  const currentIdx = Math.max(
    0,
    XPENG_MODELS.findIndex((m) => m.id === selectedModelId)
  );
  const currentModel = XPENG_MODELS[currentIdx];
  const nextModel = XPENG_MODELS[(currentIdx + 1) % XPENG_MODELS.length];
  const [selectedTrimIdx, setSelectedTrimIdx] = useState(0);

  useEffect(() => {
    setSelectedTrimIdx(0);
  }, [currentModel.id]);

  useEffect(() => {
    if (!carStageRef.current) return;
    const dir = swipeDirRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".model-car-main",
        { x: dir * 56, opacity: 0, scale: 0.97 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.56,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        ".model-headline-anim",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, carStageRef);
    return () => ctx.revert();
  }, [currentModel.id]);

  const activeTrim = currentModel.trims[selectedTrimIdx] || currentModel.trims[0];

  const handleNext = () => {
    swipeDirRef.current = 1;
    onSelectModel(XPENG_MODELS[(currentIdx + 1) % XPENG_MODELS.length].id);
  };

  const handlePrev = () => {
    swipeDirRef.current = -1;
    onSelectModel(
      XPENG_MODELS[(currentIdx - 1 + XPENG_MODELS.length) % XPENG_MODELS.length].id
    );
  };

  const applyDragTransform = (dx, animateBack = false) => {
    const car = carWrapperRef.current;
    const watermark = watermarkRef.current;
    if (car) {
      car.style.transition = animateBack
        ? "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease"
        : "none";
      const tilt = dx * 0.015;
      const scale = animateBack ? 1 : Math.max(0.96, 1 - Math.abs(dx) * 0.00022);
      car.style.transform = `translate3d(${dx}px, 0, 0) rotate(${tilt}deg) scale(${scale})`;
      car.style.opacity = animateBack ? "1" : String(Math.max(0.65, 1 - Math.abs(dx) / 420));
    }
    if (watermark) {
      watermark.style.transition = animateBack
        ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
      watermark.style.transform = `translate3d(${dx * 0.28}px, -50%, 0)`;
    }
  };

  const handlePointerDown = (e) => {
    if (e.target.closest("button, a")) return;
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
      if (Math.abs(rawDx) > 7) {
        s.lockedHorizontal = true;
        setIsDragging(true);
      } else {
        return;
      }
    }

    const damped = Math.sign(rawDx) * Math.min(170, Math.abs(rawDx) * 0.78);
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
    if (finalDx < -48) handleNext();
    else if (finalDx > 48) handlePrev();
  };

  return (
    <section
      id="models"
      className="relative overflow-hidden bg-white py-14 sm:py-28 text-[#111215]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-5">
          <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-black">
            MODELS
          </h2>

          <button
            type="button"
            onClick={() => scrollTo("#studio-3d")}
            className="btn-sweep btn-sweep-soft-dark group inline-flex items-center gap-3 border-b border-black/30 px-2 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-black hover:border-black"
          >
            <span>Discover All Models</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Draggable Vehicle Stage (Desktop Mouse Drag + Mobile Touch Drag) */}
        <div
          ref={carStageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          className={`relative mt-8 sm:mt-14 touch-pan-y select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div className="text-center">
            <p className="model-headline-anim text-[11px] font-medium uppercase tracking-[0.26em] text-[#977d46]">
              {currentModel.category} • {currentModel.priceUae}
            </p>
            <WritingText
              key={`tagline-${currentModel.id}`}
              as="h3"
              mode="words"
              trigger="mount"
              stagger={0.07}
              text={currentModel.tagline}
              className="mt-1.5 font-display text-3xl sm:text-7xl font-bold uppercase tracking-tight text-black"
            />
          </div>

          <div className="relative mt-3 sm:mt-6 flex items-center justify-center min-h-[190px] sm:min-h-[360px]">
            <div
              ref={watermarkRef}
              style={{ transform: "translate3d(0, -50%, 0)" }}
              className="pointer-events-none select-none absolute inset-x-0 top-1/2 text-center font-display text-[6.5rem] sm:text-[14rem] font-extrabold uppercase leading-none tracking-tighter text-black/[0.04] will-change-transform"
            >
              {currentModel.code}
            </div>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous model"
              className="btn-sweep btn-sweep-dark clip-hex z-20 absolute left-0 sm:left-4 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center bg-black/[0.06] text-black"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={carWrapperRef}
              className="model-car-main relative z-10 w-full max-w-[760px] aspect-[16/7] mx-8 sm:mx-16 will-change-transform [mask-image:radial-gradient(ellipse_92%_86%_at_50%_50%,black_76%,transparent_100%)]"
            >
              <Image
                key={currentModel.studioProfile}
                src={currentModel.studioProfile}
                alt={`${currentModel.name} side profile`}
                fill
                draggable={false}
                sizes="(max-width: 768px) 92vw, 760px"
                className="object-contain mix-blend-multiply pointer-events-none"
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next: ${nextModel.name}`}
              className="hidden xl:block absolute -right-44 w-[400px] aspect-[16/7] opacity-25 hover:opacity-50 transition-opacity"
            >
              <Image
                src={nextModel.studioProfile}
                alt={nextModel.name}
                fill
                draggable={false}
                sizes="400px"
                className="object-contain mix-blend-multiply pointer-events-none"
              />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next model"
              className="btn-sweep btn-sweep-dark clip-hex z-20 absolute right-0 sm:right-4 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center bg-black/[0.06] text-black"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Subtle drag hint */}
          <p className="text-center text-[10px] uppercase tracking-[0.24em] text-black/35 mb-3">
            Drag or swipe vehicle to switch
          </p>

          {/* Model Pills */}
          <div className="grid grid-cols-4 sm:flex sm:flex-wrap items-center justify-center gap-2 max-w-md sm:max-w-none mx-auto">
            {XPENG_MODELS.map((model, idx) => {
              const active = model.id === currentModel.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => {
                    swipeDirRef.current = idx >= currentIdx ? 1 : -1;
                    onSelectModel(model.id);
                  }}
                  className={`btn-sweep ${
                    active
                      ? "btn-sweep-bronze bg-[#111215] text-white"
                      : "btn-sweep-dark bg-black/[0.05] text-black/70"
                  } px-3 sm:px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em]`}
                >
                  {model.code}
                </button>
              );
            })}
          </div>

          {/* Trim Tabs */}
          <div className="mt-6 flex items-center justify-start sm:justify-center gap-6 overflow-x-auto no-scrollbar border-b border-black/10 px-1">
            {currentModel.trims.map((trim, idx) => {
              const isSelected = idx === selectedTrimIdx;
              return (
                <button
                  key={trim.id}
                  type="button"
                  onClick={() => setSelectedTrimIdx(idx)}
                  className={`btn-sweep btn-sweep-soft-dark relative shrink-0 px-2 pb-3 pt-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isSelected ? "text-black" : "text-black/45 hover:text-black/80"
                  }`}
                >
                  {trim.label}
                  {isSelected && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#b89b5e]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Key Specs */}
          <div className="mx-auto mt-5 grid max-w-2xl grid-cols-3 gap-2 sm:gap-4 py-3 text-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-black/50">WLTP Range</p>
              <p className="mt-1 font-display text-xl sm:text-3xl font-bold text-black">
                {activeTrim.range}
              </p>
            </div>
            <div className="border-x border-black/10">
              <p className="text-[10px] uppercase tracking-[0.16em] text-black/50">Output</p>
              <p className="mt-1 font-display text-xl sm:text-3xl font-bold text-black">
                {activeTrim.power}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-black/50">0–100 km/h</p>
              <p className="mt-1 font-display text-xl sm:text-3xl font-bold text-black">
                {activeTrim.accel}
              </p>
            </div>
          </div>

          {/* Action Cluster */}
          <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollTo("#studio-3d")}
              className="btn-sweep btn-sweep-bronze group inline-flex items-center justify-center gap-3 bg-[#977d46] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
            >
              <span>Explore The Model</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => scrollTo("#studio-3d")}
                className="btn-sweep btn-sweep-dark inline-flex items-center justify-center gap-2 border border-black/20 px-4 sm:px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-black"
              >
                <span>Configure</span>
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={onOpenTestDrive}
                className="btn-sweep btn-sweep-dark inline-flex items-center justify-center gap-2 border border-black/15 px-4 sm:px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-black/85"
              >
                <span>Enquire</span>
                <Mail className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-[11px] leading-relaxed text-black/50">
            {currentModel.legalLine}
          </p>
        </div>
      </div>
    </section>
  );
}
