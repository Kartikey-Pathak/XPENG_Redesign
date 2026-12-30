"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import WritingText from "./WritingText";

export default function GlassmorphicShowcase({ onOpenTestDrive }) {
  const { scrollTo } = useSmoothScroll();
  const [batteryPct, setBatteryPct] = useState(87);
  const [climateTemp, setClimateTemp] = useState(21);

  return (
    <section id="intelligence" className="perf-section relative bg-[#0c0d0f]">
      {/* Band 1: Cockpit Craftsmanship */}
      <div className="relative min-h-[460px] sm:min-h-[640px] w-full overflow-hidden border-t border-white/10 flex items-center">
        <Image
          src="/images/editorial/p7plus-macro-cockpit.jpg"
          alt="XPENG Minimalist Nappa Cockpit"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-black/50" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-12 sm:py-16 sm:px-8">
          <div className="editorial-glass max-w-lg p-6 sm:p-10">
            <WritingText
              as="p"
              mode="chars"
              trigger="scroll"
              stagger={0.02}
              text="Explore Craftsmanship"
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]"
            />
            <WritingText
              as="h2"
              mode="words"
              trigger="scroll"
              delay={0.06}
              text="BESPOKE CABIN ARCHITECTURE"
              className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white"
            />
            <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-white/75">
              Supple Nappa leather, brushed anodized aluminum, acoustic laminated glazing, and
              concert-hall surround sound create a sanctuary of effortless stillness.
            </p>
            <button
              type="button"
              onClick={() => scrollTo("#studio-3d")}
              className="btn-sweep btn-sweep-white mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2.5 border border-white/30 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
            >
              <span>Configure In 3D</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Band 2: Tailored For The Emirates */}
      <div className="relative min-h-[460px] sm:min-h-[600px] w-full overflow-hidden border-t border-white/10 flex items-center justify-center">
        <Image
          src="/images/editorial/x9-desert-hero.jpg"
          alt="XPENG X9 Overlooking Dubai Skyline"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 mx-auto max-w-xl px-4 text-center">
          <div className="editorial-glass p-6 sm:p-12">
            <WritingText
              as="p"
              mode="chars"
              trigger="scroll"
              stagger={0.02}
              text="Tailored For The Emirates"
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]"
            />
            <WritingText
              as="h2"
              mode="words"
              trigger="scroll"
              delay={0.06}
              text="Configure Your Perfect XPENG"
              className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white"
            />
            <p className="mt-3 sm:mt-4 text-sm text-white/75 leading-relaxed">
              Calibrated for Gulf climates with 800V thermal management and 12-minute rapid
              charging across Dubai and Abu Dhabi.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => scrollTo("#studio-3d")}
                className="btn-sweep btn-sweep-gold inline-flex items-center justify-center gap-2 bg-white px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-black"
              >
                Create Your Own
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenTestDrive}
                className="btn-sweep btn-sweep-white inline-flex items-center justify-center gap-2 border border-white/30 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
              >
                Private Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Band 3: Connected Ownership */}
      <div className="relative w-full border-t border-white/10 bg-[#111215] py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 sm:gap-12 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[330px] rounded-[34px] border border-white/15 bg-[#0c0d10] p-5 shadow-2xl">
              <div className="mx-auto mb-4 h-1 w-14 rounded-full bg-white/20" />
              <div className="flex items-center justify-between text-[11px]">
                <span className="uppercase tracking-[0.2em] text-[#b89b5e]">XPENG App</span>
                <span className="text-white/45">Dubai</span>
              </div>
              <div className="mt-4 relative h-36 w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src="/images/official/g9-front.webp"
                  alt="XPENG G9 Connected Ownership"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-display text-lg font-bold uppercase text-white">
                  XPENG G9 AWD
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setBatteryPct((b) => (b >= 100 ? 75 : b + 5))}
                  className="btn-sweep btn-sweep-soft rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-left"
                >
                  <p className="text-[10px] uppercase tracking-wider text-white/45">Charge</p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">{batteryPct}%</p>
                  <p className="text-[11px] text-white/55">{Math.round(batteryPct * 5.7)} km</p>
                </button>

                <button
                  type="button"
                  onClick={() => setClimateTemp((t) => (t <= 18 ? 22 : t - 1))}
                  className="btn-sweep btn-sweep-soft rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-left"
                >
                  <p className="text-[10px] uppercase tracking-wider text-white/45">Cabin</p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    {climateTemp}°C
                  </p>
                  <p className="text-[11px] text-white/55">Pre-Cooling</p>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <WritingText
              as="p"
              mode="chars"
              trigger="scroll"
              stagger={0.025}
              text="Ownership"
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]"
            />
            <WritingText
              as="h2"
              mode="words"
              trigger="scroll"
              delay={0.06}
              text="CONNECTED ACROSS EVERY EMIRATE"
              className="font-display text-3xl sm:text-6xl font-bold uppercase tracking-tight text-white"
            />
            <p className="mx-auto lg:mx-0 max-w-xl text-sm sm:text-base leading-relaxed text-white/65">
              Pre-cool your cabin before stepping outside, monitor charging progress remotely, and
              receive effortless software refinements overnight.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenTestDrive}
                className="btn-sweep btn-sweep-white inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-white/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
              >
                Explore Ownership
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
