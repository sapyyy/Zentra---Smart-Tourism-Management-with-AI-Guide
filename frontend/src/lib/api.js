export const API_BASE = import.meta.env.VITE_API_BASE || "/api";

export async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      credentials: "include",
      headers: isFormData ? undefined : { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error(
      `Could not reach the backend at ${API_BASE}. Make sure the backend is running and the Vite proxy/API base URL is correct.`,
    );
  }

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || payload.error || "Request failed");
  }

  return payload;
}

export function createQuery(params) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value),
  );
  const query = new URLSearchParams(cleanParams).toString();
  return query ? `?${query}` : "";
}
