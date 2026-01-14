import Stripe from "stripe";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

function getStripe() {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    throw new Error("STRIPE_SECRET_KEY is not set");
  }
  return new Stripe(secret);
}

export async function POST(request) {
  try {
    const stripe = getStripe();
    const origin = new URL(request.url).origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: 2000,
            product_data: {
              name: "euinterreg.org Growth",
              description: "Growth plan billing",
            },
          },
        },
      ],
      success_url: `${origin}/dashboard?checkout=success`,
      cancel_url: `${origin}/pricing?checkout=cancel`,
    });

    await prisma.payment.upsert({
      where: { stripeSessionId: session.id },
      update: {
        amount: typeof session.amount_total === "number" ? session.amount_total : 2000,
        currency: session.currency || "usd",
        status: session.status || "created",
        paymentStatus: session.payment_status || "unpaid",
      },
      create: {
        stripeSessionId: session.id,
        amount: typeof session.amount_total === "number" ? session.amount_total : 2000,
        currency: session.currency || "usd",
        status: session.status || "created",
        paymentStatus: session.payment_status || "unpaid",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (e) {
    return NextResponse.json({ error: "Unable to create checkout session" }, { status: 500 });
  }
}
