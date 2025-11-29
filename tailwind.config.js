/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          light: "#fbe7f4",
          DEFAULT: "#f4b6d9",
          dark: "#e38bbd",
        },
      },
      boxShadow: {
        soft: "0 12px 30px rgba(15, 23, 42, 0.06)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
