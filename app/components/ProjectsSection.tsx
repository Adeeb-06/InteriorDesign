import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  src: string;
  alt: string;
  title: string;
  category: string;
}

function ProjectCard({ src, alt, title, category }: ProjectCardProps) {
  return (
    <div className="group relative overflow-hidden cursor-pointer aspect-[4/5]">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6 sm:p-8">
        <span className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase text-sand mb-2">
          {category}
        </span>
        <h3 className="font-serif text-xl sm:text-2xl font-normal text-white mb-4">
          {title}
        </h3>
        <Link
          href="/projects"
          className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-sand no-underline inline-flex items-center gap-2 hover:gap-4 transition-all duration-300"
        >
          View Project →
        </Link>
      </div>
    </div>
  );
}

const projects = [
  {
    src: "/project1.png",
    alt: "Warm minimalist living room",
    title: "The Harlow Residence",
    category: "Residential · Living Room",
  },
  {
    src: "/project2.png",
    alt: "Serene minimalist bedroom",
    title: "Coastal Serenity Suite",
    category: "Residential · Bedroom",
  },
  {
    src: "/project3.png",
    alt: "Contemporary minimalist office",
    title: "Studio Oslo Office",
    category: "Commercial · Office Space",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-10 lg:mb-14 gap-5">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase text-gold">
              Our Work
            </p>
            <div className="w-10 h-px bg-gold mt-4 mb-6" />
            <h2
              className="font-serif font-light leading-[1.15] text-charcoal"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              Featured Projects
            </h2>
          </div>
          <Link href="/projects" className="cta-link self-start sm:self-end">
            Full Portfolio <span className="arrow" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] gap-4">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
