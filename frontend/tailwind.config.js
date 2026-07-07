export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E5FD9',
          dark: '#1848A8',
          light: '#E8F0FE',
        },
        secondary: {
          DEFAULT: '#1A2B4A',
          light: '#243B61',
        },
        accent: '#E63946',
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'sans-serif'],
      },
    },
  },
}