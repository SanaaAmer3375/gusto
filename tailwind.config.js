/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#B8864E',
          light:   '#F5EDE0',
          dark:    '#8C6030',
          glow:    'rgba(184,134,78,0.18)',
        },
        accent: '#A0392E',
      },
      fontFamily: {
        body:    ['Poppins', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      borderRadius: {
        sm: '10px',
        md: '16px',
        lg: '22px',
        xl: '32px',
      },
      boxShadow: {
        sm: '0 2px 8px rgba(0,0,0,.06)',
        md: '0 6px 24px rgba(0,0,0,.09)',
        lg: '0 16px 48px rgba(0,0,0,.12)',
      },
      keyframes: {
        fadeUp:    { from: { opacity:'0', transform:'translateY(24px)' }, to: { opacity:'1', transform:'none' } },
        cardIn:    { from: { opacity:'0', transform:'translateY(16px) scale(.97)' }, to: { opacity:'1', transform:'none' } },
        toastIn:   { from: { opacity:'0', transform:'translateY(16px)' }, to: { opacity:'1', transform:'none' } },
        pulse:     { '0%,100%': { opacity:'1' }, '50%': { opacity:'.45' } },
        shimmer:   { from: { backgroundPosition:'200% 0' }, to: { backgroundPosition:'-200% 0' } },
        heartPop:  { '0%,100%':{ transform:'scale(1)' }, '50%':{ transform:'scale(1.45)' } },
        inkMove:   { from: { opacity: '.6' }, to: { opacity: '1' } },
        modalIn:   { from: { opacity:'0', transform:'scale(.95) translateY(12px)' }, to: { opacity:'1', transform:'none' } },
      },
      animation: {
        'fade-up':  'fadeUp .55s cubic-bezier(.4,0,.2,1) both',
        'card-in':  'cardIn .42s cubic-bezier(.4,0,.2,1) both',
        'toast-in': 'toastIn .3s ease both',
        'skeleton': 'shimmer 1.8s linear infinite',
        'heart-pop':'heartPop .25s ease',
        'modal-in': 'modalIn .35s cubic-bezier(.4,0,.2,1) both',
      },
    },
  },
  plugins: [],
}
