import crypto from "node:crypto";
import type { Request, Response, NextFunction } from "express";
import { eq } from "drizzle-orm";
import {
  db,
  adminUsersTable,
  adminResourcesTable,
  shortLinksTable,
} from "@workspace/db";
import seedData from "./admin-seed-data.json";

export const ADMIN_SESSION_COOKIE = "scm_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      adminUser?: SessionUser;
    }
  }
}

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET must be configured.");
  }
  return secret;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, expectedHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

interface SessionPayload {
  uid: number;
  email: string;
  name: string;
  role: string;
  exp: number;
}

export function createSessionToken(user: SessionUser): string {
  const payload: SessionPayload = {
    uid: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined,
): SessionUser | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as SessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      id: parsed.uid,
      email: parsed.email,
      name: parsed.name,
      role: parsed.role,
    };
  } catch {
    return null;
  }
}

export function setSessionCookie(res: Response, token: string): void {
  res.cookie(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS * 1000,
  });
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(ADMIN_SESSION_COOKIE, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}

export function requireAdminAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  res.setHeader("Cache-Control", "no-store");
  const token = req.cookies?.[ADMIN_SESSION_COOKIE] as string | undefined;
  const user = verifySessionToken(token);
  if (!user) {
    res.status(401).json({ ok: false, error: "Authentication required." });
    return;
  }
  req.adminUser = user;
  next();
}

const INITIAL_ACCOUNTS = [
  {
    email: "jared@jaredmyers.com",
    name: "Jared Myers",
    role: "Admin",
    initialPassword: process.env.ADMIN_JARED_PASSWORD || "SethJared2027!",
  },
  {
    email: "sethpeterclark@gmail.com",
    name: "Seth Peter Clark",
    role: "Owner",
    initialPassword: process.env.ADMIN_SETH_PASSWORD || "SethClark2027!",
  },
];

let seedPromise: Promise<void> | null = null;

export async function ensureAdminPortalSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      for (const account of INITIAL_ACCOUNTS) {
        const existing = await db
          .select({ id: adminUsersTable.id })
          .from(adminUsersTable)
          .where(eq(adminUsersTable.email, account.email))
          .limit(1);

        if (existing.length === 0) {
          await db.insert(adminUsersTable).values({
            email: account.email,
            name: account.name,
            role: account.role,
            passwordHash: hashPassword(account.initialPassword),
          });
        }
      }

      // Seed shared 2027 marketing resources once if table is empty (e.g., fresh production DB)
      const existingResources = await db
        .select({ id: adminResourcesTable.id })
        .from(adminResourcesTable)
        .limit(1);

      if (existingResources.length === 0 && seedData.resources.length > 0) {
        const chunkSize = 50;
        for (let i = 0; i < seedData.resources.length; i += chunkSize) {
          await db
            .insert(adminResourcesTable)
            .values(seedData.resources.slice(i, i + chunkSize));
        }
      }

      // Seed shared /go short links once if table is empty
      const existingLinks = await db
        .select({ id: shortLinksTable.id })
        .from(shortLinksTable)
        .limit(1);

      if (existingLinks.length === 0 && seedData.shortLinks.length > 0) {
        const chunkSize = 100;
        for (let i = 0; i < seedData.shortLinks.length; i += chunkSize) {
          await db
            .insert(shortLinksTable)
            .values(seedData.shortLinks.slice(i, i + chunkSize))
            .onConflictDoNothing({ target: shortLinksTable.slug });
        }
      }
    })().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}
