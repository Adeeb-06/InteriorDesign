import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Projects — LUMA Interiors",
  description:
    "Explore LUMA Interiors' portfolio of residential, commercial, and office design projects across the UK and internationally.",
};

const projects = [
  {
    src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=80",
    title: "The Harlow Residence",
    category: "Residential",
    location: "Kensington, London",
    year: "2024",
    wide: true,
  },
  {
    src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
    title: "The Ashen Hotel",
    category: "Commercial",
    location: "Edinburgh, UK",
    year: "2024",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=80",
    title: "Studio Oslo HQ",
    category: "Office",
    location: "Shoreditch, London",
    year: "2023",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=700&q=80",
    title: "Maison Ciel Penthouse",
    category: "Residential",
    location: "Paris, France",
    year: "2023",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80",
    title: "Coastal Serenity Villa",
    category: "Residential",
    location: "Amalfi Coast, Italy",
    year: "2023",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    title: "Belgravia Full Renovation",
    category: "Renovation",
    location: "Belgravia, London",
    year: "2022",
    wide: true,
  },
  {
    src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=700&q=80",
    title: "Nomad Co-Working",
    category: "Commercial",
    location: "Amsterdam, Netherlands",
    year: "2022",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80",
    title: "The Vale Apartment",
    category: "Residential",
    location: "Chelsea, London",
    year: "2022",
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
    title: "Ember Private Members Club",
    category: "Commercial",
    location: "Mayfair, London",
    year: "2021",
    wide: true,
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 sm:pt-40 pb-10 sm:pb-16 bg-warm-white border-b border-taupe">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
              <div>
                <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-5">
                  Our Portfolio
                </p>
                <h1
                  className="font-serif font-light text-charcoal leading-[1.05]"
                  style={{ fontSize: "clamp(44px, 8vw, 88px)" }}
                >
                  Selected
                  <br />
                  <em className="italic font-light text-stone">Projects</em>
                </h1>
              </div>
              <div className="sm:text-right">
                <div
                  className="font-serif font-light text-gold leading-none mb-1"
                  style={{ fontSize: "clamp(36px, 6vw, 64px)" }}
                >
                  340+
                </div>
                <p className="font-sans text-[11px] font-normal tracking-[0.18em] uppercase text-stone">
                  Projects Completed
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="py-10 sm:py-16 bg-warm-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            {/* Mobile: simple 1-col grid. Tablet: 2-col. Desktop: masonry with wide cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[260px] sm:auto-rows-[300px] gap-4">
              {projects.map((p) => (
                <div
                  key={p.title}
                  className={`group relative overflow-hidden cursor-pointer ${p.wide ? "lg:col-span-2" : ""}`}
                >
                  <Image
                    src={p.src}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase text-gold">
                        {p.category}
                      </span>
                      <span className="font-sans text-[10px] font-light text-white/40">
                        {p.year}
                      </span>
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-light text-white mb-0.5">
                      {p.title}
                    </h2>
                    <p className="font-sans text-[12px] font-light text-white/45">
                      {p.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-14 sm:mt-20 pt-10 sm:pt-14 border-t border-taupe flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">
              <p className="font-serif text-[20px] sm:text-[22px] font-light text-charcoal">
                Like what you see?{" "}
                <em className="italic font-light text-stone">
                  Let's work together.
                </em>
              </p>
              <Link
                href="/contact"
                className="w-full sm:w-auto font-sans text-[12px] font-medium tracking-[0.2em] uppercase no-underline px-8 sm:px-10 py-4 bg-charcoal text-warm-white border border-charcoal hover:bg-transparent hover:text-charcoal transition-all duration-300 text-center shrink-0"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
