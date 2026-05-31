/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'blue-1': '#0375CB',
        'blue-2': '#61BCFC',
        'blue-3': '#CFE6F7',
        'app-bg': '#f6f6f6',
        'font-dark': '#4f4f4f',
        'app-border': '#e5e4e4',
      },
      boxShadow: {
        'app': '0px 0px 15px 0px rgba(0,0,0,0.25)',
      },
      maxWidth: {
        'content': '1000px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
      },
      animation: {
        'float': 'float 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
