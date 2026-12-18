import { NextResponse } from "next/server";
import { db } from "@/db";
import { portfolioDemos, services, testimonials, websiteSettings, enquiries } from "@/db/schema";
import { asc, desc, eq } from "drizzle-orm";
import { getAdmin } from "@/lib/auth";
import { ensureSeed } from "@/lib/seed";
export const dynamic = "force-dynamic";

const tables: Record<string, any> = { portfolio: portfolioDemos, services, testimonials };

export async function GET(_req: Request, ctx: { params: Promise<{ resource: string }> }) {
  if (!await getAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await ensureSeed();
  const { resource } = await ctx.params;
  if (resource === "stats") {
    const [d, e, s, t] = await Promise.all([db.select().from(portfolioDemos), db.select().from(enquiries), db.select().from(services), db.select().from(testimonials)]);
    return NextResponse.json({ stats: { demos: d.length, enquiries: e.length, newEnquiries: e.filter(x=>x.status==="New").length, contacted: e.filter(x=>x.status==="Contacted").length, completed: e.filter(x=>x.status==="Converted").length, services: s.length, testimonials: t.length }, recent: e.slice(0,6), latestDemos: d.slice(0,4) });
  }
  if (resource === "settings") {
    const rows = await db.select().from(websiteSettings);
    return NextResponse.json({ items: rows });
  }
  const table = tables[resource];
  if (!table) return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  const rows = await db.select().from(table).orderBy(table.displayOrder ? asc(table.displayOrder) : desc(table.createdAt));
  return NextResponse.json({ items: rows });
}

export async function POST(req: Request, ctx: { params: Promise<{ resource: string }> }) {
  if (!await getAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await ensureSeed();
  const { resource } = await ctx.params;
  const b = await req.json();
  if (resource === "settings") {
    // b: { values: Record<string,string> }
    for (const [k, v] of Object.entries(b.values || {})) {
      const existing = await db.select().from(websiteSettings).where(eq(websiteSettings.settingKey, k));
      if (existing.length) await db.update(websiteSettings).set({ settingValue: String(v), updatedAt: new Date() }).where(eq(websiteSettings.settingKey, k));
      else await db.insert(websiteSettings).values({ settingKey: k, settingValue: String(v) });
    }
    return NextResponse.json({ ok: true });
  }
  const table = tables[resource];
  if (!table) return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  const clean = { ...b }; delete clean.id; delete clean.createdAt; delete clean.updatedAt;
  const inserted: any = await db.insert(table).values(clean).returning();
  return NextResponse.json({ item: inserted[0] });
}

export async function PATCH(req: Request, ctx: { params: Promise<{ resource: string }> }) {
  if (!await getAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { resource } = await ctx.params;
  const b = await req.json();
  const table = tables[resource];
  if (!table || !b.id) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  const clean = { ...b }; delete clean.createdAt;
  if (resource === "portfolio") clean.updatedAt = new Date(); else delete clean.updatedAt;
  const updated: any = await db.update(table).set(clean).where(eq(table.id, Number(b.id))).returning();
  return NextResponse.json({ item: updated[0] });
}

export async function DELETE(req: Request, ctx: { params: Promise<{ resource: string }> }) {
  if (!await getAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { resource } = await ctx.params;
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  const table = tables[resource];
  if (!table || !id) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  await db.delete(table).where(eq(table.id, id));
  return NextResponse.json({ ok: true });
}
