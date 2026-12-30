"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ECOSYSTEM_SLICES } from "@/data/xpengModels";
import { useSmoothScroll } from "./SmoothScrollProvider";
import WritingText from "./WritingText";

export default function EcosystemSlices({ onSelectModel }) {
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState(ECOSYSTEM_SLICES[0].id);

  return (
    <section
      id="ecosystem"
      className="perf-section relative bg-[#0c0d0f] py-16 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <WritingText
              as="p"
              mode="chars"
              trigger="scroll"
              stagger={0.024}
              text="Beyond Roads"
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]"
            />
            <WritingText
              as="h2"
              mode="words"
              trigger="scroll"
              delay={0.06}
              text="THE XPENG COLLECTION"
              className="mt-2 font-display text-3xl sm:text-6xl font-bold uppercase tracking-tight text-white"
            />
          </div>
          <p className="max-w-md text-xs sm:text-sm text-white/55">
            From flagship touring lounges to electric aviation and ultra-fast 800V energy
            infrastructure.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 lg:h-[500px]">
          {ECOSYSTEM_SLICES.map((slice) => {
            const isActive = activeId === slice.id;
            return (
              <div
                key={slice.id}
                onMouseEnter={() => setActiveId(slice.id)}
                onClick={() => setActiveId(slice.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActiveId(slice.id);
                }}
                className={`group relative overflow-hidden border border-white/15 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "h-[300px] sm:h-[340px] lg:h-auto lg:flex-[3.4]"
                    : "h-[74px] sm:h-[88px] lg:h-auto lg:flex-[0.9]"
                }`}
              >
                <Image
                  src={slice.image}
                  alt={slice.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={`object-cover transition-transform duration-700 ${
                    isActive ? "scale-100 brightness-90" : "scale-105 brightness-50"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />

                {!isActive && (
                  <div className="hidden lg:flex absolute inset-0 items-center justify-center">
                    <span className="-rotate-90 whitespace-nowrap font-display text-2xl font-bold uppercase tracking-[0.22em] text-white/85">
                      {slice.label}
                    </span>
                  </div>
                )}

                {!isActive && (
                  <div className="flex lg:hidden absolute inset-0 items-center justify-between px-5">
                    <span className="font-display text-xl font-bold uppercase tracking-wider text-white">
                      {slice.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#b89b5e]">
                      Tap to view
                    </span>
                  </div>
                )}

                <div
                  className={`absolute inset-x-0 bottom-0 p-5 sm:p-8 transition-all duration-400 ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-3 pointer-events-none"
                  }`}
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]">
                    {slice.label}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                    {slice.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-white/75">
                    {slice.description}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (slice.modelId) onSelectModel(slice.modelId);
                      scrollTo("#studio-3d");
                    }}
                    className="btn-sweep btn-sweep-gold mt-4 inline-flex items-center bg-white text-black"
                  >
                    <span className="px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em]">
                      {slice.cta}
                    </span>
                    <span className="border-l border-black/15 px-3 py-3">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
