# CryoStrat Inc. website

Public startup site for **CryoStrat Inc.**, built around **StratoTherm**: a passive radiative
cooling treatment for aluminum electronics enclosures. The site includes the product story,
market focus, a live heat-balance simulator, an honest proof page, a team page and a dated
activity log. Built for the Conrad Challenge 2026.

## Stack

- `src/` : Next.js 16 frontend (App Router, TypeScript, Tailwind 4). Routes: `/`, `/product`,
  `/markets`, `/proof`, `/progress`, `/team`, `/contact`.
- `mini-services/physics-service/` : Python (Flask) physics backend on port 5001.
  US76 atmosphere, Dai-Fang sky, band radiation model, convection, enclosure solver,
  24 h transient, spectral optics, Monte Carlo + tornado sensitivity, CSIC benchmark,
  experiment CSV ingestion. `tests/` holds the pytest suite.
- `src/app/api/sim/[...path]/route.ts` : thin proxy from `/api/sim/*` to `127.0.0.1:5001`.

## Run

Requirements: Node.js 22+ (or Bun 1.4+), Python 3.11+.

1. Frontend:

   ```bash
   npm ci             # or bun install
   npm run dev        # Next.js on http://localhost:3000
   ```

2. Physics backend (use a virtualenv; Fedora and other distros block system pip installs):

   ```bash
   cd mini-services/physics-service
   python3 -m venv --system-site-packages .venv
   .venv/bin/python -m pip install -r requirements.txt pytest
   .venv/bin/python -m flask --app app run --host 127.0.0.1 --port 5001 --with-threads
   ```

   The service root (`/`) is a JSON status document. The public website is the Next.js app;
   this process only serves the model API under `/api/*`.

3. Tests:

   ```bash
   npm run lint
   npx tsc --noEmit
   cd mini-services/physics-service && .venv/bin/python -m pytest
   ```

4. Production build:

   ```bash
   npm run build
   HOSTNAME=0.0.0.0 npm start
   ```

## Editing content without code changes

- Team roster and mentor: `mini-services/physics-service/data/team.json`
- Activity log: `mini-services/physics-service/data/activity.json`
- Surface optical properties: `mini-services/physics-service/data/materials/materials.json`
- Brand name, product name, tagline, category and contact details: `src/lib/brand.ts`

The team and activity JSON files are imported at build time, so the `/team` and `/progress`
pages work even when the Flask service is offline. They are still served by the API as well.

## Missing startup content

Items the team still has to write are shown on the site as amber `[TEAM TO PROVIDE]`
placeholders. They include the founding story, mission/vision/values, product definition,
business model, pricing, customer profile, market evidence, roadmap dates, funding status and
company registration details. Do not replace them with invented facts.

## Honesty notes

The model is a preliminary engineering tool, not flight-proven hardware. It is benchmarked
against one published ground test, not validated against a CryoStrat measurement. Convection at
altitude is an assumed input and is displayed with every result. Scenario heat loads are
assumptions. The public limitations are rendered on `/proof` from `src/lib/model-limitations.ts`
and mirror `KNOWN_LIMITATIONS` in `mini-services/physics-service/app.py`.
