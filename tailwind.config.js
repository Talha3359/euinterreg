module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0B1B3A",
          navy2: "#102A56",
          blue: "#1D4ED8",
          surface: "#F5F8FF",
          line: "#D7E3FF",
        },
      },
      boxShadow: {
        soft: "0 18px 50px rgba(16, 42, 86, 0.12)",
      },
    },
  },
  plugins: [],
};
