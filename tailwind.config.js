/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#000000',
        foreground: '#F4F4F5',
        muted: '#A1A1AA',
        'muted-dark': '#71717A',
        surface: {
          50: '#18181B',
          100: '#141416',
          200: '#0F0F11',
          300: '#0A0A0C',
        },
        border: {
          subtle: '#27272A',
          DEFAULT: '#3F3F46',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        display: [
          'Syne',
          'Cinzel',
          '"Cabinet Grotesk"',
          'system-ui',
          'sans-serif',
        ],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
};
