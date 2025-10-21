/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      colors: {
        'brandColor': '#8D021F',
        
      },
      fontFamily: {
        Poppins: ["Poppins", "sans-serif"],
        Heading: ["Bodoni Moda", "sans-serif"],
        body: ["Lato", "sans-serif"]
      },
    },
  },

  plugins: [
    require('daisyui'),
    require("tailwindcss-animate")
  ],
  daisyui: {
    themes: [], // This disables all DaisyUI themes
  },
};