import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { z } from "zod/v4";
import { db, adminUsersTable, adminResourcesTable, landingLeadsTable } from "@workspace/db";
import {
  ADMIN_SESSION_COOKIE,
  clearSessionCookie,
  createSessionToken,
  ensureAdminPortalSeeded,
  hashPassword,
  requireAdminAuth,
  setSessionCookie,
  verifyPassword,
  verifySessionToken,
} from "../lib/admin-auth";

const router: IRouter = Router();

const VALID_CATEGORIES = [
  "social-media-posts",
  "email-blasts",
  "newsletters",
  "docs-for-review",
  "content-for-review",
] as const;

const VALID_STATUSES = [
  "Draft",
  "Ready for Review",
  "Needs Revision",
  "Completed, Ready",
  "Approved",
  "Scheduled",
] as const;

// Simple in-memory login throttle per IP (15 attempts per 15 min)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function checkLoginThrottle(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt < now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 15) {
    return false;
  }
  entry.count += 1;
  return true;
}

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, "New password must be at least 8 characters."),
});

const createResourceSchema = z.object({
  category: z.enum(VALID_CATEGORIES),
  title: z.string().trim().min(1, "Title is required.").max(200),
  subtitle: z.string().trim().max(240).optional().default(""),
  status: z.enum(VALID_STATUSES).optional().default("Ready for Review"),
  scheduledDate: z.string().trim().max(40).optional().default(""),
  body: z.string().trim().max(20000).optional().default(""),
  linkUrl: z.string().trim().max(500).optional().default(""),
  linkLabel: z.string().trim().max(120).optional().default(""),
  reviewNotes: z.string().trim().max(2000).optional().default(""),
});

const updateResourceSchema = z.object({
  category: z.enum(VALID_CATEGORIES).optional(),
  title: z.string().trim().min(1, "Title is required.").max(200).optional(),
  subtitle: z.string().trim().max(240).optional(),
  status: z.enum(VALID_STATUSES).optional(),
  scheduledDate: z.string().trim().max(40).optional(),
  body: z.string().trim().max(20000).optional(),
  linkUrl: z.string().trim().max(500).optional(),
  linkLabel: z.string().trim().max(120).optional(),
  reviewNotes: z.string().trim().max(2000).optional(),
});

router.get("/admin/me", async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    await ensureAdminPortalSeeded();
    const token = req.cookies?.[ADMIN_SESSION_COOKIE] as string | undefined;
    const user = verifySessionToken(token);
    if (!user) {
      res.json({ authenticated: false, user: null });
      return;
    }
    res.json({ authenticated: true, user });
  } catch (err) {
    req.log.error({ err }, "Failed to check admin session");
    res.status(500).json({ ok: false, error: "Server error." });
  }
});

router.post("/admin/login", async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const ip = req.ip || "unknown";
  if (!checkLoginThrottle(ip)) {
    res.status(429).json({
      ok: false,
      error: "Too many login attempts. Please wait a few minutes and try again.",
    });
    return;
  }

  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: "Please enter a valid email address and password.",
    });
    return;
  }

  try {
    await ensureAdminPortalSeeded();
    const email = parsed.data.email.toLowerCase();
    const [user] = await db
      .select()
      .from(adminUsersTable)
      .where(eq(adminUsersTable.email, email))
      .limit(1);

    if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
      res.status(401).json({
        ok: false,
        error: "Invalid email address or password.",
      });
      return;
    }

    const sessionUser = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
    const token = createSessionToken(sessionUser);
    setSessionCookie(res, token);
    res.json({ ok: true, user: sessionUser });
  } catch (err) {
    req.log.error({ err }, "Admin login error");
    res.status(500).json({ ok: false, error: "Unable to sign in right now." });
  }
});

router.post("/admin/logout", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  clearSessionCookie(res);
  res.json({ ok: true });
});

router.post("/admin/change-password", requireAdminAuth, async (req, res) => {
  const parsed = changePasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error:
        parsed.error.issues[0]?.message ||
        "Please provide your current password and a new password (8+ characters).",
    });
    return;
  }

  try {
    const [user] = await db
      .select()
      .from(adminUsersTable)
      .where(eq(adminUsersTable.id, req.adminUser!.id))
      .limit(1);

    if (
      !user ||
      !verifyPassword(parsed.data.currentPassword, user.passwordHash)
    ) {
      res.status(401).json({
        ok: false,
        error: "Current password is incorrect.",
      });
      return;
    }

    await db
      .update(adminUsersTable)
      .set({
        passwordHash: hashPassword(parsed.data.newPassword),
        updatedAt: new Date(),
      })
      .where(eq(adminUsersTable.id, user.id));

    res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Change password error");
    res.status(500).json({ ok: false, error: "Unable to update password." });
  }
});

router.get("/admin/resources", requireAdminAuth, async (req, res) => {
  try {
    await ensureAdminPortalSeeded();
    const category =
      typeof req.query.category === "string" ? req.query.category : undefined;

    const items = category
      ? await db
          .select()
          .from(adminResourcesTable)
          .where(eq(adminResourcesTable.category, category))
          .orderBy(
            desc(adminResourcesTable.updatedAt),
            desc(adminResourcesTable.id),
          )
      : await db
          .select()
          .from(adminResourcesTable)
          .orderBy(
            desc(adminResourcesTable.updatedAt),
            desc(adminResourcesTable.id),
          );

    res.json({ ok: true, items });
  } catch (err) {
    req.log.error({ err }, "Failed to load admin resources");
    res.status(500).json({ ok: false, error: "Unable to load resources." });
  }
});

router.post("/admin/resources", requireAdminAuth, async (req, res) => {
  const parsed = createResourceSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid resource data.",
    });
    return;
  }

  try {
    const [created] = await db
      .insert(adminResourcesTable)
      .values({
        ...parsed.data,
        authorName: req.adminUser!.name,
      })
      .returning();

    res.status(201).json({ ok: true, item: created });
  } catch (err) {
    req.log.error({ err }, "Failed to create admin resource");
    res.status(500).json({ ok: false, error: "Unable to save resource." });
  }
});

router.patch("/admin/resources/:id", requireAdminAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ ok: false, error: "Invalid item ID." });
    return;
  }

  const parsed = updateResourceSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || "Invalid update data.",
    });
    return;
  }

  try {
    const [updated] = await db
      .update(adminResourcesTable)
      .set({
        ...parsed.data,
        updatedAt: new Date(),
      })
      .where(eq(adminResourcesTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ ok: false, error: "Item not found." });
      return;
    }

    res.json({ ok: true, item: updated });
  } catch (err) {
    req.log.error({ err }, "Failed to update admin resource");
    res.status(500).json({ ok: false, error: "Unable to update item." });
  }
});

router.delete("/admin/resources/:id", requireAdminAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ ok: false, error: "Invalid item ID." });
    return;
  }

  try {
    const [deleted] = await db
      .delete(adminResourcesTable)
      .where(eq(adminResourcesTable.id, id))
      .returning({ id: adminResourcesTable.id });

    if (!deleted) {
      res.status(404).json({ ok: false, error: "Item not found." });
      return;
    }

    res.json({ ok: true, id: deleted.id });
  } catch (err) {
    req.log.error({ err }, "Failed to delete admin resource");
    res.status(500).json({ ok: false, error: "Unable to delete item." });
  }
});

router.get("/admin/leads", requireAdminAuth, async (req, res) => {
  try {
    const leads = await db
      .select()
      .from(landingLeadsTable)
      .orderBy(desc(landingLeadsTable.createdAt));

    const smtpConfigured = Boolean(
      process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim(),
    );
    const recipientEmail =
      process.env.CONTACT_TO_EMAIL?.trim() ||
      process.env.SMTP_USER?.trim() ||
      "";

    res.json({
      ok: true,
      leads,
      emailStatus: {
        smtpConfigured,
        recipientEmail,
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to load form submissions");
    res.status(500).json({ ok: false, error: "Unable to load form submissions." });
  }
});

router.delete("/admin/leads/:id", requireAdminAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ ok: false, error: "Invalid submission ID." });
    return;
  }

  try {
    const [deleted] = await db
      .delete(landingLeadsTable)
      .where(eq(landingLeadsTable.id, id))
      .returning({ id: landingLeadsTable.id });

    if (!deleted) {
      res.status(404).json({ ok: false, error: "Submission not found." });
      return;
    }

    res.json({ ok: true, id: deleted.id });
  } catch (err) {
    req.log.error({ err }, "Failed to delete form submission");
    res.status(500).json({ ok: false, error: "Unable to delete submission." });
  }
});

export default router;
