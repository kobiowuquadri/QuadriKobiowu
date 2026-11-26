/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['DM Sans', 'Segoe UI', 'sans-serif'],
        'mono': ['IBM Plex Mono', 'Consolas', 'monospace'],
      },
      colors: {
        'primary-bg': '#101211',
        'secondary-bg': '#191b1b',
        'accent': '#99c5ff',
        'primary-text': '#f2f3f1',
        'secondary-text': '#aeb4b3',
        'border-color': '#303434',
      },
    },
  },
  plugins: [],
}
