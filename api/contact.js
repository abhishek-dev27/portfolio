/* global process */
import { sendContactEmail } from '../server/sendContactEmail.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body.' });
    }
  }

  const result = await sendContactEmail({
    body,
    gmailUser: process.env.GMAIL_USER,
    gmailAppPassword: process.env.GMAIL_APP_PASSWORD,
    recipient: process.env.CONTACT_TO_EMAIL,
  });

  return res.status(result.status).json(result.payload);
}
