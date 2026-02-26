interface AwardProps {
  year: string;
  title: string;
  body: string;
  badge: string;
}

function AwardCard({ year, title, body, badge }: AwardProps) {
  return (
    <div className="group relative border border-taupe bg-warm-white p-8 hover:border-gold transition-colors duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.06)]">
      {/* Badge */}
      <div className="text-4xl mb-5">{badge}</div>

      <div className="font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-gold mb-2">
        {year}
      </div>

      <h3 className="font-serif text-[20px] font-normal text-charcoal mb-3 leading-[1.3]">
        {title}
      </h3>

      <p className="font-sans text-[13px] font-light leading-[1.7] text-stone">
        {body}
      </p>

      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gold transition-all duration-500 group-hover:w-full" />
    </div>
  );
}

const awards = [
  {
    badge: "🏆",
    year: "2024",
    title: "RIBA Interior Design Award",
    body: "Recognised for excellence in residential interior architecture for The Harlow Residence.",
  },
  {
    badge: "🥇",
    year: "2023",
    title: "FX International Interior Design Award",
    body: "Shortlisted and awarded for our commercial portfolio in the Hospitality category.",
  },
  {
    badge: "⭐",
    year: "2022",
    title: "Dezeen Award — Highly Commended",
    body: "Our Studio Oslo project featured in Dezeen's annual list of most inspiring office designs.",
  },
  {
    badge: "🎖️",
    year: "2021",
    title: "BIID Certified Practice",
    body: "Formally recognised by the British Institute of Interior Design, upholding industry-leading standards.",
  },
  {
    badge: "🌿",
    year: "2020",
    title: "BREEAM Sustainability Certification",
    body: "Certified for our commitment to sustainable sourcing, low-impact materials, and responsible construction.",
  },
  {
    badge: "🔖",
    year: "2019",
    title: "Andrew Martin Interior Design Award",
    body: "Featured in the Andrew Martin Interior Design Review as one of the UK's most exciting emerging studios.",
  },
];

export default function Certifications() {
  return (
    <section id="awards" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-12">
        {/* Header */}
        <div className="flex justify-between items-end mb-16 flex-wrap gap-6">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
              Recognition
            </p>
            <div className="w-10 h-px bg-gold mb-6" />
            <h2
              className="font-serif font-light leading-[1.1] text-charcoal"
              style={{ fontSize: "clamp(36px, 4vw, 56px)" }}
            >
              Awards &
              <br />
              <em className="italic font-light">Certifications</em>
            </h2>
          </div>

          {/* Stat pull-out */}
          <div className="text-right">
            <div
              className="font-serif font-light text-gold"
              style={{ fontSize: "clamp(48px, 5vw, 72px)" }}
            >
              24
            </div>
            <div className="font-sans text-[11px] font-normal tracking-[0.18em] uppercase text-stone">
              Industry Awards & Certifications
            </div>
          </div>
        </div>

        {/* Award cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {awards.map((a) => (
            <AwardCard key={a.title} {...a} />
          ))}
        </div>
      </div>
    </section>
  );
}
