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

export type MailProvider = "resend" | "smtp" | "gmail-connector" | "none";

export interface SiteEmailResult {
  sent: boolean;
  provider: MailProvider;
  error?: string;
}

export interface MailDeliveryStatus {
  smtpConfigured: boolean;
  provider: MailProvider;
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

  const textB64 = wrapBase64(
    Buffer.from(payload.text, "utf8").toString("base64"),
  );
  const htmlB64 = wrapBase64(
    Buffer.from(payload.html, "utf8").toString("base64"),
  );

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
  const bcc = payload.bcc ?? getBccEmail();
  const fromEmail = getFromEmail();
  let lastError: string | undefined;

  // 1. Primary: Resend API connector (sends natively from noreply@sethpeterclarkmusic.com)
  try {
    const connectors = new ReplitConnectors();
    const resendBody: Record<string, unknown> = {
      from: `Seth Peter Clark Music <${fromEmail}>`,
      to: [payload.to],
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    };
    if (bcc) resendBody.bcc = [bcc];
    if (payload.replyTo) resendBody.reply_to = [payload.replyTo];

    const response = await connectors.proxy("resend", "/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(resendBody),
    });

    if (response.ok) {
      return { sent: true, provider: "resend" };
    }
    const bodyText = await response.text().catch(() => "");
    lastError = `Resend HTTP ${response.status}: ${bodyText.slice(0, 300)}`;
  } catch (err) {
    lastError = err instanceof Error ? err.message : String(err);
  }

  // 2. Fallback: Direct SMTP if configured
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      const smtpFrom = process.env.MAIL_FROM_EMAIL?.trim() || smtpUser;
      await transporter.sendMail({
        from: `"Seth Peter Clark Music" <${smtpFrom}>`,
        to: payload.to,
        ...(bcc ? { bcc } : {}),
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      });
      return { sent: true, provider: "smtp" };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
  }

  // 3. Fallback: Connected Replit Gmail integration (google-mail)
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

    if (response.ok) {
      return { sent: true, provider: "gmail-connector" };
    }
    const bodyText = await response.text().catch(() => "");
    lastError = `Gmail API HTTP ${response.status}: ${bodyText.slice(0, 300)}`;
  } catch (err) {
    lastError = err instanceof Error ? err.message : String(err);
  }

  return {
    sent: false,
    provider: "none",
    error: lastError,
  };
}

let cachedStatus: {
  checkedAt: number;
  provider: MailProvider;
  senderEmail?: string;
} | null = null;

export async function getMailDeliveryStatus(): Promise<MailDeliveryStatus> {
  const recipientEmail = getRecipientEmail();
  const fromEmail = getFromEmail();

  const now = Date.now();
  if (!cachedStatus || now - cachedStatus.checkedAt > 60_000) {
    // Check Resend connector first
    try {
      const connectors = new ReplitConnectors();
      const resp = await connectors.proxy("resend", "/domains", {
        method: "GET",
      });
      if (resp.ok) {
        cachedStatus = {
          checkedAt: now,
          provider: "resend",
          senderEmail: fromEmail,
        };
      } else if (resp.status === 401) {
        const body = (await resp.json().catch(() => ({}))) as {
          name?: string;
        };
        if (body.name === "restricted_api_key") {
          cachedStatus = {
            checkedAt: now,
            provider: "resend",
            senderEmail: fromEmail,
          };
        }
      }
    } catch {
      // fall through
    }

    // Check SMTP next
    if (!cachedStatus || cachedStatus.checkedAt !== now) {
      const smtpUser = process.env.SMTP_USER?.trim();
      const smtpPass = process.env.SMTP_PASS?.trim();
      if (smtpUser && smtpPass) {
        cachedStatus = {
          checkedAt: now,
          provider: "smtp",
          senderEmail: smtpUser,
        };
      }
    }

    // Check Gmail connector last
    if (!cachedStatus || cachedStatus.checkedAt !== now) {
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
          cachedStatus = {
            checkedAt: now,
            provider: "gmail-connector",
            senderEmail: profile.emailAddress,
          };
        } else {
          cachedStatus = { checkedAt: now, provider: "none" };
        }
      } catch {
        cachedStatus = { checkedAt: now, provider: "none" };
      }
    }
  }

  return {
    smtpConfigured: cachedStatus.provider !== "none",
    provider: cachedStatus.provider,
    recipientEmail,
    senderEmail: cachedStatus.senderEmail,
  };
}
