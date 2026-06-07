/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Figma palette
        brand: {
          DEFAULT: '#1B5DEF',
          50: '#EEF4FF',
          100: '#F5F8FF',
          600: '#1B5DEF',
          700: '#1747C0',
        },
        navy: '#000A3A',
        ink: '#111827',
        muted: '#6B7280',
        line: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
        modal: '0 20px 40px rgba(16, 24, 40, 0.16)',
      },
    },
  },
  plugins: [],
}
