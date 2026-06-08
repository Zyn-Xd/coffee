/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./app/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50: "#fdf8f3",
          100: "#f5e6d3",
          200: "#e8d5c0",
          300: "#d4b896",
          400: "#c4a47a",
          500: "#b08d5f",
          600: "#9a7a4f",
          700: "#7d6340",
          800: "#5c4a30",
          900: "#3d3120",
        },
        mocha: {
          50: "#f7f3ef",
          100: "#e8ddd3",
          200: "#d4c0ad",
          300: "#bfa088",
          400: "#a88263",
          500: "#8b6b4e",
          600: "#6d523d",
          700: "#4f3b2d",
          800: "#35271d",
          900: "#1f1711",
        },
        cream: "#FAF3EB",
        coffee: {
          light: "#C4A47A",
          DEFAULT: "#8B6B4E",
          dark: "#3D3120",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.6s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
