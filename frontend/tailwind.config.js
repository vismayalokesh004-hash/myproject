/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0F19',
        card: '#111825',  
        cardBorder: '#1c2438',
        overlay: '#1A233A',
        primary: '#32F5EB',
        secondary: '#B587FA',
        textMain: '#F8FAFC',
        textMuted: '#94A3B8',
        neonBlue: '#32F5EB',
        neonPink: '#B587FA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(to right, #B587FA, #32F5EB)',
      }
    },
  },
  plugins: [],
}
