/**
 * Simple static file server for Railway deployment.
 * Serves the Vite build output with SPA fallback.
 */
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const DIST_DIR = join(__dirname, 'dist')
const PORT = parseInt(process.env.PORT || '3000', 10)

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
}

function serveFile(res, filePath) {
  if (!existsSync(filePath)) return false
  const stat = statSync(filePath)
  if (!stat.isFile()) return false
  const ext = extname(filePath)
  const mimeType = MIME_TYPES[ext] || 'application/octet-stream'
  const content = readFileSync(filePath)

  const headers = { 'Content-Type': mimeType }
  // Cache assets with hashed names
  if (filePath.includes('/assets/')) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable'
  }

  res.writeHead(200, headers)
  res.end(content)
  return true
}

const server = createServer((req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`)
  let pathname = url.pathname

  // Try to serve the exact file
  const filePath = join(DIST_DIR, pathname)
  if (serveFile(res, filePath)) return

  // Try with index.html for directories
  if (serveFile(res, join(filePath, 'index.html'))) return

  // SPA fallback: serve index.html for all unmatched routes
  const indexPath = join(DIST_DIR, 'index.html')
  if (existsSync(indexPath)) {
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(readFileSync(indexPath))
    return
  }

  res.writeHead(404)
  res.end('Not Found')
})

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
