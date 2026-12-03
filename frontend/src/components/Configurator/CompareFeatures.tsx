import { Check, Minus, Sparkles } from "lucide-react";

// Section — Compare features (desktop only; hidden below the md breakpoint).
// Plan-by-plan feature table that follows the Pricing section.
// Plans and features mirror PricingSection.tsx — keep both in sync.
// TODO confirm: Free plan's site limit and support channel.

type Cell = boolean | string;

type Plan = { name: string; price: string; popular?: boolean };

const plans: Plan[] = [
  { name: "Free", price: "$0" },
  { name: "Single Site", price: "$85" },
  { name: "Business", price: "$180", popular: true },
  { name: "Agency", price: "$340" },
];

type Row = { feature: string; values: Cell[]; premium?: boolean };

const all: Cell[] = [true, true, true, true];
const paid: Cell[] = [false, true, true, true];

const featureRows: Row[] = [
  { feature: "2D product configurator", values: all },
  { feature: "Real-time price calculation", values: all },
  { feature: "Colour swatches & image cards", values: all },
  { feature: "Built-in inquiry form", values: all },
  { feature: "Product categories, groups & subgroups", values: all },
  { feature: "Responsive design & shortcode integration", values: all },
  { feature: "3D interactive configurator", values: paid, premium: true },
  { feature: "WooCommerce cart & checkout", values: paid, premium: true },
  { feature: "Text, image & logo personalisation", values: paid, premium: true },
];

const detailRows: Row[] = [
  { feature: "Updates & support", values: ["Free forever", "1 year included", "1 year included", "1 year included"] },
  { feature: "Websites", values: ["Unlimited", "1", "3", "10"] },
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
  return <span className="text-[14.5px] leading-[1.4] text-[#3A4253]">{value}</span>;
}

/** Tints the popular plan's column so it reads as one highlighted strip. */
const colClass = (index: number) => (index === popularIndex ? "bg-[#FFF4EC]" : "");

export default function CompareFeatures() {
  return (
    <section
      id="compare"
      aria-labelledby="compare-title"
      className="relative bg-[#F6EEE6] font-['Golos_Text'] text-[#0B1220] max-md:hidden"
    >
      <div className="mx-auto w-full max-w-[1680px] px-[70px] pb-[88px] max-xxl:px-[48px]">
        <div className="mx-auto max-w-[1460px]">
          <h2 id="compare-title" className="m-0 text-[clamp(30px,2.2vw,38px)] font-bold tracking-[-0.03em] text-[#0B1220]">
            Compare <span className="text-[#D9631E]">features</span>
          </h2>

          <div className="mt-[24px] overflow-hidden rounded-[24px] border border-[#0B1220]/[0.08] bg-white shadow-[0_18px_48px_rgba(70,50,30,0.07)]">
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">Features included in each plan</caption>
              <colgroup>
                <col className="w-[36%]" />
                {plans.map((plan) => (
                  <col key={plan.name} />
                ))}
              </colgroup>

              <thead>
                <tr className="border-b border-[#0B1220]/[0.08] bg-[#FBF8F5]">
                  <th scope="col" className="px-[28px] py-[20px] text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#4B5466]">
                    Feature
                  </th>
                  {plans.map((plan, i) => (
                    <th
                      key={plan.name}
                      scope="col"
                      className={`px-[16px] py-[20px] text-center ${i === popularIndex ? "bg-[#FCE6D6]/70" : ""}`}
                    >
                      <span
                        className={`inline-flex items-center gap-[6px] text-[12.5px] font-semibold uppercase tracking-[0.12em] ${
                          plan.popular ? "text-[#D9631E]" : "text-[#4B5466]"
                        }`}
                      >
                        {plan.popular && <Sparkles className="h-[12px] w-[12px]" aria-hidden="true" />}
                        {plan.name}
                      </span>
                      <span className="mt-[4px] block text-[20px] font-bold tracking-[-0.02em] text-[#0B1220]">
                        {plan.price}
                        <span className="text-[13px] font-normal text-[#4B5466]"> / year</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {featureRows.map((row) => (
                  <tr key={row.feature} className="border-b border-[#0B1220]/[0.06] transition-colors duration-200 hover:bg-[#FBF8F5]">
                    <th
                      scope="row"
                      className={`px-[28px] py-[17px] text-[15.5px] font-semibold ${row.premium ? "text-[#C4561A]" : "text-[#0B1220]"}`}
                    >
                      {row.feature}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={plans[i].name} className={`px-[16px] py-[17px] text-center ${colClass(i)}`}>
                        <CellValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}

                {detailRows.map((row, r) => (
                  <tr
                    key={row.feature}
                    className={`${r === 0 ? "border-t-2 border-[#0B1220]/[0.1]" : ""} border-b border-[#0B1220]/[0.06] last:border-b-0`}
                  >
                    <th scope="row" className="px-[28px] py-[18px] text-[15.5px] font-semibold text-[#0B1220]">
                      {row.feature}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={plans[i].name} className={`px-[16px] py-[18px] text-center ${colClass(i)}`}>
                        <CellValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
