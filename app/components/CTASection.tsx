import Link from "next/link";

export default function CTASection() {
  return (
    <section
      id="contact"
      className="relative bg-charcoal py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full border border-gold/[0.08]" />
      <div className="absolute -top-20 -left-20 w-[280px] h-[280px] rounded-full border border-gold/[0.07]" />
      <div className="absolute -bottom-40 -right-40 w-[640px] h-[640px] rounded-full border border-gold/[0.05]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 text-center">
        <p className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase text-sand">
          Let's Begin
        </p>
        <div className="w-10 h-px bg-gold mx-auto mt-4 mb-8 sm:mb-10" />

        <h2
          className="font-serif font-light leading-[1.1] text-white max-w-2xl mx-auto mb-5"
          style={{ fontSize: "clamp(38px, 7vw, 76px)" }}
        >
          Ready to Transform
          <br />
          <em className="italic font-light text-sand">Your Space?</em>
        </h2>

        <p className="font-sans text-[14px] sm:text-[15px] font-light leading-[1.8] text-white/50 max-w-md mx-auto mb-10 sm:mb-14">
          Book a free 30-minute consultation with one of our lead designers. No
          commitments — just a conversation about your vision.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto font-sans text-[12px] font-medium tracking-[0.18em] uppercase no-underline
              px-8 sm:px-10 py-4 bg-cream text-charcoal border border-cream text-center
              hover:bg-transparent hover:text-cream transition-all duration-300"
          >
            Book Consultation
          </Link>
          <Link
            href="mailto:hello@lumainteriors.com"
            className="w-full sm:w-auto font-sans text-[12px] font-medium tracking-[0.18em] uppercase no-underline
              px-8 sm:px-10 py-4 bg-transparent text-white/70 border border-white/20 text-center
              hover:border-white/60 hover:text-white transition-all duration-300"
          >
            Send an Email
          </Link>
        </div>

        <p className="font-sans text-[10px] font-light tracking-[0.1em] text-white/20 mt-10">
          Free consultation · No obligation · Response within 24 hours
        </p>
      </div>
    </section>
  );
}
