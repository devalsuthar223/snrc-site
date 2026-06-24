/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        primary: '#1f4ed8',
        'primary-dark': '#173ca7',
        secondary: '#06b6d4',
        accent: '#f59e0b',
        muted: '#5c6b80',
        line: '#dbe4f0',
        text: '#142033',
      },
      boxShadow: {
        soft: '0 20px 50px rgba(20, 32, 51, 0.08)',
      },
    },
  },
  plugins: [],
}
