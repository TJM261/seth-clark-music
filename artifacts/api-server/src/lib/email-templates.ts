export interface BrandedFormEmailOptions {
  categoryLabel: string;
  pageTitle: string;
  pageUrl: string;
  heading: string;
  senderName: string;
  senderEmail: string;
  metaRows: { label: string; value: string; href?: string }[];
  fieldRows: { label: string; value: string }[];
  highlightMessage?: string;
  submittedAtIso?: string;
}

function esc(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatReadableTimestamp(iso: string): string {
  try {
    const d = new Date(iso);
    const est = d.toLocaleString("en-US", {
      timeZone: "America/New_York",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    });
    return `${est} (${iso})`;
  } catch {
    return iso;
  }
}

function renderRow(label: string, value: string, href?: string): string {
  const safeVal = href
    ? `<a href="${esc(href)}" style="color:#2b102f;text-decoration:underline;font-weight:600;">${esc(value)}</a>`
    : esc(value);
  return `
    <tr>
      <td style="padding:11px 16px;border-bottom:1px solid #eadfce;font-weight:700;color:#2b102f;width:190px;vertical-align:top;background:#faf6f1;font-size:13px;">${esc(label)}</td>
      <td style="padding:11px 16px;border-bottom:1px solid #eadfce;color:#1b1521;vertical-align:top;white-space:pre-wrap;font-size:14px;line-height:1.55;">${safeVal}</td>
    </tr>`;
}

export function buildBrandedFormEmail(opts: BrandedFormEmailOptions): {
  html: string;
  text: string;
} {
  const submittedIso = opts.submittedAtIso || new Date().toISOString();
  const formattedTime = formatReadableTimestamp(submittedIso);
  const replyMailto = `mailto:${encodeURIComponent(opts.senderEmail)}?subject=${encodeURIComponent(`Re: ${opts.heading}`)}`;

  const textLines: string[] = [
    `SETH PETER CLARK MUSIC — ${opts.categoryLabel.toUpperCase()}`,
    `==========================================================`,
    `Submitted From Page: ${opts.pageTitle}`,
    `Page URL: ${opts.pageUrl}`,
    `Submitted At: ${formattedTime}`,
    ``,
    ...opts.metaRows.map((r) => `${r.label}: ${r.value}`),
    ``,
    `SUBMISSION DETAILS`,
    `------------------`,
    `Name: ${opts.senderName}`,
    `Email: ${opts.senderEmail}`,
    ...opts.fieldRows.map((r) => `${r.label}: ${r.value}`),
  ];

  if (opts.highlightMessage) {
    textLines.push("", "MESSAGE", "-------", opts.highlightMessage);
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background:#f4ece3;font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#1b1521;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4ece3;padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border:1px solid #d7a977;border-radius:16px;overflow:hidden;box-shadow:0 12px 32px rgba(43,16,47,0.10);">
          <!-- HEADER -->
          <tr>
            <td style="background:#2b102f;padding:26px 30px;border-bottom:3px solid #d7a977;">
              <img
                src="https://sethpeterclarkmusic.com/images/logo/seth-peter-clark-music-logo-1a.png"
                alt="Seth Peter Clark Music"
                width="180"
                style="display:block;height:auto;margin:0 0 14px;border:0;"
              />
              <div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#edbf8b;font-weight:700;">
                ${esc(opts.categoryLabel)}
              </div>
              <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;font-weight:700;color:#ffffff;">
                ${esc(opts.heading)}
              </h1>
            </td>
          </tr>

          <!-- SOURCE PAGE CALLOUT -->
          <tr>
            <td style="background:#fdf8f1;padding:14px 30px;border-bottom:1px solid #eadfce;">
              <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7a5330;font-weight:700;margin-bottom:4px;">
                Submitted From Page
              </div>
              <div style="font-size:15px;font-weight:700;color:#2b102f;">
                ${esc(opts.pageTitle)}
              </div>
              <div style="font-size:13px;margin-top:2px;">
                <a href="${esc(opts.pageUrl)}" style="color:#6d3b75;text-decoration:underline;">${esc(opts.pageUrl)}</a>
              </div>
            </td>
          </tr>

          <!-- BODY -->
          <tr>
            <td style="padding:24px 30px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #eadfce;border-radius:10px;overflow:hidden;margin-bottom:20px;">
                ${renderRow("From", opts.senderName)}
                ${renderRow("Reply Email", opts.senderEmail, `mailto:${opts.senderEmail}`)}
                ${opts.fieldRows.map((r) => renderRow(r.label, r.value)).join("")}
              </table>

              ${
                opts.highlightMessage
                  ? `<div style="margin:0 0 22px;padding:18px 20px;background:#faf6f1;border-left:4px solid #d7a977;border-radius:8px;">
                      <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7a5330;font-weight:700;margin-bottom:8px;">Message</div>
                      <div style="white-space:pre-wrap;font-size:15px;line-height:1.68;color:#1b1521;">${esc(opts.highlightMessage)}</div>
                    </div>`
                  : ""
              }

              <div style="margin:0 0 22px;">
                <a
                  href="${esc(replyMailto)}"
                  style="display:inline-block;background:#2b102f;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 22px;border-radius:999px;border:1px solid #d7a977;"
                >
                  Reply to ${esc(opts.senderName)}
                </a>
              </div>

              <!-- PAGE & TRACKING METADATA -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #eadfce;border-radius:10px;overflow:hidden;">
                ${opts.metaRows.map((r) => renderRow(r.label, r.value, r.href)).join("")}
                ${renderRow("Submitted At", formattedTime)}
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background:#faf6f1;padding:16px 30px;border-top:1px solid #eadfce;font-size:12px;color:#6c5c6e;line-height:1.5;">
              Sent automatically from <a href="https://sethpeterclarkmusic.com" style="color:#2b102f;font-weight:600;text-decoration:underline;">sethpeterclarkmusic.com</a>.
              Hitting Reply in your email client will reply directly to ${esc(opts.senderName)} (${esc(opts.senderEmail)}).
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { html, text: textLines.join("\n") };
}
