# QA for coordinare-sandbox-proof (browser)

The same Node HTTP server as `.qa/`, booted with `docker compose` from
`compose.yaml`, checked through a browser.

- Health: `/up` answers 200 once the server listens.
- `/` is the only page: a heading "Sandbox proof", a "Greet" button and an
  empty greeting paragraph under it that the button fills.
- There is no sign-in and nothing to seed.
- Check behaviour by driving the page in the browser: open `/`, click
  buttons, and read what the page shows.
