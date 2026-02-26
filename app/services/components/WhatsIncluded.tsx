const inclusions = [
  {
    icon: "◈",
    title: "Discovery Call",
    desc: "A 60-minute session to understand your vision, lifestyle, and non-negotiables before a single line is drawn.",
  },
  {
    icon: "◈",
    title: "Concept Presentation",
    desc: "A full moodboard, material palette, and spatial concept tailored to your brief — presented live for feedback.",
  },
  {
    icon: "◈",
    title: "Technical Drawings",
    desc: "Precise floor plans, elevations, and detailed drawings ready for contractor handover.",
  },
  {
    icon: "◈",
    title: "3D Visualisation",
    desc: "Photorealistic renders of key rooms so you know exactly what to expect before committing.",
  },
  {
    icon: "◈",
    title: "Material & Procurement",
    desc: "Full sourcing of furniture, fixtures, fabrics, and finishes — trade pricing passed to you.",
  },
  {
    icon: "◈",
    title: "Project Management",
    desc: "On-site supervision, contractor coordination, and progress updates throughout build.",
  },
  {
    icon: "◈",
    title: "Styling & Final Reveal",
    desc: "A final dressing pass — art, accessories, plants, and lighting — before your space is handed over.",
  },
  {
    icon: "◈",
    title: "Post-Handover Support",
    desc: "A 30-day snagging period and post-project review to ensure everything is exactly as you envisioned.",
  },
];

export default function WhatsIncluded() {
  return (
    <section id="included" className="py-28 bg-charcoal">
      <div className="max-w-7xl mx-auto px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 mb-20">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
              Every Engagement
            </p>
            <div className="w-10 h-px bg-gold mb-6" />
            <h2
              className="font-serif font-light text-white leading-[1.1]"
              style={{ fontSize: "clamp(36px, 4vw, 56px)" }}
            >
              What's Always
              <br />
              <em className="italic font-light text-sand">Included</em>
            </h2>
          </div>

          <p className="font-sans text-[14px] font-light leading-[1.85] text-white/45 max-w-sm lg:self-end">
            Regardless of service type or scale, every LUMA project is backed by
            the same rigorous, structured process.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06]">
          {inclusions.map((item) => (
            <div
              key={item.title}
              className="bg-charcoal p-8 hover:bg-[#232320] transition-colors duration-300 group"
            >
              <div className="text-gold text-lg mb-5 group-hover:scale-110 transition-transform duration-300 origin-left">
                {item.icon}
              </div>
              <h3 className="font-serif text-[18px] font-normal text-white mb-3">
                {item.title}
              </h3>
              <p className="font-sans text-[13px] font-light leading-[1.75] text-white/40">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-16 pt-10 border-t border-white/[0.06] flex flex-wrap gap-10 justify-center">
          {[
            { n: "340+", l: "Projects Delivered" },
            { n: "98%", l: "Client Satisfaction" },
            { n: "14", l: "Countries" },
            { n: "10yr", l: "Experience" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div
                className="font-serif font-light text-sand"
                style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
              >
                {s.n}
              </div>
              <div className="font-sans text-[10px] font-normal tracking-[0.2em] uppercase text-white/30 mt-1">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
