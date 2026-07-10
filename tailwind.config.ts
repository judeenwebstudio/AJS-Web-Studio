import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05070d",
        night: "#09111f",
        cobalt: "#0b4fff",
        royal: "#0a2a66",
        mist: "#e8eef8"
      },
      boxShadow: {
        glow: "0 0 60px rgba(11, 79, 255, 0.22)",
        glass: "0 24px 80px rgba(5, 7, 13, 0.18)"
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
