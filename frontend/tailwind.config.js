/** @type {import('tailwindcss').Config} */
export default {
  content: {
    relative: true,
    files: ['./index.html', './src/**/*.{ts,tsx}'],
  },
  theme: {
    extend: {
      // Theme tokens (see src/index.css). Under the "apple" theme these resolve to
      // pure white/black, so existing classes such as `text-white/70` render unchanged.
      fontFamily: {
        sans: ['var(--font-sans)'],
      },
      colors: {
        white: 'rgb(var(--color-ink) / <alpha-value>)',
        black: 'rgb(var(--color-shade) / <alpha-value>)',
        sky: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          700: '#0369a1',
        },
      },
    },
  },
  plugins: [],
};
