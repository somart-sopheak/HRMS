import assert from "node:assert/strict";
import { test } from "node:test";
import { EmployeeRepositoryError, PgEmployeeRepository } from "../employee-repository.mjs";

const employee = {
  employeeCode: "EMP-103",
  fullName: "Synthetic Employee",
  email: "synthetic@example.com",
  department: "Engineering",
  position: "Engineer",
  hireDate: "2024-04-03",
};

test("creates employees with bound values and Active as the default status", async () => {
  let call;
  const repository = new PgEmployeeRepository({
    async query(sql, values) {
      call = { sql, values };
      return { rows: [{ ...employee, id: values[0], status: values[7] }] };
    },
  });

  const result = await repository.create(employee);
  assert.match(call.sql, /INSERT INTO employees/);
  assert.deepEqual(call.values.slice(1), ["EMP-103", "Synthetic Employee", "synthetic@example.com", "Engineering", "Engineer", "2024-04-03", "Active"]);
  assert.equal(result.status, "Active");
});

test("updates only allow-listed columns with parameterized values", async () => {
  let call;
  const repository = new PgEmployeeRepository({
    async query(sql, values) {
      call = { sql, values };
      return { rows: [{ ...employee, department: values[1] }] };
    },
  });

  await repository.update("04bd74aa-a93d-47be-b87d-f534e9d81ca1", { department: "People" });
  assert.match(call.sql, /department = \$2/);
  assert.deepEqual(call.values, ["04bd74aa-a93d-47be-b87d-f534e9d81ca1", "People"]);
  assert.doesNotMatch(call.sql, /People/);
});

test("maps PostgreSQL unique violations to a safe conflict error", async () => {
  const repository = new PgEmployeeRepository({
    async query() { throw Object.assign(new Error("duplicate key"), { code: "23505" }); },
  });

  await assert.rejects(repository.create(employee), (error) => {
    assert.ok(error instanceof EmployeeRepositoryError);
    assert.equal(error.code, "conflict");
    return true;
  });
});
