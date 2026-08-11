"use client";

import { profile } from "@/data/profile";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import ThreeDTilt from "./ThreeDTilt";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-luxuryDark border-b border-luxuryGoldMuted/50 py-20"
    >
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-display text-2xl font-bold tracking-wider text-gold-gradient uppercase pb-10 text-center sm:text-3xl">
          Featured Creations
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profile.projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <ThreeDTilt className="rounded-lg border border-luxuryGoldMuted bg-luxuryCard/55 backdrop-blur flex flex-col justify-between hover:shadow-[0_15px_40px_rgba(212,175,55,0.08)] h-full">
                {/* Project Image */}
                {project.image && (
                  <div className="relative w-full h-40 overflow-hidden rounded-t-lg mb-4">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-white tracking-wide">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-luxuryTextSecondary font-light">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-luxuryGoldMuted/20 bg-luxuryDark/60 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-luxuryGoldLight"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-6 flex gap-4">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-luxuryGold hover:text-luxuryGoldLight transition-colors text-xs font-semibold uppercase tracking-wider"
                      >
                        Source Code →
                      </a>
                    </div>
                  </div>
                </div>
              </ThreeDTilt>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
