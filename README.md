# Satya Darma Padmakumara — Portfolio (`RHINE LAB · CMPT CTRL`)

Static-export personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion, styled after **Dieter Rams (Braun industrial minimalism)**, **Swiss International Typographic Style**, and **Arknights: Lone Trail**.

## Stack
- **Framework:** Next.js 15 (`output: "export"`, `images: { unoptimized: true }`)
- **Language & Styling:** TypeScript, Tailwind CSS v4, self-hosted `IBM Plex Sans` & `IBM Plex Mono`
- **Motion & Icons:** Framer Motion, Lucide React

## Local Development & Static Build

```bash
npm install
npm run dev
```

Build the static export into `./out`:

```bash
npm run build
```

Subpath-prefixed build (matching GitHub Pages project repositories):

```bash
NEXT_PUBLIC_BASE_PATH="/<repo-name>" npm run build
```

## Updating Content
All investigations, technical specifications, curriculum/credential records, and contact links live in [`src/data/portfolioData.ts`](src/data/portfolioData.ts). Assets live under `public/cv/`, `public/assets/arknights/`, and `public/assets/certs/`.

## GitHub Pages Deployment
1. Push this repository to GitHub with `main` as the default branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) automatically injects `NEXT_PUBLIC_BASE_PATH`, runs `npm run build`, and deploys `./out` to GitHub Pages.
