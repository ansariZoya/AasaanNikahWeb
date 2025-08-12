/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'handwriting': ['Dancing Script', 'cursive'],
        'arabic': ['Amiri', 'serif'],
      },
      colors: {
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        pink: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        rose: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        }
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin': 'spin 1s linear infinite',
        'bounce': 'bounce 1s infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'gradient-x': 'gradient-x 3s ease infinite',
        'breathing': 'breathing 4s ease-in-out infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'gentle-glow': 'gentle-glow 3s ease-in-out infinite',
        'letter-glow': 'letter-glow 3s ease-in-out infinite',
        'gentle-heartbeat': 'gentle-heartbeat 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-10px) rotate(120deg)' },
          '66%': { transform: 'translateY(5px) rotate(240deg)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' }
        },
        'gradient-x': {
          '0%, 100%': {
            backgroundSize: '200% 200%',
            backgroundPosition: 'left center'
          },
          '50%': {
            backgroundSize: '200% 200%',
            backgroundPosition: 'right center'
          }
        },
        breathing: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.2' },
          '50%': { transform: 'scale(1.1)', opacity: '0.4' }
        },
        sparkle: {
          '0%, 100%': { opacity: '0.4', transform: 'rotate(0deg) scale(0.8)' },
          '25%': { opacity: '1', transform: 'rotate(90deg) scale(1.2)' },
          '50%': { opacity: '0.6', transform: 'rotate(180deg) scale(1)' },
          '75%': { opacity: '1', transform: 'rotate(270deg) scale(1.1)' }
        },
        'gentle-glow': {
          '0%, 100%': { 
            filter: 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.3))',
            transform: 'scale(1)' 
          },
          '50%': { 
            filter: 'drop-shadow(0 0 20px rgba(245, 158, 11, 0.6))',
            transform: 'scale(1.05)' 
          }
        },
        'letter-glow': {
          '0%, 100%': { textShadow: '0 0 5px rgba(245, 158, 11, 0.3)' },
          '50%': { textShadow: '0 0 15px rgba(245, 158, 11, 0.6), 0 0 25px rgba(126, 226, 209, 0.3)' }
        },
        'gentle-heartbeat': {
          '0%, 100%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.1)' },
          '50%': { transform: 'scale(1.05)' },
          '75%': { transform: 'scale(1.15)' }
        }
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '40px',
        '3xl': '64px',
      }
    },
  },
  plugins: [],
}