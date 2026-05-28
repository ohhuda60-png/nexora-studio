/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        darkbg: '#0B0B0F',
        darkcard: 'rgba(20, 20, 28, 0.6)',
        neonpurple: '#8B5CF6',
        neonblue: '#06B6D4',
        neonpink: '#EC4899',
        lighttext: '#E2E8F0'
      },
      animation: {
        'gradient-bg': 'pulseGradient 8s ease infinite',
        'float': 'floating 3s ease-in-out infinite',
      },
      keyframes: {
        pulseGradient: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        floating: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
