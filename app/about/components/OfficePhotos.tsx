import Image from "next/image";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
    alt: "Main studio space",
    caption: "Main Studio, Mayfair",
    span: "col-span-2 row-span-2",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=80",
    alt: "Design desk",
    caption: "Design Desk",
    span: "",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=700&q=80",
    alt: "Team meeting room",
    caption: "Studio Meeting Room",
    span: "",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=80",
    alt: "Material library",
    caption: "Material Library",
    span: "",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=700&q=80",
    alt: "3D rendering workstation",
    caption: "3D Visualisation Suite",
    span: "",
    tall: false,
  },
];

export default function OfficePhotos() {
  return (
    <section id="studio" className="py-16 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-10 lg:mb-16">
          <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
            Behind the Scenes
          </p>
          <div className="w-10 h-px bg-gold mb-6" />
          <div className="flex flex-col sm:flex-row justify-between sm:items-end flex-wrap gap-5">
            <h2
              className="font-serif font-light leading-[1.1] text-charcoal"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              Our Studio &<br />
              <em className="italic font-light">Workspace</em>
            </h2>
            <p className="font-sans text-[14px] font-light leading-[1.85] text-stone max-w-sm">
              Where ideas are born. Our Mayfair studio is designed to inspire
              the same creativity we bring to every client.
            </p>
          </div>
        </div>

        {/* Grid — simple on mobile, mosaic on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-4 lg:h-[600px]">
          {photos.map((photo, i) => (
            <div
              key={photo.alt}
              className={`group relative overflow-hidden ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""} aspect-[4/3] lg:aspect-auto`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-400 flex items-end">
                <div className="translate-y-full group-hover:translate-y-0 transition-transform duration-400 w-full bg-charcoal/70 backdrop-blur-sm px-5 py-3.5 border-t border-gold/30">
                  <p className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-sand">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visit strip */}
        <div className="mt-10 lg:mt-16 border border-taupe p-6 sm:p-10 flex flex-col sm:flex-row items-start gap-6 sm:gap-10 justify-between">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-2">
              Visit Us
            </p>
            <p className="font-serif text-xl sm:text-2xl font-light text-charcoal">
              12 Bruton Place, Mayfair, London W1J 6LX
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 text-stone font-sans text-[13px] font-light">
            <div>
              <div className="font-medium text-charcoal mb-1">Hours</div>
              <div>Mon – Fri: 9am – 6pm</div>
              <div>Sat: By appointment</div>
            </div>
            <div>
              <div className="font-medium text-charcoal mb-1">Contact</div>
              <div>hello@lumainteriors.com</div>
              <div>+44 20 7946 0958</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
