/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: {
          950: '#0B0907',
          900: '#0F0D0B',
          850: '#14110E',
          800: '#1B1612',
          700: '#27201A',
          600: '#392F26',
        },
        brass: {
          200: '#F0DFC2',
          300: '#E5CA9B',
          400: '#D4B07A',
          500: '#C49A5E',
          600: '#A37B43',
          700: '#7B5B30',
        },
        cream: {
          50: '#FBF8F3',
          100: '#F5EFE6',
          200: '#E9DFCF',
          300: '#D7C8B3',
          400: '#B5A693',
          500: '#918373',
        },
        olive: {
          800: '#2B3026',
          700: '#3A4233',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'radial-gold': 'radial-gradient(ellipse at center, rgba(196, 154, 94, 0.14) 0%, rgba(15, 13, 11, 0) 68%)',
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'marquee-reverse': 'marquee-reverse 42s linear infinite',
        'slow-spin': 'spin 28s linear infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.75', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
}
