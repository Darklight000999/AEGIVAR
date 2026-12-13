/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#202b26',
        muted: '#737d76',
        canvas: '#f6f7f4',
        forest: '#1e4b3b',
        lime: '#d7e9c1',
        line: '#e5e9e3',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 48px rgba(34, 57, 43, .08)',
      },
    },
  },
  plugins: [],
};
