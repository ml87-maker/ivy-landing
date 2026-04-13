import express from 'express'
import { createServer } from 'vite'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 3003

async function startServer() {
  // Vite en mode middleware pour le dev
  const vite = await createServer({
    server: { 
      middlewareMode: true,
      allowedHosts: true
    },
    appType: 'spa'
  })

  // Middleware Vite (gère le dev, HMR, etc.)
  app.use(vite.middlewares)

  // API routes (facultatif)
  app.get('/api/status', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() })
  })

  // Toutes les routes => index.html (SPA)
  app.get('*', async (req, res, next) => {
    try {
      const url = req.originalUrl
      const template = await vite.transformIndexHtml(
        url,
        await vite.ssrLoadModule('/index.html')
      )
      res.status(200).set({ 'Content-Type': 'text/html' }).end(template)
    } catch (e) {
      vite.ssrFixStacktrace(e)
      next(e)
    }
  })

  app.listen(PORT, () => {
    console.log(`\n🚀 Ivy Landing Server`)
    console.log(`   http://localhost:${PORT}\n`)
    console.log(`   Routes disponibles:`)
    console.log(`   - /          (Landing Page)`)
    console.log(`   - /pricing   (Pricing Page)`)
    console.log(`   - /download  (Download Page)`)
    console.log(`   - /api/status (API Test)\n`)
  })
}

startServer().catch(console.error)