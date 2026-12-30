"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext({
  lenis: null,
  scrollTo: () => {},
  lockScroll: () => {},
  unlockScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const lockCountRef = useRef(0);
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Global delegated mobile tap sweep so every .btn-sweep animates fluidly L->R on click
    const onPointerDown = (e) => {
      if (e.pointerType === "mouse") return;
      const btn = e.target.closest?.(".btn-sweep");
      if (!btn) return;
      btn.classList.remove("touch-sweep");
      // Force reflow so rapid repeat taps replay the left-to-right flow
      void btn.offsetWidth;
      btn.classList.add("touch-sweep");
      const timer = setTimeout(() => {
        btn.classList.remove("touch-sweep");
      }, 520);
      btn.dataset.sweepTimer = String(timer);
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });

    if (prefersReduced) {
      return () => {
        document.removeEventListener("pointerdown", onPointerDown);
      };
    }

    // Native 120Hz touch inertia on mobile; smooth Lenis wheel on desktop
    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
      infinite: false,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once web fonts finish settling
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    if (lockCountRef.current === 1) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }
  }, []);

  const unlockScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      lenisRef.current?.start();
    }
  }, []);

  const scrollTo = useCallback((target, options = {}) => {
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(target, {
        offset: -32,
        duration: 0.95,
        ...options,
      });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{ lenis: lenisInstance, scrollTo, lockScroll, unlockScroll }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
