import { useState } from "react";
import { Plus } from "lucide-react";

// Section — FAQ (desktop).
// Sticky heading and contact card on the left, accordion on the right.
// Answers are based on the plugin's Free / Pro feature list and the pricing on this page.
// TODO confirm: refund terms and anything marked below match the final product.

const faqs: { q: string; a: string }[] = [
  {
    q: "What’s the difference between the 2D and 3D configurator?",
    a: "2D uses layered product images, so it’s fast and works with your existing photography. 3D loads a GLB or glTF model that shoppers can rotate and inspect while colours and parts change live. Pro plans include both, and you can choose per product.",
  },
  {
    q: "Does it work with WooCommerce?",
    a: "Yes. On Pro plans, configured products go straight to the WooCommerce cart with dynamic pricing, a snapshot of the configuration and every selection saved in the order details.",
  },
  {
    q: "Can I use it on a WordPress site without WooCommerce?",
    a: "Yes. Embed the configurator anywhere with its shortcode and collect requests through the built-in inquiry form, or connect Contact Form 7 and WPForms on Pro.",
  },
  {
    q: "Which page builders are supported?",
    a: "The shortcode works in any compatible page builder. Pro adds native integrations for Elementor, WPBakery, Avada (Fusion Builder), Divi Builder and Gutenberg blocks.",
  },
  {
    q: "How is the price calculated?",
    a: "Each option can add its own price, and the total updates in real time as shoppers make their choices. Pro also supports per-unit pricing with the range slider.",
  },
  {
    q: "Can customers add their own text or images?",
    a: "Yes, on Pro. Shoppers can type names, initials or engraving text, add notes, and upload logos, artwork or reference images.",
  },
  {
    q: "How many websites can I use it on?",
    a: "Free works on 1 website. Pro comes in three plans: 1 website, up to 3 websites or up to 10 websites. Need more? Our Custom plan is tailored to your requirements.",
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Yes. Every paid plan comes with a 30-day money-back guarantee, subject to our refund policy.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState(0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative overflow-clip bg-[linear-gradient(180deg,#F6EEE6_0%,#FBF6F1_40%,#FFFFFF_100%)] font-['Golos_Text'] text-[#0B1220]"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[280px] top-[0px] h-[660px] w-[760px] bg-[radial-gradient(closest-side,rgba(232,117,47,0.1),rgba(232,117,47,0.038)_55%,transparent)]" />

      <div className="relative mx-auto grid w-full max-w-[1680px] grid-cols-1 items-start gap-[28px] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-[48px] lg:gap-[64px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pt-[40px] pb-[56px] sm:pb-[72px] lg:pb-[88px]">
        {/* Heading + contact */}
        <div className="md:sticky md:top-[120px]">
          <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            FAQ
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
          </p>
          <h2 id="faq-title" className="m-0 mt-[12px] text-[clamp(30px,7.4vw,44px)] lg:text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em]">
            Frequently Asked
            <br />
            <span className="text-[#D9631E]">Questions</span>
          </h2>
          <p className="m-0 mt-[16px] max-w-[440px] text-[16px] sm:text-[17px] leading-[1.6] text-[#3A4253]">
            Everything you need to know about setting up and selling with the product configurator.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-[12px]">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-[20px] border bg-white transition-all duration-300 ${
                  on ? "border-[#D9631E]/35 shadow-[0_20px_40px_-28px_rgba(217,99,30,0.45)]" : "border-[#0B1220]/[0.07] hover:border-[#D9631E]/25"
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-[14px] border-0 bg-transparent px-[18px] py-[16px] text-left text-[16px] font-semibold sm:gap-[20px] sm:px-[24px] sm:py-[20px] sm:text-[18px] text-[#0B1220]"
                  >
                    {f.q}
                    <span
                      className={`grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full transition-all duration-300 ${
                        on ? "rotate-45 text-white" : "bg-[#FCE6D6] text-[#D9631E]"
                      }`}
                      style={on ? { background: "linear-gradient(180deg, #E8752F, #D9631E)" } : undefined}
                    >
                      <Plus className="h-[17px] w-[17px]" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!on}
                  className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
                  style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="m-0 px-[18px] pb-[18px] text-[15px] sm:px-[24px] sm:pb-[22px] sm:text-[15.5px] leading-[1.65] text-[#3A4253]">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
