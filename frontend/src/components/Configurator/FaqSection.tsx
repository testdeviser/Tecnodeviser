import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Headset, Plus } from "lucide-react";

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
    a: "Single Site covers 1 website, Business covers 3 and Agency covers 10. Need more? Our Custom plan is tailored to your requirements.",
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
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F6EEE6_0%,#FBF6F1_40%,#FFFFFF_100%)] font-['Golos_Text'] text-[#0B1220]"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[160px] top-[120px] h-[420px] w-[520px] rounded-full bg-[#E8752F]/[0.10] blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-[1680px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[64px] px-[70px] pt-[40px] pb-[88px] max-xxl:px-[48px]">
        {/* Heading + contact */}
        <div className="sticky top-[110px]">
          <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            FAQ
          </p>
          <h2 id="faq-title" className="m-0 mt-[12px] text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em]">
            Frequently Asked
            <br />
            <span className="text-[#D9631E]">Questions</span>
          </h2>
          <p className="m-0 mt-[16px] max-w-[440px] text-[17px] leading-[1.6] text-[#3A4253]">
            Everything you need to know about setting up and selling with the product configurator.
          </p>

          <div className="mt-[32px] flex max-w-[460px] items-center gap-[16px] rounded-[22px] border border-[#0B1220]/[0.07] bg-white px-[20px] py-[18px] shadow-[0_14px_34px_-26px_rgba(70,50,30,0.4)]">
            <span className="grid h-[48px] w-[48px] shrink-0 place-items-center rounded-[14px] text-white" style={{ background: "linear-gradient(180deg, #E8752F, #D9631E)" }}>
              <Headset className="h-[22px] w-[22px]" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <p className="m-0 text-[17px] font-bold">Still have questions?</p>
              <p className="m-0 text-[14px] text-[#3A4253]">Our team is happy to help.</p>
            </div>
            <Link
              to="/contact-us"
              className="group inline-flex items-center gap-[6px] whitespace-nowrap text-[14.5px] font-semibold text-[#D9631E] no-underline"
            >
              Contact us
              <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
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
                    className="flex w-full cursor-pointer items-center justify-between gap-[20px] border-0 bg-transparent px-[24px] py-[20px] text-left text-[18px] font-semibold text-[#0B1220]"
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
                    <p className="m-0 px-[24px] pb-[22px] text-[15.5px] leading-[1.65] text-[#3A4253]">{f.a}</p>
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
