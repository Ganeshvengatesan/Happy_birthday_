/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'romantic-pink': '#FFC1CC',
        'light-coral': '#F08080',
        'ivory': '#FFFFF0',
        'romantic-gold': '#FFD700',
        'deep-red': '#C71585',
        'hot-pink': '#FF69B4',
        'soft-pink': '#FFB6C1',
        'rose-gold': '#E8B4B8'
      },
      fontFamily: {
        'dancing': ['Dancing Script', 'cursive'],
        'parisienne': ['Parisienne', 'cursive'],
        'lora': ['Lora', 'serif']
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'heart-float': 'heartFloat 8s linear infinite',
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        heartFloat: {
          '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
          '5%': { opacity: '0.3' },
          '15%': { opacity: '0.8' },
          '85%': { opacity: '0.8' },
          '95%': { opacity: '0.3' },
          '100%': { transform: 'translateY(-100vh) rotate(360deg)', opacity: '0' }
        },
        'heart-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
          '50%': { transform: 'scale(1.1)', opacity: '1' }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        }
      }
    },
  },
  plugins: [],
}