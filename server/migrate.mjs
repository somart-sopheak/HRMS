import { config } from "dotenv";
import { readFile } from "node:fs/promises";
import pg from "pg";
import { requireLocalDatabaseUrl } from "./config.mjs";

config({ path: ".env.local" });
const { Pool } = pg;

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL to a local PostgreSQL database.");

  const pool = new Pool({ connectionString: requireLocalDatabaseUrl(process.env.DATABASE_URL) });
  try {
    const migration = await readFile(new URL("./migrations/001_create_employees.sql", import.meta.url), "utf8");
    await pool.query(migration);
    console.log("Applied 001_create_employees.sql.");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error("Employee migration failed.", error.message);
  process.exitCode = 1;
});
