import Link from "next/link";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="group relative p-7 sm:p-10 border-t border-taupe overflow-hidden cursor-pointer">
      <div className="absolute inset-0 bg-charcoal translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0 z-0" />
      <div className="relative z-10">
        <div className="text-[24px] mb-4">{icon}</div>
        <h3 className="font-serif text-[20px] font-normal text-charcoal mb-3 transition-colors duration-300 group-hover:text-white">
          {title}
        </h3>
        <p className="font-sans text-[13px] font-light leading-[1.75] text-stone mb-5 transition-colors duration-300 group-hover:text-white/60">
          {description}
        </p>
        <Link
          href="/services"
          className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-gold no-underline inline-flex items-center gap-2 transition-all duration-300 group-hover:text-sand group-hover:gap-4"
        >
          Explore <span>→</span>
        </Link>
      </div>
    </div>
  );
}

const services = [
  {
    icon: "🏠",
    title: "Residential Interior",
    description:
      "Tailored living spaces that capture your personality — from cozy apartments to sprawling family homes.",
  },
  {
    icon: "🏢",
    title: "Commercial Design",
    description:
      "Brand-aligned interiors for retail, hospitality, and commercial spaces that leave lasting impressions.",
  },
  {
    icon: "💼",
    title: "Office Space",
    description:
      "Productivity-driven workspaces designed for focus, collaboration, and employee well-being.",
  },
  {
    icon: "🖥️",
    title: "3D Visualisation",
    description:
      "Photorealistic renders that bring your vision to life before a single item is purchased.",
  },
  {
    icon: "🔨",
    title: "Renovation Planning",
    description:
      "Complete renovation oversight — from structural planning and material selection to final styling.",
  },
  {
    icon: "🪑",
    title: "Custom Furniture",
    description:
      "Bespoke furniture designed and crafted to perfectly complement your space and lifestyle.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-10 lg:mb-16 gap-5">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase text-gold">
              What We Do
            </p>
            <div className="w-10 h-px bg-gold mt-4 mb-6" />
            <h2
              className="font-serif font-light leading-[1.15] text-charcoal"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              Our Services
            </h2>
          </div>
          <p className="font-sans text-[14px] font-light leading-[1.8] text-stone max-w-sm">
            From concept to completion, a full spectrum of services tailored to
            your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
