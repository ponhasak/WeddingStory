import { createAdminClient } from "@/lib/supabase/admin";

export async function manageSubscriptionChange(
  userId: string,
  stripeSubId: string,
  stripeCustId: string,
  plan: "free" | "premium",
  status: string,
  periodStart: string,
  periodEnd: string
) {
  const supabase = createAdminClient();

  // Upsert subscription details
  const { error: subError } = await supabase.from("subscriptions").upsert({
    user_id: userId,
    stripe_subscription_id: stripeSubId,
    stripe_customer_id: stripeCustId,
    plan,
    status: status as any,
    current_period_start: periodStart,
    current_period_end: periodEnd,
    updated_at: new Date().toISOString(),
  });

  if (subError) {
    console.error("Failed to upsert subscription details:", subError.message);
    return false;
  }

  // Update profile subscription status
  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      plan,
      stripe_customer_id: stripeCustId,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (profileError) {
    console.error("Failed to update user profile plan:", profileError.message);
    return false;
  }

  return true;
}

export async function recordPayment(
  userId: string,
  stripeSubId: string | null,
  stripePaymentIntentId: string,
  amount: number,
  currency: string,
  status: string,
  description: string
) {
  const supabase = createAdminClient();

  // Query subscription ID if present
  let subscriptionId: string | null = null;
  if (stripeSubId) {
    const { data: sub } = await supabase
      .from("subscriptions")
      .select("id")
      .eq("stripe_subscription_id", stripeSubId)
      .single();
    if (sub) subscriptionId = sub.id;
  }

  const { error } = await supabase.from("payments").insert({
    user_id: userId,
    subscription_id: subscriptionId,
    stripe_payment_intent_id: stripePaymentIntentId,
    amount,
    currency,
    status,
    description,
  });

  if (error) {
    console.error("Failed to record payment in db:", error.message);
    return false;
  }

  return true;
}
export default manageSubscriptionChange;
