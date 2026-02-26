import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    alt: "Minimal residential living room",
    title: "The Harlow Residence",
    service: "Residential Interior",
    location: "Kensington, London",
    year: "2024",
    wide: true,
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=80",
    alt: "Contemporary minimalist office",
    title: "Studio Oslo HQ",
    service: "Office Space",
    location: "Shoreditch, London",
    year: "2023",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=700&q=80",
    alt: "3D interior render",
    title: "Maison Ciel Penthouse",
    service: "3D Visualisation",
    location: "Paris, France",
    year: "2024",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
    alt: "Modern hotel lobby interior",
    title: "The Ashen Hotel",
    service: "Commercial Design",
    location: "Edinburgh, UK",
    year: "2023",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    alt: "Renovated contemporary living space",
    title: "Belgravia Full Renovation",
    service: "Renovation Planning",
    location: "Belgravia, London",
    year: "2022",
    wide: true,
  },
];

export default function ServiceProjects() {
  return (
    <section id="projects" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-12">
        {/* Header */}
        <div className="flex justify-between items-end mb-16 flex-wrap gap-6">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
              In Practice
            </p>
            <div className="w-10 h-px bg-gold mb-6" />
            <h2
              className="font-serif font-light leading-[1.1] text-charcoal"
              style={{ fontSize: "clamp(36px, 4vw, 56px)" }}
            >
              Project
              <br />
              <em className="italic font-light">Examples</em>
            </h2>
          </div>
          <Link href="#contact" className="cta-link self-end">
            Discuss Your Project <span className="arrow" />
          </Link>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[320px] gap-4">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`group relative overflow-hidden cursor-pointer ${
                p.wide ? "lg:col-span-2" : ""
              }`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />

              {/* Always-visible bottom gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase text-gold">
                    {p.service}
                  </span>
                  <span className="font-sans text-[10px] font-light text-white/40">
                    {p.year}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-light text-white mb-1">
                  {p.title}
                </h3>
                <p className="font-sans text-[12px] font-light text-white/50">
                  {p.location}
                </p>

                {/* View link — slides up on hover */}
                <div className="overflow-hidden h-0 group-hover:h-8 transition-all duration-400 mt-2">
                  <Link
                    href="#"
                    className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-sand no-underline inline-flex items-center gap-2"
                  >
                    View Full Case Study →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
