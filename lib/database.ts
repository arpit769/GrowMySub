import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { applicationReference, type Application } from "./application";

type Value = string | number | boolean;
type Writer = (statement: string, values: Value[]) => Promise<unknown>;

async function openLocalStore(): Promise<Writer> {
  const { PGlite } = await import("@electric-sql/pglite");
  const directory = path.join(process.cwd(), ".data");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const db = new PGlite(path.join(directory, "postgres"));
  await db.exec(await readFile(path.join(process.cwd(), "lib/schema.sql"), "utf8"));
  return (sql, params) => db.query(sql, params);
}

async function openPostgres(): Promise<Writer> {
  if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL for postgres mode.");
  const { Pool } = await import("pg");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 4, connectionTimeoutMillis: 5000, query_timeout: 10000 });
  pool.on("error", () => console.error("GrowMySub database connection lost."));
  return (sql, params) => pool.query(sql, params);
}

// Reuse one embedded instance or connection pool across dev hot reloads.
const state = globalThis as typeof globalThis & {
  gmsStores?: Partial<Record<"local" | "postgres", Promise<Writer>>>;
};

export async function saveApplication(mode: "local" | "postgres", data: Application) {
  const stores = state.gmsStores ??= {};
  const db = await (stores[mode] ??= (mode === "local" ? openLocalStore() : openPostgres())
    .catch(error => { delete stores[mode]; throw error; }));
  return insertApplication(db, data);
}

export async function insertApplication(write: Writer, data: Application) {
  const {requestId, plan, subreddit, members, visitors, goals, moderation, name, email, channel, contact, modConfirmed} = data;
  // A network retry may arrive after a successful insert. Keep the first record intact.
  await write(
    `INSERT INTO applications
      (request_id, plan_id, subreddit, members, weekly_visitors, goals, moderation,
       full_name, email, contact_channel, contact_info, mod_confirmed)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      ON CONFLICT (request_id) DO NOTHING`,
    [requestId, plan, subreddit, members, visitors, goals, moderation, name, email, channel, contact, modConfirmed]
  );
  return applicationReference(requestId);
}
