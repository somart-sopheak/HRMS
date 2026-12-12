import { z } from "zod";

const employeeFields = {
  employeeCode: z.string().trim().max(32).regex(/^EMP-[0-9]{3,}$/, "Use a code like EMP-001."),
  fullName: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(254),
  department: z.string().trim().min(1).max(120),
  position: z.string().trim().min(1).max(120),
  hireDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
  }, "Use a valid date in YYYY-MM-DD format."),
};

const createEmployeeSchema = z.object(employeeFields).strict();
const updateEmployeeSchema = z.object({
  employeeCode: employeeFields.employeeCode.optional(),
  fullName: employeeFields.fullName.optional(),
  email: employeeFields.email.optional(),
  department: employeeFields.department.optional(),
  position: employeeFields.position.optional(),
  hireDate: employeeFields.hireDate.optional(),
}).strict().refine((value) => Object.keys(value).length > 0, "Provide at least one field to update.");

export { createEmployeeSchema, updateEmployeeSchema };
