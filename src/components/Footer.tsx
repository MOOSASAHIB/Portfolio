import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-luxuryDark py-12">
      {/* Gold gradient top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-luxuryGold/30 to-transparent" />

      <div className="mx-auto max-w-5xl px-6 pt-10">
        <div className="grid items-center gap-8 sm:grid-cols-3">
          {/* ── Left: Copyright ── */}
          <div className="text-center sm:text-left">
            <p className="text-sm tracking-wide text-luxuryTextSecondary">
              &copy; {year}{" "}
              <span className="font-display font-semibold text-luxuryGold">
                {profile.name}
              </span>
              . All rights reserved.
            </p>
          </div>

          {/* ── Center: Quick nav links (hidden on mobile) ── */}
          <nav className="hidden sm:flex items-center justify-center gap-6">
            {["About", "Projects", "Experience", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs font-semibold uppercase tracking-wider text-luxuryTextSecondary transition-colors hover:text-luxuryGold"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* ── Right: Social icons ── */}
          <div className="flex items-center justify-center gap-5 sm:justify-end">
            {/* GitHub */}
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub profile"
              className="text-luxuryTextSecondary transition-colors hover:text-luxuryGold"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LinkedIn profile"
              className="text-luxuryTextSecondary transition-colors hover:text-luxuryGold"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            {/* Email */}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="text-luxuryTextSecondary transition-colors hover:text-luxuryGold"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className="h-5 w-5"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 4l-10 8L2 4" />
              </svg>
            </a>
          </div>
        </div>

        {/* Tagline */}
        <p className="mt-8 text-center text-xs tracking-wide text-luxuryTextSecondary/50">
          Made with passion &amp; precision
        </p>
      </div>
    </footer>
  );
}
