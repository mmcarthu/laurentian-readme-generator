module.exports = {
  content: ['./build/src.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'Liberation Mono', 'monospace'],
      },
      colors: {
        brand: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 600: '#004c97', 700: '#003876', 800: '#002a5c', 900: '#001d42' },
        gold: { 500: '#eab308', 600: '#ca8a04' },
      },
    },
  },
  plugins: [],
};
