// The smallest app QAre can boot with compose: a page, a health path and a JSON route.
const http = require('node:http')

const page = `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>Sandbox proof</title></head>
  <body>
    <main>
      <h1>Sandbox proof</h1>
      <button id="greet" type="button">Greet</button>
      <p id="greeting" aria-live="polite"></p>
    </main>
    <script>
      document.getElementById('greet').addEventListener('click', () => {
        document.getElementById('greeting').textContent = 'Hello'
      })
    </script>
  </body>
</html>`

const server = http.createServer((req, res) => {
  if (req.url === '/up') {
    res.writeHead(200, { 'content-type': 'text/plain' })
    return res.end('ok')
  }
  if (req.url === '/api/version') {
    res.writeHead(200, { 'content-type': 'application/json' })
    return res.end(JSON.stringify({ version: '1.1.0' }))
  }
  if (req.url === '/') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    return res.end(page)
  }
  res.writeHead(404, { 'content-type': 'text/plain' })
  res.end('not found')
})

server.listen(3000, () => console.log('listening on 3000'))
