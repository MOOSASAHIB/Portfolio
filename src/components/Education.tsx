import { profile } from "@/data/profile";
import ScrollReveal from "./ScrollReveal";
import ThreeDTilt from "./ThreeDTilt";

export default function Education() {
  return (
    <section id="education" className="bg-luxuryDark border-b border-luxuryGoldMuted/50 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-display text-2xl font-bold tracking-wider text-gold-gradient uppercase pb-10 text-center sm:text-3xl">
          Academic Foundation
        </h2>
        <div className="space-y-6">
          {profile.education.map((item, index) => (
            <ScrollReveal key={`${item.school}-${item.degree}`} delay={index * 0.1}>
              <ThreeDTilt className="rounded-lg border border-luxuryGoldMuted bg-luxuryCard/60 p-6 backdrop-blur hover:shadow-[0_15px_30px_rgba(212,175,55,0.06)]">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-luxuryTextSecondary mt-2">
                      {item.school}
                    </p>
                  </div>
                  <span className="inline-block text-xs font-semibold tracking-wider text-luxuryGold uppercase border border-luxuryGoldMuted/50 rounded px-2.5 py-1 bg-luxuryDark/40 self-start sm:self-auto">
                    {item.year}
                  </span>
                </div>

                {/* Highlights */}
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-4 space-y-3 pl-1 text-sm leading-6 text-luxuryTextSecondary border-t border-luxuryGoldMuted/30 pt-4">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="text-luxuryGold mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-luxuryGold" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </ThreeDTilt>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
