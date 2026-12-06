// Access tokens stay in memory. Nothing is stored in localStorage.
let accessToken = null;
let refreshPromise = null;

async function readResponse(res) {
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

async function refreshAccess() {
  // Parallel requests share one refresh, because each refresh token is single-use.
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const res = await fetch("/api/auth/refresh", { method: "POST" });
        const data = await readResponse(res);
        accessToken = data.token;
      } catch (err) {
        accessToken = null;
        throw err;
      } finally {
        refreshPromise = null;
      }
    })();
  }
  await refreshPromise;
}

export async function api(path, { method = "GET", body } = {}) {
  function request() {
    const headers = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    return fetch(path, {
      method, headers,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  }
  const tokenUsed = accessToken;
  let res = await request();
  const noRefresh = ["/api/auth/login", "/api/auth/register", "/api/auth/logout", "/api/auth/refresh"];
  if (res.status === 401 && !noRefresh.includes(path)) {
    if (accessToken === tokenUsed || !accessToken) await refreshAccess();
    else if (refreshPromise) await refreshPromise;
    res = await request(); // Retry only once.
  }
  const data = await readResponse(res);
  if (path === "/api/auth/login") accessToken = data.token;
  if (path === "/api/auth/logout") accessToken = null;
  return data;
}

export async function restoreSession() {
  await refreshAccess();
  return api("/api/auth/me");
}
