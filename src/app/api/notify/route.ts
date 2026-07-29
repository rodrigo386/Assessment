import {
  getNotifyEmails,
  buildHtml,
  buildSubject,
  buildText,
  type ResultSummary,
} from '@/lib/email';
import type { Lead } from '@/types/assessment';

interface NotifyPayload {
  lead: Lead;
  result?: ResultSummary | null;
  pdfBase64?: string | null;
  pdfFilename?: string | null;
}

function isValidLead(lead: unknown): lead is Lead {
  if (!lead || typeof lead !== 'object') return false;
  const l = lead as Record<string, unknown>;
  return (
    typeof l.name === 'string' &&
    typeof l.email === 'string' &&
    typeof l.company === 'string' &&
    typeof l.role === 'string' &&
    l.name.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(l.email)
  );
}

async function sendWithResend(payload: NotifyPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY não configurada');

  const from = process.env.EMAIL_FROM || 'IA Spend Lab <onboarding@resend.dev>';
  const { lead, result, pdfBase64, pdfFilename } = payload;

  const body: Record<string, unknown> = {
    from,
    to: getNotifyEmails(),
    reply_to: lead.email,
    subject: buildSubject(lead, result),
    html: buildHtml(lead, result),
    text: buildText(lead, result),
  };

  if (pdfBase64) {
    body.attachments = [
      { filename: pdfFilename || 'diagnostico-ia-spend-lab.pdf', content: pdfBase64 },
    ];
  }

  // RESEND_API_URL permite apontar para um mock/relay em testes; padrão é a API oficial
  const endpoint = process.env.RESEND_API_URL || 'https://api.resend.com/emails';

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Resend respondeu ${res.status}: ${detail.slice(0, 300)}`);
  }
}

async function sendWithSmtp(payload: NotifyPayload): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP não configurado');
  }
  // nodemailer é opcional: só é carregado quando o SMTP está configurado
  const nodemailer = (await import('nodemailer')).default;
  const { lead, result, pdfBase64, pdfFilename } = payload;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT || 587) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || SMTP_USER,
    to: getNotifyEmails().join(','),
    replyTo: lead.email,
    subject: buildSubject(lead, result),
    html: buildHtml(lead, result),
    text: buildText(lead, result),
    attachments: pdfBase64
      ? [
          {
            filename: pdfFilename || 'diagnostico-ia-spend-lab.pdf',
            content: pdfBase64,
            encoding: 'base64',
          },
        ]
      : undefined,
  });
}

/**
 * Diagnóstico de configuração (não expõe segredos).
 * Útil para conferir em produção se o provedor de e-mail está configurado:
 *   GET https://<dominio>/api/notify
 */
export async function GET() {
  const hasResend = !!process.env.RESEND_API_KEY;
  const hasSmtp = !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
  return Response.json({
    ok: hasResend || hasSmtp,
    provider: hasResend ? 'resend' : hasSmtp ? 'smtp' : null,
    from: process.env.EMAIL_FROM ? 'configurado' : 'padrão (onboarding@resend.dev)',
    recipients: getNotifyEmails(),
  });
}

export async function POST(request: Request) {
  let payload: NotifyPayload;
  try {
    payload = (await request.json()) as NotifyPayload;
  } catch {
    return Response.json({ ok: false, error: 'JSON inválido' }, { status: 400 });
  }

  if (!isValidLead(payload?.lead)) {
    return Response.json({ ok: false, error: 'Dados do lead inválidos' }, { status: 400 });
  }

  // Anexo grande demais para o provedor (limite prático ~5 MB em base64)
  if (payload.pdfBase64 && payload.pdfBase64.length > 7_000_000) {
    payload.pdfBase64 = null;
  }

  const hasResend = !!process.env.RESEND_API_KEY;
  const hasSmtp = !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

  if (!hasResend && !hasSmtp) {
    // Sem provedor configurado: registra e responde 202 para não quebrar o fluxo do usuário
    console.warn('[IA Spend Lab] Nenhum provedor de e-mail configurado. Lead:', {
      stage: payload.result ? 'diagnostico_concluido' : 'cadastro',
      lead: payload.lead,
    });
    return Response.json({ ok: false, skipped: 'sem provedor de e-mail' }, { status: 202 });
  }

  try {
    if (hasResend) {
      await sendWithResend(payload);
    } else {
      await sendWithSmtp(payload);
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[IA Spend Lab] Falha ao enviar e-mail:', err);
    return Response.json({ ok: false, error: 'Falha ao enviar e-mail' }, { status: 500 });
  }
}
