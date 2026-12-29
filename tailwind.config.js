/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        charcoal: '#141414',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3D57A',
          dark: '#A8861E',
        },
        ivory: '#F7F7F7',
        muted: '#A0A0A0',
      },
      fontFamily: {
        arabic: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
        display: ['Cairo', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.18em',
      },
    },
  },
  plugins: [],
};
