/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './public/**/*.html'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:'#f0f7ff',100:'#dcebff',200:'#b7d4ff',300:'#8fbbff',
          400:'#5e99ff',500:'#2e79ff',600:'#165fe6',700:'#114bbb',
          800:'#0f3b91',900:'#0c2e70'
        }
      }
    }
  },
  plugins: []
}