/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Light mode colors
        primary: {
          DEFAULT: "#0f5238",
          50: "#f0f9f6",
          100: "#e1f3ed",
          200: "#c3e7db",
          300: "#a5dbc9",
          400: "#86cfb7",
          500: "#68c3a5",
          600: "#2d6a4f",
          700: "#0f5238",
          800: "#0a3a27",
          900: "#051d15",
        },
        "on-primary": "#ffffff",
        "primary-container": "#2d6a4f",
        "on-primary-container": "#a8e7c5",

        secondary: {
          DEFAULT: "#3f6653",
          50: "#f3f7f5",
          100: "#e8efec",
          200: "#d1dedb",
          300: "#b9cec9",
          400: "#a2bdb7",
          500: "#8aada5",
          600: "#5a997a",
          700: "#3f6653",
          800: "#2a4437",
          900: "#15221a",
        },
        "on-secondary": "#ffffff",

        tertiary: {
          DEFAULT: "#735c00",
          50: "#fbf8f0",
          100: "#f7f1e0",
          200: "#efe3c0",
          300: "#e6d4a0",
          400: "#dec680",
          500: "#d6b860",
          600: "#b89540",
          700: "#735c00",
          800: "#503c00",
          900: "#2d2300",
        },
        "on-tertiary": "#ffffff",

        background: "#fff8f3",
        "on-background": "#1f1b14",
        surface: "#fff8f3",
        "on-surface": "#1f1b14",
        "surface-bright": "#fff8f3",
        "surface-dim": "#e2d9ce",
        "surface-container": "#f6ece1",
        "surface-container-low": "#fcf2e7",
        "surface-container-high": "#f1e7dc",
        "surface-container-highest": "#ebe1d6",
        "surface-variant": "#ebe1d6",
        "on-surface-variant": "#404943",

        outline: "#707973",
        "outline-variant": "#bfc9c1",

        error: "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
      },
      fontFamily: {
        headline: ["Noto Serif", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        label: ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        sm: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      boxShadow: {
        editorial: "0 8px 24px rgba(31, 27, 20, 0.04)",
      },
    },
  },
  plugins: [
    function ({ addBase, theme }) {
      addBase({
        // Dark mode colors
        ".dark": {
          "--primary": "149, 212, 179",
          "--on-primary": "0, 44, 32",
          "--primary-container": "0, 66, 49",
          "--on-primary-container": "177, 240, 206",
          "--secondary": "165, 208, 185",
          "--on-secondary": "20, 48, 37",
          "--tertiary": "233, 195, 73",
          "--on-tertiary": "64, 49, 0",
          "--background": "26, 22, 19",
          "--on-background": "237, 228, 216",
          "--surface": "26, 22, 19",
          "--on-surface": "237, 228, 216",
          "--surface-container": "35, 31, 27",
          "--surface-container-low": "30, 26, 23",
          "--surface-container-high": "46, 41, 38",
          "--surface-variant": "71, 78, 73",
          "--on-surface-variant": "201, 197, 188",
          "--outline": "147, 148, 138",
          "--outline-variant": "71, 78, 73",
          "--error": "242, 184, 181",
          "--on-error": "105, 0, 5",
        },
      });
    },
  ],
};
