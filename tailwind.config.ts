import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        branza: {
          black: "#060806",
          "black-soft": "#080A08",
          "black-muted": "#0B0F0B",
          surface: "#0E1610",
          "surface-hover": "#112014",
          "surface-elevated": "#15281A",
          green: "#355E3B",
          "green-secondary": "#27442D",
          "green-dark": "#1B2F1F",
          cream: "#F7F3EC",
          "cream-soft": "#F2EEE7",
          "cream-muted": "#E9E2D8",
          warm: "#DCC5A0",
          "warm-dark": "#CDB28A",
          muted: "#A89B8A",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        script: ["var(--font-great-vibes)", "cursive"],
      },
      borderColor: {
        warm: "rgba(220, 197, 160, 0.15)",
      },
      borderRadius: {
        branza: "0.375rem",
      },
      boxShadow: {
        premium: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
        "green-glow": "0 0 30px rgba(53, 94, 59, 0.2)",
        "warm-glow": "0 0 20px rgba(220, 197, 160, 0.1)",
      },
      transitionDuration: {
        premium: "500ms",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
