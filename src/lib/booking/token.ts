import { createHmac, timingSafeEqual } from "node:crypto";

// Signed links let a guest manage their own booking without an account.
// token = HMAC-SHA256(eventId) using BOOKING_SECRET. Rotate the secret to invalidate every link.
const secret = () => process.env.BOOKING_SECRET || process.env.GOOGLE_CLIENT_SECRET || "";

export function signToken(eventId: string): string | null {
  const key = secret();
  if (!key) return null;
  return createHmac("sha256", key).update(eventId).digest("base64url");
}

export function verifyToken(eventId: string, token: string): boolean {
  const expected = signToken(eventId);
  if (!expected || !token) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function manageUrl(base: string, eventId: string): string | null {
  const t = signToken(eventId);
  return t ? `${base}/booking/manage?id=${encodeURIComponent(eventId)}&t=${t}` : null;
}
