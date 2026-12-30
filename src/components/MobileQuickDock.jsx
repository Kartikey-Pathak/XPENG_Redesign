"use client";

import { Box, Calendar, CarFront } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";

export default function MobileQuickDock({ onOpenTestDrive }) {
  const { scrollTo } = useSmoothScroll();

  return (
    <div className="fixed bottom-[max(0.85rem,env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 sm:hidden w-[calc(100%-1.5rem)] max-w-sm">
      <div className="flex items-center justify-between gap-1 rounded-full border border-white/15 bg-[#101115]/95 p-1.5 shadow-2xl">
        <button
          type="button"
          onClick={() => scrollTo("#models")}
          className="btn-sweep btn-sweep-soft flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85"
        >
          <CarFront className="h-3.5 w-3.5 text-white/70" />
          Models
        </button>

        <button
          type="button"
          onClick={() => scrollTo("#studio-3d")}
          className="btn-sweep btn-sweep-soft flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/10 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white"
        >
          <Box className="h-3.5 w-3.5 text-[#b89b5e]" />
          3D View
        </button>

        <button
          type="button"
          onClick={onOpenTestDrive}
          className="btn-sweep btn-sweep-white flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#b89b5e] py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-black"
        >
          <Calendar className="h-3.5 w-3.5" />
          Drive
        </button>
      </div>
    </div>
  );
}
