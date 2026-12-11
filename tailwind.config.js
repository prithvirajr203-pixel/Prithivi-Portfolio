/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        background: "#080808",
        surface: "#111111",
        "surface-light": "#171717",
        gold: {
          DEFAULT: "#F5C542",
          bright: "#FBBF24",
        },
        silver: {
          DEFAULT: "#A1A1AA",
          light: "#D4D4D8",
        },
        offwhite: "#FFFFFF",
        muted: "#71717A",
        line: "rgba(255, 255, 255, 0.10)",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        gold: "0 10px 24px -16px rgba(0,0,0,0.2)",
        "gold-sm": "0 6px 16px -12px rgba(0,0,0,0.2)",
      },
      keyframes: {
        pulseGold: {
          "0%, 100%": { opacity: 1, boxShadow: "0 0 0 0 rgba(245,197,66,0.35)" },
          "50%": { opacity: 0.6, boxShadow: "0 0 0 6px rgba(245,197,66,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        pulseGold: "pulseGold 2.4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
