/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#1e3a8a", // Professional blue
        secondary: "#3b82f6", // Lighter blue
        accent: "#f8fafc", // Light gray/white
        dimWhite: "rgba(255, 255, 255, 0.9)",
        dimBlue: "rgba(59, 130, 246, 0.1)",
        textPrimary: "#1e293b", // Dark gray for text
        textSecondary: "#64748b", // Medium gray for secondary text
        background: "#ffffff", // Pure white background
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
    },
    screens: {
      xs: "480px",
      ss: "620px",
      sm: "768px",
      md: "1060px",
      lg: "1200px",
      xl: "1700px",
    },
  },
  plugins: [],
};