import ellipseBs from "../../assets/images/Ellipse_sec-1.png";
import stepLine from "../../assets/images/step_line-img.png";

const steps = [
  {
    label: "Step-01",
    title: "Discover & Define",
    description:
      "We deep-dive into your goals, audience, and competitive landscape, and market trends. AI analysis surfaces hidden opportunities others miss.",
  },
  {
    label: "Step-02",
    title: "Strategy & Design",
    description:
      "Our team crafts the architecture, UX wireframes, and content strategy — with AI-assisted prototyping to validate before full build.",
  },
  {
    label: "Step-03",
    title: "Build & Integrate",
    description:
      "We ship in focused sprints with demos at every milestone. AI-powered workflows ensure nothing slips—quality stays high, deadlines stay real.",
  },
  {
    label: "Step-04",
    title: "Launch & Scale",
    description:
      "Go live with confidence. Post-launch, we monitor, optimise, and iterate using real data to keep your digital presence growing.",
  },
];

const ProcessSteps = () => {
  return (
    <section
      className="overflow-hidden relative py-[120px] bg-cover bg-no-repeat bg-center max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
      style={{ backgroundImage: `url(${ellipseBs})` }}
    >
      <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
        <div className="flex flex-col gap-[44px] max-xl:gap-[30px] max-sm:gap-[20px]">

          {/* Title */}
          <div className="max-w-[656px] mx-auto w-full">
            <h2 className="text-center font-instrument font-bold text-[52px] leading-[62px] text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
              How We Build Innovative AI Solutions
            </h2>
          </div>

          {/* Steps */}
          <div
            className="relative flex flex-wrap gap-[91px] max-xl:gap-[30px] max-sm:gap-[15px] max-sm:gap-y-[20px] before:content-[''] max-md:before:content-none max-md:after:content-none before:absolute before:top-[22.5px] before:right-full before:w-screen before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat before:bg-[length:100%_100%] before:bg-center before:z-[1] after:content-[''] after:absolute after:top-[22.5px] after:left-full after:w-screen after:h-[1px] after:bg-[image:var(--line-bg)] after:bg-no-repeat after:bg-[length:100%_100%] after:bg-center after:z-[1]"
            style={{ "--line-bg": `url(${stepLine})` } as React.CSSProperties}
          >
            {steps.map((step, index) => (
              <div
                key={step.label}
                className={`relative flex flex-col items-center gap-6 max-xl:gap-[20px] max-sm:gap-[15px] w-[calc(25%-68.25px)] max-xl:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full
                  before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat max-md:before:content-none
                  ${index < steps.length - 1
                    ? "before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] max-xl:before:w-[calc(100%+30px)]"
                    : ""
                  }`}
              >
                {/* Step pill */}
                <div className="inline-flex relative z-[2]">
                  <span className="font-instrument font-medium text-[22px] leading-[26px] text-center capitalize text-[#217EB9] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px] max-sm:text-[16px] max-sm:leading-[20px] max-sm:px-[20px] max-sm:py-[5px]">
                    {step.label}
                  </span>
                </div>

                {/* Step content */}
                <div className="flex flex-col items-center gap-2">
                  <h6 className="font-instrument font-semibold text-[24px] leading-[31px] text-center text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {step.title}
                  </h6>
                  <p className="font-dm font-normal text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
