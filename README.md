# 808 Light Labs Website

Official website for **808 Light Labs** (Case Western Reserve University, Biomedical Engineering): *Light for therapy and imaging*.

Built with [Astro](https://astro.build) using the **Direction 2 — Darkroom** design (dark Home, dark-top/light-body inner pages), with all content stored in editable YAML files under `src/data/`.

## Running locally

```powershell
npm run dev
```

Then open `http://localhost:4321/`.

To create a production build in `dist/`:

```powershell
npm run build
```

## Updating content (no code changes needed)

All content lives in `src/data/`:

- `src/data/people.yml` — Principal Investigators, current members, collaborators, and alumni. Place photos in `public/assets/people/`.
- `src/data/publications.yml` — peer-reviewed publications (newest first). Wrap lab member names in `**Name**` to bold them automatically. Set `featured: true` to include a paper in the Home page's "Recent papers" list.
- `src/data/programs.yml` — Therapy & Imaging technology bands, projects, media galleries, and key papers.
- `src/data/patents.yml` — patent families and granted patent links.
- `src/data/funding.yml` — shown awards only (never add pending awards, dollar amounts, or percent effort).
- `src/data/resources.yml` — open-source software, protocols, and shared facilities.
- `src/data/tools.yml` — cross-technology stories, milestones, clinical applications, translational pipeline, and partner companies.

## Figure licensing rules

- **CC BY-NC-ND** figures must be displayed **unmodified** (no cropping or recoloring) with full credit and license link.
- **CC BY-NC** figures may be adapted with credit and license link.
- Credit **OpsiClear** wherever 4D Gaussian splatting (4DGS) media appears.
