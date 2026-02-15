# DorkSearch Pro — OSINT Toolkit

A category-based Google Dork generator with automatic query building, format variations, and social media enumeration.

## Prerequisites

- **Node.js** 18+ — download from [nodejs.org](https://nodejs.org)

To check if you have it:

```bash
node --version
```

## Setup & Run

```bash
# 1. Navigate into the project folder
cd osint-tool

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the URL shown in terminal (usually **http://localhost:5173**).

## Build for Production

```bash
npm run build
```

Output goes to `dist/` — you can deploy it to any static host (Netlify, Vercel, GitHub Pages, etc).