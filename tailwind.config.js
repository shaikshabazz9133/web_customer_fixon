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
        // Flat brand primary color used across the app.
        'fixon-primary': '#C62828',
        'fixon-dark': '#2B2D42',
        'fixon-light': '#F8F9FA',
      },
      backgroundImage: {
        // Solid brand color (kept as backgroundImage tokens so all existing
        // `bg-fixon-gradient` usages render the flat color without edits).
        'fixon-gradient': 'linear-gradient(135deg, #C62828 0%, #C62828 100%)',
        'fixon-gradient-hover': 'linear-gradient(135deg, #B71C1C 0%, #B71C1C 100%)',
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
