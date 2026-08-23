/** @type {import('tailwindcss').Config} */
import animations from '@midudev/tailwind-animations';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Acento único del sistema. En claro sube a 700 para mantener contraste.
        primary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
          950: '#3b0764',
        },
        // Fondo neutro casi negro y su tinta clara.
        ink: '#0a0a0c',
        chalk: '#f5f5f7',
        graphite: '#1d1d1f',
        // Tonos funcionales: solo codifican categoría o estado, nunca texto ni botones.
        category: {
          webapp: '#a855f7',
          ecommerce: '#3b82f6',
          mobile: '#30d158',
          ai: '#ff9f0a',
        },
      },
      fontFamily: {
        sans: ['Instrument Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'Menlo', 'monospace'],
      },
      // El tracking se aprieta a medida que el texto crece.
      letterSpacing: {
        display: '-0.040em',
        title: '-0.032em',
        card: '-0.022em',
        snug: '-0.012em',
        body: '-0.003em',
        caption: '0.004em',
        label: '0.100em',
      },
      borderRadius: {
        control: '14px',
        panel: '22px',
        card: '26px',
      },
      boxShadow: {
        card: '0 22px 60px rgba(0, 0, 0, 0.42)',
        chrome: '0 18px 50px rgba(0, 0, 0, 0.50)',
        'card-light': '0 20px 54px rgba(0, 0, 0, 0.08)',
      },
      backdropBlur: {
        material: '30px',
        control: '24px',
      },
      transitionTimingFunction: {
        // Aproximación CSS del resorte por defecto (damping 1.0, response 0.3).
        spring: 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [animations],
};
