/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        baseDark: "#0D0D12",
        baseBlue: "#0052FF",
        baseBlueLight: "#4A8DFF",
        baseNeon: "#66C0FF",
        xpGold: "#FFD700",
        textPrimary: "#FFFFFF",
        textSecondary: "#A0AEC0",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 12px rgba(0, 82, 255, 0.4)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
