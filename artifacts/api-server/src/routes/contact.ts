import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import {
  SendContactMessageBody,
  SendContactMessageResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SendContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    const message = firstIssue
      ? `${firstIssue.path.join(".") || "Input"}: ${firstIssue.message}`
      : "Please check all required fields and try again.";
    req.log.warn({ issues: parsed.error.issues }, "Invalid contact form submission");
    res.status(400).json({ error: message });
    return;
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;

  if (!smtpUser || !smtpPass || !toEmail) {
    req.log.warn(
      { hasUser: Boolean(smtpUser), hasPass: Boolean(smtpPass) },
      "Contact form submission blocked because Google Workspace SMTP credentials are not configured",
    );
    res.status(503).json({
      error:
        "Email delivery is not configured yet. Add SMTP_USER and SMTP_PASS (your Google Workspace email and App Password) in Replit Secrets.",
    });
    return;
  }

  const { name, email, topic, subject, message } = parsed.data;
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanTopic = topic.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const plainText = [
      "New message from Seth Peter Clark Music",
      "---------------------------------------",
      `From: ${cleanName} <${cleanEmail}>`,
      `Topic: ${cleanTopic}`,
      `Subject: ${cleanSubject}`,
      "",
      cleanMessage,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #17131c; background: #faf6f1; border: 1px solid #d7a977; border-radius: 12px; overflow: hidden;">
        <div style="background: #2b102f; color: #f8e9d8; padding: 22px 28px; border-bottom: 2px solid #d7a977;">
          <div style="font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #edbf8b; font-weight: 700;">Seth Peter Clark Music · Website Inquiry</div>
          <h2 style="margin: 8px 0 0; font-size: 20px; font-weight: 600; color: #ffffff;">${escapeHtml(cleanSubject)}</h2>
        </div>
        <div style="padding: 24px 28px;">
          <p style="margin: 0 0 8px; font-size: 14px;"><strong>From:</strong> ${escapeHtml(cleanName)} (&lt;${escapeHtml(cleanEmail)}&gt;)</p>
          <p style="margin: 0 0 18px; font-size: 14px;"><strong>Topic:</strong> ${escapeHtml(cleanTopic)}</p>
          <div style="padding: 16px 18px; background: #ffffff; border-left: 3px solid #d7a977; border-radius: 6px; white-space: pre-wrap; line-height: 1.65; font-size: 15px;">${escapeHtml(cleanMessage)}</div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Seth Peter Clark Music" <${smtpUser}>`,
      to: toEmail,
      replyTo: `"${cleanName.replaceAll('"', "")}" <${cleanEmail}>`,
      subject: `[Seth Peter Clark Music · ${cleanTopic}] ${cleanSubject}`,
      text: plainText,
      html: htmlBody,
    });

    req.log.info({ topic: cleanTopic }, "Contact email delivered via Google Workspace SMTP");

    const responseData = SendContactMessageResponse.parse({
      ok: true,
      message: "Your message has been sent. Seth will get back to you soon.",
    });
    res.json(responseData);
  } catch (err) {
    req.log.error({ err }, "Failed to send contact email via Google Workspace SMTP");
    res.status(500).json({
      error:
        "We could not deliver your message right now. Please verify the Google Workspace SMTP credentials or try again shortly.",
    });
  }
});

export default router;
