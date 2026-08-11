"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import ScrollReveal from "./ScrollReveal";

/* ── Framer Motion Heading Variant ───────────────────────────── */

const headingVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;

/* ── About Component ─────────────────────────────────────────── */

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-luxuryGoldMuted/50 bg-luxuryDark"
    >
      <div className="mx-auto max-w-5xl px-6 py-20">
        {/* ── Section Heading ── */}
        <motion.h2
          className="mb-12 text-center font-display text-2xl font-bold uppercase tracking-wider text-gold-gradient sm:text-3xl"
          variants={headingVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          About Me
        </motion.h2>

        {/* ── Two-Column Layout ── */}
        <div className="grid gap-12 md:grid-cols-2">
          {/* ── Left Column: About Text ── */}
          <ScrollReveal delay={0.1}>
            <div className="border-l-2 border-luxuryGold pl-6 sm:pl-8">
              <p className="max-w-3xl text-base leading-8 text-luxuryTextSecondary sm:text-lg">
                {profile.about}
              </p>
            </div>
          </ScrollReveal>

          {/* ── Right Column: Stats Grid ── */}
          <div className="grid grid-cols-2 gap-4">
            {profile.stats.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={0.15 + index * 0.1}>
                <div className="rounded-lg border border-luxuryGoldMuted bg-luxuryCard/60 p-6 text-center transition-colors hover:border-luxuryGold/30">
                  <span className="font-display text-3xl font-bold text-gold-gradient">
                    {stat.value}
                  </span>
                  <p className="mt-2 text-xs uppercase tracking-widest text-luxuryTextSecondary">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
