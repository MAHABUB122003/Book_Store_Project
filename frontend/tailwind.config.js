/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#F59E0B',
        'primary-dark': '#D97706',
        'primary-light': '#FBBF24',
        'secondary': '#0B1229',
        'secondary-light': '#17224A',
        'secondary-dark': '#070C1C',
        'ink': '#334155',
        'accent': '#FF5841',
        'cream': '#FAF6F0',
      },
      fontFamily: {
        'heading': ["Playfair Display", "serif"],
        'body': ["Montserrat", "sans-serif"],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(11, 18, 41, 0.06)',
        'card': '0 10px 40px rgba(11, 18, 41, 0.10)',
        'navy': '0 8px 30px rgba(11, 18, 41, 0.25)',
      },
      backgroundImage: {
        'hero-pattern': "radial-gradient(circle at 85% 15%, rgba(245,158,11,0.15), transparent 45%), radial-gradient(circle at 15% 85%, rgba(245,158,11,0.08), transparent 40%)",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out',
      },
    },
  },
  plugins: [],
}
