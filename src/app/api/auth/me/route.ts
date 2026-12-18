import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth";
export const dynamic = "force-dynamic";
export async function GET() {
  const u = await getAdmin();
  if (!u) return NextResponse.json({ user: null }, { status: 401 });
  return NextResponse.json({ user: { id: u.id, email: u.email, role: u.role } });
}
