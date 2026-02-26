export default function ContactHero() {
  return (
    <section className="relative h-[44vh] min-h-[360px] bg-charcoal flex items-end overflow-hidden">
      {/* Grain */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Decorative geometry */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
      <div className="absolute -top-40 -right-40 w-[540px] h-[540px] rounded-full border border-gold/[0.06]" />
      <div className="absolute -top-20 -right-20 w-[280px] h-[280px] rounded-full border border-gold/[0.05]" />
      <div className="absolute bottom-0 left-1/3 w-px h-24 bg-gradient-to-b from-transparent to-gold/20" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-12 pb-16 relative z-10 w-full">
        <div className="flex items-end justify-between flex-wrap gap-8">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-5">
              Let's Connect
            </p>
            <h1
              className="font-serif font-light text-white leading-[1.05]"
              style={{ fontSize: "clamp(52px, 7vw, 88px)" }}
            >
              Get in
              <br />
              <em className="italic font-light text-sand">Touch</em>
            </h1>
          </div>
          <p className="font-sans text-[14px] font-light leading-[1.85] text-white/40 max-w-xs self-end">
            Every great space starts with a conversation. Tell us about your
            project — we respond within 24 hours.
          </p>
        </div>
        <div className="mt-12 w-full h-px bg-white/[0.06]" />
      </div>
    </section>
  );
}
