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
          bg: "#05070a",
          surface: "rgba(18, 22, 30, 0.55)",
          elevated: "rgba(28, 34, 46, 0.72)",
          border: "rgba(255, 255, 255, 0.12)",
          muted: "#9aa3b2",
          text: "#ffffff",
          accent: "#39ff6a",
          accentDim: "#22c55e",
          coral: "#ff6b3d",
          coralDeep: "#e54826",
          orange: "#ff7a18",
          purple: "#c026ff",
          cyan: "#00d4ff",
          warning: "#f5a524",
          danger: "#ff3b4e",
          success: "#39ff6a",
          info: "#00d4ff",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(57, 255, 106, 0.35)",
        "glow-sm": "0 0 12px rgba(57, 255, 106, 0.25)",
        "glow-coral": "0 0 24px rgba(255, 107, 61, 0.4)",
        "glow-cyan": "0 0 20px rgba(0, 212, 255, 0.35)",
        "glow-purple": "0 0 20px rgba(192, 38, 255, 0.35)",
        "glow-orange": "0 0 20px rgba(255, 122, 24, 0.35)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.45)",
      },
      backgroundImage: {
        "cta-gradient": "linear-gradient(90deg, #ff8a3d 0%, #e54826 100%)",
        "aurora":
          "radial-gradient(ellipse 60% 50% at 20% 20%, rgba(57,255,106,0.18), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 30%, rgba(0,212,255,0.12), transparent 55%), radial-gradient(ellipse 40% 50% at 60% 80%, rgba(192,38,255,0.1), transparent 55%)",
      },
      borderRadius: {
        glass: "1rem",
        pill: "9999px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 1s infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
