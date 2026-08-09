/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'ivory': '#FAF8F5',
        'cream': '#F4EFEA',
        'stone': '#EAE3D9',
        'charcoal': '#1E1E1E',
        'deep-charcoal': '#121212',
        'gold': '#C5A059',
        'gold-light': '#DFCA9B',
        'champagne': '#C5A059',
        'silver': '#D0D0D0',
        'muted-gray': '#78746E',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        'editorial': ['Cormorant Garamond', 'Playfair Display', 'serif'],
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      aspectRatio: {
        'fashion': '3 / 4',
        'editorial': '4 / 5',
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(0, 0, 0, 0.08)',
        'luxury-lg': '0 20px 40px -15px rgba(0, 0, 0, 0.12)',
        'gold-subtle': '0 0 25px rgba(197, 160, 89, 0.15)',
      },
    },
  },
  plugins: [],
}
