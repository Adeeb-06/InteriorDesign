interface StepProps {
  number: string;
  title: string;
  description: string;
  isLast?: boolean;
}

function Step({ number, title, description, isLast }: StepProps) {
  return (
    <div className="flex gap-5 sm:gap-8 relative">
      {!isLast && (
        <div className="absolute left-6 sm:left-7 top-12 sm:top-14 bottom-0 w-px bg-taupe -mb-6" />
      )}
      <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 border border-sand flex items-center justify-center z-10 bg-cream">
        <span className="font-serif text-lg sm:text-xl font-normal text-gold">
          {number}
        </span>
      </div>
      <div className="pb-8 sm:pb-10">
        <h3 className="font-serif text-[20px] sm:text-2xl font-normal text-charcoal mb-2 mt-2.5 sm:mt-3.5">
          {title}
        </h3>
        <p className="font-sans text-[13px] font-light leading-[1.8] text-stone max-w-[420px]">
          {description}
        </p>
      </div>
    </div>
  );
}

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "A deep-dive session to understand your lifestyle, aesthetic sensibilities, and budget.",
  },
  {
    number: "02",
    title: "Concept & Planning",
    description:
      "Moodboards, material palettes, and spatial plans crafted for your approval.",
  },
  {
    number: "03",
    title: "3D Design",
    description:
      "Photorealistic renders let you experience every room before construction begins.",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "We manage the full build — coordinating contractors and handling every on-site detail.",
  },
  {
    number: "05",
    title: "Final Delivery",
    description:
      "A final styling pass, quality check, and handover of your transformed space.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-28">
            <p className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase text-gold">
              How We Work
            </p>
            <div className="w-10 h-px bg-gold mt-4 mb-6" />
            <h2
              className="font-serif font-light leading-[1.15] text-charcoal mb-5"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              Our Design <br />
              <em className="italic font-light">Process</em>
            </h2>
            <p className="font-sans text-[14px] font-light leading-[1.85] text-stone max-w-[380px]">
              Our structured five-step process ensures transparency, creative
              excellence, and results that surpass expectations.
            </p>
          </div>
          <div>
            {steps.map((step, i) => (
              <Step
                key={step.number}
                {...step}
                isLast={i === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
