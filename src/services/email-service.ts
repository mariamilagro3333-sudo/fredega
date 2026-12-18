'use server';

import nodemailer from 'nodemailer';

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

const DEFAULT_GMAIL_USER = 'fredegaproducciones@gmail.com';

function createMailTransporter() {
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const user = (process.env.SMTP_USER || DEFAULT_GMAIL_USER).trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASSWORD || '').trim();

  if (!user || !pass) {
    throw new Error('Credenciales SMTP no configuradas en Firebase App Hosting.');
  }

  return {
    user,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    }),
  };
}

export async function sendEmail(payload: EmailPayload) {
  const { user, transporter } = createMailTransporter();
  const options = {
    from: `"Fredega Producciones" <${user}>`,
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
  };

  try {
    const info = await transporter.sendMail(options);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('No se pudo enviar el correo electrónico.');
  }
}
