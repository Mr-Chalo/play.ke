// Simple admin check for server mode: the browser sends the admin password,
// and it is compared with ADMIN_PASSWORD on the server.
import crypto from "crypto";

export function isAdmin(req) {
  const expected = process.env.ADMIN_PASSWORD;
  const given = req.headers["x-admin-password"];
  if (!expected || typeof given !== "string") return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
