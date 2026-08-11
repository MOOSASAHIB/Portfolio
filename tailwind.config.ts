import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: "#D4AF37",
        ink: "#F3F4F6",
        luxuryDark: "#070A13",
        luxuryDarkAlt: "#0A0F1C",
        luxuryCard: "#0E1424",
        luxuryCardHover: "#131B30",
        luxuryGold: "#D4AF37",
        luxuryGoldLight: "#E6C280",
        luxuryGoldMuted: "rgba(212, 175, 55, 0.15)",
        luxuryTextPrimary: "#F3F4F6",
        luxuryTextSecondary: "#9CA3AF",
        luxuryBorder: "rgba(212, 175, 55, 0.1)",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        sans: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        "float-slow": "float 10s ease-in-out infinite",
        "float-medium": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse-slow 12s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -30px) scale(1.05)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.95)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "0.5" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
