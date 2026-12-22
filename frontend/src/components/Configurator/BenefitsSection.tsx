import { ArrowRight, BarChart3, Blocks, Bookmark, Calculator, ClipboardCheck, PackageCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PRICING_HREF } from "./configurator.data";

// Section — Benefits (follows Compare features).
// Features says what the plugin does; this says what the store owner gains from it.
// All six benefits are in every Pro plan (see the Pro rows in CompareFeatures.tsx
// and the docs pages they come from).
// Phones: one compact column, icon beside the text. Tablets (640px+): two columns. Desktop (lg+): three.

type Benefit = { title: string; text: string; icon: LucideIcon };

const benefits: Benefit[] = [
  {
    title: "Know exactly what to make",
    text: "Each WooCommerce order lists every choice, with a picture of the finished design.",
    icon: ClipboardCheck,
  },
  {
    title: "Stop pricing by hand",
    text: "Option prices add up as customers choose, and the same total goes to the cart.",
    icon: Calculator,
  },
  {
    title: "Never sell what you’ve run out of",
    text: "Track stock for each option. Sold-out choices can’t be added to the cart.",
    icon: PackageCheck,
  },
  {
    title: "Give shoppers a reason to return",
    text: "They can save a design, share its link or download it as a PDF, then pick up where they left off.",
    icon: Bookmark,
  },
  {
    title: "Keep the site you already have",
    text: "Add it to your pages in Elementor, WPBakery, Avada, Divi or Gutenberg.",
    icon: Blocks,
  },
  {
    title: "See which options sell",
    text: "Follow views, selections, cart adds and revenue in one dashboard.",
    icon: BarChart3,
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="relative overflow-hidden bg-[#0B1220] font-['Golos_Text'] text-white">
      {/* Warm light behind the heading (a gradient, not a blur: blurs flicker on iOS) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[220px] -top-[300px] h-[600px] w-[600px] sm:-left-[260px] sm:-top-[420px] sm:h-[900px] sm:w-[900px] bg-[radial-gradient(closest-side,rgba(217,99,30,0.32),rgba(217,99,30,0))]"
      />
      <div className="relative mx-auto w-full max-w-[1680px] px-[16px] py-[48px] xs:px-[20px] xs:py-[56px] sm:px-[32px] sm:py-[72px] lg:px-[48px] lg:py-[88px] xxl:px-[70px]">
        <div className="mx-auto max-w-[1460px]">
          <div className="flex flex-col gap-[24px] md:flex-row md:items-end md:justify-between md:gap-[40px] lg:gap-[64px]">
            <div>
              <h2
                id="benefits-title"
                className="m-0 text-[clamp(22px,7.4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em] text-white lg:text-[clamp(38px,2.8vw,50px)]"
              >
                Sell Customized Products
                <br />
                <span className="text-[#FF9A5C]">Without the Extra Work</span>
              </h2>
              <p className="m-0 mt-[14px] max-w-[620px] text-pretty sm:mt-[18px] text-[16px] leading-[1.6] text-white/80 sm:text-[17px]">
                Less checking, quoting and guesswork for your team. All of this comes with every Pro plan.
              </p>
            </div>
            <a
              href={PRICING_HREF}
              className="group inline-flex shrink-0 items-center justify-center gap-[10px] whitespace-nowrap xs:self-start rounded-[12px] bg-[linear-gradient(180deg,#D9631E,#C4561A)] px-[26px] py-[14px] text-[17px] font-semibold text-white no-underline transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:self-auto"
            >
              Choose a Pro Plan
              <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          <ul className="m-0 mt-[32px] grid list-none grid-cols-1 gap-x-[32px] gap-y-[22px] p-0 min-[640px]:grid-cols-2 min-[640px]:gap-y-[36px] sm:mt-[40px] sm:gap-x-[40px] lg:mt-[56px] lg:grid-cols-3 lg:gap-y-[48px] xl:gap-x-[56px]">
            {benefits.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex items-start gap-[16px] border-t border-white/[0.16] pt-[22px] min-[640px]:block min-[640px]:pt-[26px]">
                <Icon className="block h-[26px] w-[26px] shrink-0 text-[#FF9A5C] min-[640px]:h-[30px] min-[640px]:w-[30px]" strokeWidth={1.7} aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="m-0 text-balance text-[19px] min-[640px]:mt-[18px] min-[640px]:text-[21px] font-bold leading-[1.3] tracking-[-0.02em] text-white">{title}</h3>
                  <p className="m-0 mt-[6px] text-pretty text-[16px] leading-[1.55] text-white/75 min-[640px]:mt-[8px] min-[640px]:max-w-[400px] min-[640px]:leading-[1.6]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
