/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#2A2640',
          700: '#4A4460',
          500: '#6B6480',
          300: '#8B84AD',
          100: '#E7E2F0',
        },
        paper: '#F7F5FB',
        brand: {
          blue: '#25add7',
          violet: '#6553a3',
          pink: '#dd6caa',
        },
        good: '#1F8A5E',
        warn: '#C2410C',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #25add7 0%, #6553a3 50%, #dd6caa 100%)',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '14px',
        xl: '20px',
      },
    },
  },
  plugins: [],
};
