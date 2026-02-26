import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image column */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -top-4 -left-4 lg:-top-5 lg:-left-5 w-[55%] h-[55%] border border-sand z-0" />
            <div className="relative z-10 aspect-[4/5] overflow-hidden">
              <Image
                src="/about.png"
                alt="LUMA Interiors design team at work"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 lg:-bottom-5 lg:-right-5 w-[40%] h-[30%] bg-taupe z-0" />
          </div>

          {/* Text column */}
          <div className="order-1 lg:order-2">
            <p className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase text-gold">
              Our Story
            </p>
            <div className="w-10 h-px bg-gold mt-4 mb-6" />
            <h2
              className="font-serif font-light leading-[1.15] text-charcoal mb-7"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              A Decade of Crafting
              <br />
              <em className="italic font-light">Meaningful Spaces</em>
            </h2>
            <p className="font-sans text-[14px] font-light leading-[1.85] text-stone mb-5">
              Founded in 2014, LUMA Interiors was born from a simple belief —
              that every space has the potential to become something
              extraordinary.
            </p>
            <p className="font-sans text-[14px] font-light leading-[1.85] text-stone mb-10">
              Our philosophy is rooted in minimalism — not emptiness, but
              intentional beauty. Every element earns its place.
            </p>
            <Link href="/about" className="cta-link">
              Learn More <span className="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
