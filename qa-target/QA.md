# QA for coordinare-sandbox-proof (no Docker)

This profile boots no app and has no browser. The target URL is the GitHub API
page for this repository and only proves the network is up; do not check the
app's behaviour against it.

The app is `app/server.js`, a Node HTTP server with no dependencies that listens
on port 3000 when it is loaded. Prove each criterion with one `node` command
check that loads the server, requests the path on `http://127.0.0.1:3000`, prints
the status and body, and exits non-zero when the expectation fails. For example:

    node -e "require('./app/server.js'); setTimeout(async () => { const r = await fetch('http://127.0.0.1:3000/up'); const t = await r.text(); console.log(r.status, t); process.exit(r.status === 200 && t === 'ok' ? 0 : 1) }, 500)"

- Health: `/up` answers 200 with `ok`.
- `/` serves an HTML page with the heading "Sandbox proof".
- There is no sign-in and nothing to seed.
