import assert from "node:assert/strict";
import { test } from "node:test";
import { requireLocalDatabaseUrl } from "../config.mjs";

test("accepts a PostgreSQL URL on loopback only", () => {
  assert.equal(requireLocalDatabaseUrl("postgres://user:pass@127.0.0.1:5432/peoplehub_dev"),
    "postgres://user:pass@127.0.0.1:5432/peoplehub_dev");
  assert.throws(() => requireLocalDatabaseUrl("postgres://user:pass@db.example.com/peoplehub"), /only accepts a local PostgreSQL database/);
  assert.throws(() => requireLocalDatabaseUrl("postgres://user:pass@localhost/peoplehub?host=db.example.com"), /only accepts a local PostgreSQL database/);
  assert.throws(() => requireLocalDatabaseUrl("https://localhost/peoplehub"), /only accepts a local PostgreSQL database/);
  assert.throws(() => requireLocalDatabaseUrl("not-a-url"), /must be a PostgreSQL URL/);
});
