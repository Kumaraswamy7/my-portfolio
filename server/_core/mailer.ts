import nodemailer from "nodemailer";
import { ENV } from "./env.js";

/**
 * Password-reset mail via the owner's Gmail (SMTP app password).
 *
 * The platform sends no mail to application users, so reset links are sent
 * from the owner's own Gmail account using a Google App Password stored as
 * a protected secret (SMTP_USER / SMTP_PASS / SMTP_FROM). Without
 * those values the reset flow stays disabled and the owner falls back to
 * assistant-assisted reset — nothing here throws at startup.
 */

export function isResetMailConfigured(): boolean {
  return Boolean(ENV.mailUser.trim() && ENV.mailAppPassword.trim());
}

type MailTransporter = ReturnType<typeof nodemailer.createTransport>;

let transporter: MailTransporter | null = null;

function getTransporter(): MailTransporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: ENV.mailHost,
      port: ENV.mailPort,
      secure: ENV.mailSecure,
      auth: {
        user: ENV.mailUser.trim(),
        pass: ENV.mailAppPassword.trim(),
      },
    });
  }
  return transporter;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Sends the Better Auth reset link. `url` points at Better Auth's
 * `/api/auth/reset-password/:token` callback, which validates the token
 * and redirects to our `/owner-access/reset-password?token=…` page.
 */
export async function sendPasswordResetEmail(data: {
  user: { email: string; name?: string | null };
  url: string;
}): Promise<void> {
  if (!isResetMailConfigured()) {
    console.warn("[mail] Password-reset mail is not configured (SMTP_USER / SMTP_PASS missing); skipping reset email.");
    return;
  }
  const to = data.user.email;
  const from = ENV.mailFrom.trim() || ENV.mailUser.trim();
  const safeUrl = escapeHtml(data.url);
  await getTransporter().sendMail({
    from: `"Adepu Kumaraswamy Portfolio" <${from}>`,
    to,
    subject: "Reset your portfolio admin password",
    text: [
      "Hello,",
      "",
      "Someone requested a password reset for the admin panel of your portfolio website.",
      "Open this link within 1 hour to choose a new password:",
      data.url,
      "",
      "If you did not request this, you can ignore this email — your password stays unchanged.",
    ].join("\n"),
    html: [
      "<p>Hello,</p>",
      "<p>Someone requested a password reset for the admin panel of your portfolio website.</p>",
      `<p><a href="${safeUrl}">Reset your admin password</a> (link valid for 1 hour).</p>`,
      "<p>If you did not request this, you can ignore this email — your password stays unchanged.</p>",
    ].join("\n"),
  });
}
