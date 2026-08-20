/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        atb: {
          burgundy: '#7B001C',
          'burgundy-hover': '#600016',
          'burgundy-light': '#9B1A35',
          'burgundy-50': '#FDF2F4',
          'burgundy-100': '#F9E4E8',
          grey: '#F4F5F7',
          'grey-dark': '#E2E4E9',
          dark: '#1E232A',
          gold: '#D4AF37'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
