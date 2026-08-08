import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    // All breakpoints pinned to 0px. "min-width: 0px" is true at every
    // screen size, so sm:/md:/lg:/xl:/2xl: utilities are ALWAYS active —
    // they never turn off on narrow screens. Tailwind still outputs them
    // in the same order (sm, md, lg, xl, 2xl), so whichever breakpoint a
    // component used LAST/LARGEST simply wins the CSS cascade permanently.
    // Result: the desktop geometry renders identically on every device.
    screens: {
      sm: '0px',
      md: '0px',
      lg: '0px',
      xl: '0px',
      '2xl': '0px',
    },
    extend: {
      colors: {
        brand: {
          50: '#eff8ff', 100: '#dff0ff', 200: '#b8e2ff', 300: '#79cbff',
          400: '#32b0ff', 500: '#0796f2', 600: '#0075d4', 700: '#005dac',
          800: '#07518d', 900: '#0c4474'
        },
        navy: '#0A2540'
      },
      boxShadow: {
        soft: '0 20px 60px rgba(20, 54, 96, .12)',
        card: '0 10px 30px rgba(18, 73, 130, .10)'
      }
    },
  },
  plugins: [],
};
export default config;