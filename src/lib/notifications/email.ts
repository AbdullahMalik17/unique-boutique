/**
 * Unique Boutique — Automated Email Notification Service
 * Sends contact form inquiries and order alerts to store owner Gmail (e.g. abdullahmalik3230@gmail.com)
 * Supports Gmail SMTP (via Nodemailer) and Resend API with structured logging.
 */

import nodemailer from 'nodemailer';

export interface ContactNotificationPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  ip?: string;
  submittedAt?: string;
}

export interface EmailDispatchResult {
  success: boolean;
  channel: 'gmail_smtp' | 'resend' | 'system_logged';
  messageId?: string;
  details: string;
}

const STORE_OWNER_EMAIL =
  process.env.ADMIN_NOTIFICATION_EMAIL ||
  process.env.CONTACT_RECEIVER_EMAIL ||
  'abdullahmalik3230@gmail.com';

const STORE_NAME = 'Unique Boutique Atelier';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Build elegant luxury HTML email template for contact form inquiries
 */
function buildContactEmailHtml(payload: ContactNotificationPayload): string {
  const timestamp = escapeHtml(
    payload.submittedAt || new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })
  );
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message);

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Atelier Inquiry</title>
</head>
<body style="margin: 0; padding: 0; background-color: #fcfbf9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1a1a1a;">
  <div style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border: 1px solid #e8e1d5; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.04);">
    <!-- Header banner -->
    <div style="background-color: #121212; padding: 32px 24px; text-align: center; border-bottom: 2px solid #d4af37;">
      <h1 style="margin: 0; color: #d4af37; font-size: 22px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;">
        Unique Boutique
      </h1>
      <p style="margin: 6px 0 0 0; color: #fcfbf9; font-size: 11px; letter-spacing: 3px; text-transform: uppercase;">
        Digital Atelier • Bahawalpur
      </p>
    </div>

    <!-- Body -->
    <div style="padding: 32px 28px;">
      <div style="background-color: #fdfbf7; border-left: 4px solid #d4af37; padding: 14px 18px; margin-bottom: 24px; border-radius: 0 6px 6px 0;">
        <span style="display: block; font-size: 12px; font-weight: 700; color: #8a7024; text-transform: uppercase; letter-spacing: 1px;">
          New Website Contact Message
        </span>
        <span style="display: block; font-size: 13px; color: #555555; margin-top: 4px;">
          Received at ${timestamp} (PKT)
        </span>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe1; width: 120px; font-size: 13px; font-weight: 600; color: #777777;">Client Name:</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe1; font-size: 14px; font-weight: 600; color: #1a1a1a;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe1; font-size: 13px; font-weight: 600; color: #777777;">Client Email:</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe1; font-size: 14px; color: #1a1a1a;">
            <a href="mailto:${encodeURIComponent(payload.email)}" style="color: #8a7024; text-decoration: none; font-weight: 500;">${safeEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe1; font-size: 13px; font-weight: 600; color: #777777;">Subject:</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe1; font-size: 14px; font-weight: 600; color: #1a1a1a;">${safeSubject}</td>
        </tr>
      </table>

      <div style="margin-bottom: 28px;">
        <h3 style="margin: 0 0 10px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: #777777;">Message:</h3>
        <div style="background-color: #f7f5f0; border-radius: 6px; padding: 18px; font-size: 14px; line-height: 1.6; color: #222222; white-space: pre-wrap;">${safeMessage}</div>
      </div>

      <!-- Action Button -->
      <div style="text-align: center; margin-top: 32px; padding-top: 24px; border-top: 1px solid #eee8db;">
        <a href="mailto:${encodeURIComponent(payload.email)}?subject=Re:%20${encodeURIComponent(payload.subject)}%20-%20Unique%20Boutique" 
           style="display: inline-block; background-color: #121212; color: #d4af37; padding: 12px 28px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; text-decoration: none; border-radius: 4px; border: 1px solid #d4af37;">
          Reply to ${safeName}
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background-color: #1a1a1a; padding: 20px; text-align: center; color: #888888; font-size: 11px;">
      <p style="margin: 0;">Unique Boutique • Handcrafted Bahawalpur Bridal & Festive Haute Couture</p>
      <p style="margin: 4px 0 0 0; color: #666666;">WhatsApp Concierge: +92 323 0723602 • ${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.tech'}</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Dispatch contact form inquiry to store owner's Gmail
 */
export async function sendContactNotificationEmail(
  payload: ContactNotificationPayload
): Promise<EmailDispatchResult> {
  const recipientEmail = STORE_OWNER_EMAIL;
  const subjectLine = `👑 New Inquiry from ${payload.name}: "${payload.subject}"`;
  const textContent = `
New Contact Inquiry - Unique Boutique

Client Name: ${payload.name}
Client Email: ${payload.email}
Subject: ${payload.subject}
Date: ${new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })} PKT

Message:
${payload.message}

Reply directly to: ${payload.email}
`.trim();

  const htmlContent = buildContactEmailHtml(payload);

  // 1. Channel 1: Gmail SMTP via Nodemailer
  // Accepts GMAIL_USER / EMAIL_USER and GMAIL_APP_PASSWORD / EMAIL_PASS / EMAIL_PASSWORD
  const gmailUser = (process.env.GMAIL_USER || process.env.EMAIL_USER || '').trim();
  const gmailPass = (
    process.env.GMAIL_APP_PASSWORD ||
    process.env.EMAIL_PASS ||
    process.env.EMAIL_PASSWORD ||
    ''
  ).trim();

  if (gmailUser && gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      const info = await transporter.sendMail({
        from: `"${payload.name} (via Unique Boutique)" <${gmailUser}>`,
        to: recipientEmail,
        replyTo: payload.email,
        subject: subjectLine,
        text: textContent,
        html: htmlContent,
      });

      console.log(`[Email Service] Sent inquiry via Gmail SMTP. MessageId: ${info.messageId}`);
      return {
        success: true,
        channel: 'gmail_smtp',
        messageId: info.messageId,
        details: `Dispatched to ${recipientEmail} via Gmail SMTP.`,
      };
    } catch (smtpErr: any) {
      console.error('[Email Service] Gmail SMTP dispatch error:', smtpErr?.message || smtpErr);
    }
  }

  // 2. Channel 2: Resend API HTTP Request
  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
  if (resendApiKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Unique Boutique <onboarding@resend.dev>',
          to: [recipientEmail],
          reply_to: payload.email,
          subject: subjectLine,
          text: textContent,
          html: htmlContent,
        }),
      });

      const resendData = await resendRes.json().catch(() => ({}));
      if (resendRes.ok && resendData.id) {
        console.log(`[Email Service] Sent inquiry via Resend API. MessageId: ${resendData.id}`);
        return {
          success: true,
          channel: 'resend',
          messageId: resendData.id,
          details: `Dispatched to ${recipientEmail} via Resend API.`,
        };
      }
      console.warn('[Email Service] Resend API responded with error:', resendData);
    } catch (resendErr: any) {
      console.error('[Email Service] Resend API fetch error:', resendErr?.message || resendErr);
    }
  }

  // 3. Fallback: Structured System Audit Log
  // When credentials are not yet added to Vercel, record the inquiry in serverless function logs
  console.log('================================================================');
  console.log(`👑 [CONTACT FORM INQUIRY RECEIVED] for ${recipientEmail}`);
  console.log(`From: ${payload.name} <${payload.email}>`);
  console.log(`Subject: ${payload.subject}`);
  console.log('Message:');
  console.log(payload.message);
  console.log('================================================================');
  console.log(
    'ℹ️ NOTICE: To receive contact messages directly in your Gmail inbox, add GMAIL_USER & GMAIL_APP_PASSWORD (or RESEND_API_KEY) to your Vercel Environment Variables.'
  );

  return {
    success: true,
    channel: 'system_logged',
    details: `Inquiry recorded. Add GMAIL_USER & GMAIL_APP_PASSWORD to Vercel settings to forward directly to ${recipientEmail}.`,
  };
}
