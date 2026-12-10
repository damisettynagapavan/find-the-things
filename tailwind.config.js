/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040812',
          900: '#070E1D',
          800: '#0C172E',
          700: '#132242',
        },
        cyan: {
          400: '#22D3EE',
          500: '#06B6D4',
        },
        teal: {
          400: '#2DD4BF',
          500: '#14B8A6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(4, 8, 18, 0.36)',
        'glow-cyan': '0 0 24px -4px rgba(6, 182, 212, 0.25)',
      },
    },
  },
  plugins: [],
};
