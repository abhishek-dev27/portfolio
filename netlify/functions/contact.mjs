import { sendContactEmail } from '../../server/sendContactEmail.mjs';

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const result = await sendContactEmail({
    body,
    gmailUser: Netlify.env.get('GMAIL_USER'),
    gmailAppPassword: Netlify.env.get('GMAIL_APP_PASSWORD'),
    recipient: Netlify.env.get('CONTACT_TO_EMAIL'),
  });

  return Response.json(result.payload, { status: result.status });
};
