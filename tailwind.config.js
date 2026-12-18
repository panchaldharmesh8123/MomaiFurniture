/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF8F5',
        stone: {
          50: '#FAF8F5',
          100: '#F4F0E9',
          200: '#E8E3DA',
          300: '#D8D0C3',
        },
        navy: {
          600: '#2E4369',
          700: '#243758',
          800: '#1D2E4D',
          900: '#182946',
          950: '#111D33',
        },
        brand: {
          50: '#FDFBF7',
          100: '#F7F1E7',
          200: '#EFE3D0',
          300: '#DFC7A5',
          400: '#C49F6E',
          500: '#9C6F44',
          600: '#825932',
          700: '#654222',
          800: '#492E16',
          900: '#2C1B0D',
        },
        surface: {
          50: '#FAF8F5',
          100: '#FFFFFF',
          200: '#F4F0E9',
          300: '#E8E3DA',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Gujarati"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 24px -4px rgba(24, 41, 70, 0.06), 0 1px 4px -1px rgba(24, 41, 70, 0.03)',
        'soft-lg': '0 16px 40px -8px rgba(24, 41, 70, 0.10), 0 4px 12px -2px rgba(24, 41, 70, 0.04)',
        'card-hover': '0 22px 44px -10px rgba(24, 41, 70, 0.12), 0 0 0 1px rgba(156, 111, 68, 0.25)',
      },
      keyframes: {
        fadeSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        modalIn: {
          '0%': { opacity: '0', transform: 'scale(0.96) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-slide-up': 'fadeSlideUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'modal-in': 'modalIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'float-gentle': 'floatGentle 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
