---
name: chrome-devtools-verify
description: Use the Chrome DevTools MCP to inspect network requests, console output, and performance of the portfolio's GitHub Pages deployment, especially CORS failures, asset 404s, and slow loads. Use after Playwright checks pass or when diagnosing browser-level issues.
---

# Chrome DevTools verification

The `chrome-devtools` server is declared in `.mcp.json` (`npx chrome-devtools-mcp@latest`). After MCP config changes, restart Claude and approve the server.

## What to verify

- `https://antonkoetzler.github.io` returns 200 and the document title is `Anton K-F`.
- The Forgejo request to `git.myoro.com.br/api/v1/users/antonkoetzler/repos?sort=updated&limit=50` returns 200 and includes `Access-Control-Allow-Origin: https://antonkoetzler.github.io`.
- Bundled JS/CSS/assets return 200; no 404s.
- Console has no errors or uncaught exceptions.
- Performance: page is interactive quickly; report any request over ~1s or render-blocking resource.

## Workflow

1. Open the deployed site in Chrome DevTools MCP.
2. Read console messages and filter for errors.
3. List network requests; group by status and check the Forgejo API request.
4. If the API request is blocked, confirm the response headers with `curl -H 'Origin: https://antonkoetzler.github.io' -D -`.
5. Use a performance trace or metrics for load timing when a regression is suspected.
6. Summarize findings with concrete request URLs, statuses, and error text.

## Notes

- Do not change the site to work around CORS by proxying through a third party; the Forgejo service on this machine owns the CORS setting.
- Account for the GitHub Pages CDN cache when comparing runs (hard reload or cache-busting query).
