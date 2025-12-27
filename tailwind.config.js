/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'lg-desktop': '1100px',
        'logo-bp': '1099px',
      },
      colors: {
        'primary': {
          DEFAULT: '#a78bfa',       // Lilac primary
          'dark': '#a78bfa'         // Same lilac for dark theme
        },
        'accent': {
          DEFAULT: '#c4b5fd',       // Lighter lilac accent
          'dark': '#c4b5fd'         // Same accent for dark theme
        },
        
        // --- Palet Warna Adaptif ---
        'light-bg': '#f3f6fa',      // Latar belakang utama mode terang
        'light-card': '#ffffff',    // Latar kartu mode terang
        'light-text': '#1a202c',     // Teks utama mode terang
        'light-subtle': '#718096',  // Teks sekunder mode terang
        'light-border': '#e2e8f0',  // Border mode terang

        'dark-bg': '#1a1625',       // Dark purple/lilac background
        'dark-card': '#251b35',     // Darker purple/lilac card
        'dark-text': '#e9d5ff',      // Light lilac text
        'dark-subtle': '#c4b5fd',    // Lilac subtle text
        'dark-border': '#4c1d95',   // Deep purple border
      },
      fontFamily: {
        sans: ["Fredoka", "Baloo 2", "Quicksand", "system-ui", "sans-serif"],
      },
      boxShadow: {
        'subtle': '0 4px 12px 0 rgba(0, 0, 0, 0.05)',
        'subtle-dark': '0 6px 20px 0 rgba(0, 0, 0, 0.4)',
        'accent': '0 0 20px rgba(196, 181, 253, 0.5)',
        'primary': '0 0 20px rgba(167, 139, 250, 0.4)',
      },
      keyframes: {
        gradientShine: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        "gradient-shine": "gradientShine 5s linear infinite",
        "spin-slow": "spinSlow 10s linear infinite",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'sky-gradient': 'linear-gradient(180deg, #a0d8f5 0%, #f3f6fa 100%)',
        'dark-sky-gradient': 'radial-gradient(ellipse at bottom, #2d1b3d 0%, #1a1625 100%)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

