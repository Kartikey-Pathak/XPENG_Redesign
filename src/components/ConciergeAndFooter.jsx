"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin, X } from "lucide-react";
import { UAE_SHOWROOMS, XPENG_MODELS } from "@/data/xpengModels";
import { XpengLogo } from "./Navbar";
import { useSmoothScroll } from "./SmoothScrollProvider";
import WritingText from "./WritingText";

export function DiagonalShowrooms({ onOpenTestDrive }) {
  const [selectedShowroom, setSelectedShowroom] = useState(UAE_SHOWROOMS[0]);

  return (
    <section
      id="showrooms"
      className="perf-section relative bg-[#0c0d0f] border-t border-white/10 overflow-hidden"
    >
      <div className="relative grid lg:grid-cols-2 min-h-[500px]">
        {/* Left Pane */}
        <div className="group relative min-h-[320px] sm:min-h-[440px] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/15">
          <Image
            src="/images/editorial/g6-gallery.jpg"
            alt="XPENG Flagship Showroom Dubai"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-12">
            <div>
              <WritingText
                as="span"
                mode="chars"
                trigger="scroll"
                stagger={0.02}
                text="Private Appointments"
                className="block text-[10px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]"
              />
              <WritingText
                as="h2"
                mode="words"
                trigger="scroll"
                delay={0.05}
                text="RESERVE A TEST DRIVE"
                className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white"
              />
            </div>

            <div className="max-w-md space-y-4 sm:space-y-5 mt-8">
              <p className="text-sm text-white/75 leading-relaxed">
                Experience silent 800V performance in person at our Sheikh Zayed Road or Abu Dhabi
                Corniche lounges.
              </p>
              <button
                type="button"
                onClick={onOpenTestDrive}
                className="btn-sweep btn-sweep-gold inline-flex w-full sm:w-auto items-center justify-between sm:justify-start bg-white text-black"
              >
                <span className="px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em]">
                  Book Test Drive
                </span>
                <span className="border-l border-black/15 px-4 py-3.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Pane */}
        <div className="group relative min-h-[340px] sm:min-h-[440px] overflow-hidden bg-[#101115]">
          <Image
            src="/images/official/p7plus-hero.webp"
            alt="XPENG UAE Showrooms"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0f] via-[#0c0d0f]/75 to-[#0c0d0f]/55" />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-12">
            <div>
              <WritingText
                as="span"
                mode="chars"
                trigger="scroll"
                stagger={0.02}
                text="UAE Lounges"
                className="block text-[10px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]"
              />
              <WritingText
                as="h2"
                mode="words"
                trigger="scroll"
                delay={0.05}
                text="FIND YOUR SHOWROOM"
                className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white"
              />

              <div className="mt-5 flex flex-wrap gap-2">
                {UAE_SHOWROOMS.map((hub) => {
                  const active = selectedShowroom.emirate === hub.emirate;
                  return (
                    <button
                      key={hub.emirate}
                      type="button"
                      onClick={() => setSelectedShowroom(hub)}
                      className={`btn-sweep ${
                        active
                          ? "btn-sweep-white border-[#b89b5e] bg-[#b89b5e] text-black font-semibold"
                          : "btn-sweep-gold border-white/20 bg-black/40 text-white/80"
                      } px-4 py-2 text-[11px] uppercase tracking-[0.2em] border`}
                    >
                      {hub.emirate}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="editorial-glass mt-6 p-5 sm:p-6">
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                {selectedShowroom.name}
              </h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/75">
                <MapPin className="h-3.5 w-3.5 text-[#b89b5e] shrink-0" />
                {selectedShowroom.address}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-white/60">
                <span>{selectedShowroom.hours}</span>
                <span className="text-[#b89b5e]">{selectedShowroom.chargers}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestDriveModal({ isOpen, onClose, initialModelId }) {
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const [modelId, setModelId] = useState(initialModelId || "p7-plus");
  const [emirate, setEmirate] = useState("Dubai");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    return () => unlockScroll();
  }, [isOpen, lockScroll, unlockScroll]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 overscroll-contain"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-xl border border-white/15 bg-[#101115] p-6 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto overscroll-contain"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="btn-sweep btn-sweep-white absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]">
              XPENG UAE Concierge
            </p>
            <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
              HOW CAN WE HELP YOU?
            </h3>
            <p className="mt-2 text-xs text-white/60">
              Schedule a private test drive or request bespoke UAE specification details.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-1.5">
                  Select Model
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {XPENG_MODELS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModelId(m.id)}
                      className={`btn-sweep ${
                        modelId === m.id
                          ? "btn-sweep-white border-[#b89b5e] bg-[#b89b5e] text-black font-semibold"
                          : "btn-sweep-gold border-white/15 bg-white/[0.02] text-white/75"
                      } py-2.5 text-xs uppercase border`}
                    >
                      {m.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#b89b5e] focus:outline-none"
                />
                <select
                  value={emirate}
                  onChange={(e) => setEmirate(e.target.value)}
                  className="w-full border border-white/15 bg-[#121418] px-4 py-3 text-sm text-white focus:border-[#b89b5e] focus:outline-none"
                >
                  <option value="Dubai">Dubai — Sheikh Zayed Rd</option>
                  <option value="Abu Dhabi">Abu Dhabi — Corniche</option>
                  <option value="Sharjah">Sharjah — Aljada</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#b89b5e] focus:outline-none"
                />
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="UAE Phone (+971) *"
                  className="w-full border border-white/15 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#b89b5e] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-sweep btn-sweep-white w-full flex items-center justify-center gap-2 bg-[#b89b5e] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-black"
              >
                Confirm Appointment
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-11 w-11 text-[#b89b5e]" />
            <h3 className="font-display text-3xl font-bold uppercase text-white">
              Request Received
            </h3>
            <p className="mx-auto max-w-sm text-sm text-white/70">
              Thank you, {name || "Guest"}. Our {emirate} XPENG specialist will contact you shortly
              to confirm your private {modelId.toUpperCase()} appointment.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="btn-sweep btn-sweep-white border border-white/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Return to Showcase
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function Footer({ onScrollTo }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="perf-section bg-[#090a0c] border-t border-white/10 pt-14 pb-28 sm:pb-14 text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <XpengLogo className="h-4 w-auto text-white mb-4" />
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
              SUBSCRIBE TO OUR NEWSLETTER
            </h3>
            <p className="mt-1 text-xs text-white/50">
              Receive UAE launch previews, private showroom invitations, and brand updates.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 border border-white/15 bg-white/[0.02] px-5 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-[#b89b5e] focus:outline-none"
              />
              <button
                type="submit"
                className="btn-sweep btn-sweep-gold bg-white px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-black"
              >
                {subscribed ? "Subscribed" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4 lg:grid-cols-5 text-xs">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 mb-4">Models</p>
            <ul className="space-y-2.5 text-white/75">
              {XPENG_MODELS.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => onScrollTo("#models")}
                    className="btn-sweep btn-sweep-soft px-1.5 py-0.5 hover:text-[#b89b5e]"
                  >
                    {m.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 mb-4">
              Experience
            </p>
            <ul className="space-y-2.5 text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo("#studio-3d")}
                  className="btn-sweep btn-sweep-soft px-1.5 py-0.5 hover:text-[#b89b5e]"
                >
                  3D Configurator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo("#intelligence")}
                  className="btn-sweep btn-sweep-soft px-1.5 py-0.5 hover:text-[#b89b5e]"
                >
                  Craftsmanship
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo("#ecosystem")}
                  className="btn-sweep btn-sweep-soft px-1.5 py-0.5 hover:text-[#b89b5e]"
                >
                  XPENG AeroHT
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 mb-4">
              UAE Network
            </p>
            <ul className="space-y-2.5 text-white/75">
              <li>Dubai — Sheikh Zayed Rd</li>
              <li>Abu Dhabi — Corniche</li>
              <li>Sharjah — Aljada</li>
              <li>After-Sales Concierge</li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 mb-4">Corporate</p>
            <ul className="space-y-2.5 text-white/75">
              <li>About XPENG</li>
              <li>Sustainability</li>
              <li>Investor Relations</li>
              <li>Careers</li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45 mb-4">
              Warranty
            </p>
            <div className="border border-white/15 bg-white/[0.02] p-3.5 text-[11px] leading-relaxed text-white/60">
              8-Year Battery Coverage • 800V Fast-Charge Ready • UAE Certified
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-white/40">
          <p>© 2026 XPENG UAE. All rights reserved.</p>
          <div className="flex gap-5">
            <span>Privacy Policy</span>
            <span>Cookie Settings</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
