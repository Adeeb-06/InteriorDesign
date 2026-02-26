"use client";

import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
  open: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, index, open, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-taupe">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-6 py-7 text-left group cursor-pointer bg-transparent border-0"
      >
        <div className="flex items-start gap-5">
          <span className="font-serif text-[13px] font-light text-gold shrink-0 mt-0.5">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`font-serif font-normal leading-[1.3] transition-colors duration-300 group-hover:text-gold ${
              open ? "text-gold" : "text-charcoal"
            }`}
            style={{ fontSize: "clamp(17px, 2vw, 22px)" }}
          >
            {question}
          </span>
        </div>

        {/* Plus / Minus icon */}
        <div
          className={`shrink-0 mt-1 w-6 h-6 border border-current flex items-center justify-center transition-all duration-300 ${
            open ? "border-gold text-gold rotate-45" : "border-stone text-stone"
          }`}
        >
          <span className="text-[18px] leading-none font-light">+</span>
        </div>
      </button>

      {/* Answer */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-96 pb-8" : "max-h-0"
        }`}
      >
        <p className="font-sans text-[14px] font-light leading-[1.9] text-stone pl-[52px] max-w-2xl">
          {answer}
        </p>
      </div>
    </div>
  );
}

const faqs = [
  {
    question: "How much does an interior design project typically cost?",
    answer:
      "Project costs vary significantly based on scope, size, and finish level. Residential projects typically start from £15,000 for a single room and scale upwards from there. We offer a free initial consultation where we can assess your project and provide a detailed, transparent quote. We never have hidden fees.",
  },
  {
    question: "How long does a full interior design project take?",
    answer:
      "A standard residential project takes between 8 and 20 weeks from the first design presentation to handover, depending on complexity. Renovation projects can take longer depending on the extent of structural work. We provide a detailed timeline at project kick-off and provide weekly progress updates throughout.",
  },
  {
    question: "Do you work with my existing furniture or is it all new?",
    answer:
      "Both — and we love the challenge of working with existing pieces you love. During our consultation, we'll assess what you have, identify what works within your new scheme, and source pieces to complement it. A great design doesn't always require starting from scratch.",
  },
  {
    question: "Can you manage my project remotely if I'm not in the UK?",
    answer:
      "Absolutely. We have extensive experience managing international projects. We use a combination of detailed 3D presentations, virtual design consultations, trusted on-site project managers, and rigorous communication processes to ensure projects run smoothly regardless of distance.",
  },
  {
    question: "Do I need to vacate my home during renovation?",
    answer:
      "For large-scale renovations, particularly those involving structural changes, we generally recommend relocating for at least part of the project. For room-by-room renovations or cosmetic transformations, it's often possible to remain in your home. We'll advise you honestly on this during the planning phase.",
  },
  {
    question: "What makes LUMA different from other interior design studios?",
    answer:
      "Three things: our process is completely transparent (no hidden markups on procurement), our team covers every discipline in-house (design, architecture, 3D, project management), and we are genuinely obsessive about the spaces we create. Every project receives the same dedication regardless of budget.",
  },
  {
    question: "Do you offer just consultation without full project management?",
    answer:
      "Yes. We offer a standalone Design Direction service — one or two deep-dive consultations where we assess your space, develop a clear design direction, provide a material and furniture specification, and leave you with everything you need to implement the design yourself.",
  },
];

export default function ServiceFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-20">
          {/* Sticky left label */}
          <div className="lg:sticky lg:top-28 self-start">
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
              Got Questions?
            </p>
            <div className="w-10 h-px bg-gold mb-6" />
            <h2
              className="font-serif font-light leading-[1.1] text-charcoal mb-6"
              style={{ fontSize: "clamp(36px, 4vw, 52px)" }}
            >
              Frequently
              <br />
              <em className="italic font-light">Asked</em>
            </h2>
            <p className="font-sans text-[13px] font-light leading-[1.85] text-stone mb-8">
              Can't find the answer you're looking for? Drop us an email and
              we'll get back to you within 24 hours.
            </p>
            <a href="mailto:hello@lumainteriors.com" className="cta-link">
              Email Us <span className="arrow" />
            </a>
          </div>

          {/* Accordion */}
          <div>
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.question}
                index={i}
                question={faq.question}
                answer={faq.answer}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
