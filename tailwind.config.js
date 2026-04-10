/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'dm-sans': ['var(--font-dm-sans)', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'outfit': ['var(--font-outfit)', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#1456f0',
          pink: '#ea5ec1',
          dark: '#181e25',
          sky: '#3daeff',
        },
        primary: {
          200: '#bfdbfe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        col: {
          text00: '#222222',
          text04: '#45515e',
          muted: '#8e8e93',
        },
      },
      boxShadow: {
        'card': '0px 4px 6px rgba(0, 0, 0, 0.08)',
        'brand': '0px 0px 15px rgba(44, 30, 116, 0.16)',
        'elevated': '0px 12px 16px -4px rgba(36, 36, 36, 0.08)',
        'ambient': '0px 0px 22.576px rgba(0, 0, 0, 0.08)',
      },
      borderRadius: {
        'pill': '9999px',
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
    },
  },
  plugins: [],
};
