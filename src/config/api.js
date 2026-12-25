// Central API configuration: the only place that knows where the backend is.
// Set VITE_API_URL in .env (local) or in the Render dashboard (production).
const DEFAULT_URL = import.meta.env.DEV ? "http://localhost:5000" : "";

export const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_URL)
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

// Every request sends the session cookie (credentials: "include")
export async function apiRequest(path, { method = "GET", body } = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new ApiError("Could not connect to the server. Please try again.", 0);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      data?.message || `Request failed (${response.status})`,
      response.status
    );
  }

  if (data === null) {
    throw new ApiError("Unexpected server response. Check VITE_API_URL.", response.status);
  }

  return data;
}
