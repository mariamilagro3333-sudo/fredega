'use server';
/**
 * @fileOverview Flow para enviar un correo de bienvenida a los nuevos usuarios desde Firebase App Hosting (Gmail SMTP).
 */

import { z } from 'zod';
import { sendEmail, type EmailPayload } from '@/services/email-service';

const WelcomeEmailInputSchema = z.object({
  firstName: z.string().describe('El nombre de pila del nuevo usuario.'),
  email: z.string().email().describe('El correo electrónico del nuevo usuario.'),
});
export type WelcomeEmailInput = z.infer<typeof WelcomeEmailInputSchema>;

export async function sendWelcomeEmail(
  input: WelcomeEmailInput
): Promise<{ success: boolean; messageId?: string }> {
  const subject = '¡FredegaPro te da la bienvenida!';
  const body = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222; max-width: 600px; margin: 0 auto;">
            <p>¡Hola ${input.firstName}!</p>
            <p>Soy Freddy De La Hoz y te doy la bienvenida a <strong>fredegapro.com</strong>. ¡Gracias por registrarte!</p>
            <p>Ya puedes descargar gratis nuestras plantillas, cursos y tutoriales clásicos. Y si quieres dar el siguiente paso, con un solo pago único habilitas el <strong>Curso de IA con Google Antigravity, Flow y Kling</strong>:</p>
            <ul style="padding-left: 20px;">
              <li>Creación de videos, marketing, publicidad, edición, motion graphics, VFX, viralización, presentaciones y gestión de datos automatizada, sin prompts y sin experiencia previa.</li>
              <li><strong>Actualizaciones ilimitadas de por vida</strong> con un solo pago, ya que la IA se actualiza constantemente.</li>
              <li>Descargas directas de los módulos y acceso al Canal de WhatsApp del curso.</li>
            </ul>
            <p style="margin-top: 25px; text-align: center;">
                <a href="https://fredegapro.com/membresia" style="background-color:#1e90ff; color:white; padding:12px 24px; text-decoration:none; border-radius:8px; font-weight:bold; display:inline-block;">Activar Acceso al Curso de IA</a>
            </p>
            <p>Cordialmente,<br><b>Freddy De La Hoz Garizábalo</b><br>Fredega Producciones</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
            <p style="font-size:12px; color:#666; text-align: center;">
              WhatsApp: <a href="https://api.whatsapp.com/send?phone=573195456391">+57 319 545 6391</a><br>
              Facebook: <a href="https://www.facebook.com/fredega3">Fredega IA</a><br>
              Instagram: <a href="https://www.instagram.com/fredegapro">@fredegapro</a><br>
              TikTok: <a href="https://www.tiktok.com/@fredega.ia">@fredega.ia</a><br>
              Correo: fredegaproducciones@gmail.com
            </p>
        </div>
    `;

  const emailPayload: EmailPayload = {
    to: input.email,
    subject,
    html: body,
  };

  try {
    const result = await sendEmail(emailPayload);
    console.log('Correo de bienvenida enviado a:', input.email);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Error al enviar el correo de bienvenida:', error);
    return { success: false, messageId: undefined };
  }
}
