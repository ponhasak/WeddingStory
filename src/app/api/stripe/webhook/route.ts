import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { manageSubscriptionChange, recordPayment } from "@/services/subscription-service";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature") || "";

  let event: any;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error(`Webhook signature verification failed:`, err.message);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  const session = event.data.object;

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const userId = session.metadata?.supabase_user_id;
        const customerId = session.customer;
        const subscriptionId = session.subscription;

        if (userId && subscriptionId) {
          const subscription = (await stripe.subscriptions.retrieve(subscriptionId)) as any;
          await manageSubscriptionChange(
            userId,
            subscription.id,
            customerId as string,
            "premium",
            subscription.status,
            new Date(subscription.current_period_start * 1000).toISOString(),
            new Date(subscription.current_period_end * 1000).toISOString()
          );
        }
        break;
      }

      case "customer.subscription.updated": {
        const customerId = session.customer;
        const subscriptionId = session.id;
        const status = session.status;

        // Retrieve user by customer ID
        const supabase = createAdminClient();
        const { data: profile } = await supabase
          .from("profiles")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .single();

        if (profile) {
          const plan = status === "active" ? "premium" : "free";
          await manageSubscriptionChange(
            profile.id,
            subscriptionId,
            customerId as string,
            plan,
            status,
            new Date(session.current_period_start * 1000).toISOString(),
            new Date(session.current_period_end * 1000).toISOString()
          );
        }
        break;
      }

      case "customer.subscription.deleted": {
        const customerId = session.customer;
        const subscriptionId = session.id;

        const supabase = createAdminClient();
        const { data: profile } = await supabase
          .from("profiles")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .single();

        if (profile) {
          await manageSubscriptionChange(
            profile.id,
            subscriptionId,
            customerId as string,
            "free",
            "inactive",
            new Date(session.current_period_start * 1000).toISOString(),
            new Date(session.current_period_end * 1000).toISOString()
          );
        }
        break;
      }

      case "invoice.payment_succeeded": {
        const customerId = session.customer;
        const subscriptionId = session.subscription;
        const paymentIntentId = session.payment_intent;
        const amount = session.amount_paid;
        const currency = session.currency;

        const supabase = createAdminClient();
        const { data: profile } = await supabase
          .from("profiles")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .single();

        if (profile && paymentIntentId) {
          await recordPayment(
            profile.id,
            subscriptionId,
            paymentIntentId,
            amount,
            currency,
            "succeeded",
            session.description || "Subscription Payment"
          );
        }
        break;
      }
    }
  } catch (err: any) {
    console.error("Webhook processing error:", err.message);
    return new Response("Webhook handler failed.", { status: 500 });
  }

  return NextResponse.json({ received: true });
}
export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";
