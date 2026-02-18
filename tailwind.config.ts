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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          DEFAULT: "#a09078",
          light: "#c4b8a8",
          dark: "#7d7060",
          50: "#f8f6f3",
          100: "#eee9e2",
          200: "#e0d8cc",
          300: "#c4b8a8",
          400: "#a09078",
          500: "#8d7c64",
          600: "#7d7060",
          700: "#665c50",
          800: "#564e45",
          900: "#4a433c",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        serif: ["Georgia", "'Times New Roman'", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
