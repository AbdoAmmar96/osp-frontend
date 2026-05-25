/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // OSP Brand Colors
        'osp-green': {
          50:  '#f1f7ec',
          100: '#dfecd0',
          200: '#bedaa3',
          300: '#9bc36e',
          400: '#7eaa45',
          500: '#618a2d',
          600: '#4a6e22',
          700: '#3a571c',
          800: '#2d5d31',   // Primary dark green (header/footer)
          900: '#1f4222',   // Deeper green
          950: '#10210f',
        },
        'osp-lime': {
          50:  '#f7fbe7',
          100: '#ebf6c8',
          200: '#d7ee96',
          300: '#bbe05c',
          400: '#a3cd34',   // Accent button green
          500: '#83b223',   // Buttons hover
          600: '#658a18',
          700: '#4d6916',
          800: '#3f5417',
          900: '#364819',
        },
        'osp-cream': '#f7f8f3',
        'osp-ink':   '#1f1f1f',
      },
      fontFamily: {
        'kufi':    ['"Noto Kufi Arabic"', 'sans-serif'],
        'sans-ar': ['"Noto Kufi Arabic"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'osp-pattern': "url('/images/pattern.png')",
      },
      boxShadow: {
        'card':   '0 2px 12px rgba(15, 30, 18, 0.08)',
        'card-h': '0 8px 28px rgba(15, 30, 18, 0.14)',
      },
      maxWidth: {
        'page': '1280px',
      },
    },
  },
  plugins: [],
}
