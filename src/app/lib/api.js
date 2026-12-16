import { SERVER_URL, setAuthIndicator } from "./auth-client";
import { getTokenFromClient } from "./getTokenFromClient";

let cachedToken = null;
let tokenAt = 0;

export async function getJwt(force = false) {
  if (!force && cachedToken && Date.now() - tokenAt < 4 * 60 * 1000) return cachedToken;
  try {
    cachedToken = await getTokenFromClient();
    tokenAt = Date.now();
    if (cachedToken) setAuthIndicator(true);
    return cachedToken;
  } catch { return null; }
}

export function clearJwt() { cachedToken = null; setAuthIndicator(false); }

export async function api(path, options = {}) {
  const { public: isPublic, ...fetchOptions } = options;
  const token = isPublic ? null : await getJwt();
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  let res = await fetch(`${SERVER_URL}${path}`, { ...fetchOptions, headers, credentials: "include" });
  if (res.status === 401 && token) { // stale token — refresh once
    const fresh = await getJwt(true);
    if (fresh) {
      headers.Authorization = `Bearer ${fresh}`;
      res = await fetch(`${SERVER_URL}${path}`, { ...fetchOptions, headers, credentials: "include" });
    }
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

// Resize/compress large phone photos in the browser before uploading
// (4MB original -> ~200KB), which makes menu uploads dramatically faster.
async function prepareImage(file) {
  if (!file?.type?.startsWith("image/") || file.type.includes("svg")) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const max = 1200;
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    if (scale >= 1 && file.size < 600 * 1024) { bitmap.close?.(); return file; }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    return await new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob ? new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }) : file), "image/jpeg", 0.82);
    });
  } catch { return file; }
}

export async function uploadImage(file) {
  const token = await getJwt();
  const prepared = await prepareImage(file);
  const form = new FormData();
  form.append("image", prepared);
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await fetch(`${SERVER_URL}/api/upload/image`, { method: "POST", body: form, headers, credentials: "include" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Image upload failed");
  return data.url;
}

export const fmtDate = (d) => d ? new Date(d).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "—";
export const money = (n) => `$${Number(n || 0).toFixed(2)}`;
