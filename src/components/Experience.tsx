"use client";

import { profile } from "@/data/profile";
import ScrollReveal from "./ScrollReveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-luxuryDark border-b border-luxuryGoldMuted/50 py-20"
    >
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-display text-2xl font-bold tracking-wider text-gold-gradient uppercase pb-10 text-center sm:text-3xl">
          Professional Journey
        </h2>

        {/* Timeline Container */}
        <div className="relative pl-10 sm:pl-12">
          {/* Timeline Vertical Line */}
          <div className="timeline-line" />

          {profile.experience.map((item, index) => (
            <div
              key={`${item.company}-${item.role}`}
              className="relative mb-10 last:mb-0"
            >
              {/* Timeline Dot */}
              <div className="timeline-dot" />

              {/* Entry Card */}
              <ScrollReveal direction="left" delay={index * 0.15}>
                <div className="rounded-lg border border-luxuryGoldMuted bg-luxuryCard/60 p-6 backdrop-blur hover:shadow-[0_15px_30px_rgba(212,175,55,0.06)] transition-all">
                  {/* Header */}
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center border-b border-luxuryGoldMuted/30 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {item.role}
                      </h3>
                      <p className="text-sm text-luxuryGoldLight mt-1">
                        {item.company}
                      </p>
                    </div>
                    <span className="inline-block text-xs font-semibold tracking-wider text-luxuryGold uppercase border border-luxuryGoldMuted/50 rounded px-2.5 py-1 bg-luxuryDark/40">
                      {item.start} — {item.end}
                    </span>
                  </div>

                  {/* Bullet Points */}
                  <ul className="mt-4 space-y-3 pl-1 text-sm leading-6 text-luxuryTextSecondary">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="text-luxuryGold mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-luxuryGold" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
