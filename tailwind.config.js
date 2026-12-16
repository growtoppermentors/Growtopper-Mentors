/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#1CC84C',
          indigo: '#4E14F9',
          mint: '#D5EFEA',
          sand: '#F2EAD0',
          rose: '#F3DCE7',
          lavender: '#E8ECFA',
          lemon: '#F7FAD4',
          aqua: '#D6F8F3',
          ink: '#222220',
          light: '#F6FBFA',
          dark: '#1D1E1C',
          gray: '#5A5E5B',
        }
      },
      fontFamily: {
        sans: ['Satoshi', 'Outfit', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Satoshi', 'system-ui', 'sans-serif'],
        satoshi: ['Satoshi', 'Outfit', 'system-ui', 'sans-serif'],
      },
      animation: {
        'shimmer': 'shimmer 3s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
      },
    },
  },
  plugins: [],
}
