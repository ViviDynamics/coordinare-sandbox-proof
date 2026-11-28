# QA for coordinare-sandbox-proof (no Docker)

This profile boots no app and has no browser. The target URL is the GitHub API
page for this repository and only proves the network is up; do not check the
app's behaviour against it.

The app is `app/server.js`, a Node HTTP server with no dependencies. To observe
it, run `node qa-target/request.js <path>` as a command check, giving the URL
path WITHOUT its leading slash (`api/version` for `/api/version`, `up` for
`/up`, an empty string for `/`): a leading slash reads as a file path outside
the repository and is refused. The script loads the server from the checkout,
requests that path on port 3000 and prints the HTTP status, a space, and the
body, for example `200 ok` for `node qa-target/request.js up`. Compare that
output with the criterion.

- Health: `/up` answers 200 with `ok`.
- `/` serves an HTML page with the heading "Sandbox proof".
- There is no sign-in and nothing to seed.
