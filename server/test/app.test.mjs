import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createApp } from "../app.mjs";

const created = {
  id: "04bd74aa-a93d-47be-b87d-f534e9d81ca1",
  employeeCode: "EMP-101",
  fullName: "Test Employee",
  email: "test.employee@example.com",
  department: "Engineering",
  position: "Engineer",
  hireDate: "2024-04-03",
  status: "Active",
};

const calls = [];
const repository = {
  async list() { calls.push(["list"]); return [created]; },
  async getById(id) { calls.push(["getById", id]); return id === created.id ? created : null; },
  async create(employee) { calls.push(["create", employee]); return { ...created, ...employee }; },
  async update(id, changes) { calls.push(["update", id, changes]); return id === created.id ? { ...created, ...changes } : null; },
};

const server = createApp({ repository });
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.closeAllConnections();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test("health endpoint returns a non-cached liveness response", async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("lists employees and does not enable cross-origin access", async () => {
  const response = await fetch(`${baseUrl}/api/employees`);
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).data, [created]);
  assert.equal(response.headers.get("access-control-allow-origin"), null);
});

test("creates an employee with a default active status", async () => {
  const { status, body } = await jsonRequest("/api/employees", "POST", {
    employeeCode: "EMP-101",
    fullName: "Test Employee",
    email: "test.employee@example.com",
    department: "Engineering",
    position: "Engineer",
    hireDate: "2024-04-03",
  });
  assert.equal(status, 201);
  assert.equal(body.data.status, "Active");
  assert.equal(calls.at(-1)[0], "create");
});

test("rejects invalid email, impossible hire date and unknown fields", async () => {
  const { status, body } = await jsonRequest("/api/employees", "POST", {
    employeeCode: "EMP-102",
    fullName: "Test Employee",
    email: "not-an-email",
    department: "Engineering",
    position: "Engineer",
    hireDate: "2025-02-30",
    salary: 100,
  });
  assert.equal(status, 400);
  assert.equal(body.error, "validation_failed");
  assert.ok(body.details.length >= 3);
  assert.equal(calls.at(-1)[0], "create");
});

test("rejects empty patches and invalid employee identifiers", async () => {
  const emptyPatch = await jsonRequest(`/api/employees/${created.id}`, "PATCH", {});
  assert.equal(emptyPatch.status, 400);
  assert.equal(emptyPatch.body.error, "validation_failed");

  const invalidId = await fetch(`${baseUrl}/api/employees/not-a-uuid`);
  assert.equal(invalidId.status, 400);
  assert.equal((await invalidId.json()).error, "invalid_employee_id");
});

test("reads, updates and reports a missing employee", async () => {
  const read = await fetch(`${baseUrl}/api/employees/${created.id}`);
  assert.equal(read.status, 200);
  assert.deepEqual((await read.json()).data, created);

  const updated = await jsonRequest(`/api/employees/${created.id}`, "PATCH", { department: "People" });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.department, "People");

  const leaveStatus = await jsonRequest(`/api/employees/${created.id}`, "PATCH", { status: "On Leave" });
  assert.equal(leaveStatus.status, 400);
  assert.equal(leaveStatus.body.error, "validation_failed");

  const missing = await fetch(`${baseUrl}/api/employees/74bd74aa-a93d-47be-b87d-f534e9d81ca1`);
  assert.equal(missing.status, 404);
  assert.equal((await missing.json()).error, "employee_not_found");
});

test("requires JSON, rejects malformed bodies and rejects unsupported methods", async () => {
  const wrongType = await fetch(`${baseUrl}/api/employees`, { method: "POST", body: "{}" });
  assert.equal(wrongType.status, 415);

  const malformed = await fetch(`${baseUrl}/api/employees`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  });
  assert.equal(malformed.status, 400);
  assert.equal((await malformed.json()).error, "invalid_json");

  const unsupported = await fetch(`${baseUrl}/api/employees`, { method: "DELETE" });
  assert.equal(unsupported.status, 405);
});

async function jsonRequest(path, method, body) {
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
}
