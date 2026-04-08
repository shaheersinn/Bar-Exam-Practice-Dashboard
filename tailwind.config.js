/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf8f0',
          100: '#f9edda',
          200: '#f0d5a8',
          300: '#e6b96e',
          400: '#c5913a',
          500: '#a07428',
          600: '#845e1f',
          700: '#6b4a18',
          800: '#553a13',
          900: '#3a2810',
        },
        bark: {
          50: '#f4f0eb',
          100: '#e6e0d8',
          200: '#d8d0c6',
          300: '#b5aa9e',
          400: '#a09488',
          500: '#8a7e74',
          600: '#6b6058',
          700: '#4a4038',
          800: '#3a3430',
          900: '#2c2420',
          950: '#1e1810',
        },
        success: {
          light: '#e6f2ec',
          DEFAULT: '#3a8a6a',
          dark: '#2b7a56',
        },
        warning: {
          light: '#fdf3e3',
          DEFAULT: '#c5913a',
          dark: '#a07428',
        },
        danger: {
          light: '#fbe9e6',
          DEFAULT: '#b85446',
          dark: '#a63d2f',
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '14px',
      },
    },
  },
  plugins: [],
};
