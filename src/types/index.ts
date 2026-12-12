export type EmploymentStatus = "Active" | "On Leave" | "Inactive";

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  positionId: string;
  hireDate: string;
  status: EmploymentStatus;
}
