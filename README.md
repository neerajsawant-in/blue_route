# Blueroute Logistics — website (MERN + TypeScript)

**MongoDB · Express · React · Node**, all TypeScript (strict). There are no hand-written HTML/CSS/JS pages: every page is a React component with clean URLs (`/about`, `/services`, …).

| Layer | Tech |
|---|---|
| Client (`client/`) | React 19, React Router 8, Vite 8, GSAP 3 (ScrollTrigger, MotionPath, `@gsap/react`), Lenis smooth scroll, Three.js globe (lazy chunk) |
| API (`server/`) | Node 20+, Express 5, Mongoose 9, helmet, CORS, compression, rate limiting, pino logging; bundled with tsup |
| Shared (`shared/`) | Zod 4 schemas and types, used by **both** the browser form validation and the API |

## Commands (run from the project root)

```bash
npm install         # once, installs all three workspaces
npm run dev         # API on :4000 + React on http://localhost:5173 (Vite proxies /api)
npm run typecheck   # tsc across shared, server and client
npm run build       # client → client/dist, server → server/dist
npm start           # production: Express serves the API and the built React app
```

In development `MONGODB_URI` can stay empty: the API starts an **in-memory MongoDB** automatically (data is lost on restart).
The first run downloads the MongoDB binary (~75 MB).

> Port 5000 is not used on purpose: on macOS it belongs to AirPlay Receiver.

## Environment (`server/.env`, copy from `server/.env.example`)

| Variable | Meaning |
|---|---|
| `MONGODB_URI` | MongoDB connection string, e.g. a free MongoDB Atlas cluster. **Required in production.** |
| `API_PORT` / `PORT` | Port for Express (default 4000). `API_PORT` wins if both are set. |
| `CORS_ORIGIN` | Allowed browser origins, comma separated. Only needed if the client is hosted on another domain. |
| `NODE_ENV` | `production` on the server. |

## API

| Method | Path | Body |
|---|---|---|
| `GET` | `/api/health` | — |
| `POST` | `/api/enquiries` | Import/Export quote request (`enquirySchema` in `shared/src/index.ts`) |
| `POST` | `/api/contact` | Contact / appointment request (`contactSchema`) |

Both POST routes validate with Zod (422 with per-field errors), save to MongoDB, return a reference such as `BR-EQ-7K3F9Q`, and are rate-limited to 10 per IP every 15 minutes.
Saved collections: `enquiries`, `contactrequests`.

## Structure

```
shared/src/index.ts            Zod schemas + types shared by client and server
server/src/
  index.ts                     start-up and graceful shutdown
  app.ts                       Express app; serves client/dist with SPA fallback in production
  config/                      env, logger, Mongo connection (in-memory fallback in dev)
  models/                      Enquiry, ContactRequest (Mongoose)
  routes/api.ts                /api routes
  middleware/                  Zod validation, 404 and error handlers
client/src/
  App.tsx                      routes (pages lazy-loaded)
  pages/                       Home, About, Services, Gallery, Contact, Enquiry, NotFound
  components/                  Header, Footer, Preloader, AppShell (curtain transitions), Truck (SVG), Globe, forms/
  animations/                  GSAP scenes: truck, ship, plane fly-over, route heroes, modes, reveals
  hooks/usePageMotion.ts       runs a page's animations in a gsap.context and reverts them on route change
  three/globe.ts               Three.js globe with dispose()
  data/content.ts              all site copy: services, FAQs, testimonials, gallery…
  styles/main.css              design system
```

## Deploying

This is now a Node.js app, so plain shared hosting that only serves static files is not enough. Use one of:

- **Hostinger VPS or Node.js hosting** (or Render, Railway, Fly.io): `npm install && npm run build`, set `NODE_ENV=production` and `MONGODB_URI`, then `npm start` (behind PM2 or the host's process manager).
- **MongoDB Atlas** for the database (the free M0 tier is fine). Allow the server's IP in Atlas network access.

## Fonts (exact match to unitedcarriers.com)

Headings use **BT Steinhart** and labels **BT Steinhart Mono**, a commercial typeface. After licensing, put
`BTSteinhart-Medium.woff2`, `BTSteinhart-Bold.woff2` and `BTSteinhart-RegularMono.woff2` in `client/public/fonts/`.
Until then the closest free fonts (Saira / Share Tech Mono) are used, and the browser console shows harmless font warnings.

## Content to replace

- Home testimonials are sample text; use real client quotes (`client/src/data/content.ts`).
- About page team cards are placeholders; footer social links point to `#`.
