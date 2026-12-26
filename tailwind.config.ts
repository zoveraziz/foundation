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
        paper: "#F7F5F0",
        surface: "#FFFFFF",
        emeraldDeep: "#0F3D2E",
        emeraldDark: "#0A2A20",
        emeraldSoft: "#EBF2EE",
        ochre: "#B8862D",
        ochreSoft: "#F8F2E4",
        ink: "#1A1D1B",
        muted: "#545B56",
        hairline: "#E4E0D8",
      },
      fontFamily: {
        sans: ["var(--font-hind-siliguri)", "var(--font-inter)", "sans-serif"],
        display: ["var(--font-inter)", "var(--font-hind-siliguri)", "sans-serif"],
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        98: "0.98",
      },
    },
  },
  plugins: [],
};

export default config;
