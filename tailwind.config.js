/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0D2C54',
          dark: '#081D38',
          light: '#1A447A',
          soft: '#EEF3F9',
        },
        gold: {
          DEFAULT: '#F4B400',
          dark: '#D99E00',
          light: '#FFD24D',
          soft: '#FFF8E1',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};