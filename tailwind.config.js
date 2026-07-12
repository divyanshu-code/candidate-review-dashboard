// In Tailwind v4, config is primarily handled in app/globals.css
// But if you have plugins or specific legacy options, you can use this file.

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        priority: {
          p0: '#22c55e', // green
          p1: '#eab308', // yellow
          p2: '#f97316', // orange
          p3: '#ef4444', // red
        }
      }
    },
  },
  plugins: [],
};
