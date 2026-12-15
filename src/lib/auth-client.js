import { createAuthClient } from "better-auth/react";

export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

export const authClient = createAuthClient({
  baseURL: SERVER_URL,
  fetchOptions: { credentials: "include" },
});
export const { signIn, signUp, signOut, useSession } = authClient;

// Indicator cookie so src/proxy.js (Next 16) can gate protected routes on the
// client domain. This is only a UX gate — real security is server-side JWT/session checks.
export function setAuthIndicator(on) {
  if (typeof document === "undefined") return;
  document.cookie = on
    ? "pizzahub-auth=1; path=/; max-age=604800; SameSite=Lax"
    : "pizzahub-auth=; path=/; max-age=0; SameSite=Lax";
}
