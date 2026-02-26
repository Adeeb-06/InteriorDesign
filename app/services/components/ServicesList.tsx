import Image from "next/image";
import Link from "next/link";

interface ServiceDetailProps {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  img: string;
  imgAlt: string;
  reverse?: boolean;
}

function ServiceDetail({
  id,
  number,
  title,
  tagline,
  description,
  features,
  img,
  imgAlt,
  reverse,
}: ServiceDetailProps) {
  return (
    <div
      id={id}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-taupe ${
        reverse
          ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1"
          : ""
      }`}
    >
      {/* Text */}
      <div className="p-14 lg:p-20 flex flex-col justify-center">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="font-serif text-[56px] font-light text-taupe leading-none">
            {number}
          </span>
          <span className="w-6 h-px bg-gold mt-2" />
        </div>

        <h2
          className="font-serif font-light text-charcoal leading-[1.1] mb-3"
          style={{ fontSize: "clamp(28px, 3vw, 44px)" }}
        >
          {title}
        </h2>

        <p className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-gold mb-7">
          {tagline}
        </p>

        <p className="font-sans text-[14px] font-light leading-[1.9] text-stone mb-8 max-w-[460px]">
          {description}
        </p>

        {/* Feature list */}
        <ul className="space-y-2.5 mb-10">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-3 font-sans text-[13px] font-light text-charcoal"
            >
              <span className="text-gold mt-0.5 shrink-0">◈</span>
              {f}
            </li>
          ))}
        </ul>

        <Link href="#contact" className="self-start cta-link">
          Start a Project <span className="arrow" />
        </Link>
      </div>

      {/* Image */}
      <div className="relative min-h-[400px] lg:min-h-0 overflow-hidden">
        <Image
          src={img}
          alt={imgAlt}
          fill
          className="object-cover transition-transform duration-700 hover:scale-[1.04]"
        />
        {/* Subtle overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-${reverse ? "r" : "l"} from-transparent to-warm-white/[0.04]`}
        />
      </div>
    </div>
  );
}

const services = [
  {
    id: "residential",
    number: "01",
    title: "Residential Interior",
    tagline: "Homes that feel like you",
    description:
      "Your home is the most personal space you will ever inhabit. We design residences that go far beyond aesthetics — crafting environments that support your rhythm of life, reflect your personality, and grow with your family over time.",
    features: [
      "Full home design or single-room transformation",
      "Material and furniture sourcing",
      "Lighting design and atmosphere planning",
      "Kitchen and bathroom specialist design",
      "Art curation and accessory styling",
    ],
    img: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1000&q=80",
    imgAlt: "Minimalist residential interior with warm tones",
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial Design",
    tagline: "Spaces that work as hard as you do",
    description:
      "Commercial spaces are where brands come to life and where customers form lasting impressions. We design hospitality, retail, and mixed-use environments that communicate identity, drive footfall, and create experiences worth returning for.",
    features: [
      "Brand-aligned spatial design",
      "Customer journey and flow planning",
      "Retail display and merchandising layouts",
      "Restaurant, café, and hospitality interiors",
      "Compliance and accessibility consulting",
    ],
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80",
    imgAlt: "Contemporary commercial interior space",
    reverse: true,
  },
  {
    id: "office-space",
    number: "03",
    title: "Office Space",
    tagline: "Where great work gets done",
    description:
      "The modern workplace is a competitive advantage. We design offices that attract talent, foster collaboration, and give every team member an environment where they can genuinely thrive — from boardrooms to breakout zones.",
    features: [
      "Activity-based workspace planning",
      "Acoustic design and privacy zoning",
      "Biophilic design — plants, light, and air",
      "Meeting room and focus pod design",
      "Branded reception and entrance experiences",
    ],
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80",
    imgAlt: "Minimalist modern office interior",
  },
  {
    id: "3d-visualisation",
    number: "04",
    title: "3D Visualisation",
    tagline: "See it before you build it",
    description:
      "We produce photorealistic renders and immersive 3D walkthroughs that let you experience your space in complete detail before a single wall is moved or item purchased. Better decisions, fewer surprises, complete confidence.",
    features: [
      "Photorealistic still renders (interior & exterior)",
      "Animated walkthrough videos",
      "Virtual reality (VR) walkthroughs",
      "Detailed material and lighting simulation",
      "Revision rounds until you say yes",
    ],
    img: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1000&q=80",
    imgAlt: "3D interior visualisation render",
    reverse: true,
  },
  {
    id: "renovation",
    number: "05",
    title: "Renovation Planning",
    tagline: "Transformation from the ground up",
    description:
      "We manage full renovation projects — overseeing structural changes, contractor coordination, material procurement, and detailed project scheduling. You set the vision; we deliver it on time and on budget.",
    features: [
      "Full project management and scheduling",
      "Contractor sourcing and supervision",
      "Material and fixture procurement",
      "Budget tracking and cost reporting",
      "Post-renovation snagging and sign-off",
    ],
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
    imgAlt: "Modern renovation project in progress",
  },
  {
    id: "custom-furniture",
    number: "06",
    title: "Custom Furniture",
    tagline: "Built only for you",
    description:
      "When nothing off the shelf is quite right, we design and commission bespoke furniture — from statement dining tables to built-in wardrobes — crafted by our network of master craftspeople to fit your space precisely.",
    features: [
      "Bespoke design and technical drawings",
      "Material selection — timber, metal, stone, fabric",
      "Handcrafted by vetted UK and European makers",
      "Built-in joinery and storage solutions",
      "Statement centrepiece furniture design",
    ],
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80",
    imgAlt: "Custom bespoke furniture in minimalist room",
    reverse: true,
  },
];

export default function ServicesList() {
  return (
    <section id="services-list" className="bg-warm-white border-t border-taupe">
      {services.map((s) => (
        <ServiceDetail key={s.id} {...s} />
      ))}
    </section>
  );
}
