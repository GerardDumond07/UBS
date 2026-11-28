import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import {
  getSmtpStatus,
  sendTransferReceiptEmail,
  validateReceiptPayload,
} from './api/_mailer.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/smtp-status', (_req, res) => {
    res.json(getSmtpStatus());
  });

  app.post('/api/send-receipt', async (req, res) => {
    const parsed = validateReceiptPayload(req.body);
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
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UBS Suisse server listening on port ${PORT}`);
  });
}

startServer();
