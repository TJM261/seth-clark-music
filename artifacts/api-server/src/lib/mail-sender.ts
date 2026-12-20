import nodemailer from "nodemailer";
import { ReplitConnectors } from "@replit/connectors-sdk";

export interface SiteEmailPayload {
  to: string;
  bcc?: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

export interface SiteEmailResult {
  sent: boolean;
  provider: "smtp" | "gmail-connector" | "none";
  error?: string;
}

export interface MailDeliveryStatus {
  smtpConfigured: boolean;
  provider: "smtp" | "gmail-connector" | "none";
  recipientEmail: string;
  senderEmail?: string;
}

const DEFAULT_RECIPIENT = "sethpeterclark@gmail.com";
const DEFAULT_BCC = "";
const DEFAULT_FROM_EMAIL = "noreply@sethpeterclarkmusic.com";

export function getRecipientEmail(): string {
  return (
    process.env.CONTACT_TO_EMAIL?.trim() ||
    process.env.SMTP_USER?.trim() ||
    DEFAULT_RECIPIENT
  );
}

export function getBccEmail(): string {
  return process.env.CONTACT_BCC_EMAIL?.trim() || DEFAULT_BCC;
}

export function getFromEmail(): string {
  return process.env.MAIL_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
}

function encodeMimeHeader(value: string): string {
  if (/^[\x20-\x7E]*$/.test(value)) {
    return value.replace(/[\r\n]+/g, " ");
  }
  const b64 = Buffer.from(value.replace(/[\r\n]+/g, " "), "utf8").toString(
    "base64",
  );
  return `=?UTF-8?B?${b64}?=`;
}

function wrapBase64(b64: string): string {
  return b64.replace(/.{1,76}/g, "$&\r\n").trimEnd();
}

function buildRawMimeMessage(payload: SiteEmailPayload): string {
  const boundary = `----=_Part_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const bcc = payload.bcc ?? getBccEmail();
  const messageId = `<spc-${Date.now()}-${Math.random().toString(36).slice(2, 10)}@sethpeterclarkmusic.com>`;
  const headers = [
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: ${messageId}`,
    `From: "Seth Peter Clark Music" <${getFromEmail()}>`,
    `To: ${payload.to.replace(/[\r\n]+/g, "")}`,
    ...(bcc ? [`Bcc: ${bcc.replace(/[\r\n]+/g, "")}`] : []),
    ...(payload.replyTo
      ? [`Reply-To: ${payload.replyTo.replace(/[\r\n]+/g, "")}`]
      : []),
    `Subject: ${encodeMimeHeader(payload.subject)}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ];

  const textB64 = wrapBase64(Buffer.from(payload.text, "utf8").toString("base64"));
  const htmlB64 = wrapBase64(Buffer.from(payload.html, "utf8").toString("base64"));

  const mime = [
    ...headers,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    textB64,
    "",
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    htmlB64,
    "",
    `--${boundary}--`,
    "",
  ].join("\r\n");

  return Buffer.from(mime, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export async function sendSiteNotificationEmail(
  payload: SiteEmailPayload,
): Promise<SiteEmailResult> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");

  // 1. Direct SMTP takes priority if configured
  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      const bcc = payload.bcc ?? getBccEmail();
      const fromEmail = process.env.MAIL_FROM_EMAIL?.trim() || smtpUser;
      await transporter.sendMail({
        from: `"Seth Peter Clark Music" <${fromEmail}>`,
        to: payload.to,
        ...(bcc ? { bcc } : {}),
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      });
      return { sent: true, provider: "smtp" };
    } catch (err) {
      return {
        sent: false,
        provider: "smtp",
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  // 2. Fallback to connected Replit Gmail integration (google-mail)
  try {
    const connectors = new ReplitConnectors();
    const raw = buildRawMimeMessage(payload);
    const response = await connectors.proxy(
      "google-mail",
      "/gmail/v1/users/me/messages/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ raw }),
      },
    );

    if (!response.ok) {
      const bodyText = await response.text().catch(() => "");
      return {
        sent: false,
        provider: "gmail-connector",
        error: `Gmail API HTTP ${response.status}: ${bodyText.slice(0, 300)}`,
      };
    }

    return { sent: true, provider: "gmail-connector" };
  } catch (err) {
    return {
      sent: false,
      provider: "none",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

let cachedConnectorStatus: {
  checkedAt: number;
  ok: boolean;
  senderEmail?: string;
} | null = null;

export async function getMailDeliveryStatus(): Promise<MailDeliveryStatus> {
  const recipientEmail = getRecipientEmail();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpUser && smtpPass) {
    return {
      smtpConfigured: true,
      provider: "smtp",
      recipientEmail,
      senderEmail: smtpUser,
    };
  }

  const now = Date.now();
  if (!cachedConnectorStatus || now - cachedConnectorStatus.checkedAt > 60_000) {
    try {
      const connectors = new ReplitConnectors();
      const resp = await connectors.proxy(
        "google-mail",
        "/gmail/v1/users/me/profile",
        { method: "GET" },
      );
      if (resp.ok) {
        const profile = (await resp.json().catch(() => ({}))) as {
          emailAddress?: string;
        };
        cachedConnectorStatus = {
          checkedAt: now,
          ok: true,
          senderEmail: profile.emailAddress,
        };
      } else {
        cachedConnectorStatus = { checkedAt: now, ok: false };
      }
    } catch {
      cachedConnectorStatus = { checkedAt: now, ok: false };
    }
  }

  if (cachedConnectorStatus.ok) {
    return {
      smtpConfigured: true,
      provider: "gmail-connector",
      recipientEmail,
      senderEmail: cachedConnectorStatus.senderEmail,
    };
  }

  return {
    smtpConfigured: false,
    provider: "none",
    recipientEmail,
  };
}
