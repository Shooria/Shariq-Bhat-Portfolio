import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F3EC",
        stone: "#EFE8D9",
        charcoal: "#28241F",
        champagne: "#B08D57",
        "champagne-light": "#C9A96E",
        "warm-grey": "#D9CFBE",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["7rem", { lineHeight: "0.95", letterSpacing: "-0.01em" }],
        "display-lg": ["5rem", { lineHeight: "1", letterSpacing: "-0.01em" }],
        "display-md": ["3.25rem", { lineHeight: "1.05" }],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      maxWidth: {
        editorial: "1400px",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
