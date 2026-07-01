/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        saffron: {
          50:  '#fff8f0',
          100: '#ffecd3',
          200: '#ffd4a0',
          300: '#ffb86a',
          400: '#ff9933',
          500: '#ff6b00',
          600: '#e55c00',
          700: '#c24d00',
          800: '#9e3e00',
          900: '#7a3000',
        },
        maroon: {
          50:  '#fdf2f2',
          100: '#fde0e0',
          200: '#fbb5b5',
          300: '#f47c7c',
          400: '#e84545',
          500: '#c41e3a',
          600: '#a01730',
          700: '#800000',
          800: '#6b0000',
          900: '#570000',
        },
        indigo: {
          900: '#1B0032',
          950: '#0D0020',
        },
        gold: {
          300: '#fde68a',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        // Warm cream — Vedic Sunrise light theme base
        cream: '#FFF8E7',
        // Deeper cream shades used in light-mode cards
        'cream-card': '#FDF0CE',
        'cream-border': '#F0D9A8',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        devanagari: ['Noto Sans Devanagari', 'sans-serif'],
      },
      backgroundImage: {
        'saffron-gradient': 'linear-gradient(135deg, #FF9933 0%, #FF6B00 50%, #C41E3A 100%)',
        'indigo-gradient': 'linear-gradient(135deg, #1B0032 0%, #3D0B6B 50%, #1B0032 100%)',
        'gold-gradient': 'linear-gradient(135deg, #fde68a 0%, #f59e0b 50%, #d97706 100%)',
        'dawn-gradient': 'linear-gradient(180deg, #ff6b00 0%, #ff9933 30%, #ffd4a0 100%)',
        // Vedic Sunrise light-mode decorative header
        'vedic-header': 'linear-gradient(160deg, #FFF8E7 0%, #FDF0CE 100%)',
        // Warm temple card bg
        'temple-card': 'linear-gradient(135deg, #FFFEF9 0%, #FFF4D6 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
        'saffron-glow': '0 0 30px rgba(255, 153, 51, 0.4)',
        'gold-glow': '0 0 20px rgba(245, 158, 11, 0.5)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
