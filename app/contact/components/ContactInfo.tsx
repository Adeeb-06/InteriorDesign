const info = [
  {
    icon: "◎",
    label: "Visit Us",
    lines: ["12 Bruton Place", "Mayfair, London W1J 6LX", "United Kingdom"],
  },
  {
    icon: "◎",
    label: "Call Us",
    lines: ["+44 20 7946 0958", "Mon – Fri, 9:00am – 6:00pm"],
  },
  {
    icon: "◎",
    label: "Email Us",
    lines: ["hello@lumainteriors.com", "new.projects@lumainteriors.com"],
  },
  {
    icon: "◎",
    label: "Studio Hours",
    lines: [
      "Monday – Friday: 9am – 6pm",
      "Saturday: By appointment",
      "Sunday: Closed",
    ],
  },
];

const socials = [
  { label: "Instagram", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Houzz", href: "#" },
];

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-0">
      {/* Top: Studio label */}
      <div className="bg-charcoal p-10 lg:p-12">
        <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
          LUMA Interiors Studio
        </p>
        <div className="w-8 h-px bg-gold mb-6" />
        <h2
          className="font-serif font-light text-white leading-[1.15] mb-6"
          style={{ fontSize: "clamp(26px, 3vw, 38px)" }}
        >
          Always happy to
          <br />
          <em className="italic font-light text-sand">hear from you</em>
        </h2>
        <p className="font-sans text-[13px] font-light leading-[1.85] text-white/45">
          Whether you have a full brief or just an idea on a napkin, we'd love
          to talk. No commitment required.
        </p>
      </div>

      {/* Contact info items */}
      <div className="bg-cream border border-taupe border-t-0 divide-y divide-taupe">
        {info.map((item) => (
          <div
            key={item.label}
            className="flex gap-5 p-8 group hover:bg-warm-white transition-colors duration-300"
          >
            <div className="text-gold text-sm shrink-0 mt-0.5">{item.icon}</div>
            <div>
              <p className="font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-gold mb-2">
                {item.label}
              </p>
              {item.lines.map((line) => (
                <p
                  key={line}
                  className="font-sans text-[14px] font-light text-charcoal leading-[1.7]"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Social links */}
      <div className="bg-cream border border-taupe border-t-0 p-8">
        <p className="font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-gold mb-5">
          Follow Our Work
        </p>
        <div className="flex flex-wrap gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="font-sans text-[11px] font-normal tracking-[0.14em] uppercase text-stone border border-taupe px-4 py-2 no-underline hover:border-gold hover:text-gold transition-all duration-300"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
