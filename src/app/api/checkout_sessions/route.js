import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { stripe } from "@/app/lib/stripe";
import { getUserSession } from "@/app/lib/server";
import { db } from "@/app/lib/auth";

export async function POST() {
  const userSession = await getUserSession();
  if (!userSession?.user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const user = await db
      .collection("user")
      .findOne({ _id: new ObjectId(userSession.user.id) })
      .catch(() => null);
    if (user?.subscriptionPlan === "premium")
      return NextResponse.json(
        { error: "You are already Premium" },
        { status: 400 },
      );
    const origin =
      (await headers()).get("origin") ||
      process.env.BETTER_AUTH_URL ||
      "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price:
            process.env.STRIPE_PRICE_ID || "price_1UmEbC2OqoijypTXMLY5eWPq",
          quantity: 1,
        },
      ],
      mode: "payment",
      customer_email: userSession.user.email,
      client_reference_id: userSession.user.id,
      metadata: { userId: userSession.user.id, email: userSession.user.email },
      success_url: `${origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment-cancel`,
      integration_identifier: "pizzahub001",
    });
    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 },
    );
  }
}
