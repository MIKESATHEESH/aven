/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        black: '#080808',
        white: '#F7F5F2',
        gold: '#C9A84C',
        'gold-light': '#E2C07A',
        'dark': '#111111',
        'dark-mid': '#1a1a1a',
      },
    },
  },
  plugins: [],
}
