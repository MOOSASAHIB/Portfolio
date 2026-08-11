import type { Metadata } from "next";
import { Cinzel, Outfit } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moosa Sahib PM | AI & ML Student & Web Developer Portfolio",
  description:
    "Portfolio of Moosa Sahib PM — First-year AI & ML student and web developer crafting premium digital experiences with React, Next.js, and modern web technologies.",
  keywords: [
    "Moosa Sahib PM",
    "AI ML Student",
    "Web Developer",
    "React Developer",
    "Next.js",
    "Portfolio",
    "Frontend Developer",
    "Cybersecurity",
  ],
  authors: [{ name: "Moosa Sahib PM" }],
  creator: "Moosa Sahib PM",
  openGraph: {
    title: "Moosa Sahib PM | AI & ML Student & Web Developer",
    description:
      "Pioneering the intersection of intelligence systems and high-end frontend craftsmanship. Explore my projects, skills, and professional journey.",
    url: "https://moosasahib.github.io/PORTFOLIO/",
    siteName: "Moosa Sahib PM Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moosa Sahib PM | AI & ML Student & Web Developer",
    description:
      "Pioneering the intersection of intelligence systems and high-end frontend craftsmanship.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Moosa Sahib PM",
    jobTitle: "AI & ML Student & Web Developer",
    url: "https://moosasahib.github.io/PORTFOLIO/",
    email: "moosasahib10@gmail.com",
    sameAs: [
      "https://github.com/MOOSASAHIB",
      "https://linkedin.com/in/moosasahib",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Noorul Islam Centre for Higher Education",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Web Development",
      "React",
      "Next.js",
      "Cybersecurity",
    ],
  };

  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${outfit.variable} scroll-smooth`}
    >
      <head>
        <meta name="theme-color" content="#070A13" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-luxuryDark text-luxuryTextPrimary font-sans antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
