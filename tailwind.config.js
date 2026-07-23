/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      keyframes: {
        marqueeBottom: {
          "0%": {
            transform: "translateY(0)",
          },
          "100%": {
            transform: "translateY(-50%)",
          },
        },

        marqueeTop: {
          "0%": {
            transform: "translateY(-50%)",
          },
          "100%": {
            transform: "translateY(0)",
          },
        },
      },

      animation: {
        marqueeBottom: "marqueeBottom 20s linear infinite",
        marqueeTop: "marqueeTop 20s linear infinite",
      },
    },
  },

  plugins: [],
};