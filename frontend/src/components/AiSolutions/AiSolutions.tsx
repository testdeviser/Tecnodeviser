import {
  aiImg1, aiImg2, aiImg3, aiImg4, aiImg5,
  aiImg6, aiImg7, aiImg8, aiImg9, aiImg10
} from "../../assets/images";

const aiSolutions = [
  { img: aiImg1, title: "Healthcare", description: "Smarter patient care, triage and records." },
  { img: aiImg2, title: "Education", description: "Personalised learning and student insights." },
  { img: aiImg3, title: "Real Estate", description: "Property search, pricing and lead scoring." },
  { img: aiImg4, title: "Fintech", description: "Fraud detection, risk and smart payments." },
  { img: aiImg5, title: "Travel", description: "Tailored trips, bookings and support." },
  { img: aiImg6, title: "Retail", description: "Recommendations, demand and stock planning." },
  { img: aiImg7, title: "Manufacturing", description: "Predictive maintenance and quality checks." },
  { img: aiImg8, title: "Logistics", description: "Route planning, tracking and forecasting." },
  { img: aiImg9, title: "Automotive", description: "Connected vehicles and smart diagnostics." },
  { img: aiImg10, title: "Hospitality", description: "Guest experience, bookings and service." },
];

const AiSolutions = () => {
  return (
    <section className="latest_ai-section relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
      <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
        <div className="flex flex-col gap-[56px] max-xl:gap-[44px] max-md:gap-[32px] max-sm:gap-[24px]">
          {/* Heading */}
          <div className="max-w-[880px] mx-auto w-full flex flex-col items-center gap-5 text-center max-sm:gap-3">
            <span className="w-fit rounded-full border border-[#01BDD0] px-[24px] py-[8px] font-instrument text-[16px] leading-[20px] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-sm:text-[13px] max-sm:px-[16px] max-sm:py-[5px]">
              Industries We Serve
            </span>
            <h2 className="font-instrument font-bold text-[52px] leading-[62px] text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
              AI Solutions For Every{" "}
              <span className="bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent">
                Industry
              </span>
            </h2>
            <p className="max-w-[640px] font-dm text-[18px] leading-[28px] text-[#111111]/70 max-sm:text-[16px] max-sm:leading-[24px]">
              Whatever your sector, we shape AI around how your business
              already works, so it solves real problems from day one.
            </p>
          </div>

          {/* Industries */}
          <ul className="grid grid-cols-5 gap-[24px] list-none m-0 p-0 max-xl:gap-[20px] max-lg:grid-cols-2 max-lg:gap-[16px] max-sm:gap-[12px]">
            {aiSolutions.map((item) => (
              <li
                key={item.title}
                className="group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-[#217EB9]/10 bg-white p-[28px] shadow-[0_6px_24px_-18px_rgba(33,126,185,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#217EB9]/30 hover:shadow-[0_18px_40px_-20px_rgba(33,126,185,0.45)] max-xl:p-[22px] max-xl:gap-4 max-lg:flex-row max-lg:items-center max-lg:p-[18px] max-sm:flex-col max-sm:items-start max-sm:p-[16px] max-sm:gap-3 max-sm:rounded-[14px]"
              >
                {/* accent bar that grows on hover */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-0 bg-gradient-to-r from-[#047AF9] to-[#00C3D3] transition-all duration-500 group-hover:w-full"
                />
                <span className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_8px_20px_-12px_rgba(33,126,185,0.5)] ring-1 ring-[#217EB9]/10 transition-transform duration-300 group-hover:scale-105 max-xl:h-[60px] max-xl:w-[60px] max-sm:h-[50px] max-sm:w-[50px] max-sm:rounded-xl">
                  <img
                    src={item.img}
                    alt=""
                    aria-hidden="true"
                    className="h-[44px] w-[44px] object-contain max-xl:h-[36px] max-xl:w-[36px] max-sm:h-[30px] max-sm:w-[30px]"
                  />
                </span>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <h3 className="font-instrument font-semibold text-[22px] leading-[30px] text-[#111111] max-xl:text-[20px] max-xl:leading-[28px] max-sm:text-[17px] max-sm:leading-[24px]">
                    {item.title}
                  </h3>
                  <p className="font-dm text-[16px] leading-[24px] text-[#111111]/65 max-xl:text-[15px] max-xl:leading-[22px] max-sm:text-[13px] max-sm:leading-[19px]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AiSolutions;
