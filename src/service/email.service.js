// emailService.mjs
import 'dotenv/config';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,  // ej. "deiberjvc@gmail.com"
    pass: process.env.EMAIL_PASS,  // ej. "efqlslhyeomregou"
  },
});

transporter.verify()
  .then(() => console.log('SMTP OK'))
  .catch(err => console.error('SMTP ERROR', err));

export const sendPasswordResetEmail = async (email, token) => {
  const resetUrl = `http://127.0.0.1:5500/reset-password.html?token=${token}`;

  await transporter.sendMail({
    from: `"Tu App" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Restablecimiento de contraseña',
    html: /* html */`
      <h2>Restablecimiento de contraseña</h2>
      <p>Haz clic en el enlace:</p>
      <a href="${resetUrl}">Restablecer contraseña</a>
    `,
  });
};
