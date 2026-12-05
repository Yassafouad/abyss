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
        ink: "#02070b",
        abyss: "#04121b",
        foam: "#e8f5f2",
        mist: "#9bb8bb",
        aqua: "#7fe7dc",
        bio: "#5cf2d6",
        violet: "#9880ff",
        abyssborder: "rgba(174, 224, 221, 0.16)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        widest: "0.24em",
        superwide: "0.4em",
      },
      boxShadow: {
        glass: "0 24px 80px rgba(0, 0, 0, 0.32)",
        glow: "0 0 40px rgba(92, 242, 214, 0.16)",
      },
      animation: {
        "slow-spin": "spin 24s linear infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        drift: "drift 12s ease-in-out infinite",
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
