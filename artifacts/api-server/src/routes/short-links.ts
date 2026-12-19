import { Router, type IRouter } from "express";
import { asc, eq, sql } from "drizzle-orm";
import { z } from "zod/v4";
import { db, shortLinksTable } from "@workspace/db";
import { ensureAdminPortalSeeded, requireAdminAuth } from "../lib/admin-auth";

const router: IRouter = Router();

const VALID_LINK_CATEGORIES = ["social", "email", "newsletter", "general"] as const;

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const createShortLinkSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug must be at least 2 characters.")
    .max(80, "Slug must be 80 characters or fewer.")
    .regex(SLUG_REGEX, "Slug may only contain lowercase letters, numbers, and hyphens."),
  targetUrl: z
    .string()
    .trim()
    .url("Please enter a valid destination URL (starting with https://).")
    .max(1000),
  label: z.string().trim().max(200).optional().default(""),
  category: z.enum(VALID_LINK_CATEGORIES).optional().default("general"),
});

const updateShortLinkSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug must be at least 2 characters.")
    .max(80, "Slug must be 80 characters or fewer.")
    .regex(SLUG_REGEX, "Slug may only contain lowercase letters, numbers, and hyphens.")
    .optional(),
  targetUrl: z
    .string()
    .trim()
    .url("Please enter a valid destination URL (starting with https://).")
    .max(1000)
    .optional(),
  label: z.string().trim().max(200).optional(),
  category: z.enum(VALID_LINK_CATEGORIES).optional(),
});

// Public redirect resolver: GET /api/go/:slug
// Supports ?format=json for client-side /go/:slug route, or 302 redirect directly.
router.get("/go/:slug", async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const slug = String(req.params.slug || "").trim().toLowerCase();
  if (!slug || !SLUG_REGEX.test(slug)) {
    res.status(404).json({ ok: false, error: "Short link not found." });
    return;
  }

  try {
    await ensureAdminPortalSeeded();
    const [link] = await db
      .update(shortLinksTable)
      .set({ clicks: sql`${shortLinksTable.clicks} + 1` })
      .where(eq(shortLinksTable.slug, slug))
      .returning();

    if (!link) {
      res.status(404).json({ ok: false, error: "Short link not found." });
      return;
    }

    if (req.query.format === "json") {
      res.json({ ok: true, slug: link.slug, targetUrl: link.targetUrl, label: link.label });
      return;
    }

    res.redirect(302, link.targetUrl);
  } catch (err) {
    req.log.error({ err, slug }, "Failed to resolve short link");
    res.status(500).json({ ok: false, error: "Unable to resolve short link." });
  }
});

// Admin CRUD: GET /api/admin/short-links
router.get("/admin/short-links", requireAdminAuth, async (_req, res) => {
  try {
    await ensureAdminPortalSeeded();
    const links = await db
      .select()
      .from(shortLinksTable)
      .orderBy(asc(shortLinksTable.slug), asc(shortLinksTable.id));
    res.json({ ok: true, links });
  } catch (err) {
    _req.log.error({ err }, "Failed to list short links");
    res.status(500).json({ ok: false, error: "Unable to load short links." });
  }
});

// Admin CRUD: POST /api/admin/short-links
router.post("/admin/short-links", requireAdminAuth, async (req, res) => {
  const parsed = createShortLinkSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid short link data.",
    });
    return;
  }

  try {
    const existing = await db
      .select({ id: shortLinksTable.id })
      .from(shortLinksTable)
      .where(eq(shortLinksTable.slug, parsed.data.slug))
      .limit(1);

    if (existing.length > 0) {
      res.status(409).json({
        ok: false,
        error: `Short link "/go/${parsed.data.slug}" already exists.`,
      });
      return;
    }

    const [created] = await db
      .insert(shortLinksTable)
      .values(parsed.data)
      .returning();

    res.status(201).json({ ok: true, link: created });
  } catch (err) {
    req.log.error({ err }, "Failed to create short link");
    res.status(500).json({ ok: false, error: "Unable to create short link." });
  }
});

// Admin CRUD: PATCH /api/admin/short-links/:id
router.patch("/admin/short-links/:id", requireAdminAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ ok: false, error: "Invalid short link ID." });
    return;
  }

  const parsed = updateShortLinkSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid update data.",
    });
    return;
  }

  try {
    if (parsed.data.slug) {
      const conflict = await db
        .select({ id: shortLinksTable.id })
        .from(shortLinksTable)
        .where(eq(shortLinksTable.slug, parsed.data.slug))
        .limit(1);
      if (conflict.length > 0 && conflict[0].id !== id) {
        res.status(409).json({
          ok: false,
          error: `Short link "/go/${parsed.data.slug}" is already in use.`,
        });
        return;
      }
    }

    const [updated] = await db
      .update(shortLinksTable)
      .set({
        ...parsed.data,
        updatedAt: new Date(),
      })
      .where(eq(shortLinksTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ ok: false, error: "Short link not found." });
      return;
    }

    res.json({ ok: true, link: updated });
  } catch (err) {
    req.log.error({ err }, "Failed to update short link");
    res.status(500).json({ ok: false, error: "Unable to update short link." });
  }
});

// Admin CRUD: DELETE /api/admin/short-links/:id
router.delete("/admin/short-links/:id", requireAdminAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ ok: false, error: "Invalid short link ID." });
    return;
  }

  try {
    const [deleted] = await db
      .delete(shortLinksTable)
      .where(eq(shortLinksTable.id, id))
      .returning({ id: shortLinksTable.id });

    if (!deleted) {
      res.status(404).json({ ok: false, error: "Short link not found." });
      return;
    }

    res.json({ ok: true, id: deleted.id });
  } catch (err) {
    req.log.error({ err }, "Failed to delete short link");
    res.status(500).json({ ok: false, error: "Unable to delete short link." });
  }
});

export default router;
