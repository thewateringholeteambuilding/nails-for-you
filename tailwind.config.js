/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#faf6f1',
        'cream-dark': '#f0e9de',
        terra: '#c2703e',
        'terra-dark': '#a85f33',
        'terra-subtle': 'rgba(194, 112, 62, 0.1)',
        sage: '#5e8c61',
        ink: '#2d2a26',
        'ink-muted': '#7a7164',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', '"Helvetica Neue"', 'sans-serif'],
        accent: ['"Caveat"', 'cursive'],
      },
    },
  },
  plugins: [],
}
