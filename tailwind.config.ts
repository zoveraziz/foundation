import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        navy: "#0F172A",
        navyMid: "#1E3A5F",
        navySoft: "#EFF4FA",
        amber: "#D97706",
        amberDark: "#B45309",
        amberSoft: "#FEF3C7",
        teal: "#0F766E",
        tealSoft: "#F0FDFA",
        ink: "#0F172A",
        muted: "#475569",
        line: "#E2E8F0",
      },
      fontFamily: {
        sans: ["var(--font-bengali)", "var(--font-jakarta)", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-bengali)", "sans-serif"],
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        92: "0.92",
        98: "0.98",
      },
    },
  },
  plugins: [],
};

export default config;
