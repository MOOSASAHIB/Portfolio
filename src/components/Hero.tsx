"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import TypeWriter from "./TypeWriter";

/* ── Particle Background ─────────────────────────────────────── */

interface Particle {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  size: number;
  oscillationSpeed: number;
  oscillationDistance: number;
  baseX: number;
  phase: number;
}

function useParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function createParticles() {
      if (!canvas) return;
      particles = [];
      const count = 50;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: 0.15 + Math.random() * 0.35,
          opacity: 0.1 + Math.random() * 0.4,
          size: 2 + Math.random() * 1,
          oscillationSpeed: 0.002 + Math.random() * 0.004,
          oscillationDistance: 15 + Math.random() * 25,
          baseX: Math.random() * canvas.width,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    function draw(time: number) {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.y -= p.speed;
        p.x = p.baseX + Math.sin(time * p.oscillationSpeed + p.phase) * p.oscillationDistance;

        // Reset particle when it drifts off top
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.baseX = Math.random() * canvas.width;
          p.x = p.baseX;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    animationId = requestAnimationFrame(draw);

    window.addEventListener("resize", () => {
      resize();
      createParticles();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return canvasRef;
}

/* ── Framer Motion Variants ──────────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
  },
});

/* ── Hero Component ──────────────────────────────────────────── */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const resumeUrl = `${basePath}/resume.pdf`;

export default function Hero() {
  const canvasRef = useParticleCanvas();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-luxuryGoldMuted bg-luxuryDark py-24 sm:py-32 lg:py-40"
    >
      {/* ── Ambient Glow Orbs ── */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-10 top-1/4 h-72 w-72 animate-float-slow rounded-full bg-luxuryGold/10 opacity-30 blur-[80px]" />
        <div className="absolute right-1/4 -top-20 h-96 w-96 animate-pulse-slow rounded-full bg-luxuryGoldLight/5 opacity-20 blur-[100px]" />
        <div className="absolute -right-10 bottom-10 h-80 w-80 animate-float-medium rounded-full bg-luxuryGold/10 opacity-20 blur-[90px]" />
      </div>

      {/* ── Particle Canvas ── */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      />

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-between gap-12 px-6 lg:flex-row lg:items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ── Left Column: Text ── */}
        <div className="flex-1">
          {/* Location */}
          <motion.p
            className="mb-4 text-xs font-semibold uppercase tracking-widest text-luxuryGold sm:text-sm"
            variants={fadeUp(0.2)}
          >
            {profile.location}
          </motion.p>

          {/* Name */}
          <motion.h1
            className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
            variants={fadeUp(0.4)}
          >
            <span className="block text-gold-gradient">{profile.name}</span>
          </motion.h1>

          {/* TypeWriter Title */}
          <motion.div
            className="mt-4"
            variants={fadeUp(0.6)}
          >
            <TypeWriter
              texts={[
                profile.title,
                "Frontend Developer",
                "Cybersecurity Enthusiast",
              ]}
              className="font-display text-lg font-medium tracking-wide text-luxuryGoldLight sm:text-2xl"
            />
          </motion.div>

          {/* Summary */}
          <motion.p
            className="mt-6 max-w-2xl text-base leading-8 text-luxuryTextSecondary sm:text-lg"
            variants={fadeUp(0.8)}
          >
            {profile.summary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            variants={fadeUp(1.0)}
          >
            <a
              href="#projects"
              className="rounded bg-gradient-to-r from-luxuryGold to-luxuryGoldLight px-6 py-3 text-sm font-semibold tracking-wider text-luxuryDark shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all hover:scale-105 hover:brightness-110"
            >
              View Projects
            </a>
            <a
              href={resumeUrl}
              className="rounded border border-luxuryGoldMuted bg-luxuryCard/45 px-6 py-3 text-sm font-semibold tracking-wider text-luxuryTextPrimary backdrop-blur transition-all hover:border-luxuryGold hover:bg-luxuryCard"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="rounded border border-luxuryGoldMuted bg-luxuryCard/45 px-6 py-3 text-sm font-semibold tracking-wider text-luxuryTextPrimary backdrop-blur transition-all hover:border-luxuryGold hover:bg-luxuryCard"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* ── Right Column: Avatar ── */}
        <motion.div
          className="hidden lg:flex"
          variants={fadeUp(0.6)}
        >
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-2 border-luxuryGold shadow-[0_0_40px_rgba(212,175,55,0.2)] sm:h-56 sm:w-56">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-luxuryGold/5 blur-md" />
            {/* Initials */}
            <span className="relative font-display text-4xl font-bold text-gold-gradient sm:text-6xl">
              MS
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
