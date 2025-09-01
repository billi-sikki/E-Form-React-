/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // Adjust if your files are elsewhere
  ],
  theme: {
    extend: {
      fontFamily: {
        LatoItalic: ['Lato-Italic', 'sans-serif'],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};