import Stripe from "stripe";

const apiKey = process.env.STRIPE_SECRET_KEY || "sk_test_mock_key_for_build_purposes";

export const stripe = new Stripe(apiKey, {
  apiVersion: "2026-05-27.dahlia" as any,
  typescript: true,
});
