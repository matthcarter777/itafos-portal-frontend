/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      navy: { 50: '#eaf0f5', 100: '#cdd9e5', 600: '#21496d', 700: '#153b61', 800: '#103252', 900: '#0b2545', 950: '#071d36' },
      corporate: { 50: '#eaf8f0', 100: '#d4efe0', 500: '#31996c', 600: '#247b56', 700: '#1e6346' }
    },
    fontFamily: { sans: ['Inter', 'Segoe UI', 'Arial', 'sans-serif'] },
    boxShadow: { card: '0 5px 24px rgba(14,40,68,.055)', hero: '0 22px 50px rgba(9,40,70,.13)' },
    borderRadius: { xl: '14px', '2xl': '20px', '3xl': '26px' }
  } },
  plugins: []
};
