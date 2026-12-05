import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cool clinical white
        paper: {
          50: "#FFFFFF",
          100: "#F5FAFD",
          200: "#E8F2F9",
          300: "#D3E6F2",
        },
        ink: {
          900: "#0F1C28",
          800: "#1E2C3A",
          700: "#34495C",
          600: "#4D6275",
          500: "#6B7F91",
          400: "#97A8B8",
        },
        // Primary: sky blue
        brand: {
          50: "#EBF7FE",
          100: "#CDEBFB",
          200: "#A6DBF6",
          300: "#7CCBF2",
          400: "#38B0E8",
          500: "#1597D6",
          600: "#0B7DBA",
          700: "#09659A",
          800: "#0A4F78",
          900: "#0B3550",
        },
        // Warm accent, used sparingly
        accent: {
          50: "#FFF4EE",
          100: "#FFE2D2",
          400: "#FF9F75",
          500: "#F27E52",
          600: "#C95A30",
          700: "#A44620",
        },
      },
      fontFamily: {
        display: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        "tightest": "-0.02em",
        "ultra": "0.16em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.85" },
          "50%": { transform: "scale(1.04)", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        riseIn: "riseIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        fadeIn: "fadeIn 1.2s ease-out forwards",
        sway: "sway 9s ease-in-out infinite",
        breathe: "breathe 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
