/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FC8019',
          dark: '#E56D0A',
          light: '#FFF3E8',
          soft: '#FFE5CC',
        },
        charcoal: {
          DEFAULT: '#282C3F',
          light: '#3D4152',
          muted: '#686B78',
          subtle: '#93959F',
        },
        surface: '#F5F6F8',
        success: {
          DEFAULT: '#15803D',
          light: '#DCFCE7',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(40, 44, 63, 0.06)',
        'card-hover': '0 10px 28px rgba(40, 44, 63, 0.12)',
        nav: '0 2px 16px rgba(40, 44, 63, 0.05)',
      },
    },
  },
  plugins: [],
};
