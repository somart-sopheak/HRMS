import { config } from "dotenv";
import pg from "pg";
import { createApp } from "./app.mjs";
import { requireLocalDatabaseUrl } from "./config.mjs";
import { PgEmployeeRepository } from "./employee-repository.mjs";

config({ path: ".env.local" });
const { Pool } = pg;

const HOST = "127.0.0.1";
const PORT = 4001;

if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL to a local PostgreSQL database before starting the API.");
  process.exitCode = 1;
} else {
  const pool = new Pool({ connectionString: requireLocalDatabaseUrl(process.env.DATABASE_URL) });
  const server = createApp({ repository: new PgEmployeeRepository(pool) });

  server.listen(PORT, HOST, () => {
    console.log(`HRMS employee API listening on http://${HOST}:${PORT}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
