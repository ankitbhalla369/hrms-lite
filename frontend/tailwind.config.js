/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#daeafe",
          500: "#2563eb",
          700: "#1d4ed8",
          900: "#172554"
        }
      }
    },
  },
  plugins: [],
};
