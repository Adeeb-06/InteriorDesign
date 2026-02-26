import Link from "next/link";

const footerLinks: Record<string, string[]> = {
  Studio: ["About Us", "Our Team", "Careers", "Press"],
  Services: ["Residential", "Commercial", "Office Space", "3D Design"],
  Contact: [
    "hello@lumainteriors.com",
    "+44 20 7946 0958",
    "Mayfair, London",
    "Mon–Fri, 9am–6pm",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#111110] pt-14 sm:pt-20 pb-8 sm:pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8 sm:gap-12 pb-12 sm:pb-16 border-b border-white/[0.06] mb-8 sm:mb-10">
          {/* Brand column — full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <div className="font-serif text-xl sm:text-2xl font-medium text-white tracking-[0.06em] mb-5">
              LUMA <span className="text-gold font-light">Interiors</span>
            </div>
            <p className="font-sans text-[13px] font-light leading-[1.8] text-white/35 max-w-[280px] mb-6">
              Designing spaces that tell your story. Minimalism with warmth,
              precision with soul.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              {["Instagram", "Pinterest", "LinkedIn"].map((s) => (
                <Link
                  key={s}
                  href="#"
                  className="font-sans text-[10px] font-medium tracking-[0.14em] uppercase text-white/30 no-underline hover:text-white/70 transition-colors duration-300"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, items]) => (
            <div key={heading}>
              <p className="font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-gold mb-4 sm:mb-5">
                {heading}
              </p>
              <ul className="flex flex-col gap-3 list-none">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="font-sans text-[12px] sm:text-[13px] font-light text-white/40 no-underline hover:text-white/70 transition-colors duration-300"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-sans text-[11px] font-light text-white/20 tracking-[0.06em]">
            © 2025 LUMA Interiors. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 sm:gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  className="font-sans text-[11px] font-light text-white/20 no-underline hover:text-white/50 transition-colors duration-300"
                >
                  {item}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
