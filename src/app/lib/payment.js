import { getTokenFromClient } from "./getTokenFromClient";

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

// Sends session_id to the Express backend, which re-retrieves the Checkout
// Session from Stripe and activates Premium only if it is truly paid.
export const checkoutVerify = async (sessionId) => {
  const token = await getTokenFromClient();
  const response = await fetch(`${BASE_URL}/api/payments/checkout-verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ sessionId }),
  });
  return response.json();
};
