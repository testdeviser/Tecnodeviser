import { useRef } from "react";
import type { ComponentType } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { ArDemo, BoxDemo, MugDemo, QuoteDemo, ShirtDemo, StoreDemo } from "./SolutionDemos";
import { useInView } from "./useInView";
import "./solutions.css";

// Section 04 — Our Product Configurator Solutions (desktop).
// 3×2 grid; each card has a looping CSS/SVG demo, title, description and CTA.
// CTAs go to the contact page for now, tagged with the configurator type so the
// enquiry form can preselect it later.

type Solution = {
  slug: string;
  title: string;
  description: string;
  cta: string;
  Demo: ComponentType;
};

const solutions: Solution[] = [
  {
    slug: "2d",
    title: "2D Product Configurator",
    description: "Image-based customization with layered visuals — fast, lightweight and ideal for apparel and print.",
    cta: "Explore 2D Configurator",
    Demo: ShirtDemo,
  },
  {
    slug: "3d",
    title: "3D Product Configurator",
    description: "Interactive 3D visualization with rotation, zoom and realistic materials customers can explore.",
    cta: "Explore 3D Configurator",
    Demo: BoxDemo,
  },
  {
    slug: "visual-customizer",
    title: "Visual Product Customizer",
    description: "Let customers add text, images and logos to create personalized designs in real time.",
    cta: "Start Personalizing",
    Demo: MugDemo,
  },
  {
    slug: "ecommerce",
    title: "Ecommerce Product Configurator",
    description: "Configurable products inside your online store — variants, live pricing and cart built in.",
    cta: "See Store Integration",
    Demo: StoreDemo,
  },
  {
    slug: "cpq",
    title: "CPQ Configurator",
    description: "Configure, Price & Quote — guide complex B2B products to an accurate quote in minutes.",
    cta: "Build Your CPQ",
    Demo: QuoteDemo,
  },
  {
    slug: "ar",
    title: "AR Product Configurator",
    description: "Let customers see products at true scale in their own space before they buy.",
    cta: "Try AR Preview",
    Demo: ArDemo,
  },
];

export default function SolutionsGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  // Card animations only run while the section is on screen.
  const { inView } = useInView(sectionRef, "0px");

  return (
    <section
      ref={sectionRef}
      id="solutions"
      aria-labelledby="solutions-title"
      data-playing={inView || undefined}
      className="sol-section relative bg-[#FBF8F5] font-['Golos_Text'] text-[#0B1220]"
    >
      <div className="mx-auto w-full max-w-[1680px] px-[70px] pt-[88px] pb-[40px] max-xxl:px-[48px]">
        <SectionHeading
          id="solutions-title"
          eyebrow="Our Solutions"
          title="Powerful Configurator Solutions"
          highlight="for Every Business"
          description="From simple colour pickers to complete configure-price-quote workflows — we build the configurator your product and sales process need."
        />

        <ul className="m-0 mt-[56px] grid list-none grid-cols-3 gap-[28px] p-0">
          {solutions.map(({ slug, title, description, cta, Demo }, index) => (
            <li key={slug}>
              <article className="group/card flex h-full flex-col rounded-[24px] border border-[#0B1220]/[0.07] bg-white p-[14px] shadow-[0_14px_40px_rgba(70,50,30,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D9631E]/30 hover:shadow-[0_26px_56px_rgba(217,99,30,0.13)]">
                <div className="relative h-[240px] overflow-hidden rounded-[16px] bg-[radial-gradient(circle_at_50%_55%,#FFFFFF_0%,#F6F0EA_75%)]">
                  <Demo />
                </div>

                <div className="flex flex-1 flex-col px-[12px] pb-[10px] pt-[20px]">
                  <span className="text-[13px] font-semibold tracking-[0.12em] text-[#D9631E]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="m-0 mt-[6px] text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[#0B1220]">{title}</h3>
                  <p className="mb-0 mt-[8px] font-['Golos_Text'] text-[15px] leading-[1.55] text-[#3A4253]">{description}</p>
                  <Link
                    to={`/contact-us?type=${slug}`}
                    className="mt-auto inline-flex items-center gap-[8px] self-start pt-[18px] text-[15px] font-semibold text-[#D9631E] no-underline transition-colors duration-300 hover:text-[#B94E12]"
                  >
                    {cta}
                    <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover/card:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
