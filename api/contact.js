import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Nama minimal 2 karakter.').max(80, 'Nama maksimal 80 karakter.'),
  email: z
    .string()
    .trim()
    .email('Format email tidak valid.')
    .max(120, 'Email maksimal 120 karakter.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subjek minimal 3 karakter.')
    .max(120, 'Subjek maksimal 120 karakter.')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Pesan minimal 10 karakter.')
    .max(2000, 'Pesan maksimal 2000 karakter.'),
  website: z.string().max(500).optional().or(z.literal('')),
});

function sanitizeText(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function POST(request) {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return jsonResponse({ ok: false, error: 'Content-Type harus application/json.' }, 415);
    }

    let rawBody;
    try {
      rawBody = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Payload JSON tidak valid.' }, 400);
    }

    const parsed = contactSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return jsonResponse(
        {
          ok: false,
          error: firstIssue?.message ?? 'Input tidak memenuhi validasi.',
          issues: parsed.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message,
          })),
        },
        400,
      );
    }

    const { name, email, subject, message, website } = parsed.data;

    // Honeypot triggered: silently accept without sending email.
    if (website && website.trim().length > 0) {
      return jsonResponse({ ok: true, message: 'Pesan diterima.' }, 200);
    }

    const safeName = sanitizeText(name);
    const safeEmail = sanitizeText(email);
    const safeSubject = sanitizeText(subject || `Pesan Portofolio dari ${name}`);
    const safeMessage = sanitizeText(message);

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'ahmadbagasmahardika50@gmail.com';
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

    if (!resendApiKey) {
      console.error('CONTACT_API: RESEND_API_KEY is not configured; returning fallback guidance.');
      return jsonResponse(
        {
          ok: false,
          configured: false,
          error:
            'Pesan lolos validasi, tetapi pengiriman email server belum diaktifkan (set RESEND_API_KEY di Vercel Env Vars). Silakan kirim langsung ke ahmadbagasmahardika50@gmail.com.',
        },
        503,
      );
    }

    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portofolio] ${subject || `Pesan dari ${name}`}`,
        text: `Nama: ${name}\nEmail: ${email}\nSubjek: ${subject || '-'}\n\n${message}`,
        html: `
          <div style="font-family: system-ui, sans-serif; color: #0F172A; line-height: 1.6;">
            <h2 style="margin: 0 0 12px;">Pesan Baru dari Portofolio</h2>
            <p style="margin: 0 0 6px;"><strong>Nama:</strong> ${safeName}</p>
            <p style="margin: 0 0 6px;"><strong>Email:</strong> ${safeEmail}</p>
            <p style="margin: 0 0 16px;"><strong>Subjek:</strong> ${safeSubject}</p>
            <div style="padding: 16px; background: #F3F2EE; border-left: 3px solid #0F766E; white-space: pre-wrap;">${safeMessage}</div>
          </div>
        `,
      }),
    });

    if (!emailRes.ok) {
      const errorText = await emailRes.text().catch(() => '');
      console.error('CONTACT_API: Resend request failed:', emailRes.status, errorText);
      return jsonResponse(
        { ok: false, error: 'Gagal mengirim email. Silakan coba beberapa saat lagi.' },
        502,
      );
    }

    return jsonResponse({ ok: true, message: 'Pesan berhasil dikirim. Terima kasih!' }, 200);
  } catch (err) {
    console.error('CONTACT_API: Unexpected error:', err);
    return jsonResponse({ ok: false, error: 'Terjadi kesalahan pada server.' }, 500);
  }
}

export function GET() {
  return jsonResponse({ ok: false, error: 'Method Not Allowed. Gunakan POST.' }, 405);
}
