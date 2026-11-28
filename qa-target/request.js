// Loads app/server.js (which listens on port 3000), requests one path and prints
// "<status> <body>". Usage: node qa-target/request.js api%2Fversion
// The path is given URL-encoded and without its leading slash, because QAre reads an
// argument that contains a slash as a file path in the repository.
// Exits 0 when the request got any answer, 1 when it could not be made.
const path = require('node:path')
require(path.join(__dirname, '..', 'app', 'server.js'))
const target = '/' + decodeURIComponent(process.argv[2] || '').replace(/^\/+/, '')
setTimeout(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:3000${target}`)
    console.log(res.status, await res.text())
    process.exit(0)
  } catch (err) {
    console.error(`request failed: ${err.message}`)
    process.exit(1)
  }
}, 500)
