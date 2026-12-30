"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fluid GPU-composited writing reveal:
 * - mode="chars": delicate letter-by-letter writing for short eyebrows & display titles
 * - mode="words": smooth left-to-right masked ink-reveal per word for multi-word headlines
 * Uses GSAP over static spans (zero React state re-renders, zero layout shift).
 */
export default function WritingText({
  text,
  as: Tag = "span",
  mode = "words",
  trigger = "scroll",
  delay = 0,
  stagger,
  className = "",
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const targets = el.querySelectorAll(".wt-unit");
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      const animProps =
        mode === "chars"
          ? {
              from: { opacity: 0, y: 6, clipPath: "inset(0 100% 0 0)" },
              to: {
                opacity: 1,
                y: 0,
                clipPath: "inset(0 0% 0 0)",
                duration: 0.42,
                stagger: stagger ?? 0.022,
                delay,
                ease: "power2.out",
                clearProps: "transform,clipPath",
              },
            }
          : {
              from: { opacity: 0, y: 10, clipPath: "inset(0 100% 0 0)" },
              to: {
                opacity: 1,
                y: 0,
                clipPath: "inset(0 0% 0 0)",
                duration: 0.65,
                stagger: stagger ?? 0.07,
                delay,
                ease: "power3.out",
                clearProps: "transform,clipPath",
              },
            };

      if (trigger === "scroll") {
        animProps.to.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          once: true,
        };
      }

      gsap.fromTo(targets, animProps.from, animProps.to);
    }, rootRef);

    return () => ctx.revert();
  }, [text, mode, trigger, delay, stagger]);

  if (mode === "chars") {
    const words = String(text).split(" ");
    return (
      <Tag ref={rootRef} className={className} aria-label={text}>
        <span aria-hidden="true">
          {words.map((word, wIdx) => (
            <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
              {word.split("").map((char, cIdx) => (
                <span
                  key={`${cIdx}-${char}`}
                  className="wt-unit inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
              {wIdx < words.length - 1 && "\u00A0"}
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  const words = String(text).split(" ");
  return (
    <Tag ref={rootRef} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block">
            <span className="wt-unit inline-block will-change-transform">{word}</span>
            {idx < words.length - 1 && "\u00A0"}
          </span>
        ))}
      </span>
    </Tag>
  );
}
