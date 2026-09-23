/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#03060c',
          900: '#050a14',
          800: '#0b1422',
        },
        ink: '#e9eef5',
        gold: {
          DEFAULT: '#ffd98a',
          deep: '#e0a82e',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        deva: ['"Tiro Devanagari Sanskrit"', 'serif'],
      },
    },
  },
  plugins: [],
}
