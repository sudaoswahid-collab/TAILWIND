/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",   // آبی
        secondary: "#9333EA", // بنفش
        danger: "#DC2626",    // قرمز
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
      },
      backgroundImage: {
        'hero-pattern': "url('/images/hero-bg.png')",
        'footer-texture': "url('/images/footer-texture.png')",
      },
    },
  },
  plugins: [],
}
