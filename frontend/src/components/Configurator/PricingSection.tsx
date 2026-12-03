import { Link } from "react-router-dom";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { FREE_PLAN_HREF } from "./configurator.data";

// Section — Pricing.
// Free | three Pro plans (1, up to 3, up to 10 websites) grouped under one "Pro" label | Custom.
// Then a full-width 30-day money-back guarantee.
// TODO confirm: currency (USD), checkout links and the Custom plan's feature list.

const ACCENT = "#D9631E";
const ACCENT_GRADIENT = "linear-gradient(180deg, #E8752F, #D9631E)";

const freeFeatures = [
  "Single-angle 2D configurator",
  "Up to 20 image mappings",
  "4 layouts & 5 option styles",
  "Real-time price calculation",
  "Built-in inquiry form",
];

type ProTier = {
  name: string;
  audience: string;
  price: number;
  /** Regular price before the launch discount. */
  was: number;
  note: string;
  popular?: boolean;
  features: string[];
};

// TODO confirm: which Pro features each tier includes (the Compare table says "All Pro features").
const proTiers: ProTier[] = [
  {
    name: "1 Website",
    audience: "Pro licence for 1 website",
    price: 85,
    was: 100,
    note: "Perfect for a single store",
    features: ["Everything in Free", "3D configurator (GLB / glTF)", "Multi-angle 2D, unlimited mappings", "WooCommerce cart & checkout", "Text & image personalisation", "1 year of updates & support"],
  },
  {
    name: "3 Websites",
    audience: "Pro licence for up to 3 websites",
    price: 180,
    was: 300,
    note: "Just $60 per website, per year",
    popular: true,
    features: ["Everything in 1 Website", "Multi-step & accordion layouts", "Checkbox & range slider options", "Customer notes input", "Option stock management", "Wishlist & save for later"],
  },
  {
    name: "10 Websites",
    audience: "Pro licence for up to 10 websites",
    price: 340,
    was: 1000,
    note: "Just $34 per website, per year",
    features: ["Everything in 3 Websites", "Analytics & reporting", "Share links & PDF spec sheets", "Page builder integrations", "CF7, WPForms & AJAX forms", "Templates, duplication & ZIP"],
  },
];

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

function FreeCard() {
  return (
    <article
      aria-label="Free plan"
      className="relative flex flex-col rounded-[24px] border border-[#0B1220]/[0.08] bg-white px-[22px] py-[22px] text-[#0B1220] shadow-[0_18px_48px_rgba(70,50,30,0.07)] transition-all duration-500 hover:-translate-y-1 hover:border-[#D9631E]/25 hover:shadow-[0_28px_60px_rgba(217,99,30,0.12)] sm:px-[26px] sm:py-[26px]"
    >
      <h3 className="m-0 text-[22px] font-bold">Free</h3>
      <p className="m-0 mt-[3px] text-[14px] text-[#4B5466]">For 1 website</p>
      <div className="mt-[16px] flex items-end gap-[6px]">
        <span className="text-[46px] font-bold leading-[0.9] tracking-[-0.04em]">$0</span>
        <span className="pb-[3px] text-[14px] text-[#4B5466]">/ year</span>
      </div>
      <p className="m-0 mt-[8px] text-[13.5px] font-medium text-[#C4561A]">Core 2D features to get started</p>
      <a
        href={FREE_PLAN_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-[16px] inline-flex items-center justify-center gap-[8px] rounded-[13px] border-[1.5px] border-[#D9631E]/45 bg-white py-[12px] text-[15px] font-semibold text-[#C4561A] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF4EC]"
      >
        Get started free
        <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        <span className="sr-only">(opens WordPress.org in a new tab)</span>
      </a>
      <ul className="m-0 mt-[18px] flex list-none flex-col gap-[9px] border-t border-dashed border-[#0B1220]/[0.12] p-0 pt-[16px]">
        {freeFeatures.map((feature) => (
          <FeatureItem key={feature}>{feature}</FeatureItem>
        ))}
      </ul>
    </article>
  );
}

/** One Pro plan card. The popular one is dark with a "Most popular" badge. */
function ProTierCard({ tier }: { tier: ProTier }) {
  const dark = !!tier.popular;
  const off = Math.round((1 - tier.price / tier.was) * 100);
  return (
    <article
      aria-label={`Pro plan, ${tier.name}`}
      className={`relative flex flex-col rounded-[22px] border px-[22px] py-[22px] transition-all duration-500 ${
        dark
          ? "border-transparent bg-[#0B1220] text-white shadow-[0_40px_80px_-30px_rgba(217,99,30,0.55)] max-md:mt-[12px] md:-translate-y-[10px] md:hover:-translate-y-[14px]"
          : "border-[#0B1220]/[0.08] bg-white text-[#0B1220] shadow-[0_18px_48px_rgba(70,50,30,0.07)] hover:-translate-y-1 hover:border-[#D9631E]/25 hover:shadow-[0_28px_60px_rgba(217,99,30,0.12)]"
      }`}
    >
      {dark && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[22px] bg-[radial-gradient(60%_45%_at_100%_0%,rgba(232,117,47,0.35),transparent_70%),radial-gradient(50%_40%_at_0%_100%,rgba(217,99,30,0.22),transparent_70%)]"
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

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <span className={`text-[11.5px] font-bold uppercase tracking-[0.16em] ${dark ? "text-[#FFB27F]" : "text-[#D9631E]"}`}>Pro</span>
          <h3 className="m-0 mt-[2px] whitespace-nowrap text-[20px] font-bold leading-[1.15]">{tier.name}</h3>
        </div>
        <span className={`mt-[2px] shrink-0 rounded-full px-[10px] py-[3px] text-[12px] ${dark ? "bg-white/10 text-[#FFB27F]" : "bg-[#FCE6D6] text-[#B94E12]"}`}>
          Save {off}%
        </span>
      </div>
      <p className={`relative m-0 mt-[3px] text-[14px] ${dark ? "text-white/75" : "text-[#4B5466]"}`}>{tier.audience}</p>

      <div className="relative mt-[16px] flex items-end gap-[6px]">
        <span className="text-[46px] font-bold leading-[0.9] tracking-[-0.04em] lg:text-[40px] xl:text-[46px]">${tier.price}</span>
        <span className={`whitespace-nowrap pb-[3px] text-[14px] ${dark ? "text-white/75" : "text-[#4B5466]"}`}>/ year</span>
        <s
          aria-label={`Regular price $${tier.was}`}
          className={`ml-auto pb-[3px] text-[16px] ${dark ? "text-white/60 decoration-white/60" : "text-[#6B7280] decoration-[#6B7280]"}`}
        >
          ${tier.was}
        </s>
      </div>
      <p className={`relative m-0 mt-[8px] text-[13.5px] font-medium ${dark ? "text-[#FFB27F]" : "text-[#C4561A]"}`}>{tier.note}</p>

      <Link
        to="/contact-us"
        aria-label={`Buy Pro for ${tier.name}`}
        className={`group relative mt-[16px] inline-flex items-center justify-center gap-[8px] rounded-[13px] py-[12px] text-[15px] font-semibold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 ${
          dark ? "shadow-[0_14px_30px_rgba(217,99,30,0.45)] hover:brightness-110" : "bg-[#0B1220] hover:bg-[#1A2233]"
        }`}
        style={dark ? { background: ACCENT_GRADIENT } : undefined}
      >
        Buy now
        <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>

      <ul className={`relative m-0 mt-[18px] flex list-none flex-col gap-[9px] border-t border-dashed p-0 pt-[16px] ${dark ? "border-white/15" : "border-[#0B1220]/[0.12]"}`}>
        {tier.features.map((feature) => (
          <FeatureItem key={feature} dark={dark}>
            {feature}
          </FeatureItem>
        ))}
      </ul>
    </article>
  );
}

/** The three Pro plans inside one tinted frame with a "Pro" label on top. */
function ProGroup() {
  return (
    <section
      aria-labelledby="pro-plans-title"
      className="relative rounded-[30px] border-[1.5px] border-dashed border-[#D9631E]/40 bg-[#FCE6D6]/40 px-[12px] pb-[14px] pt-[34px] sm:px-[14px] md:pt-[46px]"
    >
      <h3
        id="pro-plans-title"
        className="absolute -top-[17px] left-1/2 m-0 inline-flex -translate-x-1/2 items-center gap-[8px] whitespace-nowrap rounded-full bg-[#0B1220] px-[18px] py-[7px] text-[14px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_10px_24px_rgba(11,18,32,0.25)]"
      >
        <Sparkles className="h-[14px] w-[14px] text-[#FFB27F]" aria-hidden="true" />
        Pro
        <span className="text-[12px] font-medium normal-case tracking-normal text-white/70">· choose your websites</span>
      </h3>
      <div className="grid grid-cols-1 items-start gap-[22px] md:grid-cols-3 md:gap-[14px]">
        {proTiers.map((tier) => (
          <ProTierCard key={tier.name} tier={tier} />
        ))}
      </div>
    </section>
  );
}

/** Priced on request, for needs beyond 10 websites. */
function CustomCard() {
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
      <Link
        to="/contact-us"
        className="group relative mt-[20px] inline-flex items-center justify-center gap-[8px] rounded-[13px] bg-white py-[13px] text-[15px] font-bold text-[#0B1220] no-underline shadow-[0_14px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF4EC]"
      >
        Talk to our team
        <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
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
          <Link to="/refund-policy" className="text-[#E6B94A] underline underline-offset-[3px] hover:text-[#F7D77E]">
            refund policy
          </Link>
          .
        </p>
      </div>
      <Link
        to="/refund-policy"
        className="group relative inline-flex md:mr-[8px] items-center gap-[8px] whitespace-nowrap rounded-[14px] border-[1.5px] border-[#E6B94A]/60 px-[22px] py-[13px] text-[15px] font-semibold text-[#FFF8E6] no-underline transition-all duration-300 hover:border-[#E6B94A] hover:bg-[#E6B94A]/10"
      >
        Read refund policy
        <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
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
            Start free, upgrade when you’re ready, or tailor a plan to your exact requirements.
          </p>
        </div>

        {/* Free | Pro (1 / 3 / 10 websites) | Custom.
            Below lg: Free and Custom share a row, the Pro group sits full width under them. */}
        <div className="mx-auto mt-[48px] grid max-w-[520px] grid-cols-1 items-start gap-[30px] sm:max-w-[1460px] sm:grid-cols-2 sm:gap-x-[18px] lg:grid-cols-[1fr_3.5fr_1fr] lg:gap-[16px]">
          <div className="sm:order-1 lg:pt-[46px]">
            <FreeCard />
          </div>
          <div className="sm:order-3 sm:col-span-2 lg:order-2 lg:col-span-1">
            <ProGroup />
          </div>
          <div className="sm:order-2 lg:order-3 lg:pt-[46px]">
            <CustomCard />
          </div>
        </div>

        {/* Money-back guarantee, full width */}
        <div className="mx-auto mt-[22px] max-w-[1460px]">
          <GuaranteeCard />
        </div>
      </div>
    </section>
  );
}
