import { useEffect, useState } from "react";
import { getConfiguratorPlans, type SubscriptionPlan } from "../../api/plans";
import { formatPrice, usePricingCurrency } from "../../context/PricingCurrencyContext";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Crown, Minus, Sparkles } from "lucide-react";
import { FREE_PLAN_HREF } from "./configurator.data";

// Section — Compare features. The plan header row (with a button per plan) stays
// pinned while scrolling: below the page header on md+, and at the top of the
// table's own scroll box below md (where the table also scrolls sideways with
// the feature column pinned on the left).
// Plan-by-plan feature table that follows the Pricing section.
// Plans and features mirror PricingSection.tsx — keep both in sync.
// TODO confirm: support channel for the Free plan.

type Cell = boolean | string;

type Plan = { name: string; popular?: boolean; pro?: boolean; badge?: string; cta: string; shortCta?: string };

// Table columns; prices are loaded from the plan API.
const plans: Plan[] = [
  { name: "Free", cta: "Get Started Free", shortCta: "Start Free" },
  { name: "1 Website", pro: true, badge: "Pro", cta: "Buy Now" },
  { name: "3 Websites", popular: true, pro: true, badge: "Pro Plus", cta: "Buy Now" },
  { name: "10 Websites", pro: true, badge: "Pro Max", cta: "Buy Now" },
];

// The Pro plans sit inside one rounded, dashed box with a "Pro" pill on its top edge
// (same look as the Pricing section). Each Pro cell draws its own slice of that box.
const firstPro = plans.findIndex((plan) => plan.pro);
const lastPro = plans.length - 1 - [...plans].reverse().findIndex((plan) => plan.pro);
const proCount = lastPro - firstPro + 1;
const BOX_LINE = "border-dashed border-[#E8752F]/60";

/** This cell's slice of the Pro box: `top` on the header row, `bottom` on the last row. */
function ProEdge({ i, top = false, bottom = false }: { i: number; top?: boolean; bottom?: boolean }) {
  if (!plans[i].pro) return null;
  const first = i === firstPro;
  const last = i === lastPro;
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${BOX_LINE} ${i === popularIndex ? (top ? "bg-[#FCEBDF]/70" : "bg-[#FFF4EC]") : ""} ${first ? "left-[8px] border-l-[1.5px]" : "left-0"} ${
        last ? "right-[8px] border-r-[1.5px]" : "right-0"
      } ${top ? "top-[22px] border-t-[1.5px]" : "top-0"} ${bottom ? "bottom-[10px] border-b-[1.5px]" : "bottom-0"} ${
        top && first ? "rounded-tl-[22px]" : ""
      } ${top && last ? "rounded-tr-[22px]" : ""} ${bottom && first ? "rounded-bl-[22px]" : ""} ${bottom && last ? "rounded-br-[22px]" : ""}`}
    />
  );
}

type Row = { feature: string; values: Cell[]; premium?: boolean };

const all: Cell[] = [true, true, true, true];
const paid: Cell[] = [false, true, true, true];

// Rows follow the plugin's Free / Pro feature list.
const featureRows: Row[] = [
  { feature: "Websites", values: ["1 (Limited features)", "1 (All Pro features)", "3 (All Pro features)", "10 (All Pro features)"] },
  { feature: "2D product configurator", values: ["Single angle", "Multi-angle", "Multi-angle", "Multi-angle"] },
  { feature: "Image combination mappings", values: ["Up to 20 per product", "Unlimited", "Unlimited", "Unlimited"] },
  { feature: "Layouts: Default, Reverse, Equal Split, Popup / Slide", values: all },
  { feature: "Button, radio, dropdown, colour swatch & image card options", values: all },
  { feature: "Product types, categories, groups & options", values: all },
  { feature: "Real-time & option-based pricing", values: all },
  { feature: "Default selections, summary & reset", values: all },
  { feature: "Shortcode embedding for page builders", values: all },
  { feature: "Built-in inquiry form (global or per product)", values: all },
  { feature: "Global typography, styling & currency settings", values: all },
  { feature: "3D interactive configurator (GLB / glTF)", values: paid, premium: true },
  { feature: "Accordion & multi-step layouts", values: paid, premium: true },
  { feature: "Checkbox, range slider & text / notes inputs", values: paid, premium: true },
  { feature: "Custom text & image upload personalisation", values: paid, premium: true },
  { feature: "Option stock management", values: paid, premium: true },
  { feature: "WooCommerce cart, pricing & order details", values: paid, premium: true },
  { feature: "Elementor, WPBakery, Avada, Divi & Gutenberg", values: paid, premium: true },
  { feature: "Wishlist, PDF specs & shareable links", values: paid, premium: true },
  { feature: "Save & continue later", values: paid, premium: true },
  { feature: "CF7, WPForms & AJAX lead forms", values: paid, premium: true },
  { feature: "Duplication, templates & ZIP export / import", values: paid, premium: true },
  { feature: "Analytics dashboard & advanced reporting", values: paid, premium: true },
];

const detailRows: Row[] = [
  { feature: "Updates & support", values: ["Basic updates", "1 year included", "1 year included", "1 year included"] },
];

const popularIndex = plans.findIndex((plan) => plan.popular);

function CellValue({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <span className="inline-flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#FCE6D6]">
        <Check className="h-[13px] w-[13px] text-[#D9631E]" strokeWidth={3.4} aria-label="Included" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="mx-auto h-[16px] w-[16px] text-[#0B1220]/25" aria-label="Not included" />;
  }
  return <span className="text-[13.5px] leading-[1.4] text-[#3A4253] sm:text-[14.5px]">{value}</span>;
}

/** Plan button in the table header: Free opens WordPress.org, paid plans go to checkout with that
 *  plan chosen (the same link as the Pricing cards). Contact is the fallback until the plan has loaded. */
function PlanButton({ plan, apiPlan }: { plan: Plan; apiPlan?: SubscriptionPlan }) {
  const free = !plan.pro;
  const className = `group mx-auto mt-[12px] inline-flex w-full max-w-[160px] items-center justify-center gap-[6px] whitespace-nowrap rounded-[11px] px-[10px] py-[9px] text-[13.5px] font-semibold normal-case tracking-normal no-underline transition-all duration-300 hover:-translate-y-0.5 ${
    plan.popular
      ? "bg-[linear-gradient(180deg,#E8752F,#D9631E)] text-white shadow-[0_10px_22px_rgba(217,99,30,0.35)] hover:brightness-110"
      : free
        ? "border-[1.5px] border-[#D9631E]/45 bg-white text-[#C4561A] hover:bg-[#FFF4EC]"
        : "bg-[#0B1220] text-white hover:bg-[#1A2233]"
  }`;
  const content = (
    <>
      {plan.shortCta ? (
        <>
          <span className="lg:hidden">{plan.shortCta}</span>
          <span className="hidden lg:inline">{plan.cta}</span>
        </>
      ) : (
        plan.cta
      )}
      <ArrowRight className="h-[14px] w-[14px] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  );
  return free ? (
    <a
      href={FREE_PLAN_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${plan.cta}: ${plan.name} plan on WordPress.org (opens in a new tab)`}
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link
      to={apiPlan ? `/checkout?project=${apiPlan.project.id}&plan=${apiPlan.id}` : "/contact-us"}
      aria-label={`${plan.cta}: ${plan.badge} ${plan.name} plan`}
      className={className}
    >
      {content}
    </Link>
  );
}


export default function CompareFeatures() {
  const { currency } = usePricingCurrency();
  const [apiPlans, setApiPlans] = useState<SubscriptionPlan[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    getConfiguratorPlans(controller.signal).then(setApiPlans).catch(() => {});
    return () => controller.abort();
  }, []);
  const apiPlanFor = (plan: Plan) => apiPlans.find((item) => item.plan_name.toLowerCase() === (plan.badge ?? "Free").toLowerCase());
  const displayedPrice = (plan: Plan) => {
    const selected = apiPlanFor(plan);
    if (!selected) return currency ? "Contact for price" : "Price unavailable";
    const value = currency === "USD" ? (selected.plan_price_usd ?? (Number(selected.plan_price) === 0 ? "0" : null)) : selected.plan_price;
    return formatPrice(value, currency);
  };
  // Hidden on phones (below 768px); shown from tablets up.
  return (
    <section
      id="compare"
      aria-labelledby="compare-title"
      className="relative hidden sm:block bg-[#F6EEE6] font-['Golos_Text'] text-[#0B1220]"
    >
      <div className="mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pb-[56px] sm:pb-[72px] lg:pb-[88px] pt-[50px]">
        <div className="mx-auto max-w-[1460px]">
          {/* Heading — same style as the How it works section */}
          <div className="mx-auto max-w-[860px] text-center">
            <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
              <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
              Compare plans
              <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            </p>
            <h2 id="compare-title" className="m-0 mt-[12px] text-[clamp(30px,7.4vw,44px)] lg:text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1220]">
              Compare Every Feature
              <br />
              <span className="text-[#D9631E]">Across Every Plan</span>
            </h2>
            <p className="mx-auto mb-0 mt-[16px] max-w-[670px] text-[16px] sm:text-[17px] leading-[1.6] text-[#3A4253]">
              See exactly what’s included in Free and Pro (1, 3 or 10 websites) before you choose.
            </p>
          </div>

          <p className="m-0 mt-[28px] text-center text-[13px] text-[#4B5466] md:hidden" aria-hidden="true">
            Swipe sideways to see every plan &rarr;
          </p>
          {/* Below lg the box scrolls both ways (so the header can stick inside it);
              lg+ it does not scroll, so the header sticks to the page instead.
              clip-path rounds the corners without creating a scroll container. */}
          <div className="mt-[12px] rounded-[20px] shadow-[0_18px_48px_rgba(70,50,30,0.07)] sm:rounded-[24px] lg:mt-[48px]">
          <div className="max-h-[78vh] overflow-auto overscroll-x-contain rounded-[20px] border border-[#0B1220]/[0.08] bg-white [-webkit-overflow-scrolling:touch] sm:rounded-[24px] lg:max-h-none lg:overflow-visible lg:[clip-path:inset(0_round_24px)]">
            <table className="w-full min-w-[720px] table-fixed border-collapse text-left sm:min-w-[820px] lg:min-w-0">
              <caption className="sr-only">Features included in each plan</caption>
              <colgroup>
                <col className="w-[150px] xs:w-[170px] sm:w-[210px] lg:w-[32%] xl:w-[36%]" />
                {plans.map((plan) => (
                  <col key={plan.name} />
                ))}
              </colgroup>

              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 top-0 z-30 bg-[#FBF8F5] px-[16px] py-[18px] align-middle text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#4B5466] shadow-[inset_0_-1px_0_rgba(11,18,32,0.08)] lg:left-auto lg:top-[80px] md:px-[28px]">
                    Feature
                  </th>
                  {plans.map((plan, i) => (
                    <th
                      key={plan.name}
                      scope="col"
                      className={`sticky top-0 ${i === firstPro ? "z-[25]" : "z-20"} bg-[#FBF8F5] px-[12px] pb-[20px] pt-[52px] text-center align-bottom shadow-[inset_0_-1px_0_rgba(11,18,32,0.08)] lg:top-[80px] md:px-[18px]`}
                    >
                      <ProEdge i={i} top />
                      {/* "Pro" pill, centred on the top edge of the Pro box */}
                      {i === firstPro && (
                        <span
                          className="pointer-events-none absolute left-0 top-[8px] z-10 flex justify-center"
                          style={{ width: `${proCount * 100}%` }}
                        >
                          <span className="inline-flex items-center gap-[8px] whitespace-nowrap rounded-full bg-[#0B1220] px-[16px] py-[6px] text-white shadow-[0_8px_18px_rgba(11,18,32,0.22)]">
                            <Sparkles className="h-[13px] w-[13px] text-[#E8752F]" aria-hidden="true" />
                            <span className="text-[12.5px] font-bold uppercase tracking-[0.2em]">Pro</span>
                            <span className="hidden text-[11.5px] font-medium normal-case tracking-normal text-white/70 sm:inline">
                              · choose your websites
                            </span>
                          </span>
                        </span>
                      )}
                      <div className="relative">
                        {plan.pro && (
                          <span
                            className="inline-flex items-center gap-[4px] whitespace-nowrap rounded-full py-[3px] pl-[6px] pr-[8px] text-[10.5px] font-bold uppercase leading-none tracking-[0.16em] text-white shadow-[0_4px_10px_-4px_rgba(217,99,30,0.6),inset_0_1px_0_rgba(255,255,255,0.35)]"
                            style={{ background: "linear-gradient(160deg, #FFB27F 0%, #E8752F 45%, #C2510F 100%)" }}
                          >
                            <Crown className="h-[11px] w-[11px]" strokeWidth={2.4} aria-hidden="true" />
                            {plan.badge}
                          </span>
                        )}
                        <span
                          className={`mt-[6px] flex justify-center items-center gap-[6px] whitespace-nowrap text-[14px] font-bold tracking-[-0.01em] ${
                            plan.popular ? "text-[#D9631E]" : "text-[#0B1220]"
                          }`}
                        >
                          {plan.popular && <Sparkles className="h-[13px] w-[13px]" aria-hidden="true" />}
                          {plan.name}
                        </span>
                        <span className="mt-[6px] flex flex-wrap items-baseline justify-center gap-x-[6px] gap-y-[2px]">
                          {/\d/.test(displayedPrice(plan)) ? (
                            <>
                              <span className="whitespace-nowrap text-[20px] font-bold tracking-[-0.02em] text-[#0B1220] sm:text-[22px]">{displayedPrice(plan)}</span>
                              <span className="whitespace-nowrap text-[13px] text-[#4B5466]">/ year</span>
                            </>
                          ) : (
                            <span className="text-[14px] font-semibold leading-[1.35] text-[#0B1220] lg:text-[16px]">{displayedPrice(plan)}</span>
                          )}
                        </span>
                        <PlanButton plan={plan} apiPlan={apiPlanFor(plan)} />
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {featureRows.map((row) => (
                  <tr key={row.feature} className="border-b border-[#0B1220]/[0.06] transition-colors duration-200 hover:bg-[#FBF8F5]">
                    <th
                      scope="row"
                      className={`sticky left-0 z-10 bg-white px-[14px] py-[17px] align-middle text-[13.5px] font-semibold shadow-[6px_0_10px_-8px_rgba(15,23,42,0.18)] lg:static lg:bg-transparent md:px-[28px] md:text-[15.5px] lg:shadow-none ${row.premium ? "text-[#C4561A]" : "text-[#0B1220]"}`}
                    >
                      {row.feature}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={plans[i].name} className="relative px-[16px] py-[17px] text-center align-middle">
                        <ProEdge i={i} />
                        <div className="relative">
                          <CellValue value={value} />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}

                {detailRows.map((row, r) => (
                  <tr
                    key={row.feature}
                    className={`${r === 0 ? "border-t-2 border-[#0B1220]/[0.1]" : ""} border-b border-[#0B1220]/[0.06] last:border-b-0`}
                  >
                    <th scope="row" className="sticky left-0 z-10 bg-white px-[16px] py-[18px] align-middle text-[14px] font-semibold text-[#0B1220] shadow-[6px_0_10px_-8px_rgba(15,23,42,0.18)] lg:static lg:bg-transparent md:px-[28px] md:text-[15.5px] lg:shadow-none">
                      {row.feature}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={plans[i].name}
                        className={`relative px-[16px] pt-[18px] text-center align-middle ${r === detailRows.length - 1 ? "pb-[30px]" : "pb-[18px]"}`}
                      >
                        <ProEdge i={i} bottom={r === detailRows.length - 1} />
                        <div className="relative">
                          <CellValue value={value} />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
