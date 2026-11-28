import { sendTransferReceiptEmail, validateReceiptPayload } from './_mailer';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Méthode non autorisée.' });
  }

  let body = req.body;
  if (Buffer.isBuffer(body)) {
    body = body.toString('utf8');
  }
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Payload JSON invalide.' });
    }
  }

  const parsed = validateReceiptPayload(body);
  if (parsed.ok === false) {
    return res.status(400).json({ ok: false, error: parsed.error });
  }

  try {
    const result = await sendTransferReceiptEmail(parsed.data);
    return res.status(200).json({
      ok: true,
      messageId: result.messageId,
      recipientEmail: parsed.data.recipientEmail,
    });
  } catch (err) {
    const errorObj = err as Error & { code?: string };
    if (errorObj.code === 'SMTP_NOT_CONFIGURED') {
      return res.status(503).json({
        ok: false,
        code: 'SMTP_NOT_CONFIGURED',
        error: errorObj.message,
      });
    }
    console.error('Erreur envoi SMTP accusé de réception:', errorObj.message);
    return res.status(502).json({
      ok: false,
      code: errorObj.code || 'SMTP_SEND_FAILED',
      error:
        errorObj.message ||
        "L'envoi SMTP de l'accusé de réception a échoué. Vérifiez les paramètres du serveur SMTP.",
    });
  }
}
