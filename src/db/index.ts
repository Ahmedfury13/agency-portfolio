import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { logDatabaseError } from "./errors";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

const globalForDb = globalThis as typeof globalThis & {
  __dentalWebStudioPostgresPool?: Pool;
};

export const pool =
  globalForDb.__dentalWebStudioPostgresPool ??
  new Pool({
    connectionString: databaseUrl,
    max: 1,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 5_000,
  });

globalForDb.__dentalWebStudioPostgresPool = pool;

pool.on("error", (error) => {
  logDatabaseError("Unexpected idle PostgreSQL client error", error);
});

export const db = drizzle(pool);
