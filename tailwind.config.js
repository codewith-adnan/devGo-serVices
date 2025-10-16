/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkTeal: "var(--dark-teal)",
        priColor: "var(--priColor)",
        secColor: "var(--secColor)",
        borderColor: "var(--borderColor)",
        textColor: "var(--textColor)",
        formBg: "var(--form-bg)",
      },
    },
  },
  plugins: [],
};
