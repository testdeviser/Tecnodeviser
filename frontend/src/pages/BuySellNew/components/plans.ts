import { formatPrice } from "../../../context/PricingCurrencyContext";
import type { PurchasePlan } from "../../../hooks/useProductPurchase.ts";

// Platforms first, in this order; every other feature follows in the order the plans list it
export const PLATFORMS: Array<[feature: string, label: string, tone: string]> = [
  ["Marketplace Website", "Website", "p-web"],
  ["Android App", "Android App", "p-and"],
  ["iPhone App", "iOS App", "p-ios"],
  ["Admin Dashboard", "Admin Panel", "p-adm"],
];

export const featureRows = (plans: PurchasePlan[]) => {
  const rows = PLATFORMS.map(([feature]) => feature).filter((feature) => plans.some((plan) => plan.features.includes(feature)));
  plans.forEach((plan) =>
    plan.features.forEach((feature) => {
      if (!rows.includes(feature)) rows.push(feature);
    }),
  );
  return rows;
};

export const planMark = (plan: PurchasePlan) => {
  const name = plan.name.toLowerCase();
  if (name === "premium") return { className: "rec", badge: "Recommended" };
  if (name === "super") return { className: "top", badge: "★ Everything included" };
  return null;
};

/** The site's price format, without a trailing ".00" (₹4,000 instead of ₹4,000.00). */
export const planPrice = (plan: PurchasePlan) =>
  plan.priceLoading ? "Loading…" : formatPrice(plan.price, plan.currency).replace(/\.00$/, "");

/** The cheapest plan with a price, for "Starting at". */
export const cheapestPlan = (plans: PurchasePlan[]) =>
  plans.filter((plan) => plan.price !== null && plan.price > 0).sort((a, b) => (a.price ?? 0) - (b.price ?? 0))[0];
