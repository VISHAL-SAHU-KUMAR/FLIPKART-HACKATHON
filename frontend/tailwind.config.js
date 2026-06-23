export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#101418",
        signal: "#0F766E",
        amberline: "#EAB308",
        patrol: "#2563EB",
        alert: "#E11D48",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(16, 20, 24, 0.12)",
      },
    },
  },
  plugins: [],
};
