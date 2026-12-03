import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        darkfood: {
          "primary": "#fbbf24",       // Warm gold for stars and highlights
          "secondary": "#f43f5e",     // Rose color for favorites
          "accent": "#10b981",        // Emerald accent
          "neutral": "#1e293b",       // Slate card bg
          "base-100": "#0f172a",      // Slate-900 canvas bg
          "info": "#38bdf8",
          "success": "#4ade80",
          "warning": "#f59e0b",
          "error": "#f87171",
        },
      },
      "night",
      "dark",
    ],
  },
};
