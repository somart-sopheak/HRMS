import { createServer } from "node:http";
import { ZodError } from "zod";
import { EmployeeRepositoryError } from "./employee-repository.mjs";
import { createEmployeeSchema, updateEmployeeSchema } from "./employee-schema.mjs";

const EMPLOYEE_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_BODY_BYTES = 16 * 1024;

class HttpError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

function sendJson(response, status, value) {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  response.end(JSON.stringify(value));
}

async function readJson(request) {
  if (!request.headers["content-type"]?.toLowerCase().startsWith("application/json")) {
    throw new HttpError(415, "unsupported_media_type");
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, "payload_too_large");
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "invalid_json");
  }
}

function validationDetails(error) {
  return error.issues.map(({ path, message }) => ({ field: path.join("."), message }));
}

function createApp({ repository }) {
  if (!repository) throw new Error("An employee repository is required.");

  return createServer(async (request, response) => {
    try {
      const { pathname } = new URL(request.url, "http://127.0.0.1");
      const segments = pathname.split("/").filter(Boolean);

      if (request.method === "GET" && pathname === "/health") {
        return sendJson(response, 200, { status: "ok" });
      }

      if (segments[0] !== "api" || segments[1] !== "employees" || segments.length > 3) {
        return sendJson(response, 404, { error: "not_found" });
      }

      if (segments.length === 2 && request.method === "GET") {
        return sendJson(response, 200, { data: await repository.list() });
      }

      if (segments.length === 2 && request.method === "POST") {
        const employee = createEmployeeSchema.parse(await readJson(request));
        return sendJson(response, 201, { data: await repository.create(employee) });
      }

      if (segments.length === 3 && !EMPLOYEE_ID.test(segments[2])) {
        return sendJson(response, 400, { error: "invalid_employee_id" });
      }

      if (segments.length === 3 && request.method === "GET") {
        const employee = await repository.getById(segments[2]);
        return employee
          ? sendJson(response, 200, { data: employee })
          : sendJson(response, 404, { error: "employee_not_found" });
      }

      if (segments.length === 3 && request.method === "PATCH") {
        const changes = updateEmployeeSchema.parse(await readJson(request));
        const employee = await repository.update(segments[2], changes);
        if (employee) return sendJson(response, 200, { data: employee });
        return sendJson(response, 404, { error: "employee_not_found" });
      }

      return sendJson(response, 405, { error: "method_not_allowed" });
    } catch (error) {
      if (error instanceof ZodError) {
        return sendJson(response, 400, { error: "validation_failed", details: validationDetails(error) });
      }
      if (error instanceof EmployeeRepositoryError && error.code === "conflict") {
        return sendJson(response, 409, { error: "employee_code_or_email_already_exists" });
      }
      if (error instanceof HttpError) return sendJson(response, error.status, { error: error.code });
      console.error("Employee API request failed.", error);
      return sendJson(response, 500, { error: "internal_server_error" });
    }
  });
}

export { createApp };
