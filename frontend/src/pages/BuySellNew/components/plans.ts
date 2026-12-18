import { formatPrice } from "../../../context/PricingCurrencyContext";
import type { PurchasePlan } from "../../../hooks/useProductPurchase.ts";

// The features are the ones listed on the Installation page (/products/installation) and come from the license admin.
// Platforms first, in this order; every other feature follows in the order the plans list it
export const PLATFORMS: Array<[feature: string, label: string, tone: string]> = [
  ["Website source code", "Website source code", "p-web"],
  ["Android app source code", "Android app source code", "p-and"],
  ["iOS app source code", "iOS app source code", "p-ios"],
  ["Admin panel source code", "Admin panel source code", "p-adm"],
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
  if (name === "full launch") return { className: "rec", badge: "Recommended" };
  if (name === "brand launch") return { className: "top", badge: "★ Everything included" };
  return null;
};

const isInstallation = (feature: string) => /install|app set ?up|publishing/i.test(feature);
// What our team installs, in short: "Website installed on your server" reads as "Website"
const INSTALLED: Array<[pattern: RegExp, label: string]> = [
  [/website.*install/i, "Website"],
  [/admin.*install/i, "Admin Panel"],
  [/app set ?up/i, "Mobile Apps"],
];
export const isSelfInstall = (feature: string) => /self[- ]?install/i.test(feature);

/** Splits a plan's live features (set in the license admin) into its installation line and everything else.
 *  A plan with no installation feature gets no line, so the page never promises what the plan doesn't list. */
export const splitInstallation = (plan: PurchasePlan) => {
  const others = featureRows([plan]).filter((feature) => !isInstallation(feature));
  const installation = plan.features.filter(isInstallation);
  const done = installation.filter((feature) => !isSelfInstall(feature));
  if (done.length > 0) {
    const known = INSTALLED.filter(([pattern]) => done.some((feature) => pattern.test(feature))).map(([, label]) => label);
    const other = done.filter((feature) => !INSTALLED.some(([pattern]) => pattern.test(feature)));
    const parts = [...known, ...other];
    const text = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} & ${parts[parts.length - 1]}` : parts[0];
    return { others, install: { included: true, label: "Installation", text: `Installation: ${text}` } };
  }
  return { others, install: installation.length > 0 ? { included: false, label: "Self-install", text: installation[0] } : null };
};

/** A plan that has everything the one before it has only lists what it adds: "Everything in <base>, plus <features>".
 *  Otherwise base is null and the plan's own features come back in full. */
export const planAdds = (plans: PurchasePlan[], plan: PurchasePlan, featuresOf: (plan: PurchasePlan) => string[]) => {
  const all = featuresOf(plan);
  const before = plans[plans.indexOf(plan) - 1];
  const inherited = before ? featuresOf(before).filter((feature) => !isSelfInstall(feature)) : [];
  const added = all.filter((feature) => !inherited.includes(feature));
  const builds = added.length > 0 && inherited.length > 0 && inherited.every((feature) => all.includes(feature));
  return builds ? { base: before.name, features: added } : { base: null, features: all };
};

/** Names of the plans that include a feature, e.g. "Full Launch & Brand Launch"; empty until the plans load. */
export const plansWith = (plans: PurchasePlan[], feature: string) =>
  plans.filter((plan) => plan.features.includes(feature)).map((plan) => plan.name).join(" & ");

/** The lowest plan whose installation is done for the buyer (plans are sorted by price). Pass a pattern for one part of it, such as the app setup. */
export const firstInstalledPlan = (plans: PurchasePlan[], part = /./) =>
  plans.find((plan) => {
    const { install } = splitInstallation(plan);
    return install?.included && part.test(install.text);
  })?.name;

/** The site's price format, without a trailing ".00" (₹4,000 instead of ₹4,000.00). */
export const planPrice = (plan: PurchasePlan) =>
  plan.priceLoading ? "Loading…" : formatPrice(plan.price, plan.currency).replace(/\.00$/, "");

/** The cheapest plan with a price, for "Starting at". */
export const cheapestPlan = (plans: PurchasePlan[]) =>
  plans.filter((plan) => plan.price !== null && plan.price > 0).sort((a, b) => (a.price ?? 0) - (b.price ?? 0))[0];
