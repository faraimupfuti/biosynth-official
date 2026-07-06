# BioSynth — marketing / product site

A TypeScript (React + Vite + Tailwind) site for BioSynth, the AI drug-repurposing platform
focused on neglected tropical diseases (schistosomiasis, leishmaniasis, Chagas disease, sleeping
sickness) and rare diseases. Clean white background, lime green accent, with an interactive
canvas graph visualizing the drug ↔ disease repurposing network as the centerpiece.

Sections: hero graph, the problem, how the pipeline works, disease focus areas, data foundations
& validation partner network, an 18-month roadmap to a peer-reviewed candidate, and access tiers.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/      Nav, Hero (with the interactive graph), Problem, Pipeline,
                    Diseases, DataFoundations, Roadmap, Access (pricing tiers), Footer
  data.ts           disease, pipeline, data-source, partner, roadmap, and pricing content
deploy/             ready-to-use config for four hosting options (below)
```

## Deploying — my recommendation

**Push this repo to GitHub, then connect Cloudflare Pages to it.** This is a static
Vite/React build with no backend, so it doesn't need anything more than that:

1. Build command: `npm run build`
2. Output directory: `dist`
3. No config file needed — Cloudflare Pages reads this straight from the dashboard's
   GitHub integration and redeploys on every push to `main`.

It's free, has no bandwidth cap, and Cloudflare's edge network means fast loads whether a
visitor is in Harare, Nairobi, or anywhere else.

### If/when BioSynth needs a live backend

Render becomes the better home once there's a FastAPI (or similar) API behind this site —
`deploy/render.yaml` already defines this site as a static service, and a second `web` service
can be added to the same blueprint for the API. Fly.io (`deploy/fly.toml` + `deploy/Dockerfile`)
is worth it once there's a stateful piece — like a self-hosted database — that benefits from
running close to a specific region (the config defaults to Johannesburg, the nearest Fly region
to Harare). Heroku (`deploy/Procfile`, `deploy/static.json`) works fine too, but it lost its free
tier in 2022 and doesn't offer this static site anything the other three don't already cover for
less.

| Platform | Config in this repo | Best for |
|---|---|---|
| Cloudflare Pages | none needed | This site, today — **recommended** |
| Render | `deploy/render.yaml` | Adding a backend API alongside this site |
| Fly.io | `deploy/fly.toml`, `deploy/Dockerfile`, `deploy/nginx.conf` | Containerized, region-specific hosting |
| Heroku | `deploy/Procfile`, `deploy/static.json` | Teams already standardized on Heroku |

## Content

Disease, pipeline, and pricing copy lives in `src/data.ts` — edit that file to update anything
on the page without touching component code.
