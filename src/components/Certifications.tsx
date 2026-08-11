import { profile } from "@/data/profile";
import type { CertificationItem } from "@/data/profile";
import ScrollReveal from "./ScrollReveal";
import ThreeDTilt from "./ThreeDTilt";

function CertCard({ cert }: { cert: CertificationItem }) {
  const isInProgress = cert.status === "in-progress";
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const certUrl = cert.url
    ? cert.url.startsWith("http")
      ? cert.url
      : `${basePath}${cert.url}`
    : undefined;

  return (
    <ThreeDTilt className="h-full rounded-lg border border-luxuryGoldMuted bg-luxuryCard/60 p-6 backdrop-blur">
      {/* Status badge */}
      <div className="mb-4">
        {isInProgress ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-luxuryGold/40 bg-gradient-to-r from-luxuryGold/20 via-luxuryGoldLight/30 to-luxuryGold/20 px-3 py-1 text-xs font-semibold tracking-wider text-luxuryGoldLight uppercase animate-pulse">
            ◆ In Progress
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
            ✓ Completed
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="font-display text-base font-bold text-white">
        {cert.title}
      </h3>

      {/* Issuer */}
      <p className="text-sm text-luxuryGoldLight mt-2">{cert.issuer}</p>

      {/* Date */}
      <p className="text-xs text-luxuryTextSecondary mt-1">{cert.date}</p>

      {/* Certificate link */}
      {certUrl && (
        <a
          href={certUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-medium text-luxuryGold transition-colors duration-300 hover:text-luxuryGoldLight"
        >
          View Certificate →
        </a>
      )}
    </ThreeDTilt>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="bg-luxuryDark border-b border-luxuryGoldMuted/50 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-display text-2xl font-bold tracking-wider text-gold-gradient uppercase pb-10 text-center sm:text-3xl">
          Certifications &amp; Credentials
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {profile.certifications.map((cert, index) => (
            <ScrollReveal key={cert.title} delay={index * 0.1}>
              <CertCard cert={cert} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
