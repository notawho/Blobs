import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { create, frame, step } from '../../packages/simulation/world.ts'

const port = Number(process.env.PORT ?? 3000)
const page = readFileSync(new URL('../web/index.html', import.meta.url))
const world = create(1)
let paused = false
const advance = () => step(world)
setInterval(() => { if (!paused) advance() }, 100)

createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}).end(page)
    return
  }
  if (req.method === 'POST' && req.headers['x-blobs'] === 'local') {
    switch (req.url) {
      case '/pause': paused = true; break
      case '/play': paused = false; break
      case '/step': paused = true; advance(); break
      case '/reset': paused = true; Object.assign(world, create(1)); break
      default: res.writeHead(404).end(); return
    }
  } else if (req.method !== 'GET' || req.url !== '/frame') {
    res.writeHead(404).end()
    return
  }
  res.writeHead(200, {'Content-Type':'application/json'}).end(JSON.stringify({...frame(world), paused}))
}).listen(port, '127.0.0.1', () => console.log('Blobs • http://127.0.0.1:' + port))
