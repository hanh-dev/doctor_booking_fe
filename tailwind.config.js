/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#5f6FFF'
      },
      class : {
        'hidden': ''
      },
      gridTemplateColumns:{
        'auto' : 'repeat(auto-fill, minmax(200px, 1fr))'
      }
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.hidden': {
          display: 'none', // Không cần !important
        },
      });
    },
  ],
}