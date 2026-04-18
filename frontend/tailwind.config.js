/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9ecff',
          500: '#2b7fff',
          600: '#1e66d9',
          700: '#1a53b0',
        },
      },
    },
  },
  plugins: [],
}
