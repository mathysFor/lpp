/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors: brown/leather/coffee tones
        brown: {
          dark: '#6B4E3D',
          base: '#8B6F47',
          light: '#D4C4A8',
        },
        // Lime green accent
        lime: {
          light: '#B8E986',
          base: '#9FD85F',
        },
        // Chrome/metallic
        chrome: {
          light: '#E8E8E8',
          base: '#C0C0C0',
        },
        // Background
        background: '#FAF8F5',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

