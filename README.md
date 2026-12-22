# Roshan Gamage — Portfolio

Personal portfolio for **Roshan Gamage**, a software developer and builder based in Sri Lanka. Projects-only launch highlighting selected public GitHub work.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **Framer Motion**, and **next-themes**. Configured for **static export** and **GitHub Pages**.

## Quick start

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:4321](http://127.0.0.1:4321).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server (port 4321) |
| `npm run build` | Static export to `out/` (uses current env) |
| `npm run build:pages:root` | Build for `https://roshangamage01.github.io/` |
| `npm run build:pages:project` | Build for `https://roshangamage01.github.io/portfolio/` |
| `npm run start` | Serve the `out/` folder |
| `npm run lint` | ESLint |

## GitHub Pages

The site is a static export (`output: "export"`, `trailingSlash: true`). Base path comes from **`NEXT_PUBLIC_BASE_PATH`**:

| Host | Repository | `NEXT_PUBLIC_BASE_PATH` | `NEXT_PUBLIC_SITE_URL` |
| --- | --- | --- | --- |
| User site | `RoshanGamage01.github.io` | *(empty)* | `https://roshangamage01.github.io` |
| Project site | `portfolio` | `/portfolio` | `https://roshangamage01.github.io/portfolio` |

`public/.nojekyll` is copied into `out/` so GitHub Pages does not skip `_next` assets.

### Deploy with Actions

`.github/workflows/deploy-github-pages.yml` builds on pushes to `main` and deploys to GitHub Pages. It chooses the base path automatically:

- repo name equals `{owner}.github.io` (case-insensitive) → root site
- otherwise → `/{repo-name}` project site

In the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Content

All copy lives in **`src/content/profile.ts`**. Published UI shows verified facts and the six public GitHub projects. Other sections render only when you fill published entries.

## Licence

Portfolio content © Roshan Gamage.
