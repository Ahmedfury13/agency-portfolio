import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getAdmin } from "@/lib/auth";
export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!await getAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await ctx.params;
  const b = await req.json();
  const patch: Record<string, unknown> = {};
  if (b.status) patch.status = b.status;
  if (b.adminNotes !== undefined) patch.adminNotes = b.adminNotes;
  const [row] = await db.update(enquiries).set(patch).where(eq(enquiries.id, Number(id))).returning();
  return NextResponse.json({ enquiry: row });
}
export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!await getAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await ctx.params;
  await db.delete(enquiries).where(eq(enquiries.id, Number(id)));
  return NextResponse.json({ ok: true });
}
