/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // Bronze accent palette
        'accent': {
          light: '#D1A56D',
          DEFAULT: '#B08D57',
          soft: 'rgba(176, 141, 87, 0.15)',
        },
        // Gunmetal background palette
        'surface': {
          primary: '#0F1115',
          secondary: '#14181E',
          card: '#1D222B',
          hover: '#222838',
        },
        // Text palette
        'ink': {
          primary: '#ECECEC',
          secondary: '#A7ADB7',
          muted: '#6B7280',
        },
        // Border palette
        'border': {
          subtle: 'rgba(255,255,255,0.06)',
          accent: 'rgba(176,141,87,0.22)',
        },
        // Keep a neutral scale for compatibility
        'neutral': {
          '50': '#f8fafc',
          '100': '#ECECEC',
          '200': '#d1d5db',
          '300': '#A7ADB7',
          '400': '#6B7280',
          '500': '#4B5563',
          '600': '#374151',
          '700': '#2a313e',
          '800': '#1D222B',
          '850': '#181C22',
          '900': '#14181E',
          '950': '#0F1115',
        },
        // Legacy primary → bronze for backward compat
        'primary': {
          light: '#D1A56D',
          DEFAULT: '#B08D57',
          dark: '#8B6B3D',
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'caret-blink': 'caretBlink 0.75s step-end infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        caretBlink: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'currentColor' },
        },
      },
    }
  },
  plugins: [],
}