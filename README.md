# coordinare-sandbox-proof

A disposable test repository for proving coordinare's QAre Docker sandbox
(ViviDynamics/coordinare#435) on a Linux host with Sysbox.

The app is a small Node HTTP server, built and booted with `docker compose`.
Two QAre profiles point at it:

- `.qa/`: command and HTTP checks against the app booted by compose.
- `qa-browser/`: the same app, with `flavour: web` so QAre drives a browser.
- `qa-script/` (branch `442-script-browser` only): a browser profile whose app, in
  `script-app/`, starts from its `package.json` script (`npm start`), for
  ViviDynamics/coordinare#442.

Nothing here is a product. Issues and pull requests in this repository are
test fixtures for coordinare runs.

The browser profile seeds with a long sleep on purpose: it keeps a run alive long enough
to kill and restart coordinare mid-job, and to probe the sandbox network while it runs.
Issues and pull requests here are fixtures for coordinare runs; nothing is merged from them.
