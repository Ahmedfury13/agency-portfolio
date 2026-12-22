import { NextResponse } from "next/server";
import { db } from "@/db";
import { portfolioDemos, services, testimonials } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { getSettingsMap } from "@/lib/seed";
import { logDatabaseError } from "@/db/errors";
export const dynamic = "force-dynamic";
const noCacheHeaders = { "Cache-Control": "no-store, max-age=0" };
export async function GET() {
  try {
    const settings = await getSettingsMap();
    const [demos, svcs, tsts] = await Promise.all([
      db.select().from(portfolioDemos).where(eq(portfolioDemos.isActive, true)).orderBy(asc(portfolioDemos.displayOrder)),
      db.select().from(services).where(eq(services.isActive, true)).orderBy(asc(services.displayOrder)),
      db.select().from(testimonials).where(eq(testimonials.isActive, true)),
    ]);
    return NextResponse.json({ settings, demos, services: svcs, testimonials: tsts }, { headers: noCacheHeaders });
  } catch (e) {
    logDatabaseError("Public data request failed", e);
    return NextResponse.json({ error: "Could not load website data." }, { status: 500, headers: noCacheHeaders });
  }
}
