import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./*.{ts,tsx,html}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0b",
        panel: "#101012",
        line: "#1d1d20",
        ink: "#ededed",
        sub: "#9a9aa0",
        ember: "#ff7a2f",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: { float: "float 6s ease-in-out infinite" },
    },
  },
  plugins: [],
};

export default config;
