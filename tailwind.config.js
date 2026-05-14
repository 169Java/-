/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5C6DFF',
        'primary-hover': '#4F61FF',
        'primary-light': '#EEF1FF',
        'primary-tint': '#DDE2FF',
        success: '#22C55E',
        'success-light': '#EAFBF0',
        warning: '#F59E0B',
        'warning-light': '#FFF5E7',
        danger: '#EF4444',
        'danger-light': '#FDECEC',
        info: '#3B82F6',
        bg: '#F7F8FB',
        surface: '#FFFFFF',
        border: '#DCE1EE',
        'text-primary': '#1F2937',
        'text-secondary': '#5B6472',
        'text-tertiary': '#8A94A6',
        'text-disabled': '#AAB2C3',
        icon: '#98A2B3',
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
    },
  },
  plugins: [],
}
