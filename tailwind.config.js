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
          purple: '#7c6ff7',
          'purple-dark': '#6B5CE7',
          'purple-deeper': '#5b4fcf',
          navy: '#12123a',
          'navy-light': '#1a1a3e',
          'navy-card': '#1e1e4a',
        },
      },
      backgroundImage: {
        'modal-header': 'linear-gradient(135deg, #5b4fcf 0%, #2d2b8a 100%)',
        'hero-banner': 'linear-gradient(135deg, #6B5CE7 0%, #2d2b8a 100%)',
      },
    },
  },
  plugins: [],
}
