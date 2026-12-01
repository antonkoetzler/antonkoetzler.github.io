---
name: playwright-browser
description: Drive the portfolio site in a real Chromium browser with the Playwright MCP to verify end-to-end behavior (page load, sections, Forgejo project list, interactions, console errors, screenshots, mobile viewport). Use when asked to verify the deployed or local UI.
---

# Playwright browser verification

The `playwright` server is declared in `.mcp.json`. When MCP config changes, restart Claude and approve the server before using these tools.

## What to verify

- Page loads at `https://antonkoetzler.github.io` (production) or `http://localhost:5173` (dev).
- All main sections render: app bar, about me, tech stack, dev stack, projects, languages, professional experience, contact.
- Projects section finishes loading and shows repos from `https://git.myoro.com.br/api/v1/users/antonkoetzler/repos` (not GitHub repos).
- Search and topic filters change the visible project list.
- No console errors and no failed network requests.
- Layout works at desktop and mobile widths.

## Workflow

1. `mcp__playwright__browser_navigate` to the target URL.
2. `mcp__playwright__browser_snapshot` to read the accessible tree and find elements by role/name.
3. `mcp__playwright__browser_wait_for` on a project name or the projects heading; the repo fetch is asynchronous.
4. `mcp__playwright__browser_console_messages` — fail verification on errors (warnings such as i18n debug output are acceptable).
5. `mcp__playwright__browser_network_requests` — confirm the Forgejo API request returns 200 with an `access-control-allow-origin` header, and that no asset 404s occur.
6. `mcp__playwright__browser_take_screenshot` for visual evidence.
7. `mcp__playwright__browser_resize` to 390x844 and re-check the snapshot/screenshot.
8. Use `mcp__playwright__browser_click` / `browser_type` / `browser_fill_form` for interactions, re-snapshotting after each state change.

## Notes

- Prefer `browser_snapshot` over CSS guessing; it exposes roles and accessible names.
- Close the browser with `mcp__playwright__browser_close` when finished.
- If CORS blocks the repo request, check the `[cors]` env vars on the Forgejo service in `/home/anton/service/git/docker-compose.yml`.
