/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
          950: "#172554",
        },
        secondary: {
          50: "#E6FFFA",
          100: "#B3F5EA",
          200: "#80EBDD",
          300: "#4DE0CF",
          400: "#26D4BC",
          500: "#00C2A0",
          600: "#00AD8F",
          700: "#00987D",
          800: "#00836C",
          900: "#006B58",
        },

        dark: {
          50: "#F8FAFC",
          100: "#E2E8F0",
          200: "#CBD5E1",
          300: "#94A3B8",
          400: "#64748B",
          500: "#0F172A",
          600: "#0B1220",
          700: "#080E19",
          800: "#050A12",
          900: "#020509",
        },

        light: {
          50: "#FFFFFF",
          100: "#F8FAFC",
          200: "#F1F5F9",
          300: "#E2E8F0",
          400: "#CBD5E1",
          500: "#F8FAFC",
          600: "#F1F5F9",
          700: "#E2E8F0",
          800: "#CBD5E1",
          900: "#94A3B8",
        },

        navy: {
          50: "#E8EDF5",
          100: "#C2CEDE",
          500: "#2D4A72",
          700: "#162B4D",
          900: "#080F1E",
        },

        border: "#E2E8F0",
        background: "#EFF8FF",
        
      },
    },
  },
  plugins: [],
};
