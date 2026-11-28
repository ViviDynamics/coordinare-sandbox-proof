// Loads app/server.js (which listens on port 3000), requests one path and prints
// "<status> <body>". Usage: node qa-target/request.js api/version
// The path is given without its leading slash (QAre reads a leading slash as a file path).
// Exits 0 when the request got any answer, 1 when it could not be made.
const path = require('node:path')
require(path.join(__dirname, '..', 'app', 'server.js'))
const target = '/' + (process.argv[2] || '').replace(/^\/+/, '')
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
