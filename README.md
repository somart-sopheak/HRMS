# PeopleHub HRMS

A frontend-first Human Resource Management System built with Next.js, React, TypeScript, Tailwind CSS, Lucide icons, Recharts, and reusable shadcn-style components.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Routes

- `/dashboard`
- `/employees`
- `/departments`
- `/positions`
- `/attendance`
- `/shifts`
- `/leave`
- `/payroll`
- `/recruitment`
- `/performance`
- `/training`
- `/documents`
- `/reports`
- `/notifications`
- `/users`
- `/settings`
- `/login`
- `/forgot-password`
- `/reset-password`

## Quality checks

```bash
pnpm lint
pnpm build
```

## Local employee API

The development API is a separate Node.js process bound only to `127.0.0.1:4001`. It has no authentication and sends no CORS headers. Keep it local and use synthetic development records only; do not connect it to the frontend or real employee data until the company identity provider and access roles are confirmed.

Copy `.env.example` to `.env.local`, then privately set `DATABASE_URL` to a local PostgreSQL database. `.env.local` is ignored by Git.

```bash
pnpm api:migrate
pnpm api:dev
pnpm api:test
```

The API currently supports `GET /health`, `GET /api/employees`, `GET /api/employees/:id`, `POST /api/employees`, and `PATCH /api/employees/:id`. Requests are validated; new records default to `Active`. Employee fields mirror the current table: employee code, full name, email, department, position, hire date, and status. Department/position are plain text for this initial slice. Status changes, termination/deactivation, approval flows, authentication, and frontend wiring are excluded until access decisions are confirmed.
