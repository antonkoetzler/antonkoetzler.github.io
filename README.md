# My Portfolio

Personal portfolio for Anton Louis Koetzler-Faust.

- **Live:** https://antonkoetzler.github.io
- **Stack:** React 18, TypeScript, Vite 6, Tailwind CSS, react-i18next, Bun
- **Hosting:** GitHub Pages, deployed by GitHub Actions on every push to `main`
- **Projects list:** fetched live from the self-hosted Forgejo instance at https://git.myoro.com.br

## Development

```bash
bun install
bun run dev        # http://localhost:5173
bun run test       # Vitest with 100% coverage thresholds
bun run build      # production build in dist/ (also writes dist/404.html for SPA routes)
```

Every push and pull request runs `bun run test`. Pushes to `main` build the site and deploy `dist/` to GitHub Pages.
