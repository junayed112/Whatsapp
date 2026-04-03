import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wa: {
          bg:        '#111b21',
          panel:     '#202c33',
          input:     '#2a3942',
          border:    '#374151',
          green:     '#00a884',
          'green-hover': '#06cf9c',
          sent:      '#005c4b',
          text:      '#e9edef',
          secondary: '#8696a0',
          icon:      '#aebac1',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
