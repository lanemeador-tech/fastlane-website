import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#06080b",
        night: "#0d1725",
        steel: "#8f98a6",
        chrome: "#c4ccd8",
        accent: "#162536",
        accentSoft: "#22364d",
        ivory: "#f2f0eb"
      },
      boxShadow: {
        luxe: "0 28px 70px rgba(0, 0, 0, 0.42)",
        chrome: "inset 0 1px 0 rgba(242,240,235,0.14), 0 12px 30px rgba(7, 11, 20, 0.34)"
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at top, rgba(26,42,64,0.26), transparent 32%), radial-gradient(circle at 82% 18%, rgba(196,204,216,0.06), transparent 18%)"
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"]
      }
    }
  },
  plugins: []
};

export default config;
