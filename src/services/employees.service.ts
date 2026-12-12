import type { Employee } from "@/types";
import type { CrudService } from "@/services/base-service";

export const employeeService: CrudService<Employee> = {
  async list() { return []; },
  async get(id) { throw new Error(`Employee ${id} was not found`); },
  async create(input) { return input as Employee; },
  async update(_id, input) { return input as Employee; },
  async remove() { return; },
};
