"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fluid GPU-composited writing reveal:
 * - mode="chars": delicate letter-by-letter writing for short eyebrows & display titles
 * - mode="words": smooth left-to-right masked ink-reveal per word for multi-word headlines
 * Zero React re-renders and zero permanent will-change GPU layer bloat.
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
                duration: 0.4,
                stagger: stagger ?? 0.02,
                delay,
                ease: "power2.out",
                clearProps: "transform,clipPath,opacity",
              },
            }
          : {
              from: { opacity: 0, y: 10, clipPath: "inset(0 100% 0 0)" },
              to: {
                opacity: 1,
                y: 0,
                clipPath: "inset(0 0% 0 0)",
                duration: 0.6,
                stagger: stagger ?? 0.065,
                delay,
                ease: "power3.out",
                clearProps: "transform,clipPath,opacity",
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
                <span key={`${cIdx}-${char}`} className="wt-unit inline-block">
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
            <span className="wt-unit inline-block">{word}</span>
            {idx < words.length - 1 && "\u00A0"}
          </span>
        ))}
      </span>
    </Tag>
  );
}
