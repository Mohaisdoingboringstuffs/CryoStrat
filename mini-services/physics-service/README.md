# StratoTherm — Thermal Model & Website

Live simulator for the StratoTherm passive radiative cooling concept
(anodic porous alumina on a stratospheric avionics enclosure), part of the
CryoStrat Inc. public site.

## Architecture

```
┌─ Next.js 16 frontend (TypeScript, Tailwind, shadcn/ui, Recharts)
│    Home · Product · Markets · Proof · Progress · Team · Contact
│    all model calls go through /api/sim/* (Next route handlers)
│            │
│            ▼ proxy (127.0.0.1:5001)
└─ Python Flask physics service (this directory's model modules)
     numpy · scipy heat-balance solver, 3-node enclosure model
     US76 atmosphere · spectral/broadband sky · NOAA solar position
```

The physics stays in Python — the solver must not be rewritten
in another language. The frontend is presentation only.

## Running

Frontend (from the repository root's parent Next.js project):
```bash
bun run dev          # port 3000
```

Physics service (this directory):
```bash
# one-time setup
python3 -m venv --system-site-packages .venv
.venv/bin/python -m pip install -r requirements.txt pytest

./run.sh             # Flask on 127.0.0.1:5001
# or: .venv/bin/python -m flask --app app run --port 5001 --with-threads
```

## API (all JSON, served on :5001, proxied at /api/sim/*)

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/meta` | GET | version, ranges, materials with α/ε, limitations |
| `/api/altitude` | POST | steady state per material at one altitude (+ scenario strip: T_air, T_sky, p/ρ ratios) |
| `/api/sweep` | POST | altitude sweep 0–25 km for the T-vs-altitude chart |
| `/api/transient` | POST | 24 h day–night cycle, overcool/overheat flags |
| `/api/spectral` | POST | ε(λ), R(λ) for the spectral view |
| `/api/montecarlo` | POST | background MC job (poll `/api/jobs/<id>`) |
| `/api/sensitivity` | POST | one-at-a-time tornado |
| `/api/benchmark` | POST | Díaz-Lobo 2024 reproduction with documented definition mismatches |
| `/api/experiment` | POST | CSV upload + model-vs-measurement metrics |
| `/api/team` | GET | roster — **edit `data/team.json`** (currently placeholder) |
| `/api/activity` | GET | dated activity log — **edit `data/activity.json`** |

## Editing team / activity content

No code changes needed:
- `data/team.json` — members, roles, advisors, source anchors
- `data/activity.json` — dated log entries (newest first)

## Honesty rules (enforced by the codebase)

- Every parameter carries a Status: MEASURED / LITERATURE / STANDARD
  ATMOSPHERE / DERIVED / ASSUMED / USER INPUT (see `parameters.py`).
- Convection is displayed with every result — it is the biggest lever
  at altitude (h ≈ 4.7 W/m²K at 5 m/s / 20 km).
- The 0 °C electronics lower limit is checked, not just overheating.
- The benchmark reports definition mismatches instead of tuning them away.

## Tests

```bash
.venv/bin/python -m pytest tests/    # 36 tests
```
