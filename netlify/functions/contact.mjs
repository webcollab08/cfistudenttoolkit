// Contact form endpoint: POST /api/contact
//
// 1. Checks the Cloudflare Turnstile token with Cloudflare (server-side, using the secret key).
// 2. Only if it passes, forwards the message to Netlify Forms ("contact" form in index.html),
//    so it lands in Netlify → Forms like any other submission.
//
// 3. Emails a formatted copy of the message (sent through Resend) when these are set:
//      RESEND_API_KEY        API key from resend.com (secret)
//      CONTACT_NOTIFY_EMAIL  where messages go, e.g. the instructor's Gmail (kept out of the code)
//      CONTACT_FROM_EMAIL    optional sender, e.g. "CFI Aira <hello@your-domain.com>" once a domain
//                            is verified in Resend; defaults to Resend's test sender.
//    The message is already saved in Netlify Forms, so a failed email is only logged.
//
// Needs the environment variable TURNSTILE_SECRET_KEY (Netlify → Site configuration →
// Environment variables). Netlify provides URL automatically.

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const LIMITS = { name: 120, email: 254, role: 80, topic: 80, message: 5000 }

const RESEND_URL = 'https://api.resend.com/emails'
const DEFAULT_FROM = 'CFI Aira Toolkit <onboarding@resend.dev>'

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}

function receivedAt() {
  return new Date().toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
    dateStyle: 'medium',
    timeStyle: 'short',
  }) + ' (Pacific)'
}

/** A clean, email-client-safe HTML message (tables and inline styles) plus a plain-text copy. */
function buildEmail(fields, siteUrl) {
  const when = receivedAt()
  const topic = fields.topic || 'General question'
  const subject = `New message from ${fields.name} · ${topic}`
  const replySubject = encodeURIComponent(`Re: ${topic}`)
  const replyHref = `mailto:${encodeURIComponent(fields.email)}?subject=${replySubject}`
  const row = (label, value) => `
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;width:110px;vertical-align:top;font:600 12px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#64748b;">${label}</td>
              <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;vertical-align:top;font:15px/1.5 Arial,Helvetica,sans-serif;color:#0b192c;">${value}</td>
            </tr>`
  const message = escapeHtml(fields.message).replace(/\r?\n/g, '<br>')

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#f1f5f9;">
  <div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(fields.message.slice(0, 120))}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;">
        <tr>
          <td style="background:#0b192c;padding:22px 28px;">
            <div style="font:700 13px/1 Arial,Helvetica,sans-serif;letter-spacing:.18em;color:#ffffff;">CFI AIRA</div>
            <div style="font:12px/1.6 Arial,Helvetica,sans-serif;color:#38bdf8;margin-top:6px;">Student Pilot Toolkit · Contact form</div>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 28px 8px;">
            <div style="font:700 22px/1.3 Arial,Helvetica,sans-serif;color:#0b192c;">New message from ${escapeHtml(fields.name)}</div>
            <div style="display:inline-block;margin-top:10px;padding:5px 12px;border-radius:999px;background:#e0ecff;color:#1d4ed8;font:600 13px/1.4 Arial,Helvetica,sans-serif;">${escapeHtml(topic)}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 28px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row('Name', escapeHtml(fields.name))}${row('Email', `<a href="${replyHref}" style="color:#2563eb;text-decoration:none;">${escapeHtml(fields.email)}</a>`)}${fields.role ? row('I am', escapeHtml(fields.role)) : ''}${row('Received', escapeHtml(when))}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:22px 28px 0;">
            <div style="font:600 12px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#64748b;margin-bottom:8px;">Message</div>
            <div style="background:#f8fafc;border-left:4px solid #2563eb;border-radius:8px;padding:16px 18px;font:15px/1.65 Arial,Helvetica,sans-serif;color:#0b192c;">${message}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 28px 28px;">
            <a href="${replyHref}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;font:700 15px/1 Arial,Helvetica,sans-serif;padding:14px 22px;border-radius:10px;">Reply to ${escapeHtml(fields.name.split(' ')[0])}</a>
            <div style="font:13px/1.5 Arial,Helvetica,sans-serif;color:#64748b;margin-top:12px;">Or just hit Reply: it goes straight to ${escapeHtml(fields.email)}.</div>
          </td>
        </tr>
        <tr>
          <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:16px 28px;font:12px/1.6 Arial,Helvetica,sans-serif;color:#94a3b8;">
            Sent from the contact form at <a href="${escapeHtml(siteUrl)}/contact" style="color:#64748b;">${escapeHtml(siteUrl.replace(/^https?:\/\//, ''))}</a>.
            Verified with Cloudflare Turnstile. A copy is saved in Netlify → Forms.
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  const text = [
    `New message from ${fields.name}`,
    `Topic: ${topic}`,
    '',
    `Name:     ${fields.name}`,
    `Email:    ${fields.email}`,
    ...(fields.role ? [`I am:     ${fields.role}`] : []),
    `Received: ${when}`,
    '',
    'Message:',
    fields.message,
    '',
    `Reply to this email to answer ${fields.name}.`,
    `Sent from the contact form at ${siteUrl}/contact`,
  ].join('\n')

  return { subject, html, text }
}

async function sendEmail(fields, siteUrl) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_NOTIFY_EMAIL
  if (!apiKey || !to) return // email copy not configured: the message is still in Netlify Forms

  const { subject, html, text } = buildEmail(fields, siteUrl)
  try {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: to.split(',').map((address) => address.trim()).filter(Boolean),
        reply_to: fields.email,
        subject,
        html,
        text,
      }),
    })
    if (!response.ok) console.error(`Resend rejected the email with status ${response.status}: ${await response.text()}`)
  } catch (error) {
    console.error('Could not reach Resend.', error)
  }
}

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

  await sendEmail(fields, siteUrl)
  return reply(200, { ok: true })
}

export const config = { path: '/api/contact' }
