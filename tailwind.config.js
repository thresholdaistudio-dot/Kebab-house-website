/** @type {import('tailwindcss').Config} */
// Stejné nastavení, jaké měl web přes cdn.tailwindcss.com, jen se teď CSS sestaví při buildu (rychlejší web).
export default {
  content: ['./index.html', './admin/index.html', './*.tsx', './components/**/*.tsx', './admin/**/*.tsx', './contexts/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0E0E10',
          darker: '#080809',
          orange: '#F97316',
          red: '#EF4444',
          beige: '#E5E5E5',
          surface: '#18181B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
        alt: ['Montserrat', 'sans-serif'],
      },
      animation: {
        shake: 'shake 0.4s cubic-bezier(.36,.07,.19,.97) both',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        shake: {
          '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
};
