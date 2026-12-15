import { SERVER_URL, setAuthIndicator } from "./auth-client";

let cachedToken = null;
let tokenAt = 0;

export async function getJwt(force = false) {
  if (!force && cachedToken && Date.now() - tokenAt < 4 * 60 * 1000) return cachedToken;
  try {
    const r = await fetch(`${SERVER_URL}/api/auth/token`, { credentials: "include" });
    if (!r.ok) return null;
    const data = await r.json();
    cachedToken = data.token || null;
    tokenAt = Date.now();
    if (cachedToken) setAuthIndicator(true);
    return cachedToken;
  } catch { return null; }
}

export function clearJwt() { cachedToken = null; setAuthIndicator(false); }

export async function api(path, options = {}) {
  const token = await getJwt();
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  let res = await fetch(`${SERVER_URL}${path}`, { ...options, headers, credentials: "include" });
  if (res.status === 401 && token) { // stale token — refresh once
    const fresh = await getJwt(true);
    if (fresh) {
      headers.Authorization = `Bearer ${fresh}`;
      res = await fetch(`${SERVER_URL}${path}`, { ...options, headers, credentials: "include" });
    }
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

export async function uploadImage(file) {
  const token = await getJwt();
  const form = new FormData();
  form.append("image", file);
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await fetch(`${SERVER_URL}/api/upload/image`, { method: "POST", body: form, headers, credentials: "include" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Image upload failed");
  return data.url;
}

export const fmtDate = (d) => d ? new Date(d).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "—";
export const money = (n) => `$${Number(n || 0).toFixed(2)}`;
