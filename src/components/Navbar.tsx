"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { profile } from "@/data/profile";

const NAV_SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const resumeUrl = `${basePath}/resume.pdf`;

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // ---------- Scroll-spy via IntersectionObserver ----------
  const setupObserver = useCallback(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const sectionEls = NAV_SECTIONS.map(({ id }) =>
      document.getElementById(id)
    ).filter(Boolean) as HTMLElement[];

    if (sectionEls.length === 0) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Pick the entry with the largest intersection ratio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sectionEls.forEach((el) => observerRef.current!.observe(el));
  }, []);

  useEffect(() => {
    // Delay slightly so DOM sections are rendered
    const timer = setTimeout(setupObserver, 300);
    return () => {
      clearTimeout(timer);
      observerRef.current?.disconnect();
    };
  }, [setupObserver]);

  // ---------- Lock body scroll when mobile menu is open ----------
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // ---------- Smooth scroll helper ----------
  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-luxuryGoldMuted bg-luxuryDark/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* ---- Logo / Name ---- */}
        <Link
          href="/"
          className="text-gold-gradient font-display text-lg font-bold tracking-wide"
        >
          {profile.name}
        </Link>

        {/* ---- Desktop links ---- */}
        <ul className="hidden gap-6 text-sm font-medium tracking-wide text-luxuryTextSecondary md:flex">
          {NAV_SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className={`transition-colors duration-200 hover:text-luxuryGold ${
                  activeSection === id ? "text-luxuryGold" : ""
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* ---- Resume button (desktop) ---- */}
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-md border border-luxuryGold/60 px-4 py-1.5 text-sm font-medium text-luxuryGold transition-colors duration-200 hover:bg-luxuryGold/10 md:inline-block"
        >
          Resume
        </a>

        {/* ---- Hamburger (mobile) ---- */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="relative z-50 flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <motion.span
            className="block h-[2px] w-6 rounded-full bg-luxuryTextPrimary"
            animate={
              menuOpen
                ? { rotate: 45, y: 7, transition: { duration: 0.25 } }
                : { rotate: 0, y: 0, transition: { duration: 0.25 } }
            }
          />
          <motion.span
            className="block h-[2px] w-6 rounded-full bg-luxuryTextPrimary"
            animate={
              menuOpen
                ? { opacity: 0, transition: { duration: 0.15 } }
                : { opacity: 1, transition: { duration: 0.15 } }
            }
          />
          <motion.span
            className="block h-[2px] w-6 rounded-full bg-luxuryTextPrimary"
            animate={
              menuOpen
                ? { rotate: -45, y: -7, transition: { duration: 0.25 } }
                : { rotate: 0, y: 0, transition: { duration: 0.25 } }
            }
          />
        </button>
      </nav>

      {/* ---- Mobile fullscreen overlay ---- */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-luxuryDark/95 backdrop-blur-lg md:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          >
            {NAV_SECTIONS.map(({ id, label }, i) => (
              <motion.button
                key={id}
                onClick={() => scrollTo(id)}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ delay: 0.08 * i, duration: 0.3 }}
                className={`font-display text-2xl tracking-wider transition-colors duration-200 hover:text-luxuryGold ${
                  activeSection === id
                    ? "text-luxuryGold"
                    : "text-luxuryTextSecondary"
                }`}
              >
                {label}
              </motion.button>
            ))}

            {/* Resume link in mobile menu */}
            <motion.a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ delay: 0.08 * NAV_SECTIONS.length, duration: 0.3 }}
              className="mt-4 rounded-md border border-luxuryGold/60 px-6 py-2 text-lg font-medium text-luxuryGold transition-colors duration-200 hover:bg-luxuryGold/10"
            >
              Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
