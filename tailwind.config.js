/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#120b16',
        maroon: {
          50: '#f8eee8',
          100: '#efd7c9',
          200: '#dfb19a',
          300: '#ca8460',
          400: '#b96243',
          500: '#a84832',
          600: '#8f392a',
          700: '#7a2f1d',
          800: '#62261b',
          900: '#4b1d16',
          950: '#36130f',
        },
        gold: {
          50: '#fff9e9',
          100: '#f7e7b7',
          200: '#e6c85d',
          300: '#caa24a',
          400: '#b78628',
          500: '#9a6b1d',
        },
        parchment: '#fff8ef',
        ink: '#251714',
      },
      boxShadow: {
        glow: '0 20px 60px rgba(122, 47, 29, 0.24)',
      },
    },
  },
  plugins: [],
}
