import { Link } from "react-router-dom";
import { ArrowRight, Check, Sparkles } from "lucide-react";

// Section — Pricing (desktop).
// Four yearly plans, then a Custom plan panel beside a 30-day money-back guarantee card.
// TODO confirm: currency (USD), checkout links and the Custom plan's feature list.

const ACCENT = "#D9631E";
const ACCENT_GRADIENT = "linear-gradient(180deg, #E8752F, #D9631E)";

type Plan = {
  name: string;
  audience: string;
  price: number;
  /** Regular price before the launch discount. */
  was?: number;
  note: string;
  popular?: boolean;
};

const plans: Plan[] = [
  { name: "Free", audience: "Free forever", price: 0, note: "Core 2D features to get started" },
  { name: "Single Site", audience: "For 1 website", price: 85, was: 100, note: "Perfect for a single store" },
  { name: "Business", audience: "For 3 websites", price: 180, was: 300, note: "Just $60 per website, per year", popular: true },
  { name: "Agency", audience: "For 10 websites", price: 340, was: 1000, note: "Just $34 per website, per year" },
];

const freeFeatures = ["Single-angle 2D configurator", "Real-time price calculation", "Colour swatches & image cards", "Built-in inquiry form"];
const paidFeatures = [
  "Everything in Free",
  "3D interactive configurator",
  "WooCommerce cart & checkout",
  "Text, image & logo personalisation",
  "1 year of updates & support",
];

const customFeatures = [
  "More than 10 websites",
  "Custom features & integrations",
  "Custom 3D models",
  "Setup, onboarding & training",
  "Priority support",
];

const discount = (plan: Plan) => (plan.was ? Math.round((1 - plan.price / plan.was) * 100) : 0);

function PlanCard({ plan }: { plan: Plan }) {
  const dark = !!plan.popular;
  const free = plan.price === 0;
  const off = discount(plan);
  const features = free ? freeFeatures : paidFeatures;

  return (
    <article
      aria-label={`${plan.name} plan`}
      className={`relative flex flex-col rounded-[26px] border px-[28px] py-[30px] transition-all duration-500 ${
        dark
          ? "-translate-y-[10px] border-transparent bg-[#0B1220] text-white shadow-[0_40px_80px_-30px_rgba(217,99,30,0.55)] hover:-translate-y-[14px]"
          : "border-[#0B1220]/[0.08] bg-white text-[#0B1220] shadow-[0_18px_48px_rgba(70,50,30,0.07)] hover:-translate-y-1 hover:border-[#D9631E]/25 hover:shadow-[0_28px_60px_rgba(217,99,30,0.12)]"
      }`}
    >
      {dark && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[26px] bg-[radial-gradient(60%_45%_at_100%_0%,rgba(232,117,47,0.35),transparent_70%),radial-gradient(50%_40%_at_0%_100%,rgba(217,99,30,0.22),transparent_70%)]"
          />
          <span
            className="absolute -top-[14px] left-1/2 inline-flex -translate-x-1/2 items-center gap-[6px] whitespace-nowrap rounded-full px-[14px] py-[5px] text-[12.5px] font-semibold text-white shadow-[0_10px_24px_rgba(217,99,30,0.45)]"
            style={{ background: ACCENT_GRADIENT }}
          >
            <Sparkles className="h-[12px] w-[12px]" aria-hidden="true" />
            Most popular
          </span>
        </>
      )}

      <div className="relative flex items-center justify-between gap-3">
        <h3 className="m-0 text-[22px] font-bold">{plan.name}</h3>
        {off > 0 && (
          <span className={`rounded-full px-[11px] py-[4px] text-[12.5px] font-normal ${dark ? "bg-white/10 text-[#FFB27F]" : "bg-[#FCE6D6] text-[#B94E12]"}`}>
            Save {off}%
          </span>
        )}
      </div>
      <p className={`relative m-0 mt-[3px] text-[15px] ${dark ? "text-white/75" : "text-[#4B5466]"}`}>{plan.audience}</p>

      <div className="relative mt-[24px] flex items-end gap-[8px]">
        <span className="text-[54px] font-bold leading-[0.9] tracking-[-0.04em]">${plan.price}</span>
        <span className={`pb-[4px] text-[15px] ${dark ? "text-white/75" : "text-[#4B5466]"}`}>/ year</span>
        {plan.was && (
          <s
            aria-label={`Regular price $${plan.was}`}
            className={`ml-auto pb-[4px] text-[18px] ${dark ? "text-white/60 decoration-white/60" : "text-[#6B7280] decoration-[#6B7280]"}`}
          >
            ${plan.was}
          </s>
        )}
      </div>
      <p className={`relative m-0 mt-[12px] text-[14px] font-medium ${dark ? "text-[#FFB27F]" : "text-[#C4561A]"}`}>{plan.note}</p>

      <Link
        to="/contact-us"
        className={`group relative mt-[22px] inline-flex items-center justify-center gap-[8px] rounded-[14px] py-[15px] text-[16px] font-semibold no-underline transition-all duration-300 hover:-translate-y-0.5 ${
          dark
            ? "text-white shadow-[0_14px_30px_rgba(217,99,30,0.45)] hover:brightness-110"
            : free
              ? "border-[1.5px] border-[#D9631E]/45 bg-white text-[#C4561A] hover:bg-[#FFF4EC]"
              : "bg-[#0B1220] text-white hover:bg-[#1A2233]"
        }`}
        style={dark ? { background: ACCENT_GRADIENT } : undefined}
      >
        {free ? "Get started free" : "Buy now"}
        <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>

      <ul className={`relative m-0 mt-[24px] flex list-none flex-col gap-[13px] border-t border-dashed p-0 pt-[22px] ${dark ? "border-white/15" : "border-[#0B1220]/[0.12]"}`}>
        {features.map((feature) => (
          <li key={feature} className={`flex items-start gap-[10px] text-[15px] leading-[1.35] ${dark ? "text-white/85" : "text-[#1A2233]"}`}>
            <span className={`mt-[1px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${dark ? "bg-[#FFB27F]/15" : "bg-[#FCE6D6]"}`}>
              <Check className={`h-[10px] w-[10px] ${dark ? "text-[#FFB27F]" : "text-[#D9631E]"}`} strokeWidth={3.6} aria-hidden="true" />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

/** Custom plan: a wide panel under the four plans, priced on request. */
function CustomPanel() {
  return (
    <article
      aria-label="Custom plan"
      className="relative grid grid-cols-[1fr_auto] items-center gap-[26px] overflow-hidden rounded-[26px] px-[32px] py-[30px] text-white shadow-[0_30px_70px_-36px_rgba(217,99,30,0.6)] transition-all duration-500 hover:-translate-y-1"
      style={{
        background:
          "radial-gradient(45% 140% at 100% 0%, #E8752F 0%, rgba(217,99,30,0.45) 35%, transparent 65%), linear-gradient(120deg, #2A1408, #0B1220 55%)",
      }}
    >
      <div>
        <span className="inline-flex items-center gap-[7px] text-[12px] font-semibold uppercase tracking-[0.1em] text-[#FFB27F]">
          <Sparkles className="h-[13px] w-[13px]" aria-hidden="true" />
          Custom plan
        </span>
        <h3 className="m-0 mt-[8px] text-[28px] font-bold leading-[1.15] tracking-[-0.02em]">Need something different?</h3>
        <p className="m-0 mt-[4px] text-[15.5px] text-white/75">Tailored to your requirements</p>
        <ul className="m-0 mt-[16px] flex list-none flex-wrap gap-[8px] p-0">
          {customFeatures.map((feature) => (
            <li key={feature} className="rounded-full border border-white/15 bg-white/[0.08] px-[12px] py-[6px] text-[13.5px]">
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="text-center">
        <p className="m-0 text-[34px] font-bold leading-none tracking-[-0.03em]">Custom</p>
        <p className="m-0 mt-[6px] text-[13.5px] font-semibold text-[#FFB27F]">Tailored quote</p>
        <Link
          to="/contact-us"
          className="group mt-[16px] inline-flex items-center gap-[8px] whitespace-nowrap rounded-[14px] bg-white px-[26px] py-[14px] text-[15.5px] font-bold text-[#0B1220] no-underline shadow-[0_14px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF4EC]"
        >
          Talk to our team
          <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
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
    <svg viewBox="-12 0 224 200" role="img" aria-label="30-day money-back guarantee" className="h-[160px] w-[180px] drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)]">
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
      <text fontFamily="Golos Text, sans-serif" fontWeight="800" fontSize="17" fill="#FFFFFF" letterSpacing="1.5">
        <textPath href="#pc-top" startOffset="50%" textAnchor="middle">MONEY BACK</textPath>
      </text>
      <text fontFamily="Golos Text, sans-serif" fontWeight="800" fontSize="17" fill="#FFFFFF" letterSpacing="1.5">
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
      <text x="100" y="114" textAnchor="middle" fontFamily="Golos Text, sans-serif" fontWeight="900" fontSize="36" letterSpacing="1" fill="#16181C">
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
      className="pc-guarantee relative grid grid-cols-[180px_1fr] items-center gap-[22px] overflow-hidden rounded-[26px] border border-[#2C7A57] px-[28px] py-[26px] text-[#F4EED8] shadow-[0_30px_70px_-36px_rgba(15,61,46,0.7)]"
      style={{ background: "radial-gradient(70% 90% at 0% 0%, #1F6B4C 0%, transparent 60%), linear-gradient(135deg, #0F3D2E 0%, #0B2E22 100%)" }}
    >
      
      <span aria-hidden="true" className="pointer-events-none absolute inset-[8px] rounded-[20px] border border-dashed border-[#E6B94A]/35" />
      <GuaranteeSeal />
      <div className="relative">
        <span className="inline-flex items-center gap-[7px] text-[12px] font-bold uppercase tracking-[0.12em] text-[#E6B94A]">
          <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-[#7BE0A6] shadow-[0_0_0_4px_rgba(123,224,166,0.18)]" />
          Buy with confidence
        </span>
        <h3 className="m-0 mt-[8px] font-['Georgia',serif] text-[27px] font-bold leading-[1.15] text-[#FFF8E6]">
          30-day <em className="text-[#E6B94A]">money-back</em> guarantee
        </h3>
        <p className="m-0 mt-[8px] text-[14px] leading-[1.55] text-[#F4EED8]/80">
          Try any paid plan risk-free. Request a refund within 30 days of purchase, subject to our{" "}
          <Link to="/refund-policy" className="text-[#E6B94A] underline underline-offset-[3px] hover:text-[#F7D77E]">
            refund policy
          </Link>
          .
        </p>
        <ul className="m-0 mt-[12px] flex list-none flex-wrap gap-x-[16px] gap-y-[6px] p-0 text-[13px] text-[#F4EED8]/90">
          {["Full refund", "No hassle", "All paid plans"].map((item) => (
            <li key={item} className="inline-flex items-center gap-[6px]">
              <Check className="h-[13px] w-[13px] text-[#7BE0A6]" strokeWidth={3.2} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default function PricingSection() {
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
      <span aria-hidden="true" className="pointer-events-none absolute -left-[160px] top-[300px] h-[440px] w-[560px] rounded-full bg-[#E8752F]/[0.13] blur-[120px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[160px] bottom-[80px] h-[440px] w-[560px] rounded-full bg-[#D9631E]/[0.12] blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1680px] px-[70px] pt-[40px] pb-[88px] max-xxl:px-[48px]">
        {/* Heading */}
        <div className="mx-auto max-w-[860px] text-center">
          <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em]" style={{ color: ACCENT }}>
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            Pricing
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
          </p>
          <h2 id="pricing-title" className="m-0 mt-[12px] text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1220]">
            Simple Pricing.
            <br />
            <span className="text-[#D9631E]">Built Around Your Needs.</span>
          </h2>
          <p className="mx-auto mb-0 mt-[16px] max-w-[620px] text-[17px] leading-[1.6] text-[#3A4253]">
            Start free, upgrade when you’re ready, or tailor a plan to your exact requirements.
          </p>
          <div className="mt-[22px] inline-flex items-center gap-[6px] rounded-full border border-[#0B1220]/[0.08] bg-white p-[5px] text-[14px] shadow-[0_10px_26px_rgba(70,50,30,0.08)]">
            <span className="rounded-full px-[18px] py-[8px] font-semibold text-white shadow-[0_8px_18px_rgba(217,99,30,0.35)]" style={{ background: ACCENT_GRADIENT }}>
              Billed yearly
            </span>
            <span className="px-[14px] py-[8px] font-medium text-[#3A4253]">
              <span className="mr-[6px] rounded-full bg-[#FCE6D6] px-[9px] py-[3px] text-[12px] font-semibold text-[#7A2F0B]">Save up to 66%</span>
              Launch offer
            </span>
          </div>
        </div>

        {/* Four priced plans */}
        <div className="mx-auto mt-[48px] grid max-w-[1460px] grid-cols-4 items-stretch gap-[24px]">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        {/* Custom plan + money-back guarantee */}
        <div className="mx-auto mt-[28px] grid max-w-[1460px] grid-cols-[1.45fr_1fr] items-stretch gap-[24px]">
          <CustomPanel />
          <GuaranteeCard />
        </div>

        <p className="m-0 mt-[28px] flex items-center justify-center gap-[30px] text-[14.5px] text-[#3A4253]">
          {["Secure checkout", "Updates included for 1 year", "Custom plans for larger teams"].map((item) => (
            <span key={item} className="inline-flex items-center gap-[8px]">
              <Check className="h-[15px] w-[15px] text-[#D9631E]" strokeWidth={3} aria-hidden="true" />
              {item}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
