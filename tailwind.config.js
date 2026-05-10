/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fefdf0',
          100: '#fdf9d0',
          200: '#fbf0a0',
          300: '#f8e264',
          400: '#f4ce2c',
          500: '#D4AF37',
          600: '#b8920e',
          700: '#93710d',
          800: '#795b11',
          900: '#674c15',
        },
        dark: {
          900: '#0a0a0f',
          800: '#0f0f1a',
          700: '#141428',
          600: '#1a1a35',
          500: '#1e1e3f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.8s ease-out forwards',
        'slide-left': 'slideLeft 0.6s ease-out forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'float':      'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:    { '0%': { opacity: 0, transform: 'translateY(30px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:    { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideLeft: { '0%': { opacity: 0, transform: 'translateX(-30px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        pulseGold: { '0%,100%': { boxShadow: '0 0 0 0 rgba(212,175,55,0.4)' }, '50%': { boxShadow: '0 0 0 15px rgba(212,175,55,0)' } },
        float:     { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-20px)' } },
      },
      backgroundImage: {
        'gold-gradient':    'linear-gradient(135deg, #D4AF37 0%, #f4ce2c 50%, #D4AF37 100%)',
        'dark-gradient':    'linear-gradient(135deg, #0a0a0f 0%, #141428 50%, #0a0a0f 100%)',
        'hero-overlay':     'linear-gradient(to bottom, rgba(10,10,15,0.7) 0%, rgba(10,10,15,0.85) 100%)',
      },
      boxShadow: {
        'gold':     '0 4px 30px rgba(212,175,55,0.3)',
        'gold-lg':  '0 10px 60px rgba(212,175,55,0.4)',
        'dark':     '0 4px 30px rgba(0,0,0,0.5)',
        'glass':    '0 8px 32px rgba(0,0,0,0.3)',
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
};
