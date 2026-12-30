"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X, Search, ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { XPENG_MODELS } from "@/data/xpengModels";

export function XpengLogo({ className = "h-5 w-auto" }) {
  return (
    <svg
      viewBox="0 0 180 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="XPENG"
    >
      <path
        d="M4 6L17.5 17L4 28H11.5L21 19.8L30.5 28H38L24.5 17L38 6H30.5L21 14.2L11.5 6H4Z"
        fill="currentColor"
      />
      <text
        x="52"
        y="24"
        fill="currentColor"
        fontFamily="var(--font-sans), sans-serif"
        fontSize="18"
        fontWeight="600"
        letterSpacing="0.34em"
      >
        XPENG
      </text>
    </svg>
  );
}

export default function Navbar({ onOpenTestDrive, onSelectModel }) {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen || !drawerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".drawer-item",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.035, duration: 0.35, ease: "power3.out" }
      );
    }, drawerRef);
    return () => ctx.revert();
  }, [menuOpen]);

  const navigateTo = (target, modelId) => {
    setMenuOpen(false);
    setSearchOpen(false);
    if (modelId && onSelectModel) onSelectModel(modelId);
    setTimeout(() => scrollTo(target), 80);
  };

  const filteredModels = XPENG_MODELS.filter(
    (m) =>
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.tagline.toLowerCase().includes(query.toLowerCase()) ||
      m.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-[#0c0d0f]/95 border-b border-white/10 py-3"
            : "bg-gradient-to-b from-black/75 via-black/30 to-transparent py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="btn-sweep btn-sweep-soft group flex items-center gap-2 border border-white/15 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/90 hover:text-white"
            >
              <Menu className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span>Menu</span>
            </button>
            <nav className="hidden lg:flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/75">
              {[
                { label: "Models", href: "#models" },
                { label: "Configurator", href: "#studio-3d" },
                { label: "Showrooms", href: "#showrooms" },
              ].map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => navigateTo(item.href)}
                  className="btn-sweep btn-sweep-soft px-3 py-2 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#hero")}
            className="tactile text-white hover:opacity-80"
            aria-label="XPENG Home"
          >
            <XpengLogo className="h-4 sm:h-5 w-auto" />
          </button>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenTestDrive}
              className="btn-sweep btn-sweep-white hidden sm:inline-flex items-center border border-white/30 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white"
            >
              Request Test Drive
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search models"
              className="btn-sweep btn-sweep-soft flex h-9 w-9 items-center justify-center border border-white/15 text-white/85 hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0c0d0f] p-5 sm:p-10 overflow-y-auto"
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-white/10 pb-4">
            <XpengLogo className="h-4 w-auto text-white" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="btn-sweep btn-sweep-white flex items-center gap-2 border border-white/25 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-white"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mx-auto my-6 sm:my-8 grid w-full max-w-[1440px] gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-1">
              <p className="drawer-item text-[11px] uppercase tracking-[0.28em] text-[#b89b5e] mb-3">
                Navigation
              </p>
              <nav className="flex flex-col">
                {[
                  { label: "Flagship Showcase", href: "#hero" },
                  { label: "Vehicle Models", href: "#models" },
                  { label: "3D Configurator", href: "#studio-3d" },
                  { label: "Craft & Ownership", href: "#intelligence" },
                  { label: "Beyond Roads", href: "#ecosystem" },
                  { label: "UAE Showrooms", href: "#showrooms" },
                ].map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    className="drawer-item btn-sweep btn-sweep-soft group flex items-center justify-between border-b border-white/10 px-2 py-3 text-left font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white/90 hover:text-[#b89b5e]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 opacity-40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </button>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="drawer-item text-[11px] uppercase tracking-[0.28em] text-white/50">
                The Electric Lineup
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {XPENG_MODELS.map((model) => (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => navigateTo("#studio-3d", model.id)}
                    className="drawer-item btn-sweep btn-sweep-soft group border border-white/10 bg-white/[0.02] p-4 text-left hover:border-[#b89b5e]/60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                        {model.code}
                      </span>
                      <span className="text-[11px] text-[#b89b5e]">{model.specs.range}</span>
                    </div>
                    <p className="mt-1 text-xs text-white/55">{model.tagline}</p>
                    <p className="mt-3 text-[11px] text-white/80 group-hover:text-white">
                      {model.priceUae} →
                    </p>
                  </button>
                ))}
              </div>
              <div className="drawer-item pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenTestDrive();
                  }}
                  className="btn-sweep btn-sweep-white w-full bg-[#b89b5e] px-6 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-black"
                >
                  Request Private Test Drive
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-white/45">
            <span>Dubai Sheikh Zayed Road • Abu Dhabi Corniche • Sharjah Aljada</span>
            <span>800V Electric Grand Touring</span>
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-start justify-center bg-black/80 px-4 pt-20 sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl border border-white/15 bg-[#121316] p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <Search className="h-4 w-4 text-[#b89b5e]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search XPENG X9, P7+, G9, G6..."
                className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="btn-sweep btn-sweep-soft p-1.5 text-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {filteredModels.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => navigateTo("#models", m.id)}
                  className="btn-sweep btn-sweep-soft flex w-full items-center justify-between border border-white/5 bg-white/[0.02] px-4 py-3 text-left hover:border-[#b89b5e]/50"
                >
                  <div>
                    <p className="font-display text-lg font-bold uppercase text-white">
                      {m.name}
                    </p>
                    <p className="text-xs text-white/55">{m.tagline}</p>
                  </div>
                  <span className="text-xs text-[#b89b5e]">{m.specs.range}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
