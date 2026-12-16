import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

// Same-origin auth (Next.js route handler) — no baseURL needed
export const authClient = createAuthClient({ plugins: [jwtClient()] });
export const { signIn, signUp, signOut, useSession } = authClient;

// Kept for compatibility with older helpers; proxy.js now checks the real session
export function setAuthIndicator(on) {
  if (typeof document === "undefined") return;
  document.cookie = on
    ? "pizzahub-auth=1; path=/; max-age=604800; SameSite=Lax"
    : "pizzahub-auth=; path=/; max-age=0; SameSite=Lax";
}
