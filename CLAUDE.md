# CLAUDE.md — Tempt

This file provides guidance to Claude Code when working with the Tempt project.

## Project Overview

**Tempt** is a cafe + desserts brand website. Think warm, indulgent, inviting — coffee, teas, cakes, pastries, sweet treats. The site is a marketing/branding website with a menu, about section, and contact/location info.

**Location:** `d:\Vs code\tempt\`  
**Stack:** Next.js 16 (App Router) · Tailwind CSS 4 · JavaScript (no TypeScript)

---

## Commands

```powershell
cd "d:\Vs code\tempt"
npm run dev       # Start dev server at http://localhost:3000 (Turbopack)
npm run build     # Production build
npm run start     # Run production build
```

If `npm.ps1` blocked: `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`

---

## Architecture

```
app/
├── layout.js        — Root layout, fonts, metadata
├── page.js          — Homepage (all sections)
├── globals.css      — Global styles + Tailwind base
public/
├── (images go here as .webp)
```

---

## Known Next.js 16 Gotchas

- Tailwind CSS 4 is used — config is via `@import "tailwindcss"` in `globals.css`, no `tailwind.config.js` file needed
- `postcss.config.mjs` uses `@tailwindcss/postcss` plugin
- Route guard file (if needed) is `src/proxy.js`, export name is `proxy` (not `middleware`)
- `globals.css`: `@import url(...)` for Google Fonts **must be the very first line** before `@import "tailwindcss"`
- `'use client'` components cannot export `metadata`
- `use(params)` required for dynamic route params in Next.js 16 client components

---

## Design Direction

- **Vibe:** Warm, cozy, indulgent — rich browns, creams, soft pinks or terracottas
- **Typography:** Elegant serif for headings, clean sans-serif for body
- **No dark mode** — light, inviting aesthetic only
- **No mock/placeholder data** — real content only once copy is decided

---

## Brand Notes

*(To be filled in as the project develops — store name, tagline, address, phone, hours, etc.)*
