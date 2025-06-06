// tailwind.config.js
module.exports = {
  darkMode: "class",
  open: "class",
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],

  theme: {
    extend: {
      screens:{
        'xs': '474px',
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
      },
      colors: {
        primary: {
          DEFAULT: "rgba(var(--primary-300))",
          100: "rgba(var(--primary-100))",
          200: "rgba(var(--primary-200))",
          300: "rgba(var(--primary-300))",
          400: "rgba(var(--primary-400))",
        },
        secondary: {
          100: "rgba(var(--secondary-100))",
          150: "rgba(var(--secondary-150))",
          200: "rgba(var(--secondary-200))",
          250: "rgba(var(--secondary-250))",
          300: "rgba(var(--secondary-300))",
          350: "rgba(var(--secondary-350))",
          400: "rgba(var(--secondary-400))",
          450: "rgba(var(--secondary-450))",
          500: "rgba(var(--secondary-500))",
          550: "rgba(var(--secondary-550))",
          600: "rgba(var(--secondary-600))",
          630: "rgba(var(--secondary-630))",
          650: "rgba(var(--secondary-650))",
          700: "rgba(var(--secondary-700))",
          750: "rgba(var(--secondary-750))",
          800: "rgba(var(--secondary-800))",
          850: "rgba(var(--secondary-850))",
          900: "rgba(var(--secondary-900))",
          950: "rgba(var(--secondary-950))",
          1000: "rgba(var(--secondary-1000))",
        },
        red: {
          100: "rgba(var(--red-100))",
          150: "rgba(var(--red-150))",
          200: "rgba(var(--red-200))",
          300: "rgba(var(--red-300))",
          400: "rgba(var(--red-400))",
          450: "rgba(var(--red-450))",
          500: "rgba(var(--red-500))",
          600: "rgba(var(--red-600))",
          700: "rgba(var(--red-700))",
          800: "rgba(var(--red-800))",
          900: "rgba(var(--red-900))",
        },
        green: {
          100: "rgba(var(--green-100))",
          200: "rgba(var(--green-200))",
          300: "rgba(var(--green-300))",
          400: "rgba(var(--green-400))",
          500: "rgba(var(--green-500))",
          600: "rgba(var(--green-600))",
          700: "rgba(var(--green-700))",
        },
        purple: {
          100: "rgb(var(--purple-100) / <alpha-value>)",
          200: "rgb(var(--purple-200) / <alpha-value>)",
          300: "rgb(var(--purple-300) / <alpha-value>)",
          400: "rgb(var(--purple-400) / <alpha-value>)",
          500: "rgb(var(--purple-500) / <alpha-value>)",
          600: "rgb(var(--purple-600) / <alpha-value>)",
          700: "rgb(var(--purple-700) / <alpha-value>)",
          800: "rgb(var(--purple-800) / <alpha-value>)",
        },
        yellow: {
          100: "rgba(var(--yellow-100))",
          200: "rgba(var(--yellow-200))",
          300: "rgba(var(--yellow-300))",
        },
        slate: {
          100: "rgba(var(--slate-100))",
          200: "rgba(var(--slate-200))",
          300: "rgba(var(--slate-300))",
          400: "rgba(var(--slate-400))",
          500: "rgba(var(--slate-500))",
          600: "rgba(var(--slate-600))",
          700: "rgba(var(--slate-700))",
        },
        success: "rgba(var(--success))",
        warning: "rgba(var(--warning))",
        error: "rgba(var(--error))",
        info: "rgba(var(--info))",
      },
      gridTemplateColumns: {
        7: "repeat(7, 1fr)",
      },
    },
  },
  safelist: ["font-normal", "font-medium", "font-semibold", "font-bold"],
  plugins: [
    require('@tailwindcss/container-queries')
  ]
};
