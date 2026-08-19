# Vantage · AirLab

A trust-calibration console for an autonomous drone fleet inspecting roofs for storm damage.
High-confidence assessments auto-clear; ambiguous roofs are routed for human review.

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Build

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build
```

## Deploy to Vercel

**Option A — GitHub (no terminal):**
Push this folder to a GitHub repo, then import it at vercel.com.
Vercel auto-detects Vite and deploys.

**Option B — Vercel CLI:**
```bash
npm install -g vercel
vercel
```

No environment variables or backend required. The drone mark is embedded in
the component, so there are no external image dependencies.
