# CJNF Cybersecurity Academy · SY0-801 (V8) & Engineering Lab

Refactored Vite + React + TypeScript + Tailwind CSS application configured for **Vercel** deployment with optional **Supabase** cloud sync.

## Key Engineering & Security Improvements
- **Zero `innerHTML` XSS:** All curriculum rendering, search filtering, and learner reflections use safe React JSX bindings.
- **Static Tailwind & Local Bundles:** Compiled CSS + local `chart.js` and `lucide-react` bundles (no runtime Tailwind Play CDN).
- **Vercel Security Headers:** `vercel.json` includes `Content-Security-Policy` (scoped to `'self'` + `*.supabase.co`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and SPA fallback rewrites.
- **Preserved Accordion State & Confirmation Modal:** Checking off project tasks no longer collapses `<details>` panels, and resetting progress requires explicit confirmation.
- **Pilot Portability & Cloud Sync:** Built-in JSON **Export / Import Progress** plus optional **Supabase Auth + RLS-protected `academy_progress` sync** for the 5–10 learner pilot.
- **Interactive Lab Datasets:** Project 2 SOC Telemetry Triage Drill (`src/data/socLogs.ts`), Project 4 CISA KEV Triage Drill (`src/data/cisaKev.ts`), and Project 5 NIST SP 800-171 Rev 3 Control Mapping (`src/data/nist800171.ts`).
- **Unit-Tested Core:** Fisher-Yates shuffling, CompTIA 100–900 scaled scoring, storage sanitization, and Supabase fallback covered by Vitest.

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

## Optional Supabase Cloud Sync Setup

The app runs in **Local Mode** (`localStorage`) by default if Supabase environment variables are not set. To enable multi-device cloud sync for pilot learners:

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the **Supabase SQL Editor** (creates `public.academy_progress` with strict Row Level Security so users only read/write their own rows).
2. Copy `.env.example` to `.env.local` for local testing, or add these **Environment Variables** in **Vercel → Project Settings → Environment Variables**:
   - `VITE_SUPABASE_URL` — your Supabase Project URL (`https://<ref>.supabase.co`)
   - `VITE_SUPABASE_ANON_KEY` — your Supabase `anon` public key (never use `service_role` in client code)
3. Redeploy on Vercel so Vite embeds the public environment variables.

## Deploy to Vercel

1. Push this directory to `CjDaOne/cjnf-cybersecurity-academy` (`main`).
2. Vercel auto-detects **Vite** (`npm run build` -> `dist/`).
3. `vercel.json` automatically applies SPA routing and security headers.
