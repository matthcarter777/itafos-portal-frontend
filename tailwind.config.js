/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      background: 'hsl(var(--background) / <alpha-value>)',
      foreground: 'hsl(var(--foreground) / <alpha-value>)',
      border: 'hsl(var(--border) / <alpha-value>)',
      ring: 'hsl(var(--ring) / <alpha-value>)',
      primary: {
        DEFAULT: 'hsl(var(--primary) / <alpha-value>)',
        foreground: 'hsl(var(--primary-foreground) / <alpha-value>)',
        dark: 'hsl(var(--primary-dark) / <alpha-value>)',
        light: 'hsl(var(--primary-light) / <alpha-value>)'
      },
      secondary: {
        DEFAULT: 'hsl(var(--secondary) / <alpha-value>)',
        foreground: 'hsl(var(--secondary-foreground) / <alpha-value>)'
      },
      accent: {
        DEFAULT: 'hsl(var(--accent) / <alpha-value>)',
        foreground: 'hsl(var(--accent-foreground) / <alpha-value>)'
      },
      muted: {
        DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
        foreground: 'hsl(var(--muted-foreground) / <alpha-value>)'
      },
      'accent-lime': 'hsl(var(--accent-lime) / <alpha-value>)',
      emerald: 'hsl(var(--emerald) / <alpha-value>)',
      navy: {
        50: '#f5f8f6', 100: '#e5eee8', 600: '#159447',
        700: '#087443', 800: '#034f3b', 900: '#102a27', 950: '#063b2e'
      },
      corporate: {
        50: '#eaf7ef', 100: '#d5efdf', 500: '#159447',
        600: '#087443', 700: '#034f3b'
      },
      slate: {
        50: '#f8faf9', 100: '#f0f5f2', 200: '#dde8e1',
        300: '#bdcdc4', 400: '#677870', 500: '#52645c',
        600: '#40534a', 700: '#34463e', 800: '#1d3129',
        900: '#102a27'
      }
    },
    fontFamily: { sans: ['Inter', 'Segoe UI', 'Arial', 'sans-serif'] },
    boxShadow: { card: '0 5px 24px rgba(16,42,39,.055)', hero: '0 22px 50px rgba(3,79,59,.13)' },
    borderRadius: { xl: '14px', '2xl': '20px', '3xl': '26px' }
  } },
  plugins: []
};
