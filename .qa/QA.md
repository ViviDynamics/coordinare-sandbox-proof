# QA for coordinare-sandbox-proof (compose)

A Node HTTP server built from `app/` and booted with `docker compose` from
`compose.yaml`.

- Health: `/up` answers 200 with `ok` once the server listens.
- `/` serves an HTML page with the heading "Sandbox proof".
- There is no sign-in and nothing to seed.
- Prefer HTTP or command checks against `http://localhost:{{run.app_port}}`.
  This profile has no browser.
