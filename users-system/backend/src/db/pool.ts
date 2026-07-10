import pg from "pg";
import { env } from "../config/env.js";

const { Pool } = pg;

function needsSsl(connectionString: string): boolean {
  if (process.env.DATABASE_SSL === "true") return true;
  if (process.env.DATABASE_SSL === "false") return false;
  // Hosted Postgres (Neon, Supabase, etc.) usually requires SSL
  return !/localhost|127\.0\.0\.1/.test(connectionString);
}

export const pool = new Pool({
  connectionString: env.databaseUrl,
  ssl: needsSsl(env.databaseUrl) ? { rejectUnauthorized: false } : undefined,
});

export async function query<T extends pg.QueryResultRow = pg.QueryResultRow>(
  text: string,
  params?: unknown[],
) {
  return pool.query<T>(text, params);
}
