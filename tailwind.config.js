/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FEBF0F',
          'yellow-soft': '#FFF5D6',
          'yellow-deep': '#E5A800',
          crimson: '#6C0D0D',
          'crimson-hover': '#540909',
          'crimson-soft': '#F8ECEC',
          ink: '#1B1512',
          'ink-soft': '#3A312C',
          muted: '#665C56',
          paper: '#FAF7F2',
          'paper-warm': '#F3EDE3',
          line: '#E6DDD0',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard Variable',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'Malgun Gothic',
          'sans-serif',
        ],
      },
      boxShadow: {
        editorial: '0 18px 50px -20px rgba(27, 21, 18, 0.14)',
        card: '0 8px 30px -12px rgba(27, 21, 18, 0.08)',
        cta: '0 12px 28px -8px rgba(108, 13, 13, 0.35)',
      },
    },
  },
  plugins: [],
};
