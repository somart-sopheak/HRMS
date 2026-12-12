import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

test("employee migration defines the UI-derived fields and database constraints", async () => {
  const sql = await readFile(new URL("../migrations/001_create_employees.sql", import.meta.url), "utf8");
  assert.match(sql, /CREATE TABLE IF NOT EXISTS employees/);
  assert.match(sql, /employee_code VARCHAR\(32\) NOT NULL UNIQUE/);
  assert.match(sql, /email VARCHAR\(254\) NOT NULL UNIQUE/);
  assert.match(sql, /hire_date DATE NOT NULL/);
  assert.match(sql, /CHECK \(status IN \('Active', 'On Leave'\)\)/);
  assert.match(sql, /updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW\(\)/);
});
