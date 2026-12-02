import { useRef } from "react";
import type { ComponentType, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import SectionHeading from "./SectionHeading";
import {
  CategoriesDemo,
  EnquiryDemo,
  GroupsDemo,
  LayoutsDemo,
  OptionStylesDemo,
  PreviewDemo,
  PricingDemo,
  ResponsiveDemo,
  ShortcodeDemo,
} from "./FeatureDemos";
import { PRICING_HREF } from "./configurator.data";
import { usePrefersReducedMotion } from "./motion";
import { useInView } from "./useInView";
import "./features.css";

// Section 05 — Powerful Features (desktop bento grid, 4 × 4).
// Large cards (Preview, Pricing, Layouts) carry interactive UI demos;
// the six small cards use CSS micro-animations. Anchor: #features (header nav).

const cardBase =
  "group/card flex flex-col rounded-[24px] border border-[#0B1220]/[0.07] bg-white shadow-[0_14px_40px_rgba(70,50,30,0.06)] transition-all duration-500 hover:-translate-y-1 hover:border-[#D9631E]/30 hover:shadow-[0_26px_56px_rgba(217,99,30,0.12)]";

function CardText({ title, text, size = "sm" }: { title: string; text: string; size?: "sm" | "lg" }) {
  return (
    <>
      <h3
        className={`m-0 font-bold tracking-[-0.02em] text-[#0B1220] ${
          size === "lg" ? "text-[24px] leading-[1.2]" : "text-[18px] leading-[1.25]"
        }`}
      >
        {title}
      </h3>
      <p className={`mb-0 mt-[6px] font-['Golos_Text'] leading-[1.5] text-[#3A4253] ${size === "lg" ? "text-[16px]" : "text-[14px]"}`}>
        {text}
      </p>
    </>
  );
}

function SmallCard({ title, text, Demo, className }: { title: string; text: string; Demo: ComponentType; className: string }) {
  return (
    <article className={`${cardBase} p-[14px] ${className}`}>
      <div className="flex h-[112px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-[#FBF8F5] px-[14px]">
        <Demo />
      </div>
      <div className="px-[8px] pb-[6px] pt-[16px]">
        <CardText title={title} text={text} />
      </div>
    </article>
  );
}

function LargeCard({ title, text, className, children }: { title: string; text: string; className: string; children: ReactNode }) {
  return (
    <article className={`${cardBase} p-[24px] ${className}`}>
      <CardText title={title} text={text} size="lg" />
      <div className="mt-[20px] min-h-0 flex-1">{children}</div>
    </article>
  );
}

export default function FeaturesBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const { inView } = useInView(sectionRef, "0px");
  const reduced = usePrefersReducedMotion();
  const demo = { playing: inView, reduced };

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-labelledby="features-title"
      data-playing={inView || undefined}
      className="ft-section relative bg-white font-['Golos_Text'] text-[#0B1220]"
    >
      <div className="mx-auto w-full max-w-[1680px] px-[70px] py-[88px] max-xxl:px-[48px]">
        <SectionHeading
          id="features-title"
          eyebrow="Powerful Features"
          title="Everything You Need to Build"
          highlight="Smarter Product Configurators"
          description="Flexible configuration tools designed for customizable products and interactive customer experiences."
        />

        <div className="mt-[56px] grid grid-cols-4 grid-rows-[repeat(4,minmax(236px,auto))] gap-[20px]">
          {/* Row 1–2: Preview (2×2) | Pricing (2×1) / Categories + Groups */}
          <LargeCard
            title="Real-Time Product Preview"
            text="Display product visuals based on customer selections."
            className="col-span-2 row-span-2"
          >
            <PreviewDemo {...demo} />
          </LargeCard>

          <article className={`${cardBase} col-span-2 flex-row items-center gap-[28px] p-[24px]`}>
            <div className="w-[38%] shrink-0">
              <CardText title="Dynamic Pricing" text="Recalculate the total as customers select additional options." size="lg" />
            </div>
            <div className="flex min-w-0 flex-1 items-center self-stretch rounded-[16px] bg-[#FBF8F5] p-[14px]">
              <PricingDemo {...demo} />
            </div>
          </article>

          <SmallCard
            title="Product Categories"
            text="Organize different product types within a structured configuration."
            Demo={CategoriesDemo}
            className=""
          />
          <SmallCard
            title="Groups & Subgroups"
            text="Simplify complex products with organized option hierarchies."
            Demo={GroupsDemo}
            className=""
          />

          {/* Row 3–4: Option styles + Enquiry / Responsive + Shortcode | Layouts (2×2) */}
          <SmallCard
            title="Multiple Option Styles"
            text="Create selections using buttons, swatches, images and dropdowns."
            Demo={OptionStylesDemo}
            className="col-start-1 row-start-3"
          />
          <SmallCard
            title="Custom Enquiry Forms"
            text="Collect customer information alongside product selections."
            Demo={EnquiryDemo}
            className="col-start-2 row-start-3"
          />
          <LargeCard
            title="Flexible Layouts"
            text="Choose a configuration interface that suits your website."
            className="col-span-2 col-start-3 row-span-2 row-start-3"
          >
            <LayoutsDemo {...demo} />
          </LargeCard>
          <SmallCard
            title="Responsive Design"
            text="Deliver an accessible configuration experience across screen sizes."
            Demo={ResponsiveDemo}
            className="col-start-1 row-start-4"
          />
          <SmallCard
            title="Shortcode Integration"
            text="Place individual configurators on WordPress pages."
            Demo={ShortcodeDemo}
            className="col-start-2 row-start-4"
          />
        </div>

        {/* CTA */}
        <div className="mt-[48px] flex items-center justify-center gap-[28px]">
          <a
            href={PRICING_HREF}
            className="group inline-flex items-center gap-[10px] rounded-[12px] bg-[linear-gradient(180deg,#E8752F,#D9631E)] px-[26px] py-[14px] text-[17px] font-semibold text-white no-underline shadow-[0_12px_28px_rgba(217,99,30,0.35)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <Download className="h-[19px] w-[19px] transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            Download Plugin
          </a>
          <Link
            to="/contact-us?type=custom"
            className="group inline-flex items-center gap-[8px] text-[17px] font-semibold text-[#0B1220] no-underline transition-colors duration-300 hover:text-[#D9631E]"
          >
            Need something custom? Talk to us
            <ArrowRight className="h-[18px] w-[18px] text-[#D9631E] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
