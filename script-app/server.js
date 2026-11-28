// The app the qa-script profile boots with `npm start`: one page with a button, and a health
// path. No dependencies, so `npm start` needs no install. QAre's command boot sets PORT.
const http = require('node:http')

const port = Number(process.env.PORT || 3000)

const page = `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>Script proof</title></head>
  <body>
    <main>
      <h1>Script proof</h1>
      <button id="greet" type="button">Greet</button>
      <p id="greeting" aria-live="polite"></p>
    </main>
    <script>
      document.getElementById('greet').addEventListener('click', () => {
        document.getElementById('greeting').textContent = 'Hello from npm start'
      })
    </script>
  </body>
</html>`

const server = http.createServer((req, res) => {
  if (req.url === '/up') {
    res.writeHead(200, { 'content-type': 'text/plain' })
    return res.end('ok')
  }
  if (req.url === '/') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    return res.end(page)
  }
  res.writeHead(404, { 'content-type': 'text/plain' })
  res.end('not found')
})

server.listen(port, () => console.log(`listening on ${port}`))
