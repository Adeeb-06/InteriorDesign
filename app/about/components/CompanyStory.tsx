import Image from "next/image";

export default function CompanyStory() {
  return (
    <section id="story" className="py-16 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
          Our Story
        </p>
        <div className="w-10 h-px bg-gold mb-10 lg:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2
              className="font-serif font-light leading-[1.1] text-charcoal mb-8"
              style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
            >
              How We Grew From <br />
              <em className="italic font-light">One Idea</em>
            </h2>
            <div className="space-y-5 font-sans text-[14px] sm:text-[15px] font-light leading-[1.9] text-stone">
              <p>
                LUMA Interiors was founded in 2014 by architect and designer
                Elena Mercer, who believed exceptional design shouldn't be
                reserved for the privileged few. Started from a small studio in
                Mayfair with just three designers and a shared vision.
              </p>
              <p>
                Over the next decade, we grew into a team of 28 specialists —
                architects, interior designers, 3D artists, project managers —
                all united by one philosophy: every space deserves to be thought
                about deeply.
              </p>
              <p>
                Today we work across residential, commercial, and hospitality
                sectors with clients in 14 countries. What hasn't changed is the
                intimate, personal approach we bring to every project.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 sm:gap-8 border-t border-taupe pt-8">
              {[
                { year: "2014", event: "Studio founded" },
                { year: "2017", event: "First international project" },
                { year: "2021", event: "100th project" },
                { year: "2024", event: "14 countries" },
              ].map((item) => (
                <div key={item.year}>
                  <div className="font-serif text-xl font-light text-gold mb-1">
                    {item.year}
                  </div>
                  <div className="font-sans text-[12px] font-light text-stone leading-[1.5]">
                    {item.event}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80"
                alt="LUMA studio"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 sm:-bottom-10 -left-4 sm:-left-10 w-[48%] aspect-square overflow-hidden border-4 border-warm-white shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
                alt="Interior detail"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 border border-gold/30 hidden sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
