import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cocoa: {
          900: "#2B1710",
          800: "#3A2015",
          700: "#4A2A1C",
          600: "#5E3524",
          500: "#7A4B32",
        },
        gold: {
          300: "#E8C77A",
          400: "#D4A54A",
          500: "#B9852F",
        },
        cream: {
          50: "#FBF7F1",
          100: "#F6EDE0",
          200: "#EDE0CB",
        },
        pistachio: {
          500: "#8FA662",
        },
        ruby: {
          500: "#B54A5E",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(212, 165, 74, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
