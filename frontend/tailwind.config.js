/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        soroban: {
          dark: "#0f172a",
          card: "#1e293b",
          accent: "#6366f1",
          muted: "#94a3b8",
        },
      },
    },
  },
  plugins: [],
};
