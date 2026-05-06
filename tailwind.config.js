/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rwanda-blue': '#0052CC',
        'rwanda-yellow': '#FFD100',
        'rwanda-green': '#00A651',
        'kigali-sky': '#87CEEB',
        'kigali-sunset': '#FF6B6B',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      addUtilities({
        '.btn-primary': {
          'background-color': '#0052CC',
          'color': 'white',
          'font-weight': '600',
          'padding': '0.5rem 1rem',
          'border-radius': '0.5rem',
          'transition': 'all 0.2s',
          '&:hover': {
            'background-color': '#0047B8',
          },
        },
        '.btn-secondary': {
          'background-color': '#E5E7EB',
          'color': '#1F2937',
          'font-weight': '600',
          'padding': '0.5rem 1rem',
          'border-radius': '0.5rem',
          'transition': 'all 0.2s',
          '&:hover': {
            'background-color': '#D1D5DB',
          },
        },
        '.btn-outline': {
          'border': '2px solid #0052CC',
          'color': '#0052CC',
          'font-weight': '600',
          'padding': '0.5rem 1rem',
          'border-radius': '0.5rem',
          'transition': 'all 0.2s',
          '&:hover': {
            'background-color': '#0052CC',
            'color': 'white',
          },
        },
        '.card': {
          'background-color': 'white',
          'border-radius': '0.5rem',
          'box-shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          'transition': 'box-shadow 0.2s',
          '&:hover': {
            'box-shadow': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          },
        },
        '.input-field': {
          'width': '100%',
          'padding': '0.5rem 0.75rem',
          'border': '1px solid #D1D5DB',
          'border-radius': '0.375rem',
          'outline': 'none',
          '&:focus': {
            'border-color': '#0052CC',
            'box-shadow': '0 0 0 3px rgba(0, 82, 204, 0.1)',
          },
        },
      })
    }
  ],
}
