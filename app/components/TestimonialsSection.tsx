function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mb-5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`text-sm ${i < count ? "text-gold" : "text-taupe"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

interface TestimonialCardProps {
  name: string;
  role: string;
  review: string;
  rating: number;
  initials: string;
  color: string;
}

function TestimonialCard({
  name,
  role,
  review,
  rating,
  initials,
  color,
}: TestimonialCardProps) {
  return (
    <div className="p-8 sm:p-12 bg-cream border border-taupe hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-all duration-300">
      <div className="font-serif text-[56px] sm:text-[72px] leading-[0.8] text-sand/50 mb-5">
        "
      </div>
      <StarRating count={rating} />
      <p className="font-serif text-[17px] sm:text-[19px] font-light italic leading-[1.65] text-charcoal mb-8">
        {review}
      </p>
      <div className="flex items-center gap-4">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center font-serif text-base font-medium text-white shrink-0"
          style={{ backgroundColor: color }}
        >
          {initials}
        </div>
        <div>
          <p className="font-sans text-[14px] font-medium text-charcoal mb-0.5">
            {name}
          </p>
          <p className="font-sans text-[12px] font-light text-stone">{role}</p>
        </div>
      </div>
    </div>
  );
}

const testimonials = [
  {
    name: "Sophia Harlow",
    role: "Homeowner, London",
    review:
      "LUMA completely transformed our Victorian townhouse into a serene modern sanctuary. Every corner feels intentional.",
    rating: 5,
    initials: "SH",
    color: "#b8a882",
  },
  {
    name: "Marcus Reid",
    role: "CEO, Reid Ventures",
    review:
      "Our office redesign exceeded every expectation. Productivity and morale have soared since the renovation. Truly world-class.",
    rating: 5,
    initials: "MR",
    color: "#8a8278",
  },
  {
    name: "Elena Vasquez",
    role: "Restaurant Owner, Milan",
    review:
      "From first consultation to final delivery the experience was seamless. The 3D visualizations made every decision easy.",
    rating: 5,
    initials: "EV",
    color: "#c9b99a",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-10 lg:mb-16">
          <p className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase text-gold">
            Client Voices
          </p>
          <div className="w-10 h-px bg-gold mx-auto mt-4 mb-6" />
          <h2
            className="font-serif font-light leading-[1.15] text-charcoal"
            style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
          >
            What Our Clients Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
