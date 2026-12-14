import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1A73E8",
          50: "#EEF4FE",
          100: "#DCE8FD",
          600: "#1765CC",
          700: "#1557B0",
        },
        heading: "#111827",
        body: "#6B7280",
        surface: "#F5F8FC",
        navy: {
          DEFAULT: "#0B1E3F",
          light: "#132B55",
        },
        star: "#F59E0B",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(17,24,39,0.04), 0 6px 24px -8px rgba(17,24,39,0.10)",
        "card-hover": "0 2px 4px rgba(17,24,39,0.04), 0 18px 40px -12px rgba(17,24,39,0.18)",
        header: "0 4px 24px -6px rgba(17,24,39,0.12)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
        orbit: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "orbit-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(40px, -30px) scale(1.08)" },
          "66%": { transform: "translate(-30px, 25px) scale(0.95)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "bounce-in": {
          "0%": { transform: "scale(0)", opacity: "0" },
          "60%": { transform: "scale(1.12)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "20%": { transform: "rotate(-12deg)" },
          "40%": { transform: "rotate(10deg)" },
          "60%": { transform: "rotate(-6deg)" },
          "80%": { transform: "rotate(4deg)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        "float-slow": "float 7s ease-in-out infinite",
        "pulse-ring": "pulse-ring 1.8s ease-out infinite",
        orbit: "orbit 60s linear infinite",
        "orbit-reverse": "orbit-reverse 60s linear infinite",
        "spin-slow": "orbit 30s linear infinite",
        blob: "blob 18s ease-in-out infinite",
        "gradient-x": "gradient-x 6s ease infinite",
        "bounce-in": "bounce-in 0.7s cubic-bezier(0.34,1.56,0.64,1) both",
        wiggle: "wiggle 0.8s ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
