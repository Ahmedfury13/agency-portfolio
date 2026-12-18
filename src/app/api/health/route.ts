import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

function sanitizeErrorMessage(message: string) {
  const databaseUrl = process.env.DATABASE_URL;

  return message
    .replaceAll(databaseUrl ?? "\0", "[REDACTED_DATABASE_URL]")
    .replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, "[REDACTED_DATABASE_URL]")
    .replace(/\b(password|passwd|pwd)\s*[=:]\s*[^,\s;]+/gi, "$1=[REDACTED]");
}

export async function GET() {
  try {
    const { db } = await import("@/db");
    await db.execute(sql`select 1`);
    return Response.json({ ok: true });
  } catch (error) {
    const cause = error instanceof Error ? error : new Error(String(error));
    const code =
      typeof error === "object" && error !== null && "code" in error &&
      typeof error.code === "string"
        ? error.code
        : undefined;

    console.error("[health] Database check failed", {
      name: cause.name,
      code,
      message: sanitizeErrorMessage(cause.message),
    });
    return Response.json({ ok: false }, { status: 500 });
  }
}
