import { useRef } from "react";
import type { ComponentType } from "react";
import SectionHeading from "./SectionHeading";
import { ArDemo, BoxDemo, MugDemo, QuoteDemo, ShirtDemo, StoreDemo } from "./SolutionDemos";
import { useInView } from "./useInView";
import "./solutions.css";

// Section 04 — Our Product Configurator Solutions (desktop).
// 3×2 grid; each card has a looping CSS/SVG demo, title and description.

type Solution = {
  slug: string;
  title: string;
  description: string;
  Demo: ComponentType;
};

const solutions: Solution[] = [
  {
    slug: "2d",
    title: "2D Product Configurator",
    description: "Image-based customization with layered visuals — fast, lightweight and ideal for apparel and print.",
    Demo: ShirtDemo,
  },
  {
    slug: "3d",
    title: "3D Product Configurator",
    description: "Interactive 3D visualization with rotation, zoom and realistic materials customers can explore.",
    Demo: BoxDemo,
  },
  {
    slug: "visual-customizer",
    title: "Visual Product Customizer",
    description: "Let customers add text, images and logos to create personalized designs in real time.",
    Demo: MugDemo,
  },
  {
    slug: "ecommerce",
    title: "Ecommerce Product Configurator",
    description: "Configurable products inside your online store — variants, live pricing and cart built in.",
    Demo: StoreDemo,
  },
  {
    slug: "cpq",
    title: "CPQ Configurator",
    description: "Configure, Price & Quote — guide complex B2B products to an accurate quote in minutes.",
    Demo: QuoteDemo,
  },
  {
    slug: "ar",
    title: "AR Product Configurator",
    description: "Let customers see products at true scale in their own space before they buy.",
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
      <div className="mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pt-[56px] sm:pt-[72px] lg:pt-[88px] pb-[44px] sm:pb-[60px]">
        <SectionHeading
          id="solutions-title"
          eyebrow="Our Solutions"
          title="Powerful Configurator Solutions"
          highlight="for Every Business"
          description="From simple colour pickers to complete configure-price-quote workflows — we build the configurator your product and sales process need."
        />

        <ul className="m-0 mt-[36px] grid list-none grid-cols-1 gap-[18px] p-0 sm:mt-[56px] sm:grid-cols-2 sm:gap-[24px] md:grid-cols-3 lg:gap-[28px]">
          {solutions.map(({ slug, title, description, Demo }, index) => (
            <li key={slug}>
              <article className="group/card flex h-full flex-col rounded-[24px] border border-[#0B1220]/[0.07] bg-white p-[14px] shadow-[0_14px_40px_rgba(70,50,30,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D9631E]/30 hover:shadow-[0_26px_56px_rgba(217,99,30,0.13)]">
                <div className="relative h-[220px] overflow-hidden sm:h-[240px] rounded-[16px] bg-[radial-gradient(circle_at_50%_55%,#FFFFFF_0%,#F6F0EA_75%)]">
                  <Demo />
                </div>

                <div className="flex flex-1 flex-col px-[12px] pb-[10px] pt-[20px]">
                  <span className="text-[13px] font-semibold tracking-[0.12em] text-[#D9631E]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="m-0 mt-[6px] text-[20px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-[#0B1220]">{title}</h3>
                  <p className="mb-0 mt-[8px] font-['Golos_Text'] text-[15px] leading-[1.55] text-[#3A4253]">{description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
