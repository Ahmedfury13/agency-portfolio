import { cookies } from "next/headers";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { db } from "@/db";
import { profiles, sessions } from "@/db/schema";
import { eq, gt, and } from "drizzle-orm";

export function hashPassword(pw: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(pw, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}
export function verifyPassword(pw: string, stored: string) {
  try {
    const [salt, hash] = stored.split(":");
    const calc = scryptSync(pw, salt, 64);
    return timingSafeEqual(calc, Buffer.from(hash, "hex"));
  } catch { return false; }
}
export async function getAdmin() {
  try {
    const c = await cookies();
    const token = c.get("dws_session")?.value;
    if (!token) return null;
    const rows = await db.select().from(sessions).where(and(eq(sessions.token, token), gt(sessions.expiresAt, new Date())));
    if (!rows.length) return null;
    const users = await db.select().from(profiles).where(eq(profiles.id, rows[0].userId));
    const u = users[0];
    if (!u || u.role !== "admin") return null;
    return u;
  } catch { return null; }
}
export async function requireAdmin() {
  const u = await getAdmin();
  if (!u) throw new Error("UNAUTHORIZED");
  return u;
}
export function tokenHash() { return createHash("sha256").update(randomBytes(32)).digest("hex") + randomBytes(16).toString("hex"); }
