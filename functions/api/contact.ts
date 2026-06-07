/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Receives contact-form submissions and forwards them via Resend.
 *
 * Required environment variables (set in Cloudflare Pages → Settings → Env vars):
 *   - RESEND_API_KEY     — from https://resend.com (free tier: 100/day)
 *   - CONTACT_TO         — destination email (jasonsimtt@gmail.com)
 *   - CONTACT_FROM       — verified sender (e.g. "JSD <hello@jasonsimdistrict.sg>")
 *                          For testing before domain verification, use:
 *                          "JSD <onboarding@resend.dev>"
 *
 * The function:
 *   1. Validates payload + checks honeypot ("company" must be empty)
 *   2. Trims / sanitises fields
 *   3. POSTs to the Resend API
 *   4. Returns JSON { ok: true } or an error
 */

interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
}

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  pathway?: string;
  message?: string;
  company?: string; // honeypot — should be empty
}

const PATHWAY_LABELS: Record<string, string> = {
  'new-res': 'New to real estate / planning RES',
  'career-switcher': 'Career switcher',
  'experienced-res': 'Experienced RES looking to scale',
  exploring: 'Just exploring',
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // Parse JSON body
  let data: ContactPayload;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400);
  }

  // Honeypot: bots fill hidden "company" field
  if (data.company && data.company.trim() !== '') {
    return json({ ok: true }); // pretend success, don't actually send
  }

  // Trim + validate
  const name = (data.name ?? '').trim();
  const email = (data.email ?? '').trim();
  const phone = (data.phone ?? '').trim();
  const pathway = (data.pathway ?? '').trim();
  const message = (data.message ?? '').trim();

  if (!name || name.length > 200) {
    return json({ ok: false, error: 'Please provide your name.' }, 400);
  }
  if (!isEmail(email)) {
    return json({ ok: false, error: 'Please provide a valid email.' }, 400);
  }
  if (!message || message.length > 5000) {
    return json({ ok: false, error: 'Please include a message.' }, 400);
  }
  if (phone && phone.length > 60) {
    return json({ ok: false, error: 'Invalid phone.' }, 400);
  }

  // Env guard
  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json(
      {
        ok: false,
        error:
          'Mail service not configured. Set RESEND_API_KEY, CONTACT_TO, CONTACT_FROM in Cloudflare Pages env vars.',
      },
      500,
    );
  }

  const prettyPathway = PATHWAY_LABELS[pathway] ?? pathway ?? '—';

  const subject = `JSD enquiry — ${name} · ${prettyPathway}`;

  const text = [
    `New JSD enquiry`,
    `---`,
    `Name:     ${name}`,
    `Email:    ${email}`,
    `Phone:    ${phone || '—'}`,
    `Pathway:  ${prettyPathway}`,
    ``,
    `Message:`,
    message,
    ``,
    `---`,
    `Sent from jasonsimdistrict.sg /contact`,
  ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0B1F3A; max-width: 600px;">
      <h2 style="font-family: 'Syncopate', system-ui, sans-serif; text-transform: uppercase; letter-spacing: 0.05em; color: #0B1F3A; border-bottom: 2px solid #38BDF8; padding-bottom: 12px;">New JSD enquiry</h2>
      <table style="border-collapse: collapse; width: 100%; margin: 16px 0;">
        <tr><td style="padding: 6px 12px 6px 0; color: #64748B; font-size: 13px; vertical-align: top;">Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; color: #64748B; font-size: 13px; vertical-align: top;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #2563EB;">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 6px 12px 6px 0; color: #64748B; font-size: 13px; vertical-align: top;">Phone</td><td style="padding: 6px 0;">${escapeHtml(phone) || '—'}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; color: #64748B; font-size: 13px; vertical-align: top;">Pathway</td><td style="padding: 6px 0;">${escapeHtml(prettyPathway)}</td></tr>
      </table>
      <div style="background: #F8FAFC; border-left: 3px solid #38BDF8; padding: 16px; margin-top: 16px; border-radius: 4px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      <p style="color: #94A3B8; font-size: 12px; margin-top: 24px;">Sent from jasonsimdistrict.sg /contact</p>
    </div>
  `;

  // Send via Resend
  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [env.CONTACT_TO],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errBody = await resendRes.text();
      console.error('Resend error:', resendRes.status, errBody);
      return json(
        {
          ok: false,
          error: 'Could not send. Please WhatsApp +65 8282 2486 or email directly.',
        },
        502,
      );
    }

    return json({ ok: true });
  } catch (err) {
    console.error('Contact function error:', err);
    return json(
      {
        ok: false,
        error: 'Unexpected error. Please WhatsApp +65 8282 2486 or email directly.',
      },
      500,
    );
  }
};
