/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        arsenic: {
          100: '#e5e5e5',
          200: '#cccccc',
          300: '#b3b3b3',
          500: '#6b6b6b',
          700: '#424242',
          900: '#1a1a1a',
        },
        ribbon: {
          50: '#f0f0ff',
          200: '#c4c4ff',
          700: '#4f46e5',
        },
      },
    },
  },
  plugins: [],
};
