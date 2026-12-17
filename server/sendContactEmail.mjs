import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeHeaderValue(value) {
  return String(value ?? '')
    .replace(/[\r\n<>"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatISTTimestamp(date = new Date()) {
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  return `${formatted} IST`;
}

export function validateContactPayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request payload.' };
  }

  // Honeypot field: pretend success to avoid alerting bots.
  if (typeof body._gotcha === 'string' && body._gotcha.trim().length > 0) {
    return { honeypot: true };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return { error: 'Name must be between 2 and 100 characters.' };
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return { error: 'Please provide a valid email address.' };
  }
  if (subject.length < 2 || subject.length > 200) {
    return { error: 'Subject must be between 2 and 200 characters.' };
  }
  if (message.length < 10 || message.length > 5000) {
    return { error: 'Message must be between 10 and 5000 characters.' };
  }

  return {
    data: {
      name: sanitizeHeaderValue(name),
      email: sanitizeHeaderValue(email),
      subject: sanitizeHeaderValue(subject),
      message,
    },
  };
}

/**
 * Validates contact form input and delivers a clean plain-text email via Gmail SMTP with an IST timestamp.
 */
export async function sendContactEmail({ body, gmailUser, gmailAppPassword, recipient }) {
  const validation = validateContactPayload(body);
  if (validation.honeypot) {
    return { status: 200, payload: { ok: true } };
  }
  if (validation.error) {
    return { status: 400, payload: { error: validation.error } };
  }

  const user = gmailUser?.trim();
  const pass = gmailAppPassword?.replace(/\s+/g, '');
  const to = recipient?.trim() || user;

  if (!user || !pass || !to) {
    console.error('Contact handler missing GMAIL_USER or GMAIL_APP_PASSWORD environment variables.');
    return {
      status: 500,
      payload: { error: 'Email delivery is not configured on the server yet.' },
    };
  }

  const { name, email, subject, message } = validation.data;
  const sentAtIST = formatISTTimestamp();

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"${name}" <${user}>`,
      to,
      replyTo: `"${name}" <${email}>`,
      subject,
      text: `${message}\n\n--\n${name}\n${email}\n${sentAtIST}`,
    });

    return { status: 200, payload: { ok: true } };
  } catch (err) {
    console.error('Failed to send contact email:', err);
    return { status: 502, payload: { error: 'Failed to send email.' } };
  }
}
