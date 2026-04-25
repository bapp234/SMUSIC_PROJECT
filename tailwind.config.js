/** @type {import('tailwindcss').Config} */
export default {
  content: ["index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary": "#f33a84",
        "dark": "#1a1a1a",
      }
    },
  },
  plugins: [],
}

