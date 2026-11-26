/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#000000',
        surface: {
          secondary: '#0A0A0A',
          elevated: '#111111',
        },
        text: {
          primary: '#F5F5F5',
          secondary: '#929292',
          muted: '#666666',
        },
        accent: {
          DEFAULT: '#C6FF00',
          hover: '#b5ea00',
        },
        border: {
          subtle: 'rgba(255, 255, 255, 0.10)',
          'subtle-hover': 'rgba(255, 255, 255, 0.25)',
        },
      },
      fontFamily: {
        sans: [
          'Manrope',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        display: [
          '"Space Grotesk"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        tight: '-0.015em',
        widest: '0.18em',
        ultra: '0.25em',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
      },
      screens: {
        xs: '420px',
        '2xl': '1536px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [],
};
