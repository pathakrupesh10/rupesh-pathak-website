import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { handleContactRequest } from './lib/contactMail.js'

async function readJson(req) {
  let raw = ''
  for await (const chunk of req) raw += chunk
  return JSON.parse(raw)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'contact-api-dev-middleware',
      configureServer(server) {
        server.middlewares.use('/api/contact', async (req, res) => {
          const { status, body } = await handleContactRequest({
            method: req.method,
            headers: req.headers,
            visitor: req.socket.remoteAddress,
            readBody: () => readJson(req)
          })

          res.statusCode = status
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(body))
        })
      }
    }
  ]
})
