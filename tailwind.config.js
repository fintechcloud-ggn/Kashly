/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#0055ff',
        dark: '#0f172a',
        accent: '#10b981'
      }
    }
  },
  plugins: []
};
