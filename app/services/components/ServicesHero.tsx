import Image from "next/image";

export default function ServicesHero() {
  return (
    <section className="relative h-[60vh] min-h-[480px] bg-charcoal flex items-end overflow-hidden">
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Background image — right 50% */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80"
          alt="Interior design in progress"
          fill
          className="object-cover opacity-25"
          priority
        />
        {/* Left fade for smooth blend */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/60 to-transparent" />
      </div>

      {/* Decorative circles */}
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full border border-gold/[0.06]" />
      <div className="absolute top-10 right-1/4 w-40 h-40 rounded-full border border-gold/[0.05]" />

      {/* Left accent line */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-12 pb-20 relative z-10 w-full">
        <div className="flex items-end justify-between flex-wrap gap-8">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-5">
              What We Offer
            </p>
            <h1
              className="font-serif font-light text-white leading-[1.05]"
              style={{ fontSize: "clamp(52px, 7vw, 96px)" }}
            >
              Our
              <br />
              <em className="italic font-light text-sand">Services</em>
            </h1>
          </div>

          <p className="font-sans text-[14px] font-light leading-[1.85] text-white/45 max-w-sm self-end">
            From first sketch to final reveal — six disciplines, one unwavering
            commitment to spaces that feel entirely right.
          </p>
        </div>

        {/* Divider */}
        <div className="mt-14 w-full h-px bg-white/[0.06]" />

        {/* Quick nav pills */}
        <div className="flex flex-wrap gap-4 mt-8">
          {[
            "Residential",
            "Commercial",
            "Office Space",
            "3D Visualisation",
            "Renovation",
            "Custom Furniture",
          ].map((s) => (
            <a
              key={s}
              href={`#${s.toLowerCase().replace(/\s/g, "-")}`}
              className="font-sans text-[10px] font-normal tracking-[0.18em] uppercase text-white/35 border border-white/10 px-4 py-2 hover:border-gold/40 hover:text-gold/80 transition-all duration-300 no-underline"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
