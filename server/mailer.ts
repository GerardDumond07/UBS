import nodemailer from 'nodemailer';

export interface ReceiptPayload {
  recipientName: string;
  recipientEmail: string;
  recipientIban: string;
  amount: number;
  currency: 'EUR' | 'CHF';
  reference: string;
  senderName: string;
  senderIban: string;
  transferRef: string;
  executedAt: string;
}

export interface SmtpConfigStatus {
  configured: boolean;
  host: string | null;
  port: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getSmtpStatus(): SmtpConfigStatus {
  const host = process.env.SMTP_HOST?.trim() || '';
  const user = process.env.SMTP_USER?.trim() || '';
  const pass = process.env.SMTP_PASS?.trim() || '';
  const port = Number(process.env.SMTP_PORT || '587');

  return {
    configured: Boolean(host && user && pass),
    host: host ? host : null,
    port: Number.isFinite(port) && port > 0 ? port : 587,
  };
}

export function validateReceiptPayload(body: unknown): { ok: true; data: ReceiptPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Corps de requête invalide.' };
  }

  const raw = body as Record<string, unknown>;
  const recipientName = typeof raw.recipientName === 'string' ? stripHeaderBreaks(raw.recipientName) : '';
  const recipientEmail = typeof raw.recipientEmail === 'string' ? stripHeaderBreaks(raw.recipientEmail) : '';
  const recipientIban = typeof raw.recipientIban === 'string' ? stripHeaderBreaks(raw.recipientIban) : '';
  const reference = typeof raw.reference === 'string' ? stripHeaderBreaks(raw.reference) : '';
  const senderName = typeof raw.senderName === 'string' ? stripHeaderBreaks(raw.senderName) : 'Marie Louperet';
  const senderIban = typeof raw.senderIban === 'string' ? stripHeaderBreaks(raw.senderIban) : '';
  const transferRef = typeof raw.transferRef === 'string' ? stripHeaderBreaks(raw.transferRef) : '';
  const executedAt = typeof raw.executedAt === 'string' ? stripHeaderBreaks(raw.executedAt) : new Date().toISOString();
  const currency = raw.currency === 'CHF' ? 'CHF' : 'EUR';
  const amount = typeof raw.amount === 'number' ? raw.amount : Number(raw.amount);

  if (!recipientName || recipientName.length > 120) {
    return { ok: false, error: 'Nom du bénéficiaire invalide.' };
  }
  if (!recipientEmail || recipientEmail.length > 254 || !EMAIL_REGEX.test(recipientEmail)) {
    return { ok: false, error: 'Adresse e-mail du bénéficiaire invalide.' };
  }
  if (!recipientIban || recipientIban.length < 4 || recipientIban.length > 42 || !/^[A-Z0-9\s]+$/i.test(recipientIban)) {
    return { ok: false, error: 'IBAN du bénéficiaire invalide.' };
  }
  if (!Number.isFinite(amount) || amount <= 0 || amount > 100_000_000) {
    return { ok: false, error: 'Montant du virement invalide.' };
  }
  if (reference.length > 240) {
    return { ok: false, error: 'Motif trop long (240 caractères maximum).' };
  }
  if (!transferRef || transferRef.length > 64) {
    return { ok: false, error: 'Référence d’opération manquante.' };
  }

  return {
    ok: true,
    data: {
      recipientName,
      recipientEmail,
      recipientIban: recipientIban.toUpperCase(),
      amount,
      currency,
      reference: reference || 'Virement bancaire',
      senderName: senderName.slice(0, 120) || 'Marie Louperet',
      senderIban: senderIban.slice(0, 42),
      transferRef,
      executedAt,
    },
  };
}

export async function sendTransferReceiptEmail(payload: ReceiptPayload): Promise<{ messageId: string }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || '587');
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const from = stripHeaderBreaks(process.env.SMTP_FROM?.trim() || `UBS Suisse <${user}>`);

  if (!host || !user || !pass) {
    const err = new Error("La configuration SMTP n'est pas renseignée côté serveur (SMTP_HOST, SMTP_USER, SMTP_PASS).");
    (err as Error & { code?: string }).code = 'SMTP_NOT_CONFIGURED';
    throw err;
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number.isFinite(port) && port > 0 ? port : 587,
    secure,
    auth: {
      user,
      pass,
    },
  });

  const formattedAmount = payload.amount.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const safeDate = new Date(payload.executedAt);
  const formattedDate = Number.isNaN(safeDate.getTime())
    ? payload.executedAt
    : safeDate.toLocaleString('fr-FR', {
        dateStyle: 'long',
        timeStyle: 'short',
      });

  const subject = stripHeaderBreaks(
    `Accusé de réception de virement ${payload.transferRef} — ${formattedAmount} ${payload.currency}`
  );

  const textBody = [
    'UBS SUISSE — ACCUSÉ DE RÉCEPTION DE VIREMENT',
    '',
    `Bonjour ${payload.recipientName},`,
    '',
    `Un ordre de virement en votre faveur vient d'être exécuté par ${payload.senderName}.`,
    '',
    `Référence d'opération : ${payload.transferRef}`,
    `Date d'exécution      : ${formattedDate}`,
    `Montant crédité       : ${formattedAmount} ${payload.currency}`,
    `Compte bénéficiaire   : ${payload.recipientIban}`,
    `Motif / Référence     : ${payload.reference}`,
    '',
    'Ce message vaut avis d’exécution électronique émis par UBS Switzerland AG (Zurich, Suisse).',
  ].join('\n');

  const htmlBody = `<!doctype html>
<html lang="fr">
  <body style="margin:0;padding:24px;background-color:#F8F9FA;font-family:Arial,Helvetica,sans-serif;color:#111317;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E7EB;border-radius:10px;overflow:hidden;">
      <tr>
        <td style="background:#111317;padding:20px 28px;color:#FFFFFF;">
          <div style="font-size:18px;font-weight:700;letter-spacing:0.5px;">UBS <span style="color:#E60000;">SUISSE</span></div>
          <div style="font-size:12px;color:#D1D5DB;margin-top:4px;">Avis d’exécution et accusé de réception de virement</div>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <p style="margin:0 0 14px;font-size:14px;line-height:1.5;">Bonjour <strong>${escapeHtml(payload.recipientName)}</strong>,</p>
          <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">
            Nous vous confirmons l’exécution d’un virement en votre faveur émis par <strong>${escapeHtml(payload.senderName)}</strong>.
          </p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E5E7EB;border-radius:8px;background:#F9FAFB;margin-bottom:20px;">
            <tr>
              <td style="padding:12px 16px;font-size:12px;color:#6B7280;border-bottom:1px solid #E5E7EB;">Montant</td>
              <td style="padding:12px 16px;font-size:16px;font-weight:700;color:#111317;text-align:right;border-bottom:1px solid #E5E7EB;">${escapeHtml(formattedAmount)} ${escapeHtml(payload.currency)}</td>
            </tr>
            <tr>
              <td style="padding:10px 16px;font-size:12px;color:#6B7280;border-bottom:1px solid #E5E7EB;">Référence</td>
              <td style="padding:10px 16px;font-size:13px;font-family:monospace;color:#111317;text-align:right;border-bottom:1px solid #E5E7EB;">${escapeHtml(payload.transferRef)}</td>
            </tr>
            <tr>
              <td style="padding:10px 16px;font-size:12px;color:#6B7280;border-bottom:1px solid #E5E7EB;">IBAN bénéficiaire</td>
              <td style="padding:10px 16px;font-size:13px;font-family:monospace;color:#111317;text-align:right;border-bottom:1px solid #E5E7EB;">${escapeHtml(payload.recipientIban)}</td>
            </tr>
            <tr>
              <td style="padding:10px 16px;font-size:12px;color:#6B7280;border-bottom:1px solid #E5E7EB;">Date d’exécution</td>
              <td style="padding:10px 16px;font-size:13px;color:#111317;text-align:right;border-bottom:1px solid #E5E7EB;">${escapeHtml(formattedDate)}</td>
            </tr>
            <tr>
              <td style="padding:10px 16px;font-size:12px;color:#6B7280;">Motif</td>
              <td style="padding:10px 16px;font-size:13px;color:#111317;text-align:right;">${escapeHtml(payload.reference)}</td>
            </tr>
          </table>
          <p style="margin:0;font-size:12px;line-height:1.5;color:#6B7280;">
            Ce document électronique est généré automatiquement après exécution du virement. UBS Switzerland AG · Zurich, Suisse.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const info = await transporter.sendMail({
    from,
    to: payload.recipientEmail,
    subject,
    text: textBody,
    html: htmlBody,
  });

  return { messageId: info.messageId };
}
