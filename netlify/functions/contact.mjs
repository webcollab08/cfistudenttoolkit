// Contact form endpoint: POST /api/contact
//
// 1. Checks the Cloudflare Turnstile token with Cloudflare (server-side, using the secret key).
// 2. Only if it passes, forwards the message to Netlify Forms ("contact" form in index.html),
//    so it lands in Netlify → Forms like any other submission.
//
// Needs the environment variable TURNSTILE_SECRET_KEY (Netlify → Site configuration →
// Environment variables). Netlify provides URL automatically.

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const LIMITS = { name: 120, email: 254, role: 80, topic: 80, message: 5000 }

function reply(status, body) {
  return Response.json(body, { status })
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export default async (request) => {
  if (request.method !== 'POST') return reply(405, { error: 'method-not-allowed' })

  const secret = process.env.TURNSTILE_SECRET_KEY
  const siteUrl = process.env.URL
  if (!secret || !siteUrl) {
    console.error('Contact form is missing TURNSTILE_SECRET_KEY or URL.')
    return reply(500, { error: 'not-configured' })
  }

  let data
  try {
    data = await request.json()
  } catch {
    return reply(400, { error: 'invalid-json' })
  }

  const fields = {
    name: clean(data.name, LIMITS.name),
    email: clean(data.email, LIMITS.email),
    role: clean(data.role, LIMITS.role),
    topic: clean(data.topic, LIMITS.topic),
    message: clean(data.message, LIMITS.message),
  }
  if (!fields.name || !EMAIL_PATTERN.test(fields.email) || fields.message.length < 10) {
    return reply(400, { error: 'invalid-fields' })
  }

  // Honeypot filled in: a bot. Pretend it worked and drop it.
  if (clean(data['bot-field'], 200)) return reply(200, { ok: true })

  const token = clean(data.token, 2048)
  if (!token) return reply(403, { error: 'missing-token' })

  const verification = await fetch(SITEVERIFY_URL, {
    method: 'POST',
    body: new URLSearchParams({
      secret,
      response: token,
      remoteip: request.headers.get('x-nf-client-connection-ip') ?? '',
    }),
  })
  const outcome = await verification.json().catch(() => ({ success: false }))
  if (!outcome.success) {
    console.warn('Turnstile verification failed.', outcome['error-codes'])
    return reply(403, { error: 'verification-failed' })
  }

  const forwarded = await fetch(`${siteUrl}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': 'contact', ...fields }),
  })
  if (!forwarded.ok) {
    console.error(`Netlify Forms rejected the submission with status ${forwarded.status}.`)
    return reply(502, { error: 'forward-failed' })
  }

  return reply(200, { ok: true })
}

export const config = { path: '/api/contact' }
