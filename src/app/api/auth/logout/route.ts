import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/db";
import { sessions } from "@/db/schema";
import { eq } from "drizzle-orm";
export async function POST() {
  const c = await cookies();
  const t = c.get("dws_session")?.value;
  if (t) { try { await db.delete(sessions).where(eq(sessions.token, t)); } catch {} }
  c.delete("dws_session");
  return NextResponse.json({ ok: true });
}
