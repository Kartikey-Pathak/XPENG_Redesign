"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EDITORIAL_STRIP } from "@/data/xpengModels";
import { useSmoothScroll } from "./SmoothScrollProvider";
import WritingText from "./WritingText";

gsap.registerPlugin(ScrollTrigger);

export default function ManifestoAndStrip({ onOpenTestDrive }) {
  const { scrollTo } = useSmoothScroll();
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".manifesto-reveal",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.07,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".manifesto-block",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="perf-section relative bg-[#0c0d0f] py-16 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="manifesto-block mx-auto max-w-3xl text-center">
          <WritingText
            as="p"
            mode="chars"
            trigger="scroll"
            stagger={0.03}
            text="XPENG UAE"
            className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#b89b5e]"
          />
          <WritingText
            as="h2"
            mode="words"
            trigger="scroll"
            delay={0.08}
            stagger={0.08}
            text="INTELLIGENTLY MOVING YOUR WORLD"
            className="mt-3 font-display text-3xl sm:text-6xl font-bold uppercase tracking-tight text-white"
          />
          <p className="manifesto-reveal mt-5 text-sm sm:text-base leading-relaxed text-white/65">
            From zero-gravity flagship MPV lounges to sculpted fastback grand tourers, every XPENG
            combines calm architectural craftsmanship with 800V Silicon Carbide electric range,
            purpose-built for the Emirates.
          </p>

          <div className="manifesto-reveal mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollTo("#ecosystem")}
              className="btn-sweep btn-sweep-white border border-white/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white"
            >
              About XPENG
            </button>
            <button
              type="button"
              onClick={onOpenTestDrive}
              className="btn-sweep btn-sweep-gold border border-white/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white"
            >
              Create Your Own XPENG
            </button>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {EDITORIAL_STRIP.map((card) => (
            <button
              key={card.index}
              type="button"
              onClick={() => scrollTo(card.target)}
              className="tactile group relative flex-none w-[74vw] sm:w-[44vw] lg:w-auto snap-start text-left"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-[#141518]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 74vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              </div>
              <div className="mt-3.5 pr-2">
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white group-hover:text-[#b89b5e] transition-colors">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/55">{card.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
