# CJNF Cybersecurity Academy · SY0-801 (V8) & Engineering Lab

Refactored Vite + React + TypeScript + Tailwind CSS application configured for **Vercel** deployment.

## Key Engineering & Security Improvements
- **Zero `innerHTML` XSS:** All curriculum rendering, search filtering, and learner reflections use safe React JSX bindings.
- **Static Tailwind & Local Bundles:** Compiled CSS + local `chart.js` and `lucide-react` bundles (no runtime Tailwind Play CDN).
- **Vercel Security Headers:** `vercel.json` includes `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and SPA fallback rewrites.
- **Preserved Accordion State & Confirmation Modal:** Checking off project tasks no longer collapses `<details>` panels, and resetting progress requires explicit confirmation.
- **Pilot Portability:** Built-in JSON **Export / Import Progress** for the 5–10 learner pilot.
- **Unit-Tested Exam Engine:** Fisher-Yates shuffling and CompTIA 100–900 scaled scoring covered by Vitest.

## Local Development

```bash
npm install
npm run dev
```

## Run Tests & Production Build

```bash
npm test
npm run build
```

## Deploy to Vercel

1. Push this directory to a GitHub/GitLab/Bitbucket repository (or run `npx vercel`).
2. Vercel auto-detects **Vite** (`npm run build` -> `dist/`).
3. `vercel.json` automatically applies SPA routing and security headers.
