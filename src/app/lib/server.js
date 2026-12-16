import { headers } from "next/headers";
import { auth, ensureMongoConnected } from "./auth";

export const getUserSession = async () => {
  "use server";
  await ensureMongoConnected();
  const session = await auth.api.getSession({ headers: await headers() });
  return session;
};
