CREATE TABLE IF NOT EXISTS employees (
  id UUID PRIMARY KEY,
  employee_code VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  department VARCHAR(120) NOT NULL,
  position VARCHAR(120) NOT NULL,
  hire_date DATE NOT NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'On Leave')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
