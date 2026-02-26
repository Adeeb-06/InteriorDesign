export default function MapSection() {
  return (
    <section className="py-16 lg:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-8 sm:mb-10 gap-4 flex-wrap">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
              Find Us
            </p>
            <div className="w-10 h-px bg-gold mb-6" />
            <h2
              className="font-serif font-light leading-[1.1] text-charcoal"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              Our Mayfair<em className="italic font-light"> Studio</em>
            </h2>
          </div>
          <a
            href="https://maps.google.com/?q=12+Bruton+Place+London+W1J+6LX"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-link self-start sm:self-end"
          >
            Open in Maps <span className="arrow" />
          </a>
        </div>

        {/* Map */}
        <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[480px] overflow-hidden border border-taupe">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.3041539178!2d-0.1449!3d51.5074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604d2a3e03a49%3A0xfcbf7a0a7ebf1729!2sMayfair%2C+London!5e0!3m2!1sen!2suk!4v1"
            width="100%"
            height="100%"
            style={{
              border: 0,
              filter: "grayscale(100%) contrast(1.1) opacity(0.9)",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="LUMA Interiors Studio"
            className="absolute inset-0"
          />
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 bg-warm-white/95 backdrop-blur-sm px-4 sm:px-6 py-4 border-l-2 border-gold shadow-lg">
            <p className="font-sans text-[9px] font-medium tracking-[0.28em] uppercase text-gold mb-1.5">
              LUMA Interiors
            </p>
            <p className="font-serif text-[14px] sm:text-[16px] font-light text-charcoal">
              12 Bruton Place
            </p>
            <p className="font-sans text-[11px] sm:text-[12px] font-light text-stone">
              Mayfair, London W1J 6LX
            </p>
          </div>
        </div>

        {/* Transport */}
        <div className="mt-5 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {[
            {
              icon: "🚇",
              mode: "By Tube",
              detail: "Bond Street Station — 4 min walk",
            },
            {
              icon: "🚌",
              mode: "By Bus",
              detail: "Lines 8, 73, 98 — Berkeley Square stop",
            },
            {
              icon: "🚗",
              mode: "By Car",
              detail: "NCP Mayfair 200m · Resident bays nearby",
            },
          ].map((t) => (
            <div
              key={t.mode}
              className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 border border-taupe bg-cream hover:border-gold transition-colors duration-300"
            >
              <span className="text-lg sm:text-xl shrink-0">{t.icon}</span>
              <div>
                <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-charcoal mb-1">
                  {t.mode}
                </p>
                <p className="font-sans text-[12px] sm:text-[13px] font-light text-stone leading-[1.6]">
                  {t.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
