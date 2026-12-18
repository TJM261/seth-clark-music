import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import { z } from "zod/v4";
import { db, landingLeadsTable } from "@workspace/db";

const router: IRouter = Router();

interface LandingPageLeadMeta {
  pageId: string;
  slug: string;
  pageTitle: string;
  subjectPrefix: string;
  deliverable: string;
  thankYouPath: string;
  requiredExtraFields: { key: string; label: string }[];
}

const LANDING_PAGE_META_BY_SLUG: Record<string, LandingPageLeadMeta> = {
  "start-here": {
    pageId: "LP01",
    slug: "start-here",
    pageTitle: "Start Here: Guitar + Electronic",
    subjectPrefix: "[Seth Peter Clark Music · Start Here Listening Path] New Listener Request",
    deliverable: "Two contrasting listening paths plus a 2-page listening card",
    thankYouPath: "/thank-you/start-here",
    requiredExtraFields: [{ key: "listeningPath", label: "Preferred Listening Path" }],
  },
  "fingerstyle-listening-pack": {
    pageId: "LP02",
    slug: "fingerstyle-listening-pack",
    pageTitle: "The Fingerstyle Listening Pack",
    subjectPrefix: "[Seth Peter Clark Music · Fingerstyle Listening Pack] Pack Request",
    deliverable: "Mule, Song For Jay, and Little Town companion listening pack",
    thankYouPath: "/thank-you/fingerstyle-listening-pack",
    requiredExtraFields: [{ key: "guitarBackground", label: "Do You Play Guitar?" }],
  },
  "pet-tiger-story": {
    pageId: "LP03",
    slug: "pet-tiger-story",
    pageTitle: "The Riddle of the Pet Tiger",
    subjectPrefix: "[Seth Peter Clark Music · Pet Tiger Story] Story & Audio Request",
    deliverable: "4-page illustrated Pet Tiger story card and performance listening notes",
    thankYouPath: "/thank-you/pet-tiger-story",
    requiredExtraFields: [],
  },
  "oneonta-in-a-song": {
    pageId: "LP04",
    slug: "oneonta-in-a-song",
    pageTitle: "Oneonta in a Song",
    subjectPrefix: "[Seth Peter Clark Music · Oneonta Postcard] Local Listener Request",
    deliverable: "Little Town hometown listening postcard and place essay",
    thankYouPath: "/thank-you/oneonta-in-a-song",
    requiredExtraFields: [{ key: "region", label: "City or Region" }],
  },
  "sound-laboratory": {
    pageId: "LP05",
    slug: "sound-laboratory",
    pageTitle: "The Sound Laboratory",
    subjectPrefix: "[Seth Peter Clark Music · Sound Laboratory] Synthesis Field Notes Request",
    deliverable: "6-page field guide to Mutation, granular synthesis, delay, and pitch bend",
    thankYouPath: "/thank-you/sound-laboratory",
    requiredExtraFields: [{ key: "synthesisInterest", label: "Synthesis Topic of Interest" }],
  },
  "mantis-listening-companion": {
    pageId: "LP06",
    slug: "mantis-listening-companion",
    pageTitle: "Mantis: A Close Listening Companion",
    subjectPrefix: "[Seth Peter Clark Music · Mantis Companion] Listening Map Request",
    deliverable: "6-page Mantis close-listening map with texture and rhythm prompts",
    thankYouPath: "/thank-you/mantis-listening-companion",
    requiredExtraFields: [{ key: "listeningSetup", label: "Preferred Listening Setup" }],
  },
  "imaginary-forest": {
    pageId: "LP07",
    slug: "imaginary-forest",
    pageTitle: "The Imaginary Forest",
    subjectPrefix: "[Seth Peter Clark Music · Imaginary Forest] Listening Guide Request",
    deliverable: "4-page narrative percussion listening guide",
    thankYouPath: "/thank-you/imaginary-forest",
    requiredExtraFields: [],
  },
  "oakland-tapes": {
    pageId: "LP08",
    slug: "oakland-tapes",
    pageTitle: "Recovered: The Oakland Tapes",
    subjectPrefix: "[Seth Peter Clark Music · Oakland Tapes Archive] Archive Story Request",
    deliverable: "4-page Oakland Tapes archive story and recovery timeline",
    thankYouPath: "/thank-you/oakland-tapes",
    requiredExtraFields: [],
  },
  "electronica-for-mammals-updates": {
    pageId: "LP09",
    slug: "electronica-for-mammals-updates",
    pageTitle: "Electronica For Mammals Updates",
    subjectPrefix: "[Seth Peter Clark Music · Electronica For Mammals] Release Updates Signup",
    deliverable: "Pre-release milestones and studio updates for Electronica For Mammals",
    thankYouPath: "/thank-you/electronica-for-mammals-updates",
    requiredExtraFields: [{ key: "updatePreference", label: "Update Preference" }],
  },
  "open-tunings": {
    pageId: "LP10",
    slug: "open-tunings",
    pageTitle: "Open Tunings, Open Possibilities",
    subjectPrefix: "[Seth Peter Clark Music · Open Tunings Guide] Tuning Reference Request",
    deliverable: "6-page verified string-note reference for Open G, Open C, DADGAD, and Standard",
    thankYouPath: "/thank-you/open-tunings",
    requiredExtraFields: [{ key: "experienceLevel", label: "Guitar Experience Level" }],
  },
  "listening-room": {
    pageId: "LP11",
    slug: "listening-room",
    pageTitle: "Living Room Listening Session",
    subjectPrefix: "[Seth Peter Clark Music · Living Room Session] Session Interest",
    deliverable: "Hosted 25–35 minute Living Room Listening Session interest list",
    thankYouPath: "/thank-you/listening-room",
    requiredExtraFields: [
      { key: "sessionFocus", label: "Preferred Session Focus" },
      { key: "bestTimeWindow", label: "Best Time Window" },
    ],
  },
  "guitar-album-download": {
    pageId: "LP12",
    slug: "guitar-album-download",
    pageTitle: "All New Good Songs: Full Album Download",
    subjectPrefix: "[Seth Peter Clark Music · Full Guitar Album] Album Download Inquiry",
    deliverable: "All New Good Songs for Guitar 14-track collection + liner notes info",
    thankYouPath: "/thank-you/guitar-album-download",
    requiredExtraFields: [{ key: "preferredFormat", label: "Preferred Format" }],
  },
  "listener-collection": {
    pageId: "LP13",
    slug: "listener-collection",
    pageTitle: "Four Worlds: Listener Collection",
    subjectPrefix: "[Seth Peter Clark Music · Four Worlds Collection] Collection Request",
    deliverable: "Four Worlds listener collection and 8-page listening booklet",
    thankYouPath: "/thank-you/listener-collection",
    requiredExtraFields: [{ key: "firstWorld", label: "Which World Pulled You In First?" }],
  },
  "press-performance": {
    pageId: "LP14",
    slug: "press-performance",
    pageTitle: "Press + Performance Kit",
    subjectPrefix: "[Seth Peter Clark Music · Press & Performance] Presenter / Media Inquiry",
    deliverable: "2-page EPK, short/long bios, approved portraits, and technical summary",
    thankYouPath: "/thank-you/press-performance",
    requiredExtraFields: [
      { key: "organization", label: "Organization / Venue / Publication" },
      { key: "inquiryType", label: "Inquiry Type" },
      { key: "eventDetails", label: "Project or Event Details" },
    ],
  },
};

const landingLeadSchema = z.object({
  slug: z.string().trim().min(1),
  firstName: z.string().trim().min(1, "Your name is required.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  marketingOptIn: z.boolean().optional().default(false),
  fields: z.record(z.string(), z.string().max(2000)).optional().default({}),
  fieldLabels: z.record(z.string(), z.string().max(120)).optional().default({}),
  utmSource: z.string().trim().max(120).optional().default(""),
  utmMedium: z.string().trim().max(120).optional().default(""),
  utmCampaign: z.string().trim().max(120).optional().default(""),
  referrer: z.string().trim().max(500).optional().default(""),
  companyFax: z.string().optional().default(""),
});

function esc(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function tableRow(label: string, value: string): string {
  return `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #eadfce;font-weight:700;color:#2b102f;width:220px;vertical-align:top;background:#faf6f1;">${esc(label)}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #eadfce;color:#1b1521;vertical-align:top;white-space:pre-wrap;">${esc(value)}</td>
    </tr>`;
}

router.post("/landing-lead", async (req, res): Promise<void> => {
  const parsed = landingLeadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || "Please check all required fields.",
    });
    return;
  }

  const data = parsed.data;
  const meta = LANDING_PAGE_META_BY_SLUG[data.slug];
  if (!meta) {
    res.status(400).json({ ok: false, error: "Unknown resource page." });
    return;
  }

  // Silent honeypot
  if (data.companyFax && data.companyFax.trim().length > 0) {
    res.json({ ok: true, thankYouPath: meta.thankYouPath });
    return;
  }

  for (const reqField of meta.requiredExtraFields) {
    const val = (data.fields[reqField.key] || "").trim();
    if (!val) {
      res.status(400).json({
        ok: false,
        error: `${reqField.label} is required.`,
      });
      return;
    }
  }

  const subject = `${meta.subjectPrefix} — ${data.firstName}`;
  const optInLabel = data.marketingOptIn ? "Yes (opted in for listener updates)" : "No";
  const submittedAt = new Date().toISOString();
  const fullLandingUrl = `https://sethpeterclarkmusic.com/${meta.slug}`;

  // Persist every submission durably in PostgreSQL
  let leadId: number | null = null;
  try {
    const [inserted] = await db
      .insert(landingLeadsTable)
      .values({
        pageId: meta.pageId,
        slug: meta.slug,
        pageTitle: meta.pageTitle,
        emailSubject: subject,
        firstName: data.firstName,
        email: data.email,
        marketingOptIn: optInLabel,
        fieldsJson: JSON.stringify(data.fields),
        utmSource: data.utmSource,
        utmMedium: data.utmMedium,
        utmCampaign: data.utmCampaign,
        referrer: data.referrer,
      })
      .returning({ id: landingLeadsTable.id });
    leadId = inserted?.id ?? null;
  } catch (err) {
    req.log.error({ err, slug: meta.slug }, "Failed to persist landing page lead");
  }

  // Send formatted email if Google Workspace SMTP credentials are configured
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;

  let emailSent = false;
  if (smtpUser && smtpPass && toEmail) {
    const extraEntries = Object.entries(data.fields)
      .filter(([, v]) => v && v.trim().length > 0)
      .map(([k, v]) => ({
        label: data.fieldLabels[k] || k,
        value: v.trim(),
      }));

    const utmSummary = [
      data.utmSource && `source=${data.utmSource}`,
      data.utmMedium && `medium=${data.utmMedium}`,
      data.utmCampaign && `campaign=${data.utmCampaign}`,
    ]
      .filter(Boolean)
      .join(", ");

    const textLines = [
      `New Seth Peter Clark Music Resource Submission`,
      `==============================================`,
      `Subject: ${subject}`,
      `Resource Page: ${meta.pageTitle}`,
      `Page URL: ${fullLandingUrl}`,
      `Requested Resource: ${meta.deliverable}`,
      `Submitted At (UTC): ${submittedAt}`,
      utmSummary ? `UTM Parameters: ${utmSummary}` : null,
      data.referrer ? `Referrer: ${data.referrer}` : null,
      ``,
      `SUBMISSION DETAILS`,
      `Name: ${data.firstName}`,
      `Email: ${data.email}`,
      ...extraEntries.map((e) => `${e.label}: ${e.value}`),
      `Listener Updates Opt-In: ${optInLabel}`,
    ].filter((line): line is string => line !== null);

    const html = `
      <div style="font-family:'DM Sans',Arial,sans-serif;background:#faf6f1;padding:28px 16px;color:#1b1521;">
        <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #d7a977;border-radius:14px;overflow:hidden;">
          <div style="background:#2b102f;color:#f8e9d8;padding:22px 26px;border-bottom:3px solid #d7a977;">
            <div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#edbf8b;font-weight:700;">
              Seth Peter Clark Music · Resource Submission
            </div>
            <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;color:#ffffff;">
              ${esc(meta.pageTitle)}
            </h1>
          </div>
          <div style="padding:22px 26px;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
              ${tableRow("Resource Page", meta.pageTitle)}
              ${tableRow("Page URL", fullLandingUrl)}
              ${tableRow("Deliverable", meta.deliverable)}
              ${utmSummary ? tableRow("UTM Tracking", utmSummary) : ""}
              ${data.referrer ? tableRow("Referrer", data.referrer) : ""}
              ${tableRow("Submitted At (UTC)", submittedAt)}
            </table>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              ${tableRow("Name", data.firstName)}
              ${tableRow("Email Address", data.email)}
              ${extraEntries.map((e) => tableRow(e.label, e.value)).join("")}
              ${tableRow("Listener Updates Opt-In", optInLabel)}
            </table>
          </div>
        </div>
      </div>`;

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: `"Seth Peter Clark Music" <${smtpUser}>`,
        to: toEmail,
        replyTo: `"${data.firstName.replaceAll('"', "")}" <${data.email}>`,
        subject,
        text: textLines.join("\n"),
        html,
      });
      emailSent = true;
      req.log.info({ slug: meta.slug, subject }, "Landing page submission email delivered");
    } catch (err) {
      req.log.error({ err, slug: meta.slug }, "SMTP delivery failed for landing page lead (lead saved to DB)");
    }
  } else {
    req.log.info(
      { slug: meta.slug, subject, leadId },
      "Landing page lead saved to PostgreSQL (SMTP credentials not yet configured)",
    );
  }

  res.json({
    ok: true,
    leadId,
    slug: meta.slug,
    emailSubject: subject,
    emailSent,
    thankYouPath: meta.thankYouPath,
  });
});

export default router;
