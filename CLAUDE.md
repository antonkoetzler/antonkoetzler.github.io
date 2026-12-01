# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio of Anton Louis Koetzler-Faust, live at https://antonkoetzler.github.io. It is a static React 18 + TypeScript + Vite SPA, built with Bun and deployed to GitHub Pages by GitHub Actions. The repository is the public user site `antonkoetzler/antonkoetzler.github.io`, so the site is served from the domain root.

## Commands

```bash
bun install                 # install dependencies
bun run dev                 # Vite dev server at http://localhost:5173
bun run build               # tsc -b && vite build; postbuild copies dist/index.html to dist/404.html
bun run preview             # preview the production build
bun run test                # vitest run + v8 coverage (100% thresholds)
bun run lint                # eslint .
bun run format              # prettier --write
```

Run a single test file without the 100% coverage gate:

```bash
bunx vitest run --config=vite.config.ts --coverage.enabled=false src/test/components/ui/buttons/Button.test.tsx
```

CI/CD is `.github/workflows/deploy.yml`: every push and pull request runs `bun run test`; pushes to `main` also build and deploy `dist/` to GitHub Pages. `workflow_dispatch` is enabled for manual deploys. The deploy job requires `contents: read`, `actions: read`, `pages: write`, and `id-token: write` permissions.

## Architecture

- `src/main.tsx` mounts `BrowserRouter` with a single `/` route rendering `MainScreen`. The GitHub Pages SPA fallback is the `postbuild` copy of `dist/index.html` to `dist/404.html`.
- `MainScreen` is `MainScreenAppBar` + `MainScreenBody`. `MainScreenBody` composes the ordered page sections (me image, about, contact, languages, tech stack, dev stack, professional experience, projects) separated by dividers inside a 594px max-width column.
- Sections are presentational and mostly hardcoded. `MainScreenBodySection` supplies the title wrapper; `MainScreenBodySectionImageListing` and `MainScreenBodySectionImage` render icon grids. Icon URLs and local image paths live in `src/app/stores/image-store.tsx`, a static `ImageStore` class of `{ src, alt }` entries (devicon/simpleicons CDNs plus `public/assets/images`).
- Projects are the only remote data. `MainScreenBodyProjectsSection` fetches `https://git.myoro.com.br/api/v1/users/antonkoetzler/repos?sort=updated&limit=50` from the self-hosted Forgejo instance and performs client-side search, topic filtering, and pagination. GitHub Pages is static, so there is no server-side proxy; Forgejo must send CORS headers, configured in `/home/anton/service/git/docker-compose.yml` via the `FORGEJO__cors__*` environment variables. The section intentionally lists Forgejo repositories, not GitHub repositories.
- i18n is initialized in `src/i18n.ts` from 19 locale JSON files under `src/locales/`, using `LanguageDetector` with an `en` fallback. `vite-plugin-i18n-checker` (`sourceLocale: en`, `failOnError: true`) fails the build if locale keys diverge, so update all locales together.
- Styling is Tailwind 3.4 with shadcn-style HSL variables defined in `src/app/index.css`; dark mode uses the `dark` class on `<html>` (set in `index.html`). Nunito is loaded through `@fontsource/nunito`, and the `@/*` TypeScript alias maps to `src/*`.
- Tests live in `src/test/` mirroring the source tree and use Vitest + jsdom + Testing Library. Coverage thresholds are 100% for lines, functions, branches, and statements; `src/main.tsx` and config files are excluded.

## Browser verification (MCP)

`.mcp.json` declares two project-scoped MCP servers: `playwright` (`@playwright/mcp`, Chromium) and `chrome-devtools` (`chrome-devtools-mcp`). Matching project skills live in `.claude/skills/playwright-browser` and `.claude/skills/chrome-devtools-verify`; use them for end-to-end checks against the deployed site. After changing `.mcp.json`, restart Claude and approve the servers.

## Repo-specific gotchas

- `.gitignore` excludes `*.ttf`, `*.otf`, `*.woff`, `*.woff2`, and `*.wasm`, so local font or binary assets will not be committed. Prefer `@fontsource` packages or change the ignore rules deliberately.
- Client code references local images as `assets/images/...` (relative) while `index.html` uses `/favicon.png` (absolute root). Both work for the user site at the domain root; if the site ever becomes a project site, update these and Vite's `base`.
- `dist/` is ignored and produced by `bun run build`; do not remove the `postbuild` 404 copy while the app uses `BrowserRouter`.
- The repository is public and its history starts at a fresh initial commit after the migration from Forgejo. Do not add secrets or personal data.
