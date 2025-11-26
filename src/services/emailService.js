const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  }

  async sendVerificationEmail(email, token) {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email/${token}`;

    const mailOptions = {
      from: `BookStore <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Verifica tu cuenta - BookStore',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #f97316, #fb923c); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; padding: 12px 30px; background: #f97316; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📚 Verifica tu cuenta</h1>
            </div>
            <div class="content">
              <p>¡Gracias por registrarte en BookStore!</p>
              <p>Por favor, haz clic en el siguiente botón para verificar tu cuenta:</p>
              <center>
                <a href="${verificationUrl}" class="button">Verificar mi cuenta</a>
              </center>
              <p>O copia y pega este enlace en tu navegador:</p>
              <p style="word-break: break-all; color: #666;">${verificationUrl}</p>
              <p style="margin-top: 30px; color: #999;">Este enlace expira en 24 horas.</p>
            </div>
            <div class="footer">
              <p>Si no creaste esta cuenta, puedes ignorar este mensaje.</p>
              <p>© 2024 BookStore. Todos los derechos reservados.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log('✅ Email de verificación enviado a:', email);
    } catch (error) {
      console.error('❌ Error enviando email:', error);
      throw new Error('Error enviando email de verificación');
    }
  }
}

module.exports = new EmailService();