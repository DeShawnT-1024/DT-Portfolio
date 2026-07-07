/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Colors read from CSS variables defined in src/index.css.
      // To recolor the whole site, edit the hex values there (one place).
      colors: {
        asphalt: "var(--asphalt)",
        concrete: "var(--concrete)",
        "concrete-2": "var(--concrete-2)",
        rail: "var(--rail)",
        amber: "var(--amber)",
        teal: "var(--teal)",
        chalk: "var(--chalk)",
        "chalk-dim": "var(--chalk-dim)",
      },
      fontFamily: {
        // Font families read from CSS variables in src/index.css.
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      maxWidth: {
        rink: "1200px",
      },
      boxShadow: {
        "glow-amber": "0 0 40px -8px rgba(255, 145, 66, 0.45)",
        "glow-teal": "0 0 40px -8px rgba(47, 217, 196, 0.40)",
        panel: "0 18px 50px -24px rgba(0, 0, 0, 0.75)",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        "cue-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        "cue-bounce": "cue-bounce 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
