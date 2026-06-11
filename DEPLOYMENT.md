# Deployment & Configuration Guide

Follow these steps to deploy **WeddingStory** to production on Vercel, Supabase, and Stripe.

---

## 1. Supabase Database & Auth Setup

1. Create a new project in the [Supabase Dashboard](https://supabase.com).
2. Go to the **SQL Editor** in your Supabase project:
   - Run the contents of [schema.sql](file:///d:/My%20Project/Next%20Js/WeddingStory/supabase/schema.sql) to create tables, indexes, triggers, and RLS policies.
   - Run the contents of [seed.sql](file:///d:/My%20Project/Next%20Js/WeddingStory/supabase/seed.sql) to populate design templates.
   - Run the contents of [storage.sql](file:///d:/My%20Project/Next%20Js/WeddingStory/supabase/storage.sql) to set up buckets and storage rules.
3. Configure Google OAuth in **Authentication** > **Providers** > **Google** if you wish to support Google Logins. Retrieve your redirect URI and configure it in Google Cloud Console.

---

## 2. Stripe Billing Integration

1. Access your [Stripe Dashboard](https://dashboard.stripe.com).
2. Create two Products (e.g., *Premium Monthly* and *Premium Yearly*):
   - Set monthly prices (e.g., `$15/month`).
   - Set yearly prices (e.g., `$144/year` which equals `$12/month`).
   - Copy the resulting **Price IDs** (`price_...`).
3. Set up a Webhook Endpoint:
   - Configure Vercel API URL: `https://your-domain.com/api/stripe/webhook`.
   - Listen to events:
     - `checkout.session.completed`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`
     - `invoice.payment_succeeded`
   - Copy the Webhook **Signing Secret** (`whsec_...`).

---

## 3. Vercel Deployment

1. Push your repository to GitHub.
2. Import the project in the [Vercel Dashboard](https://vercel.com).
3. Configure the following environment variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe Integration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PREMIUM_MONTHLY_PRICE_ID=price_...
STRIPE_PREMIUM_YEARLY_PRICE_ID=price_...

# App Config
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_APP_NAME=WeddingStory
```

4. Click **Deploy**!
