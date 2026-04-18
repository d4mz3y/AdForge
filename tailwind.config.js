/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#080808',
        dark: '#101010',
        card: '#161616',
        border: '#222222',
        amber: '#F5A623',
        'amber-dim': '#c2831a',
        white: '#F2EDE6',
        muted: '#888888',
        'red-accent': '#E8412A',
      },
      fontFamily: {
        barlow: ['Barlow', 'sans-serif'],
        'barlow-condensed': ['Barlow Condensed', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
