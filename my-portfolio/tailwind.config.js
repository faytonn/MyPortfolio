/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0D10",
        surface: "#11151A",
        raised: "#151A20",
        ink: "#E8E1D4",
        muted: "#989189",
        line: "#2A2F35",
        brass: "#B8893C",
        copper: "#9A5C35",
        danger: "#A85245",
      },
      fontFamily: {
        serif: ["Spectral", "Times New Roman", "serif"],
        sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        mechanical: "6px",
      },
    },
  },
  plugins: [],
};
