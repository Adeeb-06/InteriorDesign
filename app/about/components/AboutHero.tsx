export default function AboutHero() {
  return (
    <section className="relative h-[55vh] min-h-[420px] bg-charcoal flex pt- items-end overflow-hidden">
      {/* Grain overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Left decorative line */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />

      {/* Decorative circle */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-gold/[0.07]" />
      <div className="absolute -top-16 -right-16 w-[280px] h-[280px] rounded-full border border-gold/[0.05]" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-12 pb-20 relative z-10 w-full">
        <div className="flex items-end justify-between flex-wrap gap-8">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-5">
              LUMA Interiors · Est. 2014
            </p>
            <h1
              className="font-serif font-light text-white leading-[1.05]"
              style={{ fontSize: "clamp(52px, 7vw, 96px)" }}
            >
              About
              <br />
              <em className="italic font-light text-sand">Our Studio</em>
            </h1>
          </div>

          <p className="font-sans text-[14px] font-light leading-[1.85] text-white/45 max-w-sm self-end">
            A decade of turning ordinary spaces into extraordinary stories.
            Every project is personal. Every detail is intentional.
          </p>
        </div>

        {/* Horizontal rule */}
        <div className="mt-14 w-full h-px bg-white/[0.06]" />
      </div>
    </section>
  );
}
