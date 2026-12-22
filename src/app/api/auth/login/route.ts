import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/db";
import { profiles, sessions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { verifyPassword, tokenHash } from "@/lib/auth";
import { ensureSeed } from "@/lib/seed";
import { logDatabaseError } from "@/db/errors";
export async function POST(req: Request) {
  try {
    await ensureSeed();
    const { email, password } = await req.json();
    if (!email || !password) return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    const rows = await db.select().from(profiles).where(eq(profiles.email, String(email).toLowerCase().trim()));
    const u = rows[0];
    if (!u || u.role !== "admin" || !verifyPassword(String(password), u.passwordHash)) return NextResponse.json({ error: "Invalid credentials or not an authorized admin." }, { status: 401 });
    const token = tokenHash();
    const expiresAt = new Date(Date.now() + 7 * 24 * 3600 * 1000);
    await db.insert(sessions).values({ token, userId: u.id, expiresAt });
    const c = await cookies();
    c.set("dws_session", token, { httpOnly: true, sameSite: "lax", path: "/", expires: expiresAt, secure: process.env.NODE_ENV === "production" });
    return NextResponse.json({ ok: true, user: { id: u.id, email: u.email, role: u.role } });
  } catch (e) {
    logDatabaseError("Admin login failed", e);
    return NextResponse.json({ error: "Unable to complete sign-in. Please try again." }, { status: 500 });
  }
}
