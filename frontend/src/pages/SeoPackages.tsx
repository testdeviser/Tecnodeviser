import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import lifeBanner from "../assets/images/content-new.png";
import privacyImg from "../assets/images/privacy.png";
import tickSvg from "../assets/images/tick.svg";
import shapeSvg from "../assets/images/shape.svg";
import tabsIcon from "../assets/images/tabs-icon.svg";
import securImg from "../assets/images/secur-img.png";
import ReviewSlider from "../components/ReviewSlider/ReviewSlider";
import SliderLib from "react-slick";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Slider = (SliderLib as any).default ?? SliderLib;
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  partnerLogo1,
  partnerLogo2,
  partnerLogo3,
  partnerLogo4,
  partnerLogo5,
  partnerLogo6,
} from "../assets/images";

/* =========================================================
   SEO PRICING TYPES & DATA
========================================================= */

type BillingCycle = "Monthly" | "Quarterly" | "Half-Yearly" | "Yearly";

type Plan = {
  name: string;
  rates: Record<BillingCycle, string>;
  popular?: boolean;
};

const billingCycles: BillingCycle[] = [
  "Monthly",
  "Quarterly",
  "Half-Yearly",
  "Yearly",
];

const plans: Plan[] = [
  {
    name: "Bronze",
    rates: {
      Monthly: "12,000",
      Quarterly: "11,400",
      "Half-Yearly": "10,800",
      Yearly: "10,200",
    },
  },
  {
    name: "Silver",
    rates: {
      Monthly: "20,000",
      Quarterly: "19,000",
      "Half-Yearly": "18,000",
      Yearly: "17,000",
    },
    popular: true,
  },
  {
    name: "Gold",
    rates: {
      Monthly: "30,000",
      Quarterly: "28,500",
      "Half-Yearly": "27,000",
      Yearly: "25,500",
    },
  },
  {
    name: "Platinum",
    rates: {
      Monthly: "50,000",
      Quarterly: "47,500",
      "Half-Yearly": "45,000",
      Yearly: "42,500",
    },
  },
];

const features: Array<{
  name: string;
  values: string[];
}> = [
  {
    name: "Keywords",
    values: [
      "10 - 25 Keywords",
      "25 - 50 Keywords",
      "50 - 75 Keywords",
      "Unlimited Keywords",
    ],
  },
  {
    name: "SEO Audit Report",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "Content Duplicacy Check",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "Competition Analysis",
    values: ["no", "yes", "yes", "yes"],
  },
  {
    name: "Initial Backlinks Analysis",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "Initial Rank Report",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "Sitemap Implementation (HTML & XML)",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "On-Page Optimization (Meta, Image, Content)",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "Off-Page Optimization (Social Bookmarking, Blog Submission)",
    values: ["no", "yes", "yes", "yes"],
  },
  {
    name: "W3C Validation",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "Robots-txt Implementation",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "Internal Web Page Linking",
    values: ["yes", "yes", "yes", "yes"],
  },
  {
    name: "SEO Optimized Articles (Per Month)",
    values: ["3 - 5 Articles", "5 - 8 Articles", "8 - 12 Articles", "yes"],
  },
  {
    name: "Backlinks (Per Month)",
    values: ["50 - 100", "100 - 200", "200 - 300", "300 - 500"],
  },
  {
    name: "Monthly SEO Report",
    values: ["yes", "yes", "yes", "yes"],
  },
];

/* =========================================================
   CHECK ICON
========================================================= */

const CheckIcon = () => (
  <span className="relative inline-flex h-[24px] w-[24px] shrink-0 max-sm:h-[20px] max-sm:w-[20px]">
    <img src={tickSvg} alt="tick" />
  </span>
);

const faqData = [
  {
    question: "How Long Does It Take To See Results From SEO?",
    answer:
      "Most clients begin seeing measurable improvements within 30 days. During the first week, we conduct a full site health audit, optimize your structure, install tracking codes, and submit your profiles to major search engines. Ongoing results build month over month.",
  },
  {
    question: "How Quickly Can My Website Be Fully Optimized?",
    answer:
      "The timeframe depends on your website's size and current condition. Most websites can be fully optimized within two to six weeks.",
  },
  {
    question: "What Makes Your SEO Services Different From Competitors?",
    answer:
      "We create customized strategies using transparent reporting, detailed research, and measurable goals.",
  },
  {
    question: "How Is Pricing Determined For Different SEO Packages?",
    answer:
      "Pricing is based on your website size, competition, target locations, keywords, and required services.",
  },
  {
    question: "Are Your SEO Practices Compliant With Search Engine Guidelines?",
    answer:
      "Yes. We use ethical SEO techniques that comply with current search engine guidelines.",
  },
  {
    question: "How Do I Track The Progress And Results Of My SEO Campaign?",
    answer:
      "You will receive regular reports covering rankings, traffic, conversions, and completed optimization work.",
  },
];

const SeoPackages = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const [activeCycle, setActiveCycle] = useState<BillingCycle>("Monthly");

  const toggleFaq = (index: number) => {
    setActiveFaq((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <>
      <Header />
      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end gap-[74px] max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
                  SEO Packages
                </span>
              </div>
              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  {" "}
                  AI-Powered SEO Packages That Deliver Sustainable Growth{" "}
                </h1>
                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  Ranking higher on search engines requires exceptional digital
                  experiences that users trust. At TechnoDeviser, our SEO
                  packages combine expertise, AI insights, strategic content,
                  and ethical optimization to boost visibility and attract
                  qualified traffic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/***** life at techno section  start from here  *******/}
      <section
        className="abt_our-success-sec relative bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px]"
        style={{ backgroundImage: `url(${lifeBanner})` }}
      >
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="relative flex gap-[60px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] flex-wrap items-center">
            <div className="tech_life-lft w-[790px] flex flex-col gap-[16px] max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:w-full max-sm:gap-[10px]">
              <h2 className="max-w-[550px] glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#fff] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-md:max-w-full">
                Choose the Best Pricing Plan for You
              </h2>

              <div className="tech_text-outer flex flex-col gap-[8px]">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                  It is very important to select a proper pricing plan that
                  would fit your business marketing. When quoting your business,
                  you should receive complete transparency regarding what each
                  package consists of so you can consider the right partner for
                  your business. Techno Deviser provides an individual solution
                  regarding various solutions like Digital Marketing Services at
                  very affordable prices, affordable SEO Services, PPC Solution,
                  and Web & Mobile App Development Services for every business
                  solution.
                </p>
              </div>
            </div>
            <div className="tech_life-ryt w-[calc(100%-850px)]  max-xl:w-[calc(50%-15px)] flex flex-wrap gap-[40px] max-xl:gap-[20px] max-lg:w-[calc(50%-10px)] max-md:w-full max-sm:gap-[15px]">
              <div className="w-[calc(50%-20px)] p-[24px] rounded-[12px] flex gap-[18px] bg-[rgba(0,128,190,0.24)] border border-[rgba(0,128,190,0.16)] backdrop-blur-[18px] max-xl:p-[20px] max-xl:w-[calc(50%-10px)] max-xl:gap-[10px] max-lg:p-[15px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="w-[32px] h-[32px] shrink-0 max-xl:w-[24px] max-xl:h-[24px] max-md:w-[20px] max-md:h-[20px] max-md:mt-[3px]">
                  <img
                    src={tickSvg}
                    alt="icon"
                    className="w-full h-full"
                  />
                </div>

                <div className="flex flex-col gap-[8px]  max-xl:w-[calc(100%-34px)] max-md:w-[calc(100%-30px)]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-white max-xl:text-[22px] max-xl:leading-[28px] max-md:text-[20px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Flexible Contracts
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[20px] leading-[160%] text-white max-xl:text-[18px] max-xl:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    Agreement that adapt to your needs
                  </p>
                </div>
              </div>
              <div className="w-[calc(50%-20px)] p-[24px] rounded-[12px] flex gap-[18px] bg-[rgba(0,128,190,0.24)] border border-[rgba(0,128,190,0.16)] backdrop-blur-[18px] max-xl:p-[20px] max-xl:w-[calc(50%-10px)] max-xl:gap-[10px] max-lg:p-[15px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="w-[32px] h-[32px] shrink-0 max-xl:w-[24px] max-xl:h-[24px] max-md:w-[20px] max-md:h-[20px] max-md:mt-[3px]">
                  <img
                    src={tickSvg}
                    alt="icon"
                    className="w-full h-full"
                  />
                </div>

                <div className="flex flex-col gap-[8px]  max-xl:w-[calc(100%-34px)] max-md:w-[calc(100%-30px)]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-white max-xl:text-[22px] max-xl:leading-[28px] max-md:text-[20px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Transparent Pricing
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[20px] leading-[160%] text-white max-xl:text-[18px] max-xl:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    No hidden fees or long-term commitments
                  </p>
                </div>
              </div>
              <div className="w-[calc(50%-20px)] p-[24px] rounded-[12px] flex gap-[18px] bg-[rgba(0,128,190,0.24)] border border-[rgba(0,128,190,0.16)] backdrop-blur-[18px] max-xl:p-[20px] max-xl:w-[calc(50%-10px)] max-xl:gap-[10px] max-lg:p-[15px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="w-[32px] h-[32px] shrink-0 max-xl:w-[24px] max-xl:h-[24px] max-md:w-[20px] max-md:h-[20px] max-md:mt-[3px]">
                  <img
                    src={tickSvg}
                    alt="icon"
                    className="w-full h-full"
                  />
                </div>

                <div className="flex flex-col gap-[8px]  max-xl:w-[calc(100%-34px)] max-md:w-[calc(100%-30px)]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-white max-xl:text-[22px] max-xl:leading-[28px] max-md:text-[20px] max-sm:text-[18px] max-sm:leading-[26px]">
                    50% Faster Results
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[20px] leading-[160%] text-white max-xl:text-[18px] max-xl:leading-[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                    Quick & proven strategies to boost growth
                  </p>
                </div>
              </div>
              <div className="w-[calc(50%-20px)] p-[24px] rounded-[12px] flex gap-[18px] bg-[rgba(0,128,190,0.24)] border border-[rgba(0,128,190,0.16)] backdrop-blur-[18px] max-xl:p-[20px] max-xl:w-[calc(50%-10px)] max-xl:gap-[10px] max-lg:p-[15px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="w-[32px] h-[32px] shrink-0 max-xl:w-[24px] max-xl:h-[24px] max-md:w-[20px] max-md:h-[20px] max-md:mt-[3px]">
                  <img
                    src={tickSvg}
                    alt="icon"
                    className="w-full h-full"
                  />
                </div>

                <div className="flex flex-col gap-[8px] max-xl:w-[calc(100%-34px)] max-md:w-[calc(100%-30px)]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-white max-xl:text-[22px] max-xl:leading-[28px] max-md:text-[20px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Customized Strategies
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[20px] leading-[160%] text-white max-xl:text-[18px] max-xl:leading-[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                    Personalized plans made just for your business goals
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/***** life at techno section  end here  *******/}

      {/************* SEO PRICING TABLE SECTION *************/}

      <section className="relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[80px] max-md:py-[60px] max-sm:py-[50px]">
        <div className="mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          {/* Billing Cycle */}
          <div className="mb-[54px] flex justify-center max-xl:mb-[30px] max-sm:mb-[15px]">
            <div className="flex w-full max-w-[598px] gap-3 overflow-x-auto rounded-full bg-white p-3 shadow-[0_4px_18px_rgba(33,126,185,0.35)]  max-sm:gap-2 max-sm:p-2 flex-wrap max-sm:rounded-[10px]">
              {billingCycles.map((cycle) => (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => setActiveCycle(cycle)}
                  className={`h-[54px] min-w-[134px] flex-1 cursor-pointer whitespace-nowrap rounded-full px-5 font-['DM_Sans'] text-[16px] font-semibold transition-all duration-300 max-xl:h-[46px] max-xl:min-w-[100px] max-sm:px-4 max-sm:text-[14px] max-sm:h-[40px] max-xs:min-w-full ${
                    activeCycle === cycle
                      ? "bg-[#217EB9] text-white shadow-[0_4px_12px_rgba(33,126,185,0.25)]"
                      : "bg-[#217EB9]/[0.08] text-[#1988c6] hover:bg-[#217EB9]/15"
                  }`}
                >
                  {cycle}
                </button>
              ))}
            </div>
          </div>

          {/* Table Horizontal Scroll */}
          <div className="overflow-x-auto pb-4 [scrollbar-color:#217EB9_#eaf5fa] [scrollbar-width:thin]">
            <div className="min-w-[1680px] overflow-visible pt-[47px] max-sm:min-w-[1200px] ">
              <div className="relative grid grid-cols-[441px_repeat(4,minmax(0,1fr))] overflow-visible rounded-[32px] border border-[#217EB9]/25 bg-white max-sm:grid-cols-[300px_repeat(4,minmax(0,1fr))]">
                {/* Top Left Empty Cell */}
                <div className="h-[173px] rounded-tl-[32px] border-b border-r border-[#217EB9]/20 bg-white max-sm:h-[130px]" />

                {/* Plans */}
                {plans.map((plan, index) => (
                  <div
                    key={plan.name}
                    className={`relative h-[173px] border-b border-r border-[#217EB9]/20 bg-[#217EB9]/[0.08] px-6 py-5 max-sm:p-[15px] max-sm:h-[130px]

        ${index === 0 ? "border-r-[#217EB9]" : ""}

        ${index === plans.length - 1 ? "rounded-tr-[32px] border-r-0" : ""}

        ${plan.popular ? "border-x-[#217EB9]" : ""}
      `}
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <div className="shape-in-box absolute -left-px -right-px bottom-full flex h-[44px] items-center justify-center rounded-t-[24px] bg-[#217EB9] font-['DM_Sans'] text-[18px] font-medium text-white gap-[8px] max-sm:text-[16px] max-sm:leading-[24px]">
                        <img
                          src={shapeSvg}
                          alt="shape"
                          className="absolute left-0 bottom-[-20px]"
                        />

                        <img
                          src={tabsIcon}
                          alt="tabs-icon"
                          className="z-1"
                        />

                        <span className="z-1">Most Popular</span>
                      </div>
                    )}

                    {/* Plan Name */}
                    <span className="inline-flex h-[29px] items-center rounded-full bg-[#217EB9]/[0.08] px-[14px] font-['DM_Sans'] text-[14px] font-medium text-[#252525]">
                      {plan.name}
                    </span>

                    {/* Price */}
                    <div className="mt-5 flex items-end gap-1 text-[#217EB9] max-sm:mt-[10px]">
                      <span className="mb-1 font-['Instrument_Sans'] text-[24px] leading-[29px] font-bold">
                        Rs.
                      </span>

                      <strong className="font-['Instrument_Sans'] text-[40px] leading-[120%] font-bold leading-none max-xl:text-[34px] max-xl:leading-[42px] max-lg:text-[28px] max-lg:leading-[36px] max-sm:text-[24px] max-sm:leading-[32px]">
                        {plan.rates[activeCycle]}
                      </strong>

                      <span className="mb-[3px] font-['DM_Sans'] text-[15px] text-[#333]">
                        / month
                      </span>
                    </div>

                    {/* Billing Info */}
                    <div className="mt-5 flex items-center justify-between gap-3 font-['DM_Sans'] text-[12px] max-sm:mt-[10px]">
                      <span className="whitespace-nowrap font-medium text-[#278ec8]">
                        18% GST Extra
                      </span>

                      <span className="whitespace-nowrap text-[#333]">
                        Billed {activeCycle}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Features Heading */}
                <div className="flex h-[70px] items-center border-b border-r border-[#217EB9]/20 px-6 font-['Instrument_Sans'] text-[20px] font-bold text-[#111] leading:-[26px] max-lg:h-[60px] max-sm:text-[18px] max-leading-[26px] max-sm:px-[15px] max-sm:h-[44px]">
                  FEATURES INCLUDED
                </div>

                {/* Feature Header Spacers */}
                {plans.map((plan, index) => (
                  <div
                    key={`${plan.name}-spacer`}
                    className={`h-[70px] border-b border-r border-[#217EB9]/20 max-lg:h-[60px] max-sm:h-[44px]

        ${index === 0 ? "border-r-[#217EB9]" : ""}

        ${index === plans.length - 1 ? "border-r-0" : ""}

        ${plan.popular ? "border-x-[#217EB9]" : ""}
      `}
                  />
                ))}

                {/* Feature Rows */}
                {features.map((feature, rowIndex) => (
                  <div key={feature.name} className="contents">
                    {/* Feature Name */}
                    <div
                      className={`flex min-h-[64px] items-center border-b border-r border-[#217EB9]/20 px-6 font-['DM_Sans'] text-[18px] font-medium leading-[26px] text-[#191919] max-lg:min-h-[60px] max-sm:px-[15px] max-sm:min-h-[55px] max-sm:text-[16px] max-sm:leading-[24px]

          ${rowIndex % 2 ? "bg-[#217EB9]/[0.045]" : "bg-white"}
        `}
                    >
                      {feature.name}
                    </div>

                    {/* Feature Values */}
                    {feature.values.map((value, columnIndex) => (
                      <div
                        key={`${feature.name}-${plans[columnIndex].name}`}
                        className={`flex min-h-[64px] items-center justify-center border-b border-r border-[#217EB9]/20 px-4 text-center font-['DM_Sans'] text-[18px] font-medium text-[#252525] leading-[26px] max-lg:min-h-[60px] max-sm:min-h-[55px] max-sm:text-[16px] max-sm:leading-[24px]

            ${rowIndex % 2 ? "bg-[#217EB9]/[0.045]" : "bg-white"}

            ${columnIndex === 0 ? "border-r-[#217EB9]" : ""}

            ${columnIndex === plans.length - 1 ? "border-r-0" : ""}

            ${plans[columnIndex].popular ? "border-x-[#217EB9]" : ""}
          `}
                      >
                        {value === "yes" ? (
                          <CheckIcon />
                        ) : value === "no" ? (
                          "--"
                        ) : (
                          value
                        )}
                      </div>
                    ))}
                  </div>
                ))}

                {/* Bottom Left Cell */}
                <div className="h-[96px] rounded-bl-[32px] border-r border-[#217EB9]/20 bg-white max-lg:h-[80px] max-sm:h-[70px]" />

                {/* Choose Plan Buttons */}
                {plans.map((plan, index) => (
                  <div
                    key={`${plan.name}-button`}
                    className={`flex h-[96px] items-center justify-center border-r border-[#217EB9]/20 bg-white max-lg:h-[80px] max-sm:h-[70px]

        ${index === 0 ? "border-r-[#217EB9]" : ""}

        ${index === plans.length - 1 ? "rounded-br-[32px] border-r-0" : ""}

        ${plan.popular ? "border-x-[#217EB9]" : ""}
      `}
                  >
                    <button
                      type="button"
                      className="inline-flex h-[51px] min-w-[170px] items-center cursor-pointer justify-center rounded-full border border-[#00BDD0] bg-white px-7 font-['DM_Sans'] text-[16px] font-semibold text-[#2288ee] transition-all duration-300 hover:bg-gradient-to-r hover:from-[#337bf0] hover:to-[#00bdd0] hover:text-white max-lg:h-[43px] max-lg:min-w-[150px] max-sm:h-[40px]"
                    >
                      Choose Plan
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing Description */}
          <p className="mx-auto mt-[36px] max-w-[1120px] text-center font-['DM_Sans'] text-[18px] leading-[160%] text-[#111]/70 max-xl:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:mt-[0]">
            Boost more customers and clients, drive more targeted traffic, and
            increase your Google keyword rankings with our professional SEO
            services that will help your business grow and succeed in the world
            wide web environment.
          </p>
        </div>
      </section>

      {/************* SEO PRICING TABLE SECTION END *************/}

      {/************* That Drive Our Success section Start here *************/}
      <section className="abt_our-success-sec relative bg-no-repeat bg-cover bg-top-center py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[url('/tecno-new/images/cta.png')] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_our-success-wrapper relative flex flex-col gap-13 max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="pln_main-section flex items-center flex-col gap-[16px] max-md:gap-[10px]">
              <h2 className="glb_sc-hd font-['Instrument_Sans'] text-center font-bold text-[52px] leading-[62px] capitalize text-[#fff] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-md:max-w-full">
                For Any Plan Customization
              </h2>
              <p className="font-['DM_Sans'] font-normal text-[18px]  text-center  leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                If you need any changes to the plans, feel free to contact us.
                We will adjust our SEO services to fit your business needs. Get
                in touch today for a custom plan!
              </p>
              <Link
                to="/contact"
                className=" inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px] max-sm:px-[20px] mt-[20px] max-md:mt-[10px]"
              >
                {" "}
                Contact Us{" "}
              </Link>
            </div>

            <div className="trusted_by-growing flex flex-col gap-8 mt-8 max-xl:mt-2">
              <div className="bordered-title-wrapper flex items-center justify-center gap-5 max-lg:gap-2.5">
                <div className="line flex-1 h-[1px] bg-white opacity-[0.12]"></div>
                <h2 className="font-['Instrument_Sans'] font-bold text-[36px] leading-[44px] text-center text-white m-0 max-lg:text-[32px] max-lg:leading-[40px] max-md:text-[28px] max-md:leading-[36px]  max-sm:text-[24px] max-sm:leading-[32px]">
                  More than 500 businesses are using our SEO services.
                </h2>
                <div className="line flex-1 h-[1px] bg-white opacity-[0.12]"></div>
              </div>
              <div className="trusted_partners-dv">
                <Slider
                  dots={false}
                  infinite={true}
                  arrows={false}
                  speed={300}
                  autoplay={true}
                  autoplaySpeed={2000}
                  slidesToShow={6}
                  slidesToScroll={1}
                  responsive={[
                    {
                      breakpoint: 1441,
                      settings: {
                        slidesToShow: 5,
                        slidesToScroll: 1,
                        infinite: true,
                        dots: false,
                      },
                    },
                    {
                      breakpoint: 1201,
                      settings: { slidesToShow: 4, slidesToScroll: 1 },
                    },
                    {
                      breakpoint: 768,
                      settings: { slidesToShow: 3, slidesToScroll: 1 },
                    },
                    {
                      breakpoint: 480,
                      settings: { slidesToShow: 2, slidesToScroll: 1 },
                    },
                  ]}
                >
                  <div className="trusted_slide-item">
                    <div>
                      <img src={partnerLogo1} alt="Partner logo 1" />
                    </div>
                  </div>
                  <div className="trusted_slide-item">
                    <div>
                      <img src={partnerLogo2} alt="Partner logo 2" />
                    </div>
                  </div>
                  <div className="trusted_slide-item">
                    <div>
                      <img src={partnerLogo3} alt="Partner logo 3" />
                    </div>
                  </div>
                  <div className="trusted_slide-item">
                    <div>
                      <img src={partnerLogo4} alt="Partner logo 4" />
                    </div>
                  </div>
                  <div className="trusted_slide-item">
                    <div>
                      <img src={partnerLogo5} alt="Partner logo 5" />
                    </div>
                  </div>
                  <div className="trusted_slide-item">
                    <div>
                      <img src={partnerLogo6} alt="Partner logo 6" />
                    </div>
                  </div>
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* That Drive Our Success section End here *************/}

      {/**** Businesses Grow start here *************/}
      <ReviewSlider />
      {/************* Businesses Grow end here *************/}

      {/******** Prioritize main section start from here ***********/}
      <section
        className="abt_our-success-sec relative bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px]"
        style={{ backgroundImage: `url(${privacyImg})` }}
      >
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="relative flex gap-[200px] rounded-[24px] bg-[rgb(33_126_185_/_24%)] px-[97px] py-[30px] max-xxl:gap-[40px] max-xxl:px-[20px] items-center max-lg:gap-[20px] flex-wrap max-md:justify-center max-md:py-[50px] max-lg:rounded-[20px] max-sm:rounded-[10px]">
            {/* Left Section */}
            <div className="flex w-[calc(100%-700px)] flex-col items-start justify-center max-xxl:w-[calc(100%-490px)] max-lg:w-[calc(100%-470px)] max-md:w-full">
              <h2 className=" glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#fff] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-md:max-w-full">
                We prioritize your privacy and security:
              </h2>

              <div className="my-[20px] mb-[32px] flex flex-col gap-[16px] max-xl:mb-[20px] max-md:gap-[10px] max-sm:my-[15px]">
                <ul className="flex flex-col gap-[12px]">
                  <li className="flex items-start gap-3">
                    <img
                      alt=""
                      className="w-6 h-6 mt-[2px] max-sm:w-[20px] max-sm:h-[20px] max-sm:mt-[4px]"
                      src="data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M23.2137%207.55182C22.9119%206.74836%2022.5271%205.9777%2022.0759%205.24846C21.9316%205.01527%2021.5467%204.91788%2021.395%205.19614C21.2351%205.48929%2021.0573%205.73246%2020.9812%205.8363C20.9805%205.83727%2020.9798%205.83824%2020.9791%205.83921C20.8543%206.01053%2020.841%206.23903%2020.945%206.4237C21.835%208.00271%2022.3732%209.78122%2022.3898%2011.5895C22.3927%2011.8245%2022.3881%2012.1151%2022.3707%2012.3486C22.3564%2012.5901%2022.3282%2012.8645%2022.2879%2013.1032C22.1857%2013.7655%2021.9867%2014.4216%2021.7712%2015.0554C21.7201%2015.1887%2021.6481%2015.3957%2021.591%2015.5253L21.4942%2015.7577C21.458%2015.833%2021.3712%2016.0283%2021.3352%2016.1011C21.2981%2016.1728%2021.2019%2016.3646%2021.1633%2016.4386C21.0454%2016.6521%2020.9121%2016.8902%2020.7819%2017.0946C20.1701%2018.0596%2019.3999%2018.9292%2018.5226%2019.6606C17.6427%2020.3909%2016.6466%2020.9899%2015.5863%2021.4192C15.3602%2021.5089%2015.0995%2021.6022%2014.8703%2021.6776C14.7949%2021.7016%2014.5754%2021.765%2014.5063%2021.7867C14.4221%2021.8104%2014.2274%2021.8569%2014.1386%2021.882C10.3395%2022.8002%206.07858%2021.3028%203.67332%2018.2246C1.99692%2016.092%201.19469%2013.2573%201.58724%2010.5674C1.99435%207.85871%203.62336%205.40806%205.76939%203.73308C8.97215%201.21935%2013.714%200.814776%2017.3279%202.68551C17.5723%202.81205%2017.9464%202.77092%2018.1586%202.59561C18.3373%202.44803%2018.3705%202.35456%2018.5329%202.18195C18.7514%201.94972%2018.6686%201.66612%2018.4364%201.52806C18.3115%201.45378%2018.1834%201.38036%2018.086%201.33099C13.7434%20-0.89556%208.08843%20-0.304304%204.39618%202.92232C2.19762%204.81741%200.572038%207.44763%200.129525%2010.3468C-0.603615%2015.0274%201.83248%2019.9516%205.99464%2022.2109C8.1284%2023.4026%2010.6204%2023.9635%2013.0597%2023.7212C13.3266%2023.6983%2013.6732%2023.6469%2013.9364%2023.6001C14.3164%2023.5336%2014.7141%2023.4428%2015.0847%2023.3355C16.5895%2022.9101%2018.0089%2022.1787%2019.2497%2021.2288C20.3326%2020.3946%2021.2918%2019.3871%2022.0541%2018.252C22.3541%2017.8101%2022.6293%2017.3285%2022.868%2016.8511C22.9614%2016.6567%2023.0904%2016.3786%2023.1718%2016.1774C23.2389%2016.0252%2023.3265%2015.7822%2023.3865%2015.6252C23.4159%2015.5336%2023.4972%2015.2935%2023.5244%2015.2047C23.5603%2015.0665%2023.6092%2014.9158%2023.642%2014.7779C23.7567%2014.3077%2023.8464%2013.8066%2023.9015%2013.3262C24.1564%2011.3774%2023.9129%209.38694%2023.2137%207.55182Z'%20fill='%23217EB9'/%3e%3cpath%20d='M22.0527%201.59916C21.8433%201.25074%2021.3911%201.13806%2021.0427%201.3475C20.9528%201.40155%2020.87%201.4619%2020.7892%201.52392C20.4186%201.80035%2020.0311%202.24535%2019.7185%202.5806C16.9724%205.54214%2014.4839%208.76594%2012.4307%2012.2537C12.2264%2012.5933%2012.0146%2012.966%2011.8432%2013.3237C11.6782%2013.6608%2011.5025%2014.0322%2011.3455%2014.3751C10.2656%2012.398%208.56642%2010.2283%206.54951%209.34046C5.74311%209.00681%204.9452%209.85594%205.34451%2010.644C5.46286%2010.8763%205.60105%2011.0931%205.73933%2011.3115C6.41351%2012.3736%207.2058%2013.3438%207.90597%2014.3837C8.79616%2015.6866%209.54593%2017.0661%2010.2711%2018.464C10.7706%2019.4067%2012.1855%2019.2653%2012.4834%2018.2314C12.9835%2017.1793%2013.4975%2016.1399%2014.0472%2015.1151C14.2228%2014.7827%2014.4256%2014.4287%2014.5943%2014.094C14.7584%2013.7651%2014.9428%2013.3847%2015.1134%2013.0581C16.5274%2010.2899%2018.224%207.67952%2020.0585%205.16393C20.3694%204.73989%2020.7939%204.16583%2021.1121%203.74645C21.3144%203.47545%2021.6386%203.07579%2021.8124%202.79413C21.9206%202.62421%2022.0222%202.45085%2022.1008%202.2628C22.1882%202.05364%2022.1781%201.80805%2022.0527%201.59916Z'%20fill='%23217EB9'/%3e%3c/svg%3e"
                    />
                    <span className="w-[calc(100%-36px)] font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white opacity-80 max-sm:w-[calc(100%-30px)] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      Leading in customer privacy with robust protection
                      measures
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <img
                      alt=""
                      className="w-6 h-6 mt-[2px] max-sm:w-[20px] max-sm:h-[20px] max-sm:mt-[4px]"
                      src="data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M23.2137%207.55182C22.9119%206.74836%2022.5271%205.9777%2022.0759%205.24846C21.9316%205.01527%2021.5467%204.91788%2021.395%205.19614C21.2351%205.48929%2021.0573%205.73246%2020.9812%205.8363C20.9805%205.83727%2020.9798%205.83824%2020.9791%205.83921C20.8543%206.01053%2020.841%206.23903%2020.945%206.4237C21.835%208.00271%2022.3732%209.78122%2022.3898%2011.5895C22.3927%2011.8245%2022.3881%2012.1151%2022.3707%2012.3486C22.3564%2012.5901%2022.3282%2012.8645%2022.2879%2013.1032C22.1857%2013.7655%2021.9867%2014.4216%2021.7712%2015.0554C21.7201%2015.1887%2021.6481%2015.3957%2021.591%2015.5253L21.4942%2015.7577C21.458%2015.833%2021.3712%2016.0283%2021.3352%2016.1011C21.2981%2016.1728%2021.2019%2016.3646%2021.1633%2016.4386C21.0454%2016.6521%2020.9121%2016.8902%2020.7819%2017.0946C20.1701%2018.0596%2019.3999%2018.9292%2018.5226%2019.6606C17.6427%2020.3909%2016.6466%2020.9899%2015.5863%2021.4192C15.3602%2021.5089%2015.0995%2021.6022%2014.8703%2021.6776C14.7949%2021.7016%2014.5754%2021.765%2014.5063%2021.7867C14.4221%2021.8104%2014.2274%2021.8569%2014.1386%2021.882C10.3395%2022.8002%206.07858%2021.3028%203.67332%2018.2246C1.99692%2016.092%201.19469%2013.2573%201.58724%2010.5674C1.99435%207.85871%203.62336%205.40806%205.76939%203.73308C8.97215%201.21935%2013.714%200.814776%2017.3279%202.68551C17.5723%202.81205%2017.9464%202.77092%2018.1586%202.59561C18.3373%202.44803%2018.3705%202.35456%2018.5329%202.18195C18.7514%201.94972%2018.6686%201.66612%2018.4364%201.52806C18.3115%201.45378%2018.1834%201.38036%2018.086%201.33099C13.7434%20-0.89556%208.08843%20-0.304304%204.39618%202.92232C2.19762%204.81741%200.572038%207.44763%200.129525%2010.3468C-0.603615%2015.0274%201.83248%2019.9516%205.99464%2022.2109C8.1284%2023.4026%2010.6204%2023.9635%2013.0597%2023.7212C13.3266%2023.6983%2013.6732%2023.6469%2013.9364%2023.6001C14.3164%2023.5336%2014.7141%2023.4428%2015.0847%2023.3355C16.5895%2022.9101%2018.0089%2022.1787%2019.2497%2021.2288C20.3326%2020.3946%2021.2918%2019.3871%2022.0541%2018.252C22.3541%2017.8101%2022.6293%2017.3285%2022.868%2016.8511C22.9614%2016.6567%2023.0904%2016.3786%2023.1718%2016.1774C23.2389%2016.0252%2023.3265%2015.7822%2023.3865%2015.6252C23.4159%2015.5336%2023.4972%2015.2935%2023.5244%2015.2047C23.5603%2015.0665%2023.6092%2014.9158%2023.642%2014.7779C23.7567%2014.3077%2023.8464%2013.8066%2023.9015%2013.3262C24.1564%2011.3774%2023.9129%209.38694%2023.2137%207.55182Z'%20fill='%23217EB9'/%3e%3cpath%20d='M22.0527%201.59916C21.8433%201.25074%2021.3911%201.13806%2021.0427%201.3475C20.9528%201.40155%2020.87%201.4619%2020.7892%201.52392C20.4186%201.80035%2020.0311%202.24535%2019.7185%202.5806C16.9724%205.54214%2014.4839%208.76594%2012.4307%2012.2537C12.2264%2012.5933%2012.0146%2012.966%2011.8432%2013.3237C11.6782%2013.6608%2011.5025%2014.0322%2011.3455%2014.3751C10.2656%2012.398%208.56642%2010.2283%206.54951%209.34046C5.74311%209.00681%204.9452%209.85594%205.34451%2010.644C5.46286%2010.8763%205.60105%2011.0931%205.73933%2011.3115C6.41351%2012.3736%207.2058%2013.3438%207.90597%2014.3837C8.79616%2015.6866%209.54593%2017.0661%2010.2711%2018.464C10.7706%2019.4067%2012.1855%2019.2653%2012.4834%2018.2314C12.9835%2017.1793%2013.4975%2016.1399%2014.0472%2015.1151C14.2228%2014.7827%2014.4256%2014.4287%2014.5943%2014.094C14.7584%2013.7651%2014.9428%2013.3847%2015.1134%2013.0581C16.5274%2010.2899%2018.224%207.67952%2020.0585%205.16393C20.3694%204.73989%2020.7939%204.16583%2021.1121%203.74645C21.3144%203.47545%2021.6386%203.07579%2021.8124%202.79413C21.9206%202.62421%2022.0222%202.45085%2022.1008%202.2628C22.1882%202.05364%2022.1781%201.80805%2022.0527%201.59916Z'%20fill='%23217EB9'/%3e%3c/svg%3e"
                    />
                    <span className="w-[calc(100%-36px)] font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white opacity-80 max-sm:w-[calc(100%-30px)] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      Minimal reliance on third parties in our SEO services
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <img
                      alt=""
                      className="w-6 h-6 mt-[2px] max-sm:w-[20px] max-sm:h-[20px] max-sm:mt-[4px]"
                      src="data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M23.2137%207.55182C22.9119%206.74836%2022.5271%205.9777%2022.0759%205.24846C21.9316%205.01527%2021.5467%204.91788%2021.395%205.19614C21.2351%205.48929%2021.0573%205.73246%2020.9812%205.8363C20.9805%205.83727%2020.9798%205.83824%2020.9791%205.83921C20.8543%206.01053%2020.841%206.23903%2020.945%206.4237C21.835%208.00271%2022.3732%209.78122%2022.3898%2011.5895C22.3927%2011.8245%2022.3881%2012.1151%2022.3707%2012.3486C22.3564%2012.5901%2022.3282%2012.8645%2022.2879%2013.1032C22.1857%2013.7655%2021.9867%2014.4216%2021.7712%2015.0554C21.7201%2015.1887%2021.6481%2015.3957%2021.591%2015.5253L21.4942%2015.7577C21.458%2015.833%2021.3712%2016.0283%2021.3352%2016.1011C21.2981%2016.1728%2021.2019%2016.3646%2021.1633%2016.4386C21.0454%2016.6521%2020.9121%2016.8902%2020.7819%2017.0946C20.1701%2018.0596%2019.3999%2018.9292%2018.5226%2019.6606C17.6427%2020.3909%2016.6466%2020.9899%2015.5863%2021.4192C15.3602%2021.5089%2015.0995%2021.6022%2014.8703%2021.6776C14.7949%2021.7016%2014.5754%2021.765%2014.5063%2021.7867C14.4221%2021.8104%2014.2274%2021.8569%2014.1386%2021.882C10.3395%2022.8002%206.07858%2021.3028%203.67332%2018.2246C1.99692%2016.092%201.19469%2013.2573%201.58724%2010.5674C1.99435%207.85871%203.62336%205.40806%205.76939%203.73308C8.97215%201.21935%2013.714%200.814776%2017.3279%202.68551C17.5723%202.81205%2017.9464%202.77092%2018.1586%202.59561C18.3373%202.44803%2018.3705%202.35456%2018.5329%202.18195C18.7514%201.94972%2018.6686%201.66612%2018.4364%201.52806C18.3115%201.45378%2018.1834%201.38036%2018.086%201.33099C13.7434%20-0.89556%208.08843%20-0.304304%204.39618%202.92232C2.19762%204.81741%200.572038%207.44763%200.129525%2010.3468C-0.603615%2015.0274%201.83248%2019.9516%205.99464%2022.2109C8.1284%2023.4026%2010.6204%2023.9635%2013.0597%2023.7212C13.3266%2023.6983%2013.6732%2023.6469%2013.9364%2023.6001C14.3164%2023.5336%2014.7141%2023.4428%2015.0847%2023.3355C16.5895%2022.9101%2018.0089%2022.1787%2019.2497%2021.2288C20.3326%2020.3946%2021.2918%2019.3871%2022.0541%2018.252C22.3541%2017.8101%2022.6293%2017.3285%2022.868%2016.8511C22.9614%2016.6567%2023.0904%2016.3786%2023.1718%2016.1774C23.2389%2016.0252%2023.3265%2015.7822%2023.3865%2015.6252C23.4159%2015.5336%2023.4972%2015.2935%2023.5244%2015.2047C23.5603%2015.0665%2023.6092%2014.9158%2023.642%2014.7779C23.7567%2014.3077%2023.8464%2013.8066%2023.9015%2013.3262C24.1564%2011.3774%2023.9129%209.38694%2023.2137%207.55182Z'%20fill='%23217EB9'/%3e%3cpath%20d='M22.0527%201.59916C21.8433%201.25074%2021.3911%201.13806%2021.0427%201.3475C20.9528%201.40155%2020.87%201.4619%2020.7892%201.52392C20.4186%201.80035%2020.0311%202.24535%2019.7185%202.5806C16.9724%205.54214%2014.4839%208.76594%2012.4307%2012.2537C12.2264%2012.5933%2012.0146%2012.966%2011.8432%2013.3237C11.6782%2013.6608%2011.5025%2014.0322%2011.3455%2014.3751C10.2656%2012.398%208.56642%2010.2283%206.54951%209.34046C5.74311%209.00681%204.9452%209.85594%205.34451%2010.644C5.46286%2010.8763%205.60105%2011.0931%205.73933%2011.3115C6.41351%2012.3736%207.2058%2013.3438%207.90597%2014.3837C8.79616%2015.6866%209.54593%2017.0661%2010.2711%2018.464C10.7706%2019.4067%2012.1855%2019.2653%2012.4834%2018.2314C12.9835%2017.1793%2013.4975%2016.1399%2014.0472%2015.1151C14.2228%2014.7827%2014.4256%2014.4287%2014.5943%2014.094C14.7584%2013.7651%2014.9428%2013.3847%2015.1134%2013.0581C16.5274%2010.2899%2018.224%207.67952%2020.0585%205.16393C20.3694%204.73989%2020.7939%204.16583%2021.1121%203.74645C21.3144%203.47545%2021.6386%203.07579%2021.8124%202.79413C21.9206%202.62421%2022.0222%202.45085%2022.1008%202.2628C22.1882%202.05364%2022.1781%201.80805%2022.0527%201.59916Z'%20fill='%23217EB9'/%3e%3c/svg%3e"
                    />
                    <span className="w-[calc(100%-36px)] font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white opacity-80 max-sm:w-[calc(100%-30px)] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      No website trackers or third-party ads affecting your
                      experience
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <img
                      alt=""
                      className="w-6 h-6 mt-[2px] max-sm:w-[20px] max-sm:h-[20px] max-sm:mt-[4px]"
                      src="data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M23.2137%207.55182C22.9119%206.74836%2022.5271%205.9777%2022.0759%205.24846C21.9316%205.01527%2021.5467%204.91788%2021.395%205.19614C21.2351%205.48929%2021.0573%205.73246%2020.9812%205.8363C20.9805%205.83727%2020.9798%205.83824%2020.9791%205.83921C20.8543%206.01053%2020.841%206.23903%2020.945%206.4237C21.835%208.00271%2022.3732%209.78122%2022.3898%2011.5895C22.3927%2011.8245%2022.3881%2012.1151%2022.3707%2012.3486C22.3564%2012.5901%2022.3282%2012.8645%2022.2879%2013.1032C22.1857%2013.7655%2021.9867%2014.4216%2021.7712%2015.0554C21.7201%2015.1887%2021.6481%2015.3957%2021.591%2015.5253L21.4942%2015.7577C21.458%2015.833%2021.3712%2016.0283%2021.3352%2016.1011C21.2981%2016.1728%2021.2019%2016.3646%2021.1633%2016.4386C21.0454%2016.6521%2020.9121%2016.8902%2020.7819%2017.0946C20.1701%2018.0596%2019.3999%2018.9292%2018.5226%2019.6606C17.6427%2020.3909%2016.6466%2020.9899%2015.5863%2021.4192C15.3602%2021.5089%2015.0995%2021.6022%2014.8703%2021.6776C14.7949%2021.7016%2014.5754%2021.765%2014.5063%2021.7867C14.4221%2021.8104%2014.2274%2021.8569%2014.1386%2021.882C10.3395%2022.8002%206.07858%2021.3028%203.67332%2018.2246C1.99692%2016.092%201.19469%2013.2573%201.58724%2010.5674C1.99435%207.85871%203.62336%205.40806%205.76939%203.73308C8.97215%201.21935%2013.714%200.814776%2017.3279%202.68551C17.5723%202.81205%2017.9464%202.77092%2018.1586%202.59561C18.3373%202.44803%2018.3705%202.35456%2018.5329%202.18195C18.7514%201.94972%2018.6686%201.66612%2018.4364%201.52806C18.3115%201.45378%2018.1834%201.38036%2018.086%201.33099C13.7434%20-0.89556%208.08843%20-0.304304%204.39618%202.92232C2.19762%204.81741%200.572038%207.44763%200.129525%2010.3468C-0.603615%2015.0274%201.83248%2019.9516%205.99464%2022.2109C8.1284%2023.4026%2010.6204%2023.9635%2013.0597%2023.7212C13.3266%2023.6983%2013.6732%2023.6469%2013.9364%2023.6001C14.3164%2023.5336%2014.7141%2023.4428%2015.0847%2023.3355C16.5895%2022.9101%2018.0089%2022.1787%2019.2497%2021.2288C20.3326%2020.3946%2021.2918%2019.3871%2022.0541%2018.252C22.3541%2017.8101%2022.6293%2017.3285%2022.868%2016.8511C22.9614%2016.6567%2023.0904%2016.3786%2023.1718%2016.1774C23.2389%2016.0252%2023.3265%2015.7822%2023.3865%2015.6252C23.4159%2015.5336%2023.4972%2015.2935%2023.5244%2015.2047C23.5603%2015.0665%2023.6092%2014.9158%2023.642%2014.7779C23.7567%2014.3077%2023.8464%2013.8066%2023.9015%2013.3262C24.1564%2011.3774%2023.9129%209.38694%2023.2137%207.55182Z'%20fill='%23217EB9'/%3e%3cpath%20d='M22.0527%201.59916C21.8433%201.25074%2021.3911%201.13806%2021.0427%201.3475C20.9528%201.40155%2020.87%201.4619%2020.7892%201.52392C20.4186%201.80035%2020.0311%202.24535%2019.7185%202.5806C16.9724%205.54214%2014.4839%208.76594%2012.4307%2012.2537C12.2264%2012.5933%2012.0146%2012.966%2011.8432%2013.3237C11.6782%2013.6608%2011.5025%2014.0322%2011.3455%2014.3751C10.2656%2012.398%208.56642%2010.2283%206.54951%209.34046C5.74311%209.00681%204.9452%209.85594%205.34451%2010.644C5.46286%2010.8763%205.60105%2011.0931%205.73933%2011.3115C6.41351%2012.3736%207.2058%2013.3438%207.90597%2014.3837C8.79616%2015.6866%209.54593%2017.0661%2010.2711%2018.464C10.7706%2019.4067%2012.1855%2019.2653%2012.4834%2018.2314C12.9835%2017.1793%2013.4975%2016.1399%2014.0472%2015.1151C14.2228%2014.7827%2014.4256%2014.4287%2014.5943%2014.094C14.7584%2013.7651%2014.9428%2013.3847%2015.1134%2013.0581C16.5274%2010.2899%2018.224%207.67952%2020.0585%205.16393C20.3694%204.73989%2020.7939%204.16583%2021.1121%203.74645C21.3144%203.47545%2021.6386%203.07579%2021.8124%202.79413C21.9206%202.62421%2022.0222%202.45085%2022.1008%202.2628C22.1882%202.05364%2022.1781%201.80805%2022.0527%201.59916Z'%20fill='%23217EB9'/%3e%3c/svg%3e"
                    />
                    <span className="w-[calc(100%-36px)] font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white opacity-80 max-sm:w-[calc(100%-30px)] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      We never sell your data
                    </span>
                  </li>
                </ul>

                <p className="font-['DM_Sans'] text-[20px] font-normal leading-[160%] text-white opacity-80 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  Ready to boost your business?
                </p>
              </div>

              <a
                href="#"
                className=" inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px] max-sm:px-[20px]"
              >
                Buy Now
              </a>
            </div>

            {/* Right Section */}
            <div className="w-[500px] max-xxl:w-[450px] max-md:w-full max-md:max-w-[500px]">
              <img
                src={securImg}
                alt="img"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>
      {/******** Prioritize main section end here ********/}

      {/* faq section start */}
      <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="flex flex-wrap gap-[68px] max-xl:gap-[30px] max-lg:gap-[20px]">
            {/* Left content */}
            <div className="flex flex-col justify-between w-[510px] max-xl:w-[450px] max-lg:w-[400px] max-md:w-full">
              <div>
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-md:max-w-full">
                  {" "}
                  Frequently <br /> Asked Questions{" "}
                </h2>

                <p className="mt-5 max-w-[500px] text-[18px] leading-[1.7] text-[#111111]/70 max-lg:mt-[15px] max-md:max-w-full max-md:mt-[10px] max-sm:text-[16px] max-sm:leading-[24px]">
                  Get quick answers to common questions about SEO packages,
                  pricing, and support. Need help? Our team is here.
                </p>
              </div>
              <div className="mt-12 rounded-2xl bg-[#217EB9]/[0.08] p-7 lg:mt-[20px] max-lg:p-[20px] max-md:mt-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                <h3 className="text-[28px] font-semibold leading-tight text-[#111111] max-xl:text-[24px] max-xl:leading-[32px] max-lg:text-[20px] max-lg:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                  Still Have Question?
                </h3>
                <p className="mt-3 max-w-[440px] text-[18px] leading-[1.65] text-[#111111]/70 max-md:max-w-full max-sm:text-[16px] max-sm:leading-[24px] max-sm:mt-[10px]">
                  If you didn't find the answer you were looking for, our team
                  is ready to assist you personally.
                </p>
                <Link
                  to="/contact"
                  className=" inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px] max-sm:px-[20px] mt-[20px]"
                >
                  {" "}
                  Contact Us{" "}
                </Link>
              </div>
            </div>

            {/* FAQ accordion */}
            <div className="self-start rounded-2xl bg-[#217EB9]/[0.04] px-[44px] py-[20px] w-[calc(100%-578px)] max-xl:w-[calc(100%-480px)] max-xl:py-[10px] max-xl:px-[30px] max-lg:px-[20px] max-lg:w-[calc(100%-420px)] max-md:w-full max-sm:px-[15px] max-sm:py-[5px] max-sm:rounded-[10px]">
              {faqData.map((faq, index) => {
                const isOpen = activeFaq === index;

                return (
                  <div
                    key={faq.question}
                    className={`faq-item ${
                      index !== faqData.length - 1
                        ? "border-b border-[#217EB9]/30"
                        : ""
                    }`}
                  >
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-6 py-6 text-left max-xl:py-[20px] max-lg:py-[10px] cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => toggleFaq(index)}
                    >
                      <span className="font-medium leading-snug text-[#111111] text-[22px] leading-[30px] max-xl:text-[20px] max-xl:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px] ">
                        {faq.question}
                      </span>

                      <svg
                        className={`size-6 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 9L12 16L19 9"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <div
                      id={`faq-answer-${index}`}
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[920px] pb-6 text-[18px] leading-[29px] text-[#111111]/70 max-lg:pb-[10px] max-sm:text-[16px] max-sm:leading-[24px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default SeoPackages;
