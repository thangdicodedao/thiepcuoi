/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wedding-pink': '#fdf2f4',
        'wedding-pink-dark': '#f4e1e6',
        'wedding-gold': '#b89666',
        'wedding-brown': '#6d4c41',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        script: ['Great Vibes', 'cursive'],
      }
    },
  },
  plugins: [],
}
