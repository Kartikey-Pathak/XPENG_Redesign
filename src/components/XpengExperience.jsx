"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import SmoothScrollProvider, { useSmoothScroll } from "./SmoothScrollProvider";
import Preloader from "./Preloader";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ModelsCarousel from "./ModelsCarousel";
import ManifestoAndStrip from "./ManifestoAndStrip";
import GlassmorphicShowcase from "./GlassmorphicShowcase";
import EcosystemSlices from "./EcosystemSlices";
import { DiagonalShowrooms, Footer, TestDriveModal } from "./ConciergeAndFooter";
import MobileQuickDock from "./MobileQuickDock";

const ThreeDConfigurator = dynamic(() => import("./ThreeDConfigurator"), {
  ssr: false,
  loading: () => (
    <section
      id="studio-3d"
      className="bg-[#0c0d0f] py-16 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="border-b border-white/10 pb-6 sm:pb-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]">
            Bespoke 3D Studio
          </p>
          <h2 className="mt-1.5 font-display text-3xl sm:text-6xl font-bold uppercase tracking-tight text-white">
            CONFIGURE YOUR <span className="text-white/40">X9</span>
          </h2>
        </div>
        <div className="mt-6 sm:mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:order-2 h-[300px] sm:h-[480px] lg:h-[580px] border border-white/12 bg-[#0b0c0f] flex flex-col items-center justify-center">
            <div className="h-[1px] w-36 overflow-hidden bg-white/10">
              <div className="studio-loader-bar h-full w-1/2 bg-[#b89b5e]" />
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-white/50">
              Preparing 3D Studio
            </p>
          </div>
          <div className="lg:col-span-4 lg:order-1 h-[300px] lg:h-[580px] border border-white/10 bg-white/[0.02]" />
        </div>
      </div>
    </section>
  ),
});

function XpengContent() {
  const { scrollTo } = useSmoothScroll();
  const [selectedModelId, setSelectedModelId] = useState("x9");
  const [testDriveOpen, setTestDriveOpen] = useState(false);

  return (
    <>
      <Preloader />
      <Navbar
        onOpenTestDrive={() => setTestDriveOpen(true)}
        onSelectModel={(id) => setSelectedModelId(id)}
      />

      <main className="relative w-full">
        <HeroSection
          onSelectModel={(id) => setSelectedModelId(id)}
          onOpenTestDrive={() => setTestDriveOpen(true)}
        />

        <ModelsCarousel
          selectedModelId={selectedModelId}
          onSelectModel={(id) => setSelectedModelId(id)}
          onOpenTestDrive={() => setTestDriveOpen(true)}
        />

        <ThreeDConfigurator
          selectedModelId={selectedModelId}
          onSelectModel={(id) => setSelectedModelId(id)}
          onOpenTestDrive={() => setTestDriveOpen(true)}
        />

        <ManifestoAndStrip onOpenTestDrive={() => setTestDriveOpen(true)} />

        <GlassmorphicShowcase onOpenTestDrive={() => setTestDriveOpen(true)} />

        <EcosystemSlices onSelectModel={(id) => setSelectedModelId(id)} />

        <DiagonalShowrooms onOpenTestDrive={() => setTestDriveOpen(true)} />
      </main>

      <Footer onScrollTo={(target) => scrollTo(target)} />
      <MobileQuickDock onOpenTestDrive={() => setTestDriveOpen(true)} />

      <TestDriveModal
        isOpen={testDriveOpen}
        onClose={() => setTestDriveOpen(false)}
        initialModelId={selectedModelId}
      />
    </>
  );
}

export default function XpengExperience() {
  return (
    <SmoothScrollProvider>
      <XpengContent />
    </SmoothScrollProvider>
  );
}
