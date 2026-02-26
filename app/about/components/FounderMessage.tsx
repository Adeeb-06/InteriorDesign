import Image from "next/image";

export default function FounderMessage() {
  return (
    <section
      id="founder"
      className="py-16 lg:py-28 bg-charcoal overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-center">
          {/* Photo */}
          <div className="relative max-w-xs mx-auto lg:max-w-none">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Elena Mercer — Founder"
                fill
                className="object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-charcoal/80 backdrop-blur-sm px-5 py-4 border-t border-gold/20">
                <div className="font-serif text-[17px] sm:text-[18px] font-light text-white">
                  Elena Mercer
                </div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold mt-0.5">
                  Founder & Creative Director
                </div>
              </div>
            </div>
          </div>

          {/* Message */}
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-5">
              A Word from Our Founder
            </p>
            <div
              className="font-serif font-light text-white/80 italic leading-[1.5] mb-7"
              style={{ fontSize: "clamp(20px, 3vw, 34px)" }}
            >
              "I started LUMA because I was tired of interiors that looked
              beautiful in photographs but felt empty to live in."
            </div>
            <div className="space-y-4 font-sans text-[14px] font-light leading-[1.85] text-white/50">
              <p>
                When I founded LUMA in 2014, I made one promise: that we would
                never treat design as decoration. Spaces shape the way we feel,
                think, and connect with others.
              </p>
              <p>
                Each project begins the same way: I listen. Then I listen some
                more. Because the best design starts not with an aesthetic, but
                with a deep understanding of the person who will live inside it.
              </p>
            </div>
            <div className="mt-8 pt-7 border-t border-white/10 flex items-center gap-5">
              <div className="w-12 h-px bg-gold" />
              <span className="font-serif text-xl font-light italic text-white/60">
                Elena Mercer
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
