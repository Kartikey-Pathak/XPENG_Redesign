"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { XpengLogo } from "./Navbar";
import { useSmoothScroll } from "./SmoothScrollProvider";

export default function Preloader() {
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const [done, setDone] = useState(false);
  const [percent, setPercent] = useState(0);

  const curtainRef = useRef(null);
  const innerRef = useRef(null);
  const barRef = useRef(null);
  const progressObj = useRef({ value: 0 });
  const finishedRef = useRef(false);

  useEffect(() => {
    lockScroll();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPercent(100);
      const t = setTimeout(() => {
        unlockScroll();
        setDone(true);
      }, 200);
      return () => {
        clearTimeout(t);
        unlockScroll();
      };
    }

    const animateTo = (target, duration = 0.55) => {
      gsap.to(progressObj.current, {
        value: Math.max(progressObj.current.value, target),
        duration,
        ease: "power2.out",
        onUpdate: () => {
          const rounded = Math.round(progressObj.current.value);
          setPercent(rounded);
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${progressObj.current.value / 100})`;
          }
        },
      });
    };

    const completePreloader = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      gsap.to(progressObj.current, {
        value: 100,
        duration: 0.45,
        ease: "power2.out",
        onUpdate: () => {
          setPercent(Math.round(progressObj.current.value));
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${progressObj.current.value / 100})`;
          }
        },
        onComplete: () => {
          const tl = gsap.timeline({
            delay: 0.14,
            onComplete: () => {
              unlockScroll();
              setDone(true);
            },
          });

          if (innerRef.current) {
            tl.to(innerRef.current, {
              y: -14,
              opacity: 0,
              duration: 0.36,
              ease: "power2.in",
            });
          }

          if (curtainRef.current) {
            tl.to(
              curtainRef.current,
              {
                yPercent: -100,
                duration: 0.72,
                ease: "power4.inOut",
              },
              "-=0.12"
            );
          }
        },
      });
    };

    // Initial entrance progress
    animateTo(28, 0.45);

    let fontsReady = false;
    let pageReady = document.readyState === "complete";
    let mediaReady = false;

    const checkAllReady = () => {
      if (fontsReady && pageReady && mediaReady) {
        completePreloader();
      } else if (fontsReady && pageReady) {
        animateTo(84, 0.5);
      } else if (fontsReady || pageReady) {
        animateTo(62, 0.5);
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
        checkAllReady();
      });
    } else {
      fontsReady = true;
    }

    const onWindowLoad = () => {
      pageReady = true;
      checkAllReady();
    };

    if (!pageReady) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    // Track Hero flagship video first frame readiness if present
    const heroVideo = document.querySelector("#hero video");
    const onVideoReady = () => {
      mediaReady = true;
      checkAllReady();
    };

    if (!heroVideo || heroVideo.readyState >= 2) {
      mediaReady = true;
    } else {
      heroVideo.addEventListener("loadeddata", onVideoReady, { once: true });
      heroVideo.addEventListener("canplay", onVideoReady, { once: true });
    }

    checkAllReady();

    // Safety cap so slow mobile connections never stall behind the preloader
    const safetyTimer = setTimeout(() => {
      completePreloader();
    }, 2400);

    return () => {
      clearTimeout(safetyTimer);
      window.removeEventListener("load", onWindowLoad);
      if (heroVideo) {
        heroVideo.removeEventListener("loadeddata", onVideoReady);
        heroVideo.removeEventListener("canplay", onVideoReady);
      }
      gsap.killTweensOf(progressObj.current);
      unlockScroll();
    };
  }, [lockScroll, unlockScroll]);

  if (done) return null;

  return (
    <div
      ref={curtainRef}
      aria-label="Loading XPENG UAE Showcase"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0c0d0f] px-5 py-6 sm:px-10 sm:py-9 text-white select-none"
    >
      {/* Top Architectural Row */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-white/55">
        <span>XPENG UAE</span>
        <span className="tabular-nums text-[#b89b5e]">
          {String(percent).padStart(2, "0")}%
        </span>
      </div>

      {/* Center Luxury Crest & Hairline Progress */}
      <div ref={innerRef} className="mx-auto flex w-full max-w-sm flex-col items-center text-center">
        <XpengLogo className="h-5 sm:h-6 w-auto text-white" />
        <p className="mt-4 text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-white/55">
          Pure Electric Grand Touring
        </p>

        <div className="mt-7 h-[1px] w-full overflow-hidden bg-white/12">
          <div
            ref={barRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full w-full origin-left bg-[#b89b5e]"
          />
        </div>
      </div>

      {/* Bottom Showroom Row */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between text-[10px] uppercase tracking-[0.24em] text-white/35">
        <span>Dubai • Abu Dhabi • Sharjah</span>
        <span>800V Architecture</span>
      </div>
    </div>
  );
}
