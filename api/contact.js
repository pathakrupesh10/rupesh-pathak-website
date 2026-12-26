import { handleContactRequest } from '../lib/contactMail.js'

export default async function handler(req, res) {
  const { status, body } = await handleContactRequest({
    method: req.method,
    headers: req.headers,
    visitor: req.headers['x-real-ip'] || 'unknown',
    // Vercel parses the body when it is first read, and throws on bad JSON.
    readBody: () => req.body
  })

  return res.status(status).json(body)
}
