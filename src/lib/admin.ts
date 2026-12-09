import { createHash, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "meridian_admin";

// Admin is off unless ADMIN_PASSWORD is set.
export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function passwordMatches(input: string): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(pw);
  return a.length === b.length && timingSafeEqual(a, b);
}

// The cookie holds a derived token, never the password itself.
export function sessionToken(): string {
  return createHash("sha256")
    .update("meridian-admin:" + (process.env.ADMIN_PASSWORD ?? ""))
    .digest("hex");
}

export function isAdmin(cookieValue: string | undefined): boolean {
  if (!adminConfigured() || !cookieValue) return false;
  const a = Buffer.from(cookieValue);
  const b = Buffer.from(sessionToken());
  return a.length === b.length && timingSafeEqual(a, b);
}
