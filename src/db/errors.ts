function sanitizeMessage(message: string) {
  const databaseUrl = process.env.DATABASE_URL;

  const withoutDatabaseUrl = databaseUrl
    ? message.replaceAll(databaseUrl, "[REDACTED_DATABASE_URL]")
    : message;

  return withoutDatabaseUrl
    .replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, "[REDACTED_DATABASE_URL]")
    .replace(/\b(password|passwd|pwd)\s*[=:]\s*[^,\s;]+/gi, "$1=[REDACTED]");
}

export function logDatabaseError(context: string, error: unknown) {
  const cause = error instanceof Error ? error : new Error(String(error));
  const code =
    typeof error === "object" && error !== null && "code" in error &&
    typeof error.code === "string"
      ? error.code
      : undefined;

  console.error(`[database] ${context}`, {
    name: cause.name,
    code,
    message: sanitizeMessage(cause.message),
  });
}
