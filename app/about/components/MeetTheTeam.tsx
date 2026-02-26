import Image from "next/image";

interface MemberProps {
  name: string;
  role: string;
  bio: string;
  img: string;
}

function MemberCard({ name, role, bio, img }: MemberProps) {
  return (
    <div className="group">
      <div className="relative aspect-[3/4] overflow-hidden mb-5">
        <Image
          src={img}
          alt={`${name} — ${role}`}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-500" />
      </div>
      <div className="border-l-2 border-gold pl-4">
        <h3 className="font-serif text-[19px] sm:text-xl font-normal text-charcoal mb-0.5">
          {name}
        </h3>
        <p className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-gold mb-3">
          {role}
        </p>
        <p className="font-sans text-[13px] font-light leading-[1.7] text-stone">
          {bio}
        </p>
      </div>
    </div>
  );
}

const team = [
  {
    name: "Elena Mercer",
    role: "Founder & Creative Director",
    bio: "Trained at the AA, Elena brings 18 years of design thinking to every project.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "James Whitfield",
    role: "Lead Architect",
    bio: "With a background in structural engineering, James ensures our visions are as buildable as beautiful.",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Priya Nair",
    role: "Senior Interior Designer",
    bio: "Priya specialises in residential projects, blending cultural storytelling with modern minimalist principles.",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Lucas Berne",
    role: "Head of 3D Visualisation",
    bio: "Lucas translates concepts into photorealistic renders that make client decisions effortless.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Sofia Castillo",
    role: "Commercial Design Lead",
    bio: "Sofia has delivered award-winning hospitality interiors across Europe and the Middle East.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Oren Tal",
    role: "Project Manager",
    bio: "Oren is the engine behind every on-time, on-budget delivery across 14 countries.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
];

export default function MeetTheTeam() {
  return (
    <section id="team" className="py-16 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-10 lg:mb-16 gap-5">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-4">
              The People
            </p>
            <div className="w-10 h-px bg-gold mb-6" />
            <h2
              className="font-serif font-light leading-[1.1] text-charcoal"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              Meet the Team
            </h2>
          </div>
          <p className="font-sans text-[14px] font-light leading-[1.85] text-stone max-w-xs">
            28 specialists. One shared obsession: spaces that feel exactly
            right.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 lg:gap-y-14">
          {team.map((m) => (
            <MemberCard key={m.name} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
