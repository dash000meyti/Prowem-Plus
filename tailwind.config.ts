import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        prowem: {
          bg: "#0a0e14",
          surface: "#121820",
          elevated: "#1a222d",
          border: "#2a3544",
          muted: "#8b9bb0",
          text: "#f0f4f8",
          accent: "#c8f542",
          accentDim: "#9bc42e",
          warning: "#f5a524",
          danger: "#ef4444",
          success: "#22c55e",
          info: "#3b82f6",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(180deg, rgba(10,14,20,0.35) 0%, rgba(10,14,20,0.85) 55%, rgba(10,14,20,1) 100%)",
        "section-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(200,245,66,0.08), transparent)",
      },
    },
  },
  plugins: [],
};

export default config;
