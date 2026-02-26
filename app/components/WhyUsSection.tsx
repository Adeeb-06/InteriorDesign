"use client";

import { useEffect, useRef, useState } from "react";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
}

function StatItem({ value, suffix, label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          let start = 0;
          const step = Math.ceil(value / (2000 / 16));
          const timer = setInterval(() => {
            start += step;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else setCount(start);
          }, 16);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <div
        className="font-serif font-light text-charcoal leading-none mb-2"
        style={{ fontSize: "clamp(40px, 6vw, 76px)" }}
      >
        {count}
        <span className="text-gold" style={{ fontSize: "0.55em" }}>
          {suffix}
        </span>
      </div>
      <div className="w-8 h-px bg-sand mx-auto my-3" />
      <p className="font-sans text-[10px] sm:text-[11px] font-normal tracking-[0.18em] uppercase text-stone">
        {label}
      </p>
    </div>
  );
}

const stats = [
  { value: 10, suffix: "+", label: "Years" },
  { value: 340, suffix: "+", label: "Projects" },
  { value: 98, suffix: "%", label: "Satisfaction" },
  { value: 24, suffix: "", label: "Awards" },
];
const reasons = [
  {
    icon: "◈",
    title: "Bespoke Design",
    text: "Every space designed from scratch — zero templates, pure creativity.",
  },
  {
    icon: "◈",
    title: "On-time Delivery",
    text: "We respect your time. Our proven process ensures on-schedule delivery.",
  },
  {
    icon: "◈",
    title: "Premium Materials",
    text: "We source only the finest materials from trusted craftspeople.",
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12 lg:mb-20">
          <p className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase text-gold">
            Why Choose Us
          </p>
          <div className="w-10 h-px bg-gold mx-auto mt-4 mb-6" />
          <h2
            className="font-serif font-light leading-[1.15] text-charcoal"
            style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
          >
            Numbers That Speak
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 bg-cream p-8 sm:p-12 lg:p-16 mb-12 lg:mb-24">
          {stats.map((s) => (
            <StatItem key={s.label} {...s} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="p-7 sm:p-10 border border-taupe hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-xl text-gold mb-4">{r.icon}</div>
              <h3 className="font-serif text-[20px] font-normal text-charcoal mb-3">
                {r.title}
              </h3>
              <p className="font-sans text-[13px] font-light leading-[1.75] text-stone">
                {r.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
