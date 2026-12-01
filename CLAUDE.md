# portfolio — Claude Context

Personal portfolio website self-hosted on this machine. Serves the built React/Vite static site from an nginx container, accessible publicly at `portfolio.myoro.com.br` via a dedicated Cloudflare tunnel. No GitHub Pages — everything runs locally.

---

## Stack

| Service | Image | Role |
|---------|-------|------|
| `nginx` | `git.myoro.com.br/flqn/portfolio:latest` | Serves built static site |
| `cloudflared` | `cloudflare/cloudflared:latest` | Cloudflare Tunnel — routes portfolio.myoro.com.br → nginx:80 |

Both services share the `portfolio-net` Docker bridge network. Auto-start on boot via `restart: unless-stopped` (Docker daemon restart policy — no systemd unit needed).

---

## Traffic Flow

```
Browser → Cloudflare Edge → cloudflared → nginx:80 → /usr/share/nginx/html
```

nginx is configured with `try_files` for SPA routing (BrowserRouter — no hash URLs).

---

## App Stack

| Technology | Version | Role |
|------------|---------|------|
| React | 18 | UI framework |
| TypeScript | ~5.6 | Language |
| Vite | 6 | Build tool |
| Bun | latest | Runtime + package manager |
| Tailwind CSS | 3.4 | Styling |
| react-i18next | 15 | Internationalization (19 locales) |
| Vitest | 3 | Testing (100% coverage required) |

---

## CI/CD (Forgejo Actions)

Workflow at `.forgejo/workflows/ci.yaml`:

- **Every push / PR**: runs tests (`bun run test`)
- **Push to main only**: builds image → pushes to Forgejo registry → restarts nginx container

Image: `git.myoro.com.br/flqn/portfolio:latest`

Required Forgejo repository secrets:
- `REGISTRY_USER` — Forgejo username (flqn)
- `REGISTRY_TOKEN` — Forgejo API token with package write access

---

## Key Files

| File | Purpose |
|------|---------|
| `Dockerfile` | Multi-stage build: bun → nginx:alpine |
| `nginx.conf` | SPA routing config (`try_files`) |
| `docker-compose.yml` | nginx + cloudflared service definitions |
| `scripts/cloudflare-setup.sh` | Creates Cloudflare tunnel + DNS CNAME |
| `.env` | Secrets — never committed |
| `.env.example` | Template for `.env` |
| `.forgejo/workflows/ci.yaml` | CI/CD pipeline |

---

## Environment Variables (`.env`)

| Variable | Description |
|----------|-------------|
| `PORTFOLIO_DOMAIN` | Public domain (portfolio.myoro.com.br) |
| `CF_API_TOKEN` | Cloudflare API token — Tunnel/Edit + DNS/Edit permissions |
| `CLOUDFLARE_TUNNEL_TOKEN` | Written automatically by `make cf-setup` |

---

## Common Operations

```
make up                    # Start nginx + cloudflared
make down                  # Stop everything
make restart               # Restart all containers
make status                # Show container health
make logs                  # Tail all logs
make logs-nginx            # Tail nginx only
make logs-cloudflared      # Tail cloudflared only
make update                # Pull latest image and restart nginx
make cf-setup              # (Re)create Cloudflare tunnel + DNS
```

---

## Troubleshooting

| Symptom | Check |
|---------|-------|
| Site not loading | `make logs-cloudflared` — verify tunnel token in `.env` |
| 404 on deep links | nginx SPA config — `try_files` should return index.html |
| CI deploy fails | Check `REGISTRY_USER`/`REGISTRY_TOKEN` secrets in Forgejo repo settings |
| Container not starting | `make status` — check logs for image pull errors |
| Changes not live after CI | `make logs-nginx` — confirm container restarted with new image |
