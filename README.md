# Blueroute Logistics — website

**Stack:** Vite 8 · TypeScript (strict) · GSAP 3 (ScrollTrigger, MotionPath) · Lenis smooth scroll · Three.js (code-split, home only)

## Commands

```bash
npm install        # once
npm run dev        # local dev server → http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the built dist/ locally
```

**Deploy to Hostinger:** run `npm run build` and upload the *contents* of `dist/` to `public_html`.

## Structure

```
index.html … enquiry.html   page content (6 pages)
partials/                   shared head / header / footer, inlined at build by a Vite plugin (vite.config.ts)
src/main.ts                 entry: wires everything up
src/lib/                    motion core (GSAP + Lenis), split text, DOM helpers
src/components/             preloader & page transitions, header, reveals, forms, FAQ, gallery
src/scenes/                 truck, road, ship, plane, route heroes, globe (Three.js)
src/vehicles/truck.ts       vector trucks + rolling-wheel maths
src/styles/main.css         all styles
assets/img/                 images (hashed & optimised at build)
public/fonts/               licensed font files go here
```

## Fonts (exact match to unitedcarriers.com)
Headings use **BT Steinhart**, labels **BT Steinhart Mono** — a commercial typeface. After licensing, put
`BTSteinhart-Medium.woff2`, `BTSteinhart-Bold.woff2`, `BTSteinhart-RegularMono.woff2` in `public/fonts/`.
Until then the closest free fonts (Saira / Share Tech Mono) are used, and the console shows 3 harmless 404s.

## Forms
Validation is client-side. With no backend, Send opens the visitor's mail app pre-filled. To post directly,
set `data-endpoint="https://…"` on the `<form>` (Formspree, Getform, or a PHP mail script on Hostinger).

## Content to replace
- Home testimonials are sample text — use real client quotes.
- About page team cards are placeholders; footer social links point to `#`.
