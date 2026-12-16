import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";

// One shared MongoClient for auth + dashboard server helpers (never closed per request).
// Cached on globalThis so duplicate module instances (proxy + route chunks on
// serverless) reuse the same client instead of creating zombies.
const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/pizzahub";
if (!globalThis.__pizzahubMongoClient) {
  globalThis.__pizzahubMongoClient = new MongoClient(uri, { maxPoolSize: 10 });
}
export const client = globalThis.__pizzahubMongoClient;
export const db = client.db(process.env.MONGODB_DB || "pizzahub");

// Serverless instances freeze/thaw between requests and sockets drop
// (MongoTopologyClosedError). Reconnect lazily before handling auth requests.
export async function ensureMongoConnected() {
  try {
    await db.admin().ping();
  } catch {
    await client.connect().catch(() => {});
  }
}

export const auth = betterAuth({
  appName: "PizzaHub",
  secret: process.env.BETTER_AUTH_SECRET || "dev-only-change-me-secret-32chars-min",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      mapProfileToUser: () => ({ role: "customer" }),
    },
  },
  plugins: [jwt()],
  // NOTE: no cookieCache — role/subscription changes in MongoDB must take
  // effect immediately (cached cookie role caused dashboard redirect loops).
  user: {
    additionalFields: {
      role: {
        type: ["customer", "vendor", "admin"],
        required: true,
        defaultValue: "customer",
        input: true, // signup may pick customer/vendor only (admin blocked by hook below)
      },
      subscriptionPlan: {
        type: ["free", "premium"],
        required: false,
        defaultValue: "free",
        input: false, // security: clients can never set their own plan
      },
      isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
      businessName: { type: "string", required: false, input: true },
      subscriptionExpiresAt: { type: "date", required: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (user.role === "admin") throw new Error("Admin role cannot be self-registered");
          if (!["customer", "vendor"].includes(user.role)) user.role = "customer";
          return { data: user };
        },
      },
    },
  },
});
