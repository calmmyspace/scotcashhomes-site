/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#f3f0ff', 100: '#e9e3ff', 200: '#d4c9ff', 300: '#b49dff', 400: '#9165ff', 500: '#673de6', 600: '#5a2dcc', 700: '#4a22aa', 800: '#3d1d8a', 900: '#2f1c6a', 950: '#1a0e3d' },
      },
    },
  },
  plugins: [],
}
