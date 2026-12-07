/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './pages/**/*.{js,jsx,ts,tsx,mdx}',
    './components/**/*.{js,jsx,ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#145C52',
          50: '#EAF3F0',
          100: '#D3E7E1',
          200: '#A8CEC4',
          300: '#74B0A2',
          400: '#418D7D',
          500: '#226F62',
          600: '#145C52',
          700: '#104A42',
          800: '#0E3B35',
          900: '#0B2C28',
          950: '#071E1B',
        },
        ink: {
          DEFAULT: '#12201D',
          soft: '#33423E',
        },
        cream: {
          DEFAULT: '#F8F6F0',
          deep: '#EFEAE0',
          soft: '#FCFBF7',
        },
        line: '#E4DFD3',
        muted: '#5D6B67',
        amber: {
          50: '#FDF5E5',
          100: '#FAE8C3',
          200: '#F5D08C',
          300: '#EFB855',
          400: '#E9A93A',
          500: '#D99324',
          600: '#B8741B',
          700: '#935716',
          800: '#7A4718',
          900: '#673C19',
        },
        coral: {
          50: '#FCF0ED',
          100: '#F8DCD5',
          200: '#F1B9AA',
          300: '#E78E78',
          400: '#DB6A50',
          500: '#D9573F',
          600: '#C23F2B',
          700: '#A23122',
          800: '#862C20',
          900: '#70291F',
        },
        skybrand: {
          50: '#EDF4FC',
          100: '#D7E7F9',
          200: '#B1CFF1',
          300: '#7FAFE6',
          400: '#4A8BD6',
          500: '#2F6FBF',
          600: '#2359A1',
          700: '#1E4782',
          800: '#1E3D6B',
          900: '#1D365A',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Sora', 'Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(18, 32, 29, 0.04), 0 10px 30px -12px rgba(18, 32, 29, 0.12)',
        lift: '0 2px 4px rgba(18, 32, 29, 0.04), 0 24px 48px -20px rgba(18, 32, 29, 0.22)',
        insetline: 'inset 0 0 0 1px rgba(228, 223, 211, 0.9)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      maxWidth: {
        shell: '1200px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.8s ease both',
        marquee: 'marquee 38s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
