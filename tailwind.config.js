/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        baloo: ['Baloo2', 'sans-serif'],
        "black-ops-one": ["Black Ops One", "system-ui"]
      },
      colors: {
        'primary-yellow': '#FFD54F'
      }
    },
  },
  plugins: [],
}

