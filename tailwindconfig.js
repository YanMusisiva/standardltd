/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"], // pour texte normal
        roboto: ["var(--font-roboto)", "sans-serif"], // si tu veux l’utiliser séparément
        mono: ["var(--font-ibm-mono)", "monospace"], // monospace
      },
    },
  },
  plugins: [],
};
