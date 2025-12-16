/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        softcard: `0 -20px 40px rgba(0,0,0,0.06),0 20px 40px rgba(0,0,0,0.06),0 -10px 30px rgba(0,120,255,0.08), 0 10px 30px rgba(0,120,255,0.08),0 -10px 30px rgba(255,0,120,0.08),0 10px 30px rgba(255,0,120,0.08)`,
      }
    },
  },
  plugins: [],
};
