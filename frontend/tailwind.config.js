/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 0 1px rgba(99, 102, 241, 0.2), 0 20px 45px rgba(15, 23, 42, 0.45)',
      },
    },
  },
  plugins: [],
};