import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import {
  SendContactMessageBody,
  SendContactMessageResponse,
} from "@workspace/api-zod";
import { db, landingLeadsTable } from "@workspace/db";
import {
  checkFormRateLimit,
  isHoneypotTriggered,
  isSubmittedTooFast,
  verifyCaptchaIfConfigured,
} from "../lib/form-protection";
import { buildBrandedFormEmail } from "../lib/email-templates";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const rawBody = (req.body ?? {}) as Record<string, unknown>;

  // 1. Silent honeypot check
  if (
    isHoneypotTriggered(
      typeof rawBody.websiteUrl === "string"
        ? rawBody.websiteUrl
        : typeof rawBody.companyFax === "string"
          ? rawBody.companyFax
          : "",
    )
  ) {
    res.json({
      ok: true,
      message: "Your message has been sent. Seth will get back to you soon.",
    });
    return;
  }

  // 2. Minimum fill-time bot trap
  if (
    typeof rawBody.formLoadedAt === "number" &&
    isSubmittedTooFast(rawBody.formLoadedAt)
  ) {
    res.status(400).json({
      error: "Please take a moment to review your message before submitting.",
    });
    return;
  }

  // 3. Per-IP sliding-window rate limit
  const rate = checkFormRateLimit(req);
  if (!rate.allowed) {
    res.status(429).json({
      error:
        "Too many form submissions from your connection. Please wait a few minutes and try again.",
    });
    return;
  }

  // 4. Optional Turnstile / reCAPTCHA verification
  const captchaToken =
    typeof rawBody.captchaToken === "string" ? rawBody.captchaToken : undefined;
  const captcha = await verifyCaptchaIfConfigured(captchaToken, req);
  if (!captcha.ok) {
    res.status(400).json({ error: captcha.error });
    return;
  }

  // 5. Validate fields
  const parsed = SendContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    const message = firstIssue
      ? `${firstIssue.path.join(".") || "Input"}: ${firstIssue.message}`
      : "Please check all required fields and try again.";
    req.log.warn(
      { issues: parsed.error.issues },
      "Invalid contact form submission",
    );
    res.status(400).json({ error: message });
    return;
  }

  const { name, email, topic, subject, message } = parsed.data;
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanTopic = topic.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();
  const pageTitle = "Contact Page";
  const pageUrl = "https://sethpeterclarkmusic.com/contact";
  const emailSubject = `[Seth Peter Clark Music · Contact Page] ${cleanTopic}: ${cleanSubject} — ${cleanName}`;
  const submittedAtIso = new Date().toISOString();
  const referrer =
    typeof rawBody.referrer === "string" ? rawBody.referrer.trim().slice(0, 500) : "";

  // 6. Save durably in PostgreSQL so no inquiry is ever lost
  try {
    await db.insert(landingLeadsTable).values({
      pageId: "CONTACT",
      slug: "contact",
      pageTitle,
      emailSubject,
      firstName: cleanName,
      email: cleanEmail,
      marketingOptIn: "No (direct contact inquiry)",
      fieldsJson: JSON.stringify({
        topic: cleanTopic,
        subject: cleanSubject,
        message: cleanMessage,
      }),
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      referrer,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to persist contact inquiry to PostgreSQL");
  }

  // 7. Deliver branded email if SMTP is configured
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;

  if (!smtpUser || !smtpPass || !toEmail) {
    req.log.warn(
      { hasUser: Boolean(smtpUser), hasPass: Boolean(smtpPass), emailSubject },
      "Contact inquiry saved to PostgreSQL (SMTP credentials not yet configured)",
    );
    const responseData = SendContactMessageResponse.parse({
      ok: true,
      message: "Your message has been received. Seth will get back to you soon.",
    });
    res.json(responseData);
    return;
  }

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

    const { html, text } = buildBrandedFormEmail({
      categoryLabel: "Contact Page Inquiry",
      pageTitle,
      pageUrl,
      heading: cleanSubject,
      senderName: cleanName,
      senderEmail: cleanEmail,
      fieldRows: [
        { label: "Inquiry Topic", value: cleanTopic },
        { label: "Subject", value: cleanSubject },
      ],
      highlightMessage: cleanMessage,
      metaRows: [
        { label: "Source Page", value: pageTitle, href: pageUrl },
        ...(referrer ? [{ label: "Referrer", value: referrer }] : []),
      ],
      submittedAtIso,
    });

    await transporter.sendMail({
      from: `"Seth Peter Clark Music" <${smtpUser}>`,
      to: toEmail,
      replyTo: `"${cleanName.replaceAll('"', "")}" <${cleanEmail}>`,
      subject: emailSubject,
      text,
      html,
    });

    req.log.info(
      { topic: cleanTopic, emailSubject },
      "Contact email delivered via SMTP",
    );

    const responseData = SendContactMessageResponse.parse({
      ok: true,
      message: "Your message has been sent. Seth will get back to you soon.",
    });
    res.json(responseData);
  } catch (err) {
    req.log.error(
      { err },
      "SMTP delivery failed for contact inquiry (saved to PostgreSQL)",
    );
    const responseData = SendContactMessageResponse.parse({
      ok: true,
      message: "Your message has been received. Seth will get back to you soon.",
    });
    res.json(responseData);
  }
});

export default router;
