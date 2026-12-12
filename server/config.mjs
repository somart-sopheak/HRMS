const LOCAL_DATABASE_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

function requireLocalDatabaseUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("DATABASE_URL must be a PostgreSQL URL on this computer.");
  }

  if (!new Set(["postgres:", "postgresql:"]).has(url.protocol)
    || !LOCAL_DATABASE_HOSTS.has(url.hostname)
    || url.search) {
    throw new Error("The HRMS development API only accepts a local PostgreSQL database.");
  }

  return value;
}

export { requireLocalDatabaseUrl };
