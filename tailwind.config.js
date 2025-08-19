
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        card: {
          light: "#ffffff",
          dark: "#0b0f16"
        }
      }
    },
  },
  plugins: [],
}
