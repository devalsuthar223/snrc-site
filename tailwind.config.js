/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        snrc: { red: '#B91C1C', dark: '#1F2937' }
      }
    },
  },
  plugins: [],
}
