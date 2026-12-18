import { BrevoClient } from "@getbrevo/brevo";

const brevo = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY,
});

const sendContactEmail = async ({ name, email, message }) => {
  const result = await brevo.transactionalEmails.sendTransacEmail({
    sender: {
      name: process.env.BREVO_SENDER_NAME,
      email: process.env.BREVO_SENDER_EMAIL,
    },

    to: [
      {
        email: process.env.CONTACT_RECEIVER_EMAIL,
      },
    ],

    replyTo: {
      email,
      name,
    },

    subject: `Portfolio Contact Message from ${name}`,

    htmlContent: `
      <html>
        <body>
          <h2>New Portfolio Contact Message</h2>

          <p><strong>Name:</strong> ${name}</p>

          <p><strong>Email:</strong> ${email}</p>

          <p><strong>Message:</strong></p>

          <p>${message}</p>

          <hr />

          <p>
            This message was submitted through
            <strong>Arunkumar T Portfolio</strong>.
          </p>
        </body>
      </html>
    `,

    textContent: `
New Portfolio Contact Message

Name: ${name}
Email: ${email}

Message:
${message}

This message was submitted through Arunkumar T Portfolio.
    `,
  });

  return result;
};

export default sendContactEmail;