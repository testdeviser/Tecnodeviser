import { Code2, PenTool, Rocket, Search, type LucideIcon } from "lucide-react";
import ellipseBs from "../../assets/images/Ellipse_sec-1.png";

type Step = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  {
    title: "Discover & Define",
    description:
      "We deep-dive into your goals, audience, competitive landscape and market trends. AI analysis surfaces hidden opportunities others miss.",
    icon: Search,
  },
  {
    title: "Strategy & Design",
    description:
      "Our team crafts the architecture, UX wireframes and content strategy, with AI-assisted prototyping to validate before the full build.",
    icon: PenTool,
  },
  {
    title: "Build & Integrate",
    description:
      "We ship in focused sprints with demos at every milestone. AI-powered workflows ensure nothing slips: quality stays high, deadlines stay real.",
    icon: Code2,
  },
  {
    title: "Launch & Scale",
    description:
      "Go live with confidence. Post-launch, we monitor, optimise and iterate using real data to keep your digital presence growing.",
    icon: Rocket,
  },
];

const ProcessSteps = () => {
  return (
    <section
      className="overflow-hidden relative py-[120px] bg-cover bg-no-repeat bg-center max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
      style={{ backgroundImage: `url(${ellipseBs})` }}
    >
      <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
        <div className="flex flex-col gap-[64px] max-xl:gap-[48px] max-md:gap-[36px] max-sm:gap-[28px]">
          {/* Heading */}
          <div className="max-w-[720px] mx-auto w-full flex flex-col items-center gap-5 text-center max-sm:gap-3">
            <span className="w-fit rounded-full border border-[#01BDD0] px-[24px] py-[8px] font-instrument text-[16px] leading-[20px] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-sm:text-[13px] max-sm:px-[16px] max-sm:py-[5px]">
              Our Process
            </span>
            <h2 className="font-instrument font-bold text-[52px] leading-[62px] text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
              How We Build Innovative{" "}
              <span className="whitespace-nowrap bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent">
                AI Solutions
              </span>
            </h2>
            <p className="font-dm text-[18px] leading-[28px] text-[#111111]/70 max-sm:text-[16px] max-sm:leading-[24px]">
              A clear, four-step path from first idea to a product that keeps
              growing, with AI working alongside our team at every stage.
            </p>
          </div>

          {/* Steps */}
          <ol className="relative grid grid-cols-4 gap-[28px] max-xl:gap-[20px] list-none m-0 p-0 max-lg:grid-cols-2 max-lg:gap-[24px] max-sm:grid-cols-1 max-sm:max-w-[560px] max-sm:mx-auto max-sm:w-full max-sm:gap-[18px]">
            {/* Connector line through the icon markers (4-column layout only) */}
            <span
              aria-hidden="true"
              className="absolute top-[36px] left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[#047AF9] via-[#00C3D3] to-[#047AF9] opacity-30 max-lg:hidden"
            />

            {steps.map((step, index) => {
              const Icon = step.icon;
              const number = String(index + 1).padStart(2, "0");
              return (
                <li key={step.title} className="group relative flex flex-col items-center gap-[24px] max-lg:gap-0">
                  {/* Icon marker on the timeline (desktop only; smaller screens show the icon inside the card) */}
                  <div className="relative z-[1] max-lg:hidden rounded-full p-[2px] bg-gradient-to-br from-[#047AF9] to-[#00C3D3] shadow-[0_12px_28px_-10px_rgba(4,122,249,0.55)] transition-transform duration-300 group-hover:scale-110">
                    <div className="flex h-[70px] w-[70px] items-center justify-center rounded-full bg-white">
                      <Icon className="h-[28px] w-[28px] text-[#047AF9]" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="relative flex h-full w-full flex-col gap-3 overflow-hidden rounded-[24px] border border-[#E3EEF9] bg-white/85 p-[32px] backdrop-blur-sm shadow-[0_20px_40px_-28px_rgba(17,40,90,0.35)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#B9DDF7] group-hover:shadow-[0_28px_50px_-26px_rgba(4,122,249,0.45)] max-xl:p-[26px] max-sm:p-[22px] max-sm:rounded-[18px]">
                    {/* Top accent that grows on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-[3px] w-[64px] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] transition-all duration-500 group-hover:w-full"
                    />
                    {/* Step label + faded number, on their own row so the number never sits behind the title */}
                    <div className="flex items-start justify-between gap-3 max-lg:items-center">
                      <div className="flex items-center gap-[14px]">
                        {/* Icon inside the card on tablet and mobile */}
                        <div aria-hidden="true" className="hidden max-lg:flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#047AF9] to-[#00C3D3] shadow-[0_10px_22px_-10px_rgba(4,122,249,0.6)] max-sm:h-[44px] max-sm:w-[44px] max-sm:rounded-[12px]">
                          <Icon className="h-[22px] w-[22px] text-white max-sm:h-[20px] max-sm:w-[20px]" strokeWidth={2} />
                        </div>
                        <span className="pt-[6px] max-lg:pt-0 font-instrument font-semibold text-[14px] leading-[18px] tracking-[0.14em] uppercase text-[#217EB9] max-sm:text-[13px]">
                          Step {number}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none -mt-[6px] max-lg:mt-0 font-instrument font-bold text-[56px] leading-none bg-gradient-to-b from-[#047AF9]/20 to-[#047AF9]/0 bg-clip-text text-transparent max-xl:text-[48px] max-sm:text-[44px]"
                      >
                        {number}
                      </span>
                    </div>
                    <h3 className="font-instrument font-semibold text-[24px] leading-[31px] text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px]">
                      {step.title}
                    </h3>
                    <p className="font-dm text-[17px] leading-[27px] text-[#111111]/75 max-sm:text-[15px] max-sm:leading-[24px]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
