/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'fixon-red': '#E63946',
        'fixon-orange': '#F77F00',
        'fixon-dark': '#2B2D42',
        'fixon-light': '#F8F9FA',
      },
      backgroundImage: {
        'fixon-gradient': 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
        'fixon-gradient-hover': 'linear-gradient(135deg, #d32f3d 0%, #e67300 100%)',
      },
      boxShadow: {
        'fixon-glow': '0 0 30px rgba(247, 127, 0, 0.3)',
        'fixon-card': '0 10px 40px rgba(0, 0, 0, 0.1)',
      },
      backdropBlur: {
        'fixon': '12px',
      },
    },
  },
  plugins: [],
}
