export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#163b3a',
        forest: '#174d49',
        teal: '#4d8c83',
        sage: '#e8f0eb',
        mist: '#f5f8f5',
        sand: '#f3efe7',
        muted: '#647572'
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif']
      },
      boxShadow: {
        soft: '0 20px 60px rgba(22, 59, 58, 0.09)',
        card: '0 10px 35px rgba(22, 59, 58, 0.06)'
      }
    }
  },
  plugins: []
};
