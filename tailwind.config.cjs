/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./modules/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"]
      },
      colors: {
        primary: {
          DEFAULT: "#0EA5E9",
          dark: "#0369A1"
        },
        accent: "#F97316",
        success: "#22C55E",
        warning: "#FACC15",
        danger: "#EF4444"
      }
    }
  },
  plugins: []
};

