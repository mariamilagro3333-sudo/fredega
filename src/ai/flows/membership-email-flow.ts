'use server';
/**
 * @fileOverview Flow para generar y enviar un correo de bienvenida a la membresía.
 *
 * - sendMembershipEmail - Función principal que orquesta la generación del correo.
 * - MembershipEmailInput - Tipo de entrada para el flow.
 */

import { z } from 'zod';
import { sendEmail, type EmailPayload } from '@/services/email-service';

const MembershipEmailInputSchema = z.object({
  email: z.string().email().describe('El correo electrónico del nuevo miembro.'),
});
export type MembershipEmailInput = z.infer<typeof MembershipEmailInputSchema>;

export async function sendMembershipEmail(input: MembershipEmailInput): Promise<{ success: boolean; messageId?: string; }> {
    const subject = "¡Tu acceso de por vida al Curso de IA FredegaPro está activo!";
    const body = `
      <p>¡Hola!</p>
      <p>¡Felicidades y bienvenido al <strong>Curso de IA con Google Antigravity, Flow y Kling</strong> en FredegaPro!</p>
      
      <h2 style="font-size: 1.4rem; font-weight: bold; margin-top: 20px; margin-bottom: 10px;">Tu acceso único de por vida ya está habilitado</h2>

      <p>Ya puedes iniciar sesión en <b>fredegapro.com/ia</b> y descargar automáticamente todos los módulos publicados y las actualizaciones ilimitadas:</p>
      <ul>
        <li>Marketing y publicidad automatizada, edición, motion graphics, VFX y viralización sin prompts.</li>
        <li>Análisis de redes sociales, presentaciones y gestión de datos automatizada con Google Antigravity.</li>
        <li>Descargas directas de los módulos disponibles hoy y <strong>actualizaciones ilimitadas de por vida</strong> (ya que la IA se actualiza constantemente).</li>
        <li>Acceso al Canal de WhatsApp de actualizaciones y soporte.</li>
      </ul>
      <p>Recuerda que solo necesitas un ordenador o laptop (incluso de baja capacidad) y un teléfono o tablet para empezar.</p>
      <p><b>Vigencia:</b> Tu acceso es <b>de por vida y nunca caduca</b> (un solo pago, sin mensualidades). Puedes verificar tu fecha de ingreso en la sección <b>"Mi Cuenta"</b> dentro de fredegapro.com.</p>
      <p>¡A crear se ha dicho!<br>El equipo de FredegaPro</p>
    `;

    const emailPayload: EmailPayload = {
        to: input.email,
        subject: subject,
        html: body,
    };

    try {
        const result = await sendEmail(emailPayload);
        console.log('Correo de bienvenida a la membresía enviado:', result.messageId);
        return { success: true, messageId: result.messageId };
    } catch (error) {
        console.error("Error al enviar el correo de membresía:", error);
        return { success: false, messageId: undefined };
    }
}
