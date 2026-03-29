/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          900: '#0D1117',
          800: '#161B22',
          700: '#21262D',
          600: '#30363D',
          500: '#3D444D',
        },
        primary: '#E6EDF3',
        muted: '#8B949E',
        accent: {
          blue: '#58A6FF',
          'blue-dim': '#1F3A5F',
        },
        wait: {
          green: '#3FB950',
          'green-bg': 'rgba(63,185,80,0.15)',
          yellow: '#D29922',
          'yellow-bg': 'rgba(210,153,34,0.15)',
          red: '#F85149',
          'red-bg': 'rgba(248,81,73,0.15)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 1.5s infinite',
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(-4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', maxHeight: '0' },
          to: { opacity: '1', maxHeight: '2000px' },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    'text-wait-green', 'text-wait-yellow', 'text-wait-red',
    'bg-wait-green', 'bg-wait-yellow', 'bg-wait-red',
    'bg-wait-green-bg', 'bg-wait-yellow-bg', 'bg-wait-red-bg',
    'border-wait-green', 'border-wait-yellow', 'border-wait-red',
  ],
}
