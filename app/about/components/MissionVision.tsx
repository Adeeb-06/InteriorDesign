import Image from "next/image";

export default function MissionVision() {
  return (
    <section id="mission" className="py-16 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
          What Drives Us
        </p>
        <div className="w-10 h-px bg-gold mb-12 lg:mb-20" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-16 lg:mb-24">
          {/* Mission */}
          <div className="bg-charcoal p-8 sm:p-14 flex flex-col justify-between min-h-[360px] lg:min-h-[400px]">
            <div>
              <span className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold/70 block mb-6">
                Our Mission
              </span>
              <h2
                className="font-serif font-light text-white leading-[1.15] mb-6"
                style={{ fontSize: "clamp(26px, 4vw, 44px)" }}
              >
                To make beautiful,
                <br />
                <em className="italic font-light text-sand">
                  intentional design
                </em>
                <br />
                accessible to all.
              </h2>
              <p className="font-sans text-[14px] font-light leading-[1.85] text-white/50">
                We believe great design isn't a luxury. It's a necessity — for
                well-being, productivity, and joy.
              </p>
            </div>
            <div className="mt-8 w-10 h-px bg-gold/40" />
          </div>

          {/* Vision */}
          <div className="flex flex-col gap-4">
            <div className="relative overflow-hidden flex-1 min-h-[200px] sm:min-h-[240px]">
              <Image
                src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=900&q=80"
                alt="Vision"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-charcoal/20" />
            </div>
            <div className="bg-warm-white border border-taupe p-8 sm:p-10">
              <span className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold block mb-5">
                Our Vision
              </span>
              <h3
                className="font-serif font-light text-charcoal leading-[1.2] mb-4"
                style={{ fontSize: "clamp(20px, 3vw, 30px)" }}
              >
                A world where every room
                <em className="italic"> tells a story worth living.</em>
              </h3>
              <p className="font-sans text-[14px] font-light leading-[1.85] text-stone">
                We envision spaces that inspire — where home is a sanctuary and
                offices ignite creativity.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="border-t border-taupe pt-12 lg:pt-16">
          <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-8 lg:mb-10">
            Core Values
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: "◈",
                label: "Intentionality",
                desc: "Every choice is deliberate, nothing accidental.",
              },
              {
                icon: "◈",
                label: "Craftsmanship",
                desc: "Obsessive attention to material and detail.",
              },
              {
                icon: "◈",
                label: "Transparency",
                desc: "Honest pricing, open process, no surprises.",
              },
              {
                icon: "◈",
                label: "Sustainability",
                desc: "Sourcing responsibly, designing enduringly.",
              },
            ].map((v) => (
              <div key={v.label}>
                <div className="text-gold text-lg mb-3">{v.icon}</div>
                <div className="font-serif text-[17px] sm:text-[18px] font-normal text-charcoal mb-2">
                  {v.label}
                </div>
                <div className="font-sans text-[13px] font-light leading-[1.7] text-stone">
                  {v.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
