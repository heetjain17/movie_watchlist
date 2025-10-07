/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: {
          light: "hsl(220 13% 91%)",
          dark: "hsl(224 71% 4%)",
        },
        foreground: {
          light: "hsl(224 71% 4%)",
          dark: "hsl(215 28% 93%)",
        },
        card: {
          light: "hsl(0 0% 100%)",
          dark: "hsl(220 13% 18%)",
        },
        "card-foreground": {
          light: "hsl(222 47% 11%)",
          dark: "hsl(217 33% 80%)",
        },
        primary: {
          light: "hsl(217 91% 60%)",
          dark: "hsl(217 91% 60%)",
        },
        "primary-foreground": {
          light: "hsl(0 0% 100%)",
          dark: "hsl(0 0% 100%)",
        },
        border: {
          light: "hsl(220 13% 88%)",
          dark: "hsl(215 28% 23%)",
        },
      },
    },
  },
  plugins: [],
};
