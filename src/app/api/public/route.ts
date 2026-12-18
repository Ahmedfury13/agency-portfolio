import { NextResponse } from "next/server";
import { db } from "@/db";
import { portfolioDemos, services, testimonials } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { getSettingsMap, ensureSeed } from "@/lib/seed";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    await ensureSeed();
    const settings = await getSettingsMap();
    const [demos, svcs, tsts] = await Promise.all([
      db.select().from(portfolioDemos).where(eq(portfolioDemos.isActive, true)).orderBy(asc(portfolioDemos.displayOrder)),
      db.select().from(services).where(eq(services.isActive, true)).orderBy(asc(services.displayOrder)),
      db.select().from(testimonials).where(eq(testimonials.isActive, true)),
    ]);
    return NextResponse.json({ settings, demos, services: svcs, testimonials: tsts });
  } catch (e) { return NextResponse.json({ error: String(e) }, { status: 500 }); }
}
