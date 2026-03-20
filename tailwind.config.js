/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#a38071',
          600: '#8a685b',
          700: '#694e43',
          800: '#4a372f',
          900: '#2b1f1a',
        },
        sage: {
          100: '#eef2ee',
          200: '#d5e0d5',
          300: '#bacbb9',
          400: '#9db49c',
          500: '#7c967b',
          600: '#647c62',
          700: '#4d604b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
