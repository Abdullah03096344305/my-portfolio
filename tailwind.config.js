// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', // For Next.js App Router (the new standard)
    './pages/**/*.{js,ts,jsx,tsx,mdx}', // If you are using the older Pages Router
    './components/**/*.{js,ts,jsx,tsx,mdx}', // If you have a separate components folder
    './src/**/*.{js,ts,jsx,tsx,mdx}', // If your code is in a src/ folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}