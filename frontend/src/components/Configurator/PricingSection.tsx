import { formatPrice, usePricingCurrency, type PricingCurrency } from "../../context/PricingCurrencyContext";
import { useCallback, useEffect, useState } from "react";
import { getConfiguratorPlans, type SubscriptionPlan } from "../../api/plans";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Crown, Sparkles } from "lucide-react";
import { FREE_PLAN_HREF } from "./configurator.data";
import CustomQuoteModal from "./CustomQuoteModal";
import { REFUND_PATH } from "./policies/policyPaths";

// Section — Pricing.
// Three Pro plans (1, up to 3, up to 10 websites) grouped under one "Pro" label | Custom.
// Then the Free plan as a full-width card, and a full-width 30-day money-back guarantee.
// TODO confirm: currency (USD), checkout links and the Custom plan's feature list.

const ACCENT = "#D9631E";
const ACCENT_GRADIENT = "linear-gradient(180deg, #E8752F, #D9631E)";

const featuresFor = (plan: SubscriptionPlan) => (plan.features ?? []).map((feature) => typeof feature === "string" ? feature : feature.name);
const durationFor = (days: number) => days === 365 ? "year" : days === 30 ? "month" : days > 0 ? days + " days" : "lifetime";
const priceFor = (plan: SubscriptionPlan, currency: PricingCurrency | null) => formatPrice(currency === "USD" ? (plan.plan_price_usd ?? (Number(plan.plan_price) === 0 ? "0" : null)) : plan.plan_price, currency);
const rawPriceFor = (plan: SubscriptionPlan, currency: PricingCurrency | null) => currency === "USD" ? (plan.plan_price_usd ?? (Number(plan.plan_price) === 0 ? "0" : null)) : plan.plan_price;

/** Display only: the amount is unchanged. Whole amounts drop ".00" (₹9,000) while amounts with
 *  paise/cents keep them (₹999.99), and the currency symbol is smaller and raised beside the number. */
function PriceTag({ plan, currency, className }: { plan: SubscriptionPlan; currency: PricingCurrency | null; className: string }) {
  const raw = rawPriceFor(plan, currency);
  const amount = Number(raw);
  if (!currency || raw === null || raw === undefined || raw === "" || !Number.isFinite(amount)) {
    return <span className={className}>{priceFor(plan, currency)}</span>;
  }
  const whole = Number.isInteger(amount);
  const parts = new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency", currency, minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2,
  }).formatToParts(amount);
  const symbol = parts.filter((part) => part.type === "currency").map((part) => part.value).join("");
  const number = parts.filter((part) => part.type !== "currency" && part.type !== "literal").map((part) => part.value).join("");
  return (
    <span className={className + " whitespace-nowrap"} aria-label={symbol + number}>
      <span aria-hidden="true" className="mr-[2px] inline-block align-top text-[0.5em] font-semibold leading-none tracking-normal" style={{ transform: "translateY(0.12em)" }}>{symbol}</span>
      <span aria-hidden="true">{number}</span>
    </span>
  );
}

const customFeatures = [
  "More than 10 websites",
  "Custom integrations",
  "Custom 3D models",
  "Setup, onboarding & training",
  "Priority support",
];

function FeatureItem({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <li className={`flex items-start gap-[9px] text-[14px] leading-[1.35] ${dark ? "text-white/85" : "text-[#1A2233]"}`}>
      <span className={`mt-[1px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${dark ? "bg-[#FFB27F]/15" : "bg-[#FCE6D6]"}`}>
        <Check className={`h-[10px] w-[10px] ${dark ? "text-[#FFB27F]" : "text-[#D9631E]"}`} strokeWidth={3.6} aria-hidden="true" />
      </span>
      {children}
    </li>
  );
}

/** Full-width card under the paid plans: price and button on the left, features on the right (stacked below md). */
function FreeCard({ plan, currency }: { plan: SubscriptionPlan; currency: PricingCurrency | null }) {
  const amount = currency === "USD" ? plan.plan_price_usd : currency === "INR" ? plan.plan_price : null;
  const isFree = amount !== null && amount !== undefined && amount.trim() !== "" && Number(amount) === 0;
  const hasPrice = amount !== null && amount !== undefined && amount.trim() !== "" && Number.isFinite(Number(amount));
  const buttonClass = "group mt-[16px] inline-flex items-center justify-center gap-[8px] rounded-[13px] border-[1.5px] border-[#D9631E]/45 bg-white py-[12px] text-[15px] font-semibold text-[#C4561A] no-underline transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFF4EC]";
  return (
    <article
      aria-label={plan.plan_name + " plan"}
      className="relative flex flex-col rounded-[24px] border border-[#0B1220]/[0.08] bg-white md:grid md:grid-cols-[280px_1fr] md:items-center md:gap-[32px] lg:grid-cols-[320px_1fr] lg:gap-[44px] px-[22px] py-[22px] text-[#0B1220] shadow-[0_18px_48px_rgba(70,50,30,0.07)] transition-all duration-500 hover:-translate-y-1 hover:border-[#D9631E]/25 hover:shadow-[0_28px_60px_rgba(217,99,30,0.12)] sm:px-[26px] sm:py-[26px]"
    >
      <div className="flex flex-col">
      <h3 className="m-0 text-[22px] font-bold">{plan.plan_name}</h3>
      <p className="m-0 mt-[3px] text-[14px] text-[#4B5466]">For {plan.domain_limit} {plan.domain_limit === 1 ? "website" : "websites"}</p>
      <div className="@container mt-[16px] flex flex-nowrap items-end gap-[6px]">
        <PriceTag plan={plan} currency={currency} className="text-[40px] font-bold leading-[0.9] tracking-[-0.04em]" />
        <span className="whitespace-nowrap pb-[3px] text-[14px] text-[#4B5466]">/ {durationFor(plan.plan_duration)}</span>
      </div>
      <p className="m-0 mt-[8px] text-[13.5px] font-medium text-[#C4561A]">Core 2D features to get started</p>
      {isFree ? (
        <a href={FREE_PLAN_HREF} target="_blank" rel="noopener noreferrer" className={buttonClass}>
          Get Started Free <ArrowRight className="h-[16px] w-[16px]" aria-hidden="true" />
          <span className="sr-only">(opens WordPress.org in a new tab)</span>
        </a>
      ) : hasPrice ? (
        <Link to={`/checkout?project=${plan.project.id}&plan=${plan.id}`} className={buttonClass}>
          Buy Now <ArrowRight className="h-[16px] w-[16px]" aria-hidden="true" />
        </Link>
      ) : (
        <Link to="/contact-us" className={buttonClass}>Contact us <ArrowRight className="h-[16px] w-[16px]" aria-hidden="true" /></Link>
      )}
      </div>
      <ul className="m-0 mt-[18px] grid list-none grid-cols-1 gap-x-[28px] sm:grid-cols-2 gap-y-[9px] border-t border-dashed border-[#0B1220]/[0.12] p-0 pt-[16px] md:mt-0 md:gap-y-[14px] md:border-l md:border-t-0 md:py-[8px] md:pl-[32px] lg:pl-[44px] xl:grid-cols-3">
        {featuresFor(plan).map((feature) => (
          <FeatureItem key={feature}>{feature}</FeatureItem>
        ))}
      </ul>
    </article>
  );
}

/** One Pro plan card. All three share one style so the Pro badge above them is the focus;
 *  the popular plan only gets an orange outline, a small tag and an orange button. */
function ProTierCard({ tier, currency }: { tier: SubscriptionPlan; currency: PricingCurrency | null }) {
  const popular = tier.plan_name.toLowerCase() === "pro plus";
  return (
    <article
      aria-label={`${tier.plan_name} plan, ${(tier.domain_limit + (tier.domain_limit === 1 ? " Website" : " Websites"))}`}
      className={`relative flex h-full flex-col rounded-[22px] border bg-white px-[22px] py-[22px] text-[#0B1220] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(217,99,30,0.14)] ${
        popular
          ? "border-[#E8752F]/60 shadow-[0_18px_44px_-18px_rgba(217,99,30,0.35)]"
          : "border-[#0B1220]/[0.08] shadow-[0_18px_48px_rgba(70,50,30,0.07)] hover:border-[#D9631E]/25"
      }`}
    >
      {popular && (
        <span className="absolute -top-[11px] left-1/2 inline-flex -translate-x-1/2 items-center gap-[5px] whitespace-nowrap rounded-full border border-[#E8752F]/50 bg-white px-[11px] py-[2px] text-[11.5px] font-semibold text-[#C4561A]">
          <Sparkles className="h-[11px] w-[11px]" aria-hidden="true" />
          Most popular
        </span>
      )}

      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-full py-[4px] pl-[7px] pr-[10px] text-[11.5px] font-bold uppercase leading-none tracking-[0.16em] text-white shadow-[0_4px_10px_-4px_rgba(217,99,30,0.6),inset_0_1px_0_rgba(255,255,255,0.35)]"
            style={{ background: "linear-gradient(160deg, #FFB27F 0%, #E8752F 45%, #C2510F 100%)" }}
          >
            <Crown className="h-[12px] w-[12px]" strokeWidth={2.4} aria-hidden="true" />
            {tier.plan_name}
          </span>
          <h3 className="m-0 mt-[8px] whitespace-nowrap text-[20px] font-bold leading-[1.15]">{(tier.domain_limit + (tier.domain_limit === 1 ? " Website" : " Websites"))}</h3>
        </div>
      </div>
      <p className="m-0 mt-[3px] text-[14px] text-[#4B5466]">Pro licence for up to {tier.domain_limit} {tier.domain_limit === 1 ? "website" : "websites"}</p>

      <div className="@container mt-[16px] flex flex-nowrap items-end gap-[6px]">
        <PriceTag plan={tier} currency={currency} className="text-[clamp(24px,calc((100cqi-84px)/3.6),46px)] font-bold leading-[0.9] tracking-[-0.04em]" />
        <span className="whitespace-nowrap pb-[3px] text-[14px] text-[#4B5466]">/ {durationFor(tier.plan_duration)}</span>
      </div>

      <Link
        to={`/checkout?project=${tier.project.id}&plan=${tier.id}`}
        aria-label={`Buy ${tier.plan_name} for ${(tier.domain_limit + (tier.domain_limit === 1 ? " Website" : " Websites"))}`}
        className={`group mt-[16px] inline-flex items-center justify-center gap-[8px] rounded-[13px] py-[12px] text-[15px] font-semibold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 ${
          popular ? "shadow-[0_12px_26px_rgba(217,99,30,0.35)] hover:brightness-110" : "bg-[#0B1220] hover:bg-[#1A2233]"
        }`}
        style={popular ? { background: ACCENT_GRADIENT } : undefined}
      >
        Buy Now
        <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>

      <ul className="m-0 mt-[18px] flex list-none flex-col gap-[9px] border-t border-dashed border-[#0B1220]/[0.12] p-0 pt-[16px]">
        <li className="mb-[2px] text-[14px] font-bold text-[#0B1220]">Everything in Free, plus:</li>
        {featuresFor(tier).map((feature) => (
          <FeatureItem key={feature}>{feature}</FeatureItem>
        ))}
      </ul>
    </article>
  );
}

/** The three Pro plans inside one tinted frame, crowned by a premium "Pro" badge. */
function ProGroup({ plans, currency }: { plans: SubscriptionPlan[]; currency: PricingCurrency | null }) {
  return (
    <section
      aria-labelledby="pro-plans-title"
      className="relative rounded-[30px] border-[1.5px] border-dashed border-[#D9631E]/45 bg-[linear-gradient(180deg,rgba(252,230,214,0.75)_0%,rgba(252,230,214,0.3)_100%)] px-[12px] pb-[14px] pt-[50px] sm:px-[14px] md:pt-[58px] max-[1201px]:mt-[30px]"
    >
      <style>{"@keyframes pro-shine{0%,55%{transform:translateX(-120%)}100%{transform:translateX(120%)}}"}</style>
      <h3
        id="pro-plans-title"
        className="absolute -top-[25px] left-1/2 m-0 inline-flex -translate-x-1/2 items-center gap-[12px] overflow-hidden whitespace-nowrap rounded-full bg-[linear-gradient(135deg,#1D2536_0%,#0B1220_60%)] py-[6px] pl-[6px] pr-[20px] text-white shadow-[0_8px_18px_-10px_rgba(11,18,32,0.35),0_0_0_1px_rgba(232,117,47,0.45)]"
      >
        <span
          aria-hidden="true"
          className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] max-[767px]:h-[30px] max-[767px]:w-[30px]"
          style={{ background: "linear-gradient(160deg, #FFB27F 0%, #E8752F 45%, #C2510F 100%)" }}
        >
          <Crown className="h-[19px] w-[19px] text-white" strokeWidth={2.2} />
        </span>
        <span className="bg-[linear-gradient(180deg,#FFE3C8_0%,#FFB27F_55%,#E8752F_100%)] bg-clip-text text-[21px] font-bold uppercase leading-none tracking-[0.24em] text-transparent max-[767px]:text-[19px]">
          Pro
        </span>
        <span aria-hidden="true" className="hidden h-[20px] w-px bg-white/20 xs:block" />
        <span className="hidden text-[13px] font-medium text-white/80 xs:inline">All features · choose your websites</span>
        {/* Light sweep across the badge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.16)_50%,transparent_65%)] motion-safe:animate-[pro-shine_4s_ease-in-out_infinite] motion-reduce:hidden"
        />
      </h3>
      <div className="grid grid-cols-1 items-stretch gap-[22px] md:grid-cols-3 md:gap-[14px]">
        {plans.map((tier) => (
          <ProTierCard key={tier.id} tier={tier} currency={currency} />
        ))}
      </div>
    </section>
  );
}

/** Priced on request, for needs beyond 10 websites. */
function CustomCard() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);
  return (
    <article
      aria-label="Custom plan"
      className="relative flex flex-col overflow-hidden rounded-[24px] px-[22px] py-[22px] text-white shadow-[0_40px_80px_-34px_rgba(217,99,30,0.65)] transition-all duration-500 hover:-translate-y-1 sm:px-[26px] sm:py-[26px]"
      style={{
        background:
          "radial-gradient(90% 60% at 100% 0%, #E8752F 0%, rgba(217,99,30,0.55) 30%, transparent 62%), radial-gradient(70% 50% at 0% 100%, rgba(122,47,11,0.9), transparent 70%), linear-gradient(160deg, #2A1408, #0B1220 60%)",
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[40px] -top-[40px] h-[200px] w-[200px] rounded-full border border-white/20 shadow-[0_0_0_30px_rgba(255,255,255,0.04),0_0_0_60px_rgba(255,255,255,0.03)]"
      />
      <h3 className="relative m-0 text-[22px] font-bold">Custom</h3>
      <p className="relative m-0 mt-[3px] text-[14px] text-white/80">For unique requirements</p>
      <p className="relative m-0 mt-[16px] text-[40px] font-bold leading-[0.95] tracking-[-0.03em]">Custom</p>
      <p className="relative m-0 mt-[8px] text-[13.5px] font-semibold text-[#FFB27F]">Tailored quote</p>
      <button
        type="button"
        onClick={() => setQuoteOpen(true)}
        aria-haspopup="dialog"
        className="group relative mt-[20px] inline-flex cursor-pointer items-center justify-center gap-[8px] rounded-[13px] border-0 bg-white py-[13px] font-['Golos_Text'] text-[15px] font-bold text-[#0B1220] shadow-[0_14px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF4EC]"
      >
        Talk to Our Team
        <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </button>
      {quoteOpen && <CustomQuoteModal open onClose={closeQuote} />}
      <ul className="relative m-0 mt-[18px] flex list-none flex-col gap-[9px] border-t border-dashed border-white/15 p-0 pt-[16px]">
        <li className="text-[13.5px] font-bold text-white">Everything in Pro, and:</li>
        {customFeatures.map((feature) => (
          <li key={feature} className="flex items-start gap-[9px] text-[14px] leading-[1.35] text-white/90">
            <span className="mt-[1px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-white/15">
              <Check className="h-[10px] w-[10px] text-white" strokeWidth={3.6} aria-hidden="true" />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

// 28 points around the rim form the seal's zig-zag (starburst) edge.
const STARBURST = Array.from({ length: 56 }, (_, i) => {
  const a = (i / 56) * Math.PI * 2 - Math.PI / 2;
  const r = i % 2 === 0 ? 98 : 88;
  return `${(100 + r * Math.cos(a)).toFixed(2)},${(100 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

/** Five-point star centred on (x, y). */
const star = (x: number, y: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const d = i % 2 === 0 ? r : r * 0.45;
    return `${(x + d * Math.cos(a)).toFixed(2)},${(y + d * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

/** Gold "30 DAY money back guarantee" seal with a ribbon across the middle (original artwork). */
function GuaranteeSeal() {
  return (
    <svg viewBox="-12 0 224 200" role="img" aria-label="30-day money-back guarantee" className="h-[130px] w-[150px] drop-shadow sm:h-[160px] sm:w-[180px]-[0_10px_14px_rgba(0,0,0,0.35)]">
      <defs>
        <linearGradient id="pc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FBE29A" />
          <stop offset="0.45" stopColor="#E8B64C" />
          <stop offset="1" stopColor="#C88A26" />
        </linearGradient>
        <linearGradient id="pc-ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FCE7A6" />
          <stop offset="0.5" stopColor="#EDBE55" />
          <stop offset="1" stopColor="#D39A33" />
        </linearGradient>
        <path id="pc-top" d="M 38,100 A 62,62 0 0,1 162,100" />
        <path id="pc-bottom" d="M 30,100 A 70,70 0 0,0 170,100" />
      </defs>

      {/* Gold starburst and rims */}
      <polygon points={STARBURST} fill="url(#pc-gold)" />
      <circle cx="100" cy="100" r="82" fill="none" stroke="#FFF3C4" strokeWidth="1" strokeDasharray="1 4" opacity="0.9" />
      <circle cx="100" cy="100" r="77" fill="#16181C" />
      <circle cx="100" cy="100" r="77" fill="none" stroke="#F3CD6C" strokeWidth="2" />
      <circle cx="100" cy="100" r="52" fill="none" stroke="#F3CD6C" strokeWidth="1" strokeDasharray="1 3" opacity="0.8" />

      {/* Curved lettering */}
      <text fontFamily="Golos Text, sans-serif" fontWeight="600" fontSize="17" fill="#FFFFFF" letterSpacing="1.5">
        <textPath href="#pc-top" startOffset="50%" textAnchor="middle">MONEY BACK</textPath>
      </text>
      <text fontFamily="Golos Text, sans-serif" fontWeight="600" fontSize="17" fill="#FFFFFF" letterSpacing="1.5">
        <textPath href="#pc-bottom" startOffset="50%" textAnchor="middle">GUARANTEE</textPath>
      </text>

      {/* Stars above and below the ribbon */}
      <g fill="url(#pc-gold)">
        <polygon points={star(84, 66, 5)} />
        <polygon points={star(100, 62, 6)} />
        <polygon points={star(116, 66, 5)} />
        <polygon points={star(84, 134, 5)} />
        <polygon points={star(100, 138, 6)} />
        <polygon points={star(116, 134, 5)} />
      </g>

      {/* Ribbon */}
      <path d="M -6,80 H 206 L 198,100 L 206,120 H -6 L 2,100 Z" fill="#B98128" />
      <rect x="4" y="76" width="192" height="48" rx="2" fill="url(#pc-ribbon)" />
      <rect x="4" y="79" width="192" height="1.5" fill="#FFF6D2" opacity="0.8" />
      <rect x="4" y="119.5" width="192" height="1.5" fill="#9C6A1C" opacity="0.5" />
      <text x="100" y="114" textAnchor="middle" fontFamily="Golos Text, sans-serif" fontWeight="700" fontSize="36" letterSpacing="1" fill="#16181C">
        30 DAY
      </text>
    </svg>
  );
}

// TODO confirm: guarantee period and terms match the refund policy.
function GuaranteeCard() {
  return (
    <aside
      aria-label="30-day money-back guarantee"
      className="pc-guarantee relative grid grid-cols-1 items-center justify-items-center gap-[18px] overflow-hidden rounded-[26px] border border-[#2C7A57] px-[22px] py-[28px] text-center md:grid-cols-[180px_1fr_auto] md:justify-items-stretch md:gap-[32px] md:px-[28px] md:py-[26px] md:text-left text-[#F4EED8] shadow-[0_30px_70px_-36px_rgba(15,61,46,0.7)]"
      style={{ background: "radial-gradient(70% 90% at 0% 0%, #1F6B4C 0%, transparent 60%), linear-gradient(135deg, #0F3D2E 0%, #0B2E22 100%)" }}
    >
      
      <span aria-hidden="true" className="pointer-events-none absolute inset-[8px] rounded-[20px] border border-dashed border-[#E6B94A]/35" />
      <GuaranteeSeal />
      <div className="relative">
        <span className="inline-flex items-center gap-[7px] text-[12px] font-bold uppercase tracking-[0.12em] text-[#E6B94A]">
          <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-[#7BE0A6] shadow-[0_0_0_4px_rgba(123,224,166,0.18)]" />
          Buy with confidence
        </span>
        <h3 className="m-0 mt-[8px] font-['Georgia',serif] text-[23px] sm:text-[27px] font-bold leading-[1.15] text-[#FFF8E6]">
          30-day <em className="text-[#E6B94A]">money-back</em> guarantee
        </h3>
        <p className="m-0 mt-[8px] text-[14px] leading-[1.55] text-[#F4EED8]/80">
          Try any paid plan risk-free. Request a refund within 30 days of purchase, subject to our{" "}
          <Link to={REFUND_PATH} className="text-[#E6B94A] underline underline-offset-[3px] hover:text-[#F7D77E]">
            refund policy
          </Link>
          .
        </p>
      </div>
      <Link
        to={REFUND_PATH}
        className="group relative inline-flex md:mr-[8px] items-center gap-[8px] whitespace-nowrap rounded-[14px] border-[1.5px] border-[#E6B94A]/60 px-[22px] py-[13px] text-[15px] font-semibold text-[#FFF8E6] no-underline transition-all duration-300 hover:border-[#E6B94A] hover:bg-[#E6B94A]/10"
      >
        Read Refund Policy
        <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </aside>
  );
}

export default function PricingSection() {
  const { currency } = usePricingCurrency();
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    const controller = new AbortController();
    getConfiguratorPlans(controller.signal)
      .then((loadedPlans) => {
        setPlans([...loadedPlans].sort((a, b) => Number(a.plan_price) - Number(b.plan_price)));
        setStatus("ready");
      }).catch(() => { if (!controller.signal.aborted) setStatus("error"); });
    return () => controller.abort();
  }, []);
  const freePlans = plans.filter((plan) => plan.plan_name.trim().toLowerCase() === "free");
  const paidPlans = plans.filter((plan) => plan.plan_name.trim().toLowerCase() !== "free");
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FBF8F5_0%,#F6EEE6_100%)] font-['Golos_Text'] text-[#0B1220]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(217,99,30,0.10)_1.1px,transparent_1.3px)] [background-size:26px_26px] [mask-image:radial-gradient(55%_40%_at_50%_18%,#000,transparent)]"
      />
      <span aria-hidden="true" className="pointer-events-none absolute -left-[280px] top-[180px] h-[680px] w-[800px] bg-[radial-gradient(closest-side,rgba(232,117,47,0.13),rgba(232,117,47,0.049)_55%,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[280px] -bottom-[40px] h-[680px] w-[800px] bg-[radial-gradient(closest-side,rgba(217,99,30,0.12),rgba(217,99,30,0.046)_55%,transparent)]" />

      <div className="relative mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pt-[40px] pb-[44px]">
        {/* Heading */}
        <div className="mx-auto max-w-[860px] text-center">
          <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em]" style={{ color: ACCENT }}>
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            Pricing
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
          </p>
          <h2 id="pricing-title" className="m-0 mt-[12px] text-[clamp(30px,7.4vw,44px)] lg:text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1220]">
            Simple Pricing.
            <br />
            <span className="text-[#D9631E]">Built Around Your Needs.</span>
          </h2>
          <p className="mx-auto mb-0 mt-[16px] max-w-[620px] text-[16px] sm:text-[17px] leading-[1.6] text-[#3A4253]">
           Find the right plan for your business, with flexible upgrade options.
          </p>
        </div>

        {/* Pro (1 / 3 / 10 websites) | Custom, then Free full width at the bottom.
            Below lg everything stacks in that order. */}
        <div className="mx-auto mt-[48px] grid max-w-[520px] grid-cols-1 items-start gap-[30px] sm:max-w-[1460px] lg:grid-cols-[3.5fr_1fr] lg:gap-[16px]">
          <div>
            {status === "loading" && <p role="status">Loading plans…</p>}
            {status === "error" && <p role="alert">Unable to load plans. Please try again later.</p>}
            {status === "ready" && plans.length === 0 && <p>No plans are currently available.</p>}
            {paidPlans.length > 0 && <ProGroup plans={paidPlans} currency={currency} />}
          </div>
          <div className="lg:pt-[58px]">
            <CustomCard />
          </div>
          {freePlans.length > 0 && (
            <div className="lg:col-span-2 lg:mt-[6px]">
              {freePlans.map((plan) => <FreeCard key={plan.id} plan={plan} currency={currency} />)}
            </div>
          )}
        </div>

        {/* Money-back guarantee, full width */}
        <div className="mx-auto mt-[22px] max-w-[1460px]">
          <GuaranteeCard />
        </div>
      </div>
    </section>
  );
}
