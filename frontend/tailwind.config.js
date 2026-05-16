/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // enable class-based dark mode
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#D4A574',
        roseGold: '#C9935E',
        darkBrown: '#6B4423',
        darkBrownAlt: '#8B6F47',
        cream: '#F5F1E8',
        creamAlt: '#FBF8F3',
        textDark: '#3D2817',
        white: '#FFFFFF',
        brandGold: '#ffcf40',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'Lato', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
