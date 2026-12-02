/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FDFBF7',
          100: '#F7F3EB',
          200: '#EFE7D8',
          300: '#DFCBB3',
          400: '#C4A482',
          500: '#9C6F44',
          600: '#7E522B',
          700: '#5C381B',
          800: '#3D2310',
          900: '#1F1208',
        },
        surface: {
          50: '#FFFFFF',
          100: '#FAFAFA',
          200: '#F4F5F7',
          300: '#E5E7EB',
          400: '#D1D5DB',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'soft-lg': '0 10px 30px -4px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 20px 35px -5px rgba(0, 0, 0, 0.09), 0 0 1px 1px rgba(156, 111, 68, 0.15)',
      }
    },
  },
  plugins: [],
}
