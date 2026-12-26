import 'dotenv/config'
import nodemailer from 'nodemailer'

const env = globalThis.process?.env ?? {}

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 }
const MAX_LINKS = 3
const MIN_FILL_MS = 3000

const RATE_WINDOW_MS = 10 * 60 * 1000
const MAX_PER_VISITOR = 5
const MAX_TOTAL = 30

// Kept in memory, so each Vercel instance counts separately and a restart
// clears it. It slows down casual abuse; it is not a hard limit.
const recentAttempts = []

const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i

// Control characters plus the marks that can reverse how text is displayed.
// Zero-width joiners are kept because Hindi and emoji need them.
const UNSAFE_CHARS = /(?![\n\t])[\p{Cc}\u202A-\u202E\u2066-\u2069]/gu

function cleanText(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/\r\n?/g, '\n').replace(UNSAFE_CHARS, '').trim()
}

function cleanLine(value) {
  return cleanText(value).replace(/\s+/g, ' ')
}

function fail(status, error) {
  return { ok: false, status, error }
}

export function validateContactPayload(payload) {
  const input = payload && typeof payload === 'object' ? payload : {}

  // "contact_ref" is hidden on the page, so only bots fill it in.
  if (input.contact_ref) {
    return fail(400, 'Unable to send your message. Please email me directly instead.')
  }

  if (!(Number(input.elapsedMs) >= MIN_FILL_MS)) {
    return fail(400, 'That was very quick. Please wait a few seconds and try again.')
  }

  const data = {
    name: cleanLine(input.name),
    email: cleanLine(input.email),
    subject: cleanLine(input.subject),
    message: cleanText(input.message)
  }

  for (const [field, limit] of Object.entries(LIMITS)) {
    if (!data[field]) return fail(400, 'All fields are required.')
    if (data[field].length > limit) {
      return fail(400, `Please keep the ${field} under ${limit} characters.`)
    }
  }

  if (!EMAIL_PATTERN.test(data.email)) {
    return fail(400, 'Please enter a valid email address.')
  }

  const links = `${data.subject} ${data.message}`.match(/https?:\/\/|www\./gi) ?? []
  if (links.length > MAX_LINKS) {
    return fail(400, `Please include no more than ${MAX_LINKS} links.`)
  }

  return { ok: true, data }
}

function isSameSite(headers) {
  try {
    return new URL(headers.origin).host === headers.host
  } catch {
    return false
  }
}

function isRateLimited(visitor) {
  const now = Date.now()
  while (recentAttempts.length && now - recentAttempts[0].time > RATE_WINDOW_MS) {
    recentAttempts.shift()
  }

  const fromVisitor = recentAttempts.filter((attempt) => attempt.visitor === visitor).length
  if (fromVisitor >= MAX_PER_VISITOR || recentAttempts.length >= MAX_TOTAL) return true

  recentAttempts.push({ visitor, time: now })
  return false
}

async function sendContactMessage({ name, email, subject, message }) {
  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST || 'smtp.zoho.in',
    port: Number(env.SMTP_PORT || 465),
    secure: true,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
  })

  // The recipient is always the site owner. The visitor's address is only used
  // as reply-to. Plain text only, so nothing a visitor types can act as HTML.
  await transporter.sendMail({
    from: { name: 'Website contact form', address: env.SMTP_USER },
    to: env.SMTP_USER,
    replyTo: { name, address: email },
    subject: `[Website] ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`
  })
}

// Shared by the Vercel function and the local dev server.
export async function handleContactRequest({ method, headers, visitor, readBody }) {
  if (method !== 'POST') return { status: 405, body: { error: 'Method Not Allowed' } }

  if (!isSameSite(headers)) {
    return { status: 403, body: { error: 'Please use the form on the website.' } }
  }

  if (!headers['content-type']?.startsWith('application/json')) {
    return { status: 415, body: { error: 'Unsupported format.' } }
  }

  let payload
  try {
    payload = await readBody()
  } catch {
    return { status: 400, body: { error: 'Invalid request.' } }
  }

  const validation = validateContactPayload(payload)
  if (!validation.ok) {
    return { status: validation.status, body: { error: validation.error } }
  }

  if (!env.SMTP_USER || !env.SMTP_PASS) {
    console.error('Contact email failed: SMTP_USER or SMTP_PASS is not set.')
    return { status: 500, body: { error: 'Email service is not configured.' } }
  }

  if (isRateLimited(visitor)) {
    return { status: 429, body: { error: 'Too many messages. Please try again in 10 minutes.' } }
  }

  try {
    await sendContactMessage(validation.data)
    return { status: 200, body: { ok: true } }
  } catch (error) {
    console.error('Contact email failed:', error)
    return { status: 500, body: { error: 'Unable to send email at the moment.' } }
  }
}
