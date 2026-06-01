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
        ivory:     { DEFAULT: "#F7F2EA", dark: "#EDE5D8" },
        charcoal:  { DEFAULT: "#1C1917", light: "#2D2825" },
        crimson:   { DEFAULT: "#7C2D2D", light: "#9B3838", dark: "#5E2121" },
        gold:      { DEFAULT: "#B8892A", light: "#D4A44C" },
        sage:      { DEFAULT: "#4A6741", light: "#5E8053" },
        sandstone: { DEFAULT: "#C4A882" },
        espresso:  { DEFAULT: "#2D1F14", light: "#3D2B1C" },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans:  ["'Jost'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
