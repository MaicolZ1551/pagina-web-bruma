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
        bruma: {
          black: "#050505",
          "black-soft": "#0A0A0A",
          "black-muted": "#101010",
          surface: "#121212",
          "surface-hover": "#161616",
          "surface-elevated": "#1A1A1A",
          gold: "#C8A26A",
          "gold-light": "#D4B07B",
          "gold-dark": "#B68C54",
          cream: "#F3EEE8",
          muted: "#BEB8B0",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderColor: {
        gold: "rgba(212, 176, 123, 0.15)",
      },
      boxShadow: {
        premium: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
        "gold-glow": "0 0 30px rgba(200, 162, 106, 0.15)",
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
