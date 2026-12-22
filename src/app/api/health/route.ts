import { sql } from "drizzle-orm";
import { logDatabaseError } from "@/db/errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { db } = await import("@/db");
    await db.execute(sql`select 1`);
    return Response.json({ ok: true });
  } catch (error) {
    logDatabaseError("Health check failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
