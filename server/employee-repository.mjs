import { randomUUID } from "node:crypto";

const EMPLOYEE_COLUMNS = `
  id,
  employee_code AS "employeeCode",
  full_name AS "fullName",
  email,
  department,
  position,
  hire_date::text AS "hireDate",
  status,
  created_at AS "createdAt",
  updated_at AS "updatedAt"
`;

class EmployeeRepositoryError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

class PgEmployeeRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async list() {
    const result = await this.pool.query(`SELECT ${EMPLOYEE_COLUMNS} FROM employees ORDER BY employee_code`);
    return result.rows;
  }

  async getById(id) {
    const result = await this.pool.query(`SELECT ${EMPLOYEE_COLUMNS} FROM employees WHERE id = $1`, [id]);
    return result.rows[0] ?? null;
  }

  async create(employee) {
    const id = randomUUID();
    try {
      const result = await this.pool.query(
        `INSERT INTO employees (id, employee_code, full_name, email, department, position, hire_date, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING ${EMPLOYEE_COLUMNS}`,
        [id, employee.employeeCode, employee.fullName, employee.email, employee.department,
          employee.position, employee.hireDate, "Active"],
      );
      return result.rows[0];
    } catch (error) {
      if (error.code === "23505") throw new EmployeeRepositoryError("conflict");
      throw error;
    }
  }

  async update(id, changes) {
    const columns = {
      employeeCode: "employee_code",
      fullName: "full_name",
      email: "email",
      department: "department",
      position: "position",
      hireDate: "hire_date",
    };
    const entries = Object.entries(changes);
    const assignments = entries.map(([field], index) => `${columns[field]} = $${index + 2}`);
    assignments.push("updated_at = NOW()");
    const values = [id, ...entries.map(([, value]) => value)];

    try {
      const result = await this.pool.query(
        `UPDATE employees SET ${assignments.join(", ")} WHERE id = $1 RETURNING ${EMPLOYEE_COLUMNS}`,
        values,
      );
      return result.rows[0] ?? null;
    } catch (error) {
      if (error.code === "23505") throw new EmployeeRepositoryError("conflict");
      throw error;
    }
  }
}

export { EmployeeRepositoryError, PgEmployeeRepository };
