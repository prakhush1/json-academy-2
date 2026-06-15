import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Graphite Pro palette — neutral grays
        bg:          '#f4f4f5',   // zinc-100 page background
        surface:     '#ffffff',   // card/panel white
        surfaceAlt:  '#fafafa',   // slightly off-white
        border:      '#e4e4e7',   // zinc-200
        borderHover: '#d1d5db',   // zinc-300
        ink:         '#18181b',   // zinc-900
        inkSub:      '#3f3f46',   // zinc-700
        inkMuted:    '#71717a',   // zinc-500
        inkFaint:    '#a1a1aa',   // zinc-400
        // Accent — cool graphite blue-gray
        brand:       '#3f3f46',   // zinc-700 (dark accent)
        brandHover:  '#27272a',   // zinc-800
        brandBg:     '#f4f4f5',
        brandBorder: '#d4d4d8',
        // Status
        success:     '#16a34a',
        error:       '#dc2626',
        // Syntax — muted, professional
        sKey:    '#2563eb',   // blue-600
        sStr:    '#16a34a',   // green-600
        sNum:    '#d97706',   // amber-600
        sBool:   '#7c3aed',   // violet-600
        sNull:   '#71717a',   // zinc-500
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card:   '0 1px 2px 0 rgba(0,0,0,0.05)',
        panel:  '0 0 0 1px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
        header: '0 1px 0 0 #e4e4e7',
        btn:    '0 1px 2px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        xl2: '14px',
      },
    },
  },
  plugins: [],
}
export default config
