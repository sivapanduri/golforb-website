# Golforb Website (Astro + Tailwind + MDX + Decap CMS)

## Prereqs
- Node 18+
- pnpm (recommended)

## Setup
```bash
corepack enable
corepack prepare pnpm@latest --activate
pnpm install
pnpm dev
```

Open http://localhost:4321

## Build
```bash
pnpm build
pnpm preview
```

## CMS (Decap)
- Deploy on Netlify
- Enable Identity & Git Gateway
- Visit /admin to edit content

## Content model
- MDX under `src/content/pages` and `src/content/blog`
- Schemas enforced via `src/content/config.ts`

## Deployment
- Netlify auto-builds PRs and main
- Domain: set site to https://www.golforb.com
