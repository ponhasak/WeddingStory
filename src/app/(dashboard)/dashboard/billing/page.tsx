"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, Sparkles, Receipt } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

export default function BillingPage() {
  const { profile } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const [invoiceHistory, setInvoiceHistory] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const fetchBillingHistory = async () => {
      if (!profile) return;
      const { data } = await supabase
        .from("payments")
        .select("id, amount, currency, status, created_at, description")
        .eq("user_id", profile.id)
        .order("created_at", { ascending: false });

      if (data) {
        setInvoiceHistory(data);
      }
    };

    fetchBillingHistory();
  }, [profile, supabase]);

  const handleSubscription = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId:
            billingPeriod === "monthly"
              ? process.env.NEXT_PUBLIC_STRIPE_PREMIUM_MONTHLY_PRICE_ID || "price_monthly_id"
              : process.env.NEXT_PUBLIC_STRIPE_PREMIUM_YEARLY_PRICE_ID || "price_yearly_id",
        }),
      });

      const result = await response.json();
      if (result.url) {
        window.location.href = result.url;
      } else {
        toast.error(result.error || "Failed to initialize checkout.");
      }
    } catch {
      toast.error("An error occurred during payment setup.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePortal = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();
      if (result.url) {
        window.location.href = result.url;
      } else {
        toast.error(result.error || "Failed to open customer portal.");
      }
    } catch {
      toast.error("Failed to load customer settings portal.");
    } finally {
      setIsLoading(false);
    }
  };

  const isPremium = profile?.plan === "premium";

  return (
    <div className="space-y-8 animate-fade-in select-none">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-playfair">
          Billing & Subscription
        </h1>
        <p className="text-muted-foreground text-sm font-light mt-1">
          Review subscription plans, invoices, and adjust premium account assets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Status & Options Card */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="bg-card border border-border shadow-sm p-6 overflow-hidden relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-semibold uppercase">Current subscription</p>
                <div className="flex items-center space-x-2 pt-1">
                  <h3 className="text-2xl font-bold font-playfair capitalize">
                    {profile?.plan || "Free"} Plan
                  </h3>
                  <Badge variant="outline" className={isPremium ? "border-amber-600 text-amber-700 bg-amber-50" : "text-muted-foreground"}>
                    {isPremium ? "Active" : "Free Tier"}
                  </Badge>
                </div>
              </div>

              {isPremium ? (
                <Button
                  onClick={handlePortal}
                  disabled={isLoading}
                  className="bg-zinc-900 hover:bg-zinc-800 text-white font-semibold rounded-lg"
                >
                  <CreditCard className="mr-2 h-4 w-4" /> Manage Subscription
                </Button>
              ) : (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center space-x-2 bg-muted p-1 rounded-full border border-border/60">
                    <button
                      onClick={() => setBillingPeriod("monthly")}
                      className={`px-3 py-1 text-[10px] font-bold rounded-full ${
                        billingPeriod === "monthly" ? "bg-background text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      onClick={() => setBillingPeriod("yearly")}
                      className={`px-3 py-1 text-[10px] font-bold rounded-full ${
                        billingPeriod === "yearly" ? "bg-background text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      Yearly
                    </button>
                  </div>
                  <Button
                    onClick={handleSubscription}
                    disabled={isLoading}
                    className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold rounded-lg shadow-sm"
                  >
                    <Sparkles className="mr-2 h-4 w-4" /> Upgrade to Premium
                  </Button>
                </div>
              )}
            </div>
          </Card>

          {/* Plan Comparison Widget */}
          {!isPremium && (
            <Card className="bg-card border border-border shadow-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-lg font-bold">Why Go Premium?</CardTitle>
                <CardDescription className="text-xs font-light">Get absolute design control for your perfect day.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-light">
                {[
                  "Unlimited websites layout designs",
                  "Khmer ABA, ACLEDA, Wing QR envelopes",
                  "Background music MP3 stream loading",
                  "Dynamic countdown clock widgets",
                  "Custom domain names (sophany-wedding.com)",
                  "Advanced visitor traffic analytics",
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-2.5">
                    <Check className="h-4 w-4 text-amber-600 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Billing / Invoice History */}
        <Card className="lg:col-span-5 bg-card border border-border shadow-sm flex flex-col justify-between h-full">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Receipt className="h-5 w-5 text-amber-600" />
              <CardTitle className="font-playfair text-lg font-bold">Billing History</CardTitle>
            </div>
            <CardDescription className="text-xs font-light">Recent invoices and processed payments</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {invoiceHistory.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground font-light">
                No billing history available yet.
              </div>
            ) : (
              <div className="divide-y divide-border text-xs font-light">
                {invoiceHistory.map((inv) => (
                  <div key={inv.id} className="py-3 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-foreground capitalize">{inv.description || "Premium Plan"}</h4>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {new Date(inv.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">
                        {(inv.amount / 100).toFixed(2)} {inv.currency.toUpperCase()}
                      </p>
                      <Badge variant="outline" className="text-[9px] font-bold mt-0.5 border-emerald-500 text-emerald-700 bg-emerald-50">
                        {inv.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
