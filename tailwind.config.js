/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Derived from the Praya brand violet (#552DB1) and deep purple (#1B112D).
        void: '#07050D',
        ink: '#0E0A18',
        surface: '#17122A',
        raised: '#1F1838',
        line: '#2A2342',
        violet: '#7B4DEB',
        'violet-deep': '#552DB1',
        mist: '#F1EEF9',
        muted: '#9D95B8',
        faint: '#6B6386',
        danger: '#E8687F',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Sora', 'system-ui', 'sans-serif'],
      },
      maxWidth: { shell: '1320px' },
      letterSpacing: { label: '0.2em' },
      animation: { 'marquee': 'marquee 42s linear infinite' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
    },
  },
  plugins: [],
}
