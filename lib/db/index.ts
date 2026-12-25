import { Pool } from "pg";

const globalForDb = globalThis as unknown as { pool?: Pool };

export function db(): Pool {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  globalForDb.pool ??= new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 10000 });
  return globalForDb.pool;
}
