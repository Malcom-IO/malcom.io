/**
 * Cloudflare Worker for the malcom.io contact form.
 *
 * Flow: receive the form POST -> verify the Cloudflare Turnstile token ->
 * email the submission via Resend -> return JSON. No secrets live in this file;
 * TURNSTILE_SECRET and RESEND_API_KEY are set as Worker secrets in Cloudflare
 * (`wrangler secret put ...`) and injected at runtime as `env.*`.
 */

const ALLOWED_ORIGINS = ['https://www.malcom.io', 'https://malcom.io'];

// Keep these in step with the maxlength attributes in contact.component.html.
const MAX_LENGTH = { name: 200, email: 254, subject: 200, body: 10_000 };
// Roomy enough for a full-length message in any script, plus the Turnstile token.
const MAX_REQUEST_BYTES = 100_000;
// Give up on Cloudflare or Resend rather than leave the visitor waiting.
const UPSTREAM_TIMEOUT_MS = 10_000;
// No looser than the form needs: Angular's email validator accepts nothing this refuses.
const EMAIL = /^[^\s@<>"(),:;[\]\\]+@[^\s@<>"(),:;[\]\\]+$/;

export default {
  async fetch(request, env) {
    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders(request) });
    }
    if (request.method !== 'POST') {
      return json(request, { error: 'Method not allowed' }, 405);
    }

    // Refuse an oversized request on its declared size, before reading it. The
    // header can be missing, so the real size is checked again below.
    if (Number(request.headers.get('Content-Length')) > MAX_REQUEST_BYTES) {
      return json(request, { error: 'Your message is too long.' }, 413);
    }

    let data;
    try {
      const raw = await request.arrayBuffer();
      if (raw.byteLength > MAX_REQUEST_BYTES) {
        return json(request, { error: 'Your message is too long.' }, 413);
      }
      data = JSON.parse(new TextDecoder().decode(raw));
    } catch {
      return json(request, { error: 'Invalid request' }, 400);
    }
    // `null`, a number or a list is valid JSON but not a form.
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return json(request, { error: 'Invalid request' }, 400);
    }

    // Honeypot: bots fill the hidden "website" field. Pretend success, drop it.
    if (data.website) return json(request, { success: true });

    const name = oneLine(data.name);
    const email = text(data.email);
    const subject = oneLine(data.subject);
    const body = text(data.body);
    const token = text(data.token);

    if (!name || !email || !body) {
      return json(request, { error: 'Please fill in your name, email, and message.' }, 400);
    }

    if (!EMAIL.test(email)) {
      return json(request, { error: 'Please enter a valid email address.' }, 400);
    }
    if (
      name.length > MAX_LENGTH.name ||
      email.length > MAX_LENGTH.email ||
      subject.length > MAX_LENGTH.subject ||
      body.length > MAX_LENGTH.body
    ) {
      return json(request, { error: 'Your message is too long.' }, 400);
    }

    // 1) Verify the Turnstile token server-side. If Cloudflare cannot be reached,
    // refuse: an unverified message is never sent.
    const verify = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: token,
          remoteip: request.headers.get('CF-Connecting-IP') || '',
        }),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      },
    )
      .then((r) => r.json())
      .catch(() => null);

    if (!verify) {
      return json(request, { error: 'Could not send your message. Please try again later.' }, 502);
    }
    if (!verify.success) {
      return json(request, { error: 'Spam check failed — please try again.' }, 400);
    }

    // 2) Send the email via Resend.
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.MAIL_FROM, // e.g. "Malcom IO <contact@malcom.io>"
        to: env.MAIL_TO, // a secret: the inbox submissions go to
        reply_to: email,
        subject: `[malcom.io] ${subject || 'New contact message'}`,
        text: `From: ${name} <${email}>\n\n${body}`,
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    }).catch(() => null);

    if (!sent?.ok) {
      return json(request, { error: 'Could not send your message. Please try again later.' }, 502);
    }

    return json(request, { success: true });
  },
};

/** A form field as trimmed text; anything that is not a string counts as empty. */
function text(value) {
  return typeof value === 'string' ? value.trim() : '';
}

/** The same, on one line: these end up in the email's subject and "From" line. */
function oneLine(value) {
  return text(value).replace(/[\s\p{Cc}]+/gu, ' ');
}

function corsHeaders(request) {
  const origin = request.headers.get('Origin');
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

function json(request, obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(request) },
  });
}
