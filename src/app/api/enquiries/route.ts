import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { desc } from "drizzle-orm";
import { getAdmin } from "@/lib/auth";
import { logDatabaseError } from "@/db/errors";
export const dynamic = "force-dynamic";
export async function POST(req: Request) {
  try {
    const b = await req.json();
    if (!b.doctorName?.trim() || !b.clinicName?.trim() || !b.phone?.trim() || !b.location?.trim() || !b.requirement) {
      return NextResponse.json({ error: "Please fill Doctor Name, Clinic Name, Mobile Number, Location and Requirement." }, { status: 400 });
    }
    if (!/^[+\d][\d\s-]{7,15}$/.test(b.phone.trim())) return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 400 });
    if (b.email && !/^\S+@\S+\.\S+$/.test(b.email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    const [row] = await db.insert(enquiries).values({ doctorName: b.doctorName.trim(), clinicName: b.clinicName.trim(), phone: b.phone.trim(), email: (b.email||"").trim(), location: b.location.trim(), requirement: b.requirement, additionalMessage: (b.additionalMessage||"").trim(), status: "New", adminNotes: "" }).returning();
    return NextResponse.json({ ok: true, enquiry: row });
  } catch (e) {
    logDatabaseError("Enquiry submission failed", e);
    return NextResponse.json({ error: "Could not save enquiry. Please try again or WhatsApp us directly." }, { status: 500 });
  }
}
export async function GET() {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt));
  return NextResponse.json({ enquiries: rows });
}
