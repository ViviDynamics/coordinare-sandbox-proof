# QA for coordinare-sandbox-proof (npm start, browser)

A Node HTTP server in `script-app/`, started by its `package.json` script
(`npm start`), and checked through a browser.

- Health: `/up` answers 200 with `ok` once the server listens.
- `/` is the only page: a heading "Script proof", a "Greet" button and an
  empty greeting paragraph under it that the button fills with
  "Hello from npm start".
- There is no sign-in and nothing to seed.
- Check behaviour by driving the page in the browser: open `/`, click
  buttons, and read what the page shows.
