"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "./ScrollReveal";
import { profile } from "@/data/profile";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting contact form", error);
      alert("Error sending message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="bg-luxuryDark border-b border-luxuryGoldMuted/50 py-20"
    >
      <div className="mx-auto max-w-5xl px-6">
        {/* Section Heading */}
        <h2 className="mb-14 text-center font-display text-2xl font-bold tracking-wider text-gold-gradient uppercase sm:text-3xl">
          Get In Touch
        </h2>

        <div className="grid gap-12 md:grid-cols-2">
          {/* ── Left Column: Contact Info ── */}
          <ScrollReveal>
            <div className="flex flex-col gap-6">
              <h3 className="font-display text-xl text-white">
                Let&apos;s Connect
              </h3>
              <p className="leading-7 text-luxuryTextSecondary">
                Currently open to full-time engineering roles, freelance
                integrations, and creative collaborations.
              </p>

              {/* Contact links */}
              <div className="flex flex-col gap-4 mt-2">
                {/* Email */}
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-3 text-sm text-luxuryTextPrimary transition-colors hover:text-luxuryGold"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="h-5 w-5 shrink-0 text-luxuryGold"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 4l-10 8L2 4" />
                  </svg>
                  {profile.email}
                </a>

                {/* Location */}
                <span className="inline-flex items-center gap-3 text-sm text-luxuryTextSecondary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="h-5 w-5 shrink-0 text-luxuryGold"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  {profile.location}
                </span>

                {/* GitHub */}
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-luxuryTextPrimary transition-colors hover:text-luxuryGold"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5 shrink-0 text-luxuryGold"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>

                {/* LinkedIn */}
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-luxuryTextPrimary transition-colors hover:text-luxuryGold"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5 shrink-0 text-luxuryGold"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* ── Right Column: Contact Form ── */}
          <ScrollReveal delay={0.2}>
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-luxuryGold/30 bg-luxuryCard/40 p-10 text-center backdrop-blur">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="mb-4 h-12 w-12 text-luxuryGold"
                >
                  <path
                    d="M9 12l2 2 4-4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <h4 className="font-display text-lg font-semibold text-white">
                  Message sent!
                </h4>
                <p className="mt-2 text-sm text-luxuryTextSecondary">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                action="https://api.web3forms.com/submit"
                method="POST"
                className="flex flex-col gap-5 rounded-xl border border-luxuryGoldMuted/30 bg-luxuryCard/40 p-6 backdrop-blur sm:p-8"
              >
                <input
                  type="hidden"
                  name="access_key"
                  value="00ced8f8-c9c2-4c18-a06f-f4c6118985d8"
                />

                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-luxuryTextSecondary mb-2 block"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded-lg border border-luxuryGoldMuted bg-luxuryCard/60 px-4 py-3 text-sm text-luxuryTextPrimary placeholder:text-luxuryTextSecondary/60 focus:border-luxuryGold focus:outline-none focus:ring-1 focus:ring-luxuryGold/30 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-luxuryTextSecondary mb-2 block"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-luxuryGoldMuted bg-luxuryCard/60 px-4 py-3 text-sm text-luxuryTextPrimary placeholder:text-luxuryTextSecondary/60 focus:border-luxuryGold focus:outline-none focus:ring-1 focus:ring-luxuryGold/30 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-luxuryTextSecondary mb-2 block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project or opportunity…"
                    className="w-full resize-none rounded-lg border border-luxuryGoldMuted bg-luxuryCard/60 px-4 py-3 text-sm text-luxuryTextPrimary placeholder:text-luxuryTextSecondary/60 focus:border-luxuryGold focus:outline-none focus:ring-1 focus:ring-luxuryGold/30 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-lg bg-gradient-to-r from-luxuryGold to-luxuryGoldLight px-6 py-3 text-sm font-semibold tracking-wider text-luxuryDark shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all hover:scale-[1.02] hover:brightness-110"
                >
                  Send Message
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
