import { profile } from "@/data/profile";
import ScrollReveal from "./ScrollReveal";
import ThreeDTilt from "./ThreeDTilt";

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <ThreeDTilt className="h-full rounded-lg border border-luxuryGoldMuted bg-luxuryCard/60 p-6 backdrop-blur transition-all hover:shadow-[0_10px_30px_rgba(212,175,55,0.06)]">
      <h3 className="font-display text-sm font-bold tracking-widest text-luxuryGold uppercase border-b border-luxuryGoldMuted/50 pb-3">
        {title}
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded border border-luxuryGoldMuted/40 bg-luxuryDark/50 px-3 py-1.5 text-xs font-medium tracking-wide text-luxuryTextPrimary transition-all duration-300 hover:border-luxuryGold hover:text-luxuryGoldLight"
          >
            {item}
          </span>
        ))}
      </div>
    </ThreeDTilt>
  );
}

const skillCategories: { title: string; key: keyof typeof profile.skills }[] = [
  { title: "Languages", key: "languages" },
  { title: "Frontend Development", key: "frontend" },
  { title: "Backend Basics", key: "backend" },
  { title: "Tools & Technologies", key: "tools" },
  { title: "Soft Skills", key: "soft" },
];

export default function Skills() {
  const { skills } = profile;

  return (
    <section id="skills" className="border-b border-luxuryGoldMuted/50 bg-luxuryDark/95 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-display text-2xl font-bold tracking-wider text-gold-gradient uppercase pb-10 text-center sm:text-3xl">
          Core Expertise
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={category.key} delay={index * 0.1}>
              <SkillGroup title={category.title} items={skills[category.key]} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
