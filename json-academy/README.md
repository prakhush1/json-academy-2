# JSON Academy

A production-ready Next.js 14 JSON Formatter with the Arctic Light design theme.

## Features
- **Beautify / Minify** JSON with one click
- **Syntax highlighting** — keys, strings, numbers, booleans, null
- **Line numbers** in both input and output panes
- **Sort keys** A→Z or Z→A
- **Indentation control** — 1, 2, 4 spaces or tabs
- **Live validation** with detailed error messages and line hints
- **Upload** JSON files (drag & drop ready)
- **Copy to clipboard** and **Download** formatted output
- **Keyboard shortcuts**: `Ctrl+Enter` format, `Ctrl+M` minify, `Tab` inserts spaces
- **Arctic Light** theme — clean white, blue accent, readable syntax colours
- 100% client-side — your JSON never leaves the browser
- Security headers (CSP, X-Frame-Options, etc.)

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

```bash
npx vercel
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout + SEO metadata
│   ├── page.tsx        # Main page (sidebar + header + formatter)
│   └── globals.css     # Tailwind + design tokens
├── components/
│   ├── Formatter.tsx   # Full formatter with all features
│   └── Sidebar.tsx     # Navigation sidebar
└── lib/
    ├── utils.ts        # JSON parse, sort, count, download helpers
    └── highlight.ts    # Regex-based syntax highlighter
```

## Environment
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS 3
- No external UI library dependencies
