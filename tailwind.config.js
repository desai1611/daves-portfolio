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
          green: '#00665E',
          'green-glow': 'rgba(0, 102, 94, 0.35)',
          black: '#0A0A0A',
          'near-black': '#111111',
          gray: '#E5E5E5',
        }
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s infinite alternate',
      },
      keyframes: {
        pulseGlow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 102, 94, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 102, 94, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
