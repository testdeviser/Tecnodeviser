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

const isInstallation = (feature: string) => /install|app setup|publishing/i.test(feature);
const isSelfInstall = (feature: string) => /self[- ]?install/i.test(feature);

/** Splits a plan's live features (set in the license admin) into its installation line and everything else.
 *  A plan with no installation feature gets no line, so the page never promises what the plan doesn't list. */
export const splitInstallation = (plan: PurchasePlan) => {
  const others = featureRows([plan]).filter((feature) => !isInstallation(feature));
  const installation = plan.features.filter(isInstallation);
  const done = installation.filter((feature) => !isSelfInstall(feature));
  if (done.length > 0) {
    // "Website & Admin Installation + App Setup" reads as "Website & Admin + App Setup" after "Installation:"
    const parts = done.map((feature) => feature.replace(/\s+installation\b/i, ""));
    return { others, install: { included: true, text: `Installation: ${parts.join(", ")}` } };
  }
  return { others, install: installation.length > 0 ? { included: false, text: installation[0] } : null };
};

/** Names of the plans that include a feature, e.g. "Premium & Super"; empty until the plans load. */
export const plansWith = (plans: PurchasePlan[], feature: string) =>
  plans.filter((plan) => plan.features.includes(feature)).map((plan) => plan.name).join(" & ");

/** The lowest plan that comes with installation (plans are sorted by price). */
export const firstInstalledPlan = (plans: PurchasePlan[]) => plans.find((plan) => splitInstallation(plan).install?.included)?.name;

/** The site's price format, without a trailing ".00" (₹4,000 instead of ₹4,000.00). */
export const planPrice = (plan: PurchasePlan) =>
  plan.priceLoading ? "Loading…" : formatPrice(plan.price, plan.currency).replace(/\.00$/, "");

/** The cheapest plan with a price, for "Starting at". */
export const cheapestPlan = (plans: PurchasePlan[]) =>
  plans.filter((plan) => plan.price !== null && plan.price > 0).sort((a, b) => (a.price ?? 0) - (b.price ?? 0))[0];
