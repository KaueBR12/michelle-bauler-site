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
          offwhite: "#FAF6F0",
          "offwhite-soft": "#FAF8F5",
          nude: "#EFE4D6",
          "nude-light": "#F7F2EA",
          "nude-card": "#F5EFE6",
          rose: "#C88A83",
          "rose-dark": "#B76E79",
          "rose-soft": "#F4E3E0",
          champagne: "#E6D4C1",
          "champagne-light": "#F8F3ED",
          gold: "#C5A059",
          "gold-light": "#E8D8B6",
          taupe: "#6E6763",
          dark: "#2A2624",
          "dark-muted": "#403A36",
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(183, 110, 121, 0.08)',
        'card': '0 15px 35px -5px rgba(42, 38, 36, 0.05)',
        'glow': '0 0 25px rgba(200, 138, 131, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
