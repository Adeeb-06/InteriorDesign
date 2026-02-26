"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen bg-warm-white flex flex-col lg:grid lg:grid-cols-2 overflow-hidden font-sans">
      {/* ── LEFT: text content ── */}
      <div className="flex flex-col justify-center px-5 sm:px-8 lg:px-16 lg:pl-20 pt-28 pb-10 lg:py-20 relative z-10 min-h-[75vh] lg:min-h-0">
        {/* Tag */}
        <div
          className={`flex items-center gap-4 mb-8 lg:mb-14 ${loaded ? "animate-reveal opacity-0" : "opacity-0"}`}
          style={{ animationDelay: "0.1s" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-dot-pulse shrink-0" />
          <span className="text-[10px] tracking-[0.3em] uppercase text-charcoal/45 font-normal font-sans">
            Interior Design Studio
          </span>
        </div>

        {/* Headline */}
        <h1
          className={`font-serif font-light leading-[1.05] text-charcoal mb-6 lg:mb-8 tracking-[-0.01em] ${loaded ? "animate-reveal opacity-0" : "opacity-0"}`}
          style={{
            fontSize: "clamp(44px, 8vw, 78px)",
            animationDelay: "0.25s",
          }}
        >
          Living spaces
          <br />
          <em className="italic font-light">thoughtfully</em>
          <br />
          composed.
        </h1>

        {/* Gold divider */}
        <div
          className={`w-12 h-px bg-gold mb-6 lg:mb-8 origin-left ${loaded ? "animate-line-grow scale-x-0" : "scale-x-0"}`}
          style={{ animationDelay: "0.6s" }}
        />

        {/* Description */}
        <p
          className={`text-[14px] lg:text-[15px] leading-[1.9] text-charcoal/50 font-light max-w-[340px] mb-8 lg:mb-14 font-sans ${loaded ? "animate-reveal opacity-0" : "opacity-0"}`}
          style={{ animationDelay: "0.5s" }}
        >
          We design interiors that are quiet, considered, and entirely yours —
          where every detail earns its place.
        </p>

        {/* Stats — inline on mobile, absolute on desktop */}
        <div
          className={`flex gap-8 mt-5 sm:gap-12 lg:absolute lg:bottom-14 lg:left-20 ${loaded ? "animate-reveal opacity-0" : "opacity-0"}`}
          style={{ animationDelay: "0.85s" }}
        >
          {[
            { n: "340+", l: "Projects" },
            { n: "10 yrs", l: "Experience" },
            { n: "98%", l: "Satisfaction" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-serif text-[20px] lg:text-[22px] font-light text-charcoal leading-none mb-1">
                {s.n}
              </div>
              <div className="text-[9px] tracking-[0.22em] uppercase text-charcoal/35 font-sans">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT: illustrated panel (hidden on mobile) ── */}
      <div
        className={`hidden lg:block relative overflow-hidden ${loaded ? "animate-img-reveal [clip-path:inset(0_100%_0_0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#e8e0d4] via-[#d4c9b8] to-[#c2b49a]" />

        <svg
          className="absolute inset-0 w-full h-full opacity-[0.13]"
          viewBox="0 0 600 700"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="0"
            y1="520"
            x2="600"
            y2="520"
            stroke="#7a6a55"
            strokeWidth="1"
          />
          <line
            x1="60"
            y1="0"
            x2="60"
            y2="700"
            stroke="#7a6a55"
            strokeWidth="1"
          />
          <rect x="100" y="430" width="280" height="80" rx="4" fill="#7a6a55" />
          <rect x="100" y="400" width="280" height="36" rx="4" fill="#7a6a55" />
          <rect x="100" y="400" width="28" height="110" rx="4" fill="#7a6a55" />
          <rect x="352" y="400" width="28" height="110" rx="4" fill="#7a6a55" />
          <rect x="160" y="520" width="160" height="48" rx="2" fill="#7a6a55" />
          <line
            x1="450"
            y1="200"
            x2="450"
            y2="520"
            stroke="#7a6a55"
            strokeWidth="2"
          />
          <ellipse cx="450" cy="195" rx="28" ry="12" fill="#7a6a55" />
          <rect
            x="300"
            y="80"
            width="200"
            height="260"
            rx="2"
            stroke="#7a6a55"
            strokeWidth="1.5"
            fill="none"
          />
          <line
            x1="400"
            y1="80"
            x2="400"
            y2="340"
            stroke="#7a6a55"
            strokeWidth="1"
          />
          <line
            x1="300"
            y1="210"
            x2="500"
            y2="210"
            stroke="#7a6a55"
            strokeWidth="1"
          />
          <line
            x1="530"
            y1="400"
            x2="530"
            y2="520"
            stroke="#7a6a55"
            strokeWidth="2"
          />
          <circle cx="530" cy="385" r="22" fill="#7a6a55" />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-r from-warm-white/[0.08] to-transparent" />

        <div
          className={`absolute bottom-14 right-12 ${loaded ? "animate-reveal opacity-0" : "opacity-0"}`}
          style={{ animationDelay: "1.1s" }}
        >
          <div className="bg-[rgba(247,245,242,0.88)] backdrop-blur-md px-6 py-5 border-l-2 border-gold">
            <div className="text-[9px] tracking-[0.28em] uppercase text-charcoal/40 mb-1.5 font-sans">
              Featured Project
            </div>
            <div className="font-serif text-base font-light text-charcoal">
              The Ashe Residence
            </div>
            <div className="text-[11px] text-charcoal/40 mt-0.5 font-light font-sans">
              Minimal · 2024
            </div>
          </div>
        </div>

        <div className="absolute top-12 right-12 font-serif text-[11px] tracking-[0.2em] text-charcoal/25 font-light">
          Est. 2014
        </div>
      </div>

      {/* Separator (desktop only) */}
      <div className="hidden lg:block absolute left-1/2 top-[10%] bottom-[10%] w-px bg-gradient-to-b from-transparent via-charcoal/[0.08] to-transparent z-20" />

      {/* Scroll indicator */}
      <div
        className={`hidden lg:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 z-20 ${loaded ? "animate-reveal opacity-0" : "opacity-0"}`}
        style={{ animationDelay: "1.3s" }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent animate-dot-pulse" />
      </div>
    </section>
  );
}
