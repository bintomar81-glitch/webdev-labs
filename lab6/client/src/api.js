export async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(path, {
    method,
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(data?.error?.message ?? `Server answered ${res.status}.`);
    error.status = res.status;
    error.details = data?.error?.details;
    throw error;
  }
  if (data === null) throw new Error("Invalid server response.");
  return data;
}
