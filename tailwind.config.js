/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem", xl: "2.5rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        navy: {
          DEFAULT: "rgb(var(--navy-rgb) / <alpha-value>)",
          800: "rgb(var(--navy-800-rgb) / <alpha-value>)",
          700: "rgb(var(--navy-700-rgb) / <alpha-value>)",
        },
        brand: "rgb(var(--brand-rgb) / <alpha-value>)",
        electric: "rgb(var(--electric-rgb) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          soft: "rgb(var(--accent-soft-rgb) / <alpha-value>)",
          deep: "rgb(var(--accent-deep-rgb) / <alpha-value>)",
        },
        paper: "rgb(var(--paper-rgb) / <alpha-value>)",
        mist: "rgb(var(--mist-rgb) / <alpha-value>)",
        line: "rgb(var(--line-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Variable"', '"IBM Plex Sans"', "system-ui", "sans-serif"],
        display: ['"IBM Plex Sans Variable"', '"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Sans Variable"', '"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      letterSpacing: { label: "0.18em" },
      maxWidth: { reading: "68ch" },
      transitionTimingFunction: { editorial: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: { "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both", marquee: "marquee 42s linear infinite" },
    },
  },
  plugins: [],
};
