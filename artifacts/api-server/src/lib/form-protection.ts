import type { Request } from "express";

// Sliding-window per-IP rate limiter (6 submissions per 15 minutes across public forms)
const WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 6;
const MIN_FILL_TIME_MS = 1800;

const submissionBuckets = new Map<string, number[]>();

export function getClientIp(req: Request): string {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    return xff.split(",")[0].trim();
  }
  return req.ip || req.socket.remoteAddress || "unknown";
}

export function checkFormRateLimit(req: Request): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const ip = getClientIp(req);
  const now = Date.now();
  const timestamps = (submissionBuckets.get(ip) || []).filter(
    (t) => now - t < WINDOW_MS,
  );

  if (timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    const oldest = timestamps[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000),
    );
    submissionBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  submissionBuckets.set(ip, timestamps);
  return { allowed: true };
}

export function isHoneypotTriggered(honeypotValue?: string | null): boolean {
  return typeof honeypotValue === "string" && honeypotValue.trim().length > 0;
}

export function isSubmittedTooFast(formLoadedAt?: number | null): boolean {
  if (typeof formLoadedAt !== "number" || !Number.isFinite(formLoadedAt)) {
    return false;
  }
  const elapsed = Date.now() - formLoadedAt;
  // Reject scripted instant submissions (< 1.8s)
  return elapsed >= 0 && elapsed < MIN_FILL_TIME_MS;
}

/**
 * Optional Cloudflare Turnstile or Google reCAPTCHA verification.
 * Automatically activates when TURNSTILE_SECRET_KEY or RECAPTCHA_SECRET_KEY is set.
 */
export async function verifyCaptchaIfConfigured(
  token: string | undefined,
  req: Request,
): Promise<{ ok: boolean; error?: string }> {
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY?.trim();
  const ip = getClientIp(req);

  if (turnstileSecret) {
    if (!token || !token.trim()) {
      return {
        ok: false,
        error: "Please complete the human verification check and try again.",
      };
    }
    try {
      const form = new URLSearchParams({
        secret: turnstileSecret,
        response: token.trim(),
        remoteip: ip,
      });
      const r = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        { method: "POST", body: form },
      );
      const data = (await r.json()) as { success?: boolean };
      if (!data.success) {
        return {
          ok: false,
          error: "Verification check failed. Please refresh and try again.",
        };
      }
    } catch {
      return {
        ok: false,
        error: "Unable to verify anti-spam check right now. Please try again.",
      };
    }
  }

  if (recaptchaSecret) {
    if (!token || !token.trim()) {
      return {
        ok: false,
        error: "Please complete the reCAPTCHA check and try again.",
      };
    }
    try {
      const form = new URLSearchParams({
        secret: recaptchaSecret,
        response: token.trim(),
        remoteip: ip,
      });
      const r = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        { method: "POST", body: form },
      );
      const data = (await r.json()) as { success?: boolean; score?: number };
      if (!data.success || (typeof data.score === "number" && data.score < 0.4)) {
        return {
          ok: false,
          error: "Anti-spam verification did not pass. Please try again.",
        };
      }
    } catch {
      return {
        ok: false,
        error: "Unable to verify reCAPTCHA right now. Please try again.",
      };
    }
  }

  return { ok: true };
}
