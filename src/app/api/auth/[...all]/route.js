import { auth, ensureMongoConnected } from "@/app/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const { POST: postHandler, GET: getHandler } = toNextJsHandler(auth);

export async function POST(req) {
  await ensureMongoConnected();
  return postHandler(req);
}
export async function GET(req) {
  await ensureMongoConnected();
  return getHandler(req);
}
