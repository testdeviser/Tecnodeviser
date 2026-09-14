import { useParams, Link } from "react-router-dom";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import AiSolutions from "../components/AiSolutions/AiSolutions.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import ProcessSteps from "../components/ProcessSteps/ProcessSteps.tsx";
import { serviceTabs } from "../data/services.data";
import whyImage from "../assets/images/why-image.png";
import Custombnr from "../assets/images/Custom-bnr.png";
import pro1 from "../assets/images/pro-1.png";
import pro2 from "../assets/images/pro-2.png";
import pro3 from "../assets/images/pro-3.png";
import pro4 from "../assets/images/pro-4.png";
import pro5 from "../assets/images/pro-5.png";
import pro6 from "../assets/images/pro-6.png";
import succeed from "../assets/images/Succeed.png";
import tick from "../assets/images/tick.svg";
import singleServiceIcon from "../assets/images/icon.svg";
import singleServiceIcon1 from "../assets/images/icons-1.svg";
import singleServiceIcon2 from "../assets/images/icons-2.svg";
import singleServiceIcon4 from "../assets/images/icons-4.svg";

import front1 from "../assets/images/front-1.svg";
import front2 from "../assets/images/front-2.svg";
import front3 from "../assets/images/front-3.svg";
import front4 from "../assets/images/front-4.svg";
import front5 from "../assets/images/front-5.svg";
import front6 from "../assets/images/front-6.svg";
import front7 from "../assets/images/front-7.svg";

import backend1 from "../assets/images/backend-1.svg";
import backend2 from "../assets/images/backend-2.svg";
import backend3 from "../assets/images/backend-3.svg";
import backend4 from "../assets/images/backend-4.svg";
import backend5 from "../assets/images/backend-5.svg";
import backend6 from "../assets/images/backend-6.svg";
import backend7 from "../assets/images/backend-7.svg";

import cms1 from "../assets/images/cms-1.svg";
import cms2 from "../assets/images/cms-2.svg";
import cms3 from "../assets/images/cms-3.svg";
import cms4 from "../assets/images/cms-4.svg";
import cms5 from "../assets/images/cms-5.svg";

import cloud1 from "../assets/images/cloud-1.svg";
import cloud2 from "../assets/images/cloud-2.svg";
import cloud3 from "../assets/images/cloud-3.svg";
import cloud4 from "../assets/images/cloud-4.svg";
import cloud5 from "../assets/images/cloud-5.svg";

import ai1 from "../assets/images/ai-1.svg";
import ai2 from "../assets/images/ai-2.svg";
import ai3 from "../assets/images/ai-3.svg";
import ai4 from "../assets/images/ai-4.svg";
import ai5 from "../assets/images/ai-5.svg";
import ai6 from "../assets/images/ai-6.svg";

const SingleService = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = serviceTabs.find((s) => s.slug === slug);

  // 404-style fallback
  if (!service) {
    return (
      <div>
        <Header />
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-5">
          <h1 className="text-center font-['Instrument_Sans'] text-[48px] font-bold leading-[58px] text-[#111111] max-sm:text-[32px] max-sm:leading-[40px]">
            Service Not Found
          </h1>
          <p className="text-center font-['DM_Sans'] text-[18px] leading-[29px] text-[#111111]/70 max-sm:text-[16px]">
            The service you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/services"
            className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-3 font-['Instrument_Sans'] text-[18px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Back to Services
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />

      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end gap-[74px] max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  Website Design & Development
                </h1>
                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  Your website is more than a digital presence—it's your most
                  valuable business asset. At TechnoDeviser, we design and
                  develop intelligent, high-performance websites that combine
                  stunning design, seamless user experiences, and AI-powered
                  innovation to help businesses attract customers, generate
                  leads, and accelerate growth.
                </p>
                <p className="font-instrument font-semibold text-[24px] leading-[120%] text-center text-[#217EB9]">
                  Let's build a website that works as hard as you do.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/* ************* Why Section ************* */}
      <section className="why_outer-main py-[120px_60px] max-xl:py-[100px_60px] max-lg:py-[90px_60px] max-md:py-[70px_60px] max-sm:py-[50px_60px] bg-[#fff]">
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px] ">
          <div className="flex flex-wrap items-center gap-[63px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:w-full max-lg:justify-center">
            {/* Left Section */}
            <div className="w-[677px] max-xl:w-[450px] max-lg:w-[calc(50%-10px)]  max-lg:w-full max-lg:max-w-[600px]">
              <img
                src={whyImage}
                alt="Why choose us"
                className="block h-auto w-full"
              />
            </div>

            {/* Right Section */}
            <div className="w-[calc(100%-740px)] max-xl:w-[calc(100%-480px)] max-lg:w-[calc(50%-10px)] max-lg:w-full">
              <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Why Modern Businesses Need AI-Powered Websites
              </h2>

              <p className="mt-[30px] font-dm text-[18px] font-normal leading-[27px] text-[#111111] max-md:mt-[20px] max-sm:text-[16px] max-sm:leading-[24px] max-lg:mt-[15px]">
                Today's customers expect more than attractive designs. They
                expect websites that load instantly, personalize experiences,
                answer questions in real time, and guide them effortlessly
                toward taking action.
              </p>

              <p className="mt-[20px] font-dm text-[18px] font-normal leading-[27px] text-[#111111] max-sm:text-[16px] max-sm:leading-[24px]">
                By integrating AI into research, design, development, testing,
                and optimization, we create websites that are smarter, faster,
                and more effective. AI-powered workflows also reduce development
                time while maintaining exceptional quality, allowing your
                business to launch faster and adapt quickly to changing customer
                needs. Modern websites that prioritize performance, mobile
                responsiveness, accessibility, and user experience consistently
                deliver better engagement and higher conversions.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ************* Why Section End ************* */}

      {/* Custom website section start from here */}
      <section
        className=" relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:backdrop-blur-[12px] before:bg-[rgba(17,17,17,0.4)] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${Custombnr})` }}
      >
        <div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
          <div className=" relative flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP CONTENT */}
            <div className=" flex flex-wrap items-center gap-[200px] max-xxl:gap-[60px] max-xl:gap-[30px] max-sm:gap-[15px]">
              <div className=" w-[calc(100%_-_940px)] max-xxl:w-[calc(100%_-_710px)] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <h2 className=" font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  {" "}
                  Custom Website Solutions for Every Business{" "}
                </h2>
              </div>
              <div className=" w-[740px] flex flex-col gap-5 max-xxl:w-[650px] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <p className=" font-dm font-normal text-[18px] leading-[29px] text-white pl-[14px] border-l-2 border-[#217EB9] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  {" "}
                  Tailored website solutions designed to meet your business
                  goals, engage your audience, and drive long-term growth.{" "}
                </p>
              </div>
            </div>
            {/* BOXES */}{" "}
            <div className="flex flex-wrap gap-[40px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px]">
              <div className="w-[calc(33.33%-26.66px)] rounded-[16px] bg-[#217EB93D] px-[36px] pt-[36px] flex flex-col justify-between max-xl:px-[20px] max-xl:pt-[20px] max-xl:w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:px-[15px] max-sm:pt-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[32px] font-semibold leading-[39px] text-white  max-xl:text-[26px] max-xl:leading-[32px] max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Corporate Websites
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Professional websites that establish credibility, strengthen
                    your brand, and communicate your business effectively.
                  </p>
                </div>

                <div>
                  <img
                    src={pro1}
                    alt="projects"
                    className="aspect-[460/303] w-full object-contain"
                  />
                </div>
              </div>

              <div className="w-[calc(33.33%-26.66px)] rounded-[16px] bg-[#217EB93D] px-[36px] pt-[36px] flex flex-col justify-between max-xl:px-[20px] max-xl:pt-[20px] max-xl:w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:px-[15px] max-sm:pt-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)]  max-xs:w-full">
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[32px] font-semibold leading-[39px] text-white  max-xl:text-[26px] max-xl:leading-[32px]  max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    eCommerce Websites
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Scalable online stores with secure payments, intuitive
                    product discovery, inventory management, and optimized
                    checkout experiences.
                  </p>
                </div>

                <div>
                  <img
                    src={pro2}
                    alt="projects"
                    className="aspect-[460/303] w-full object-contain"
                  />
                </div>
              </div>

              <div className="w-[calc(33.33%-26.66px)] rounded-[16px] bg-[#217EB93D] px-[36px] pt-[36px] flex flex-col justify-between max-xl:px-[20px] max-xl:pt-[20px] max-xl:w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:px-[15px] max-sm:pt-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)]  max-xs:w-full">
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[32px] font-semibold leading-[39px] text-white  max-xl:text-[26px] max-xl:leading-[32px]  max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Landing Pages
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    High-converting campaign pages optimized for lead
                    generation, product launches, and marketing performance.
                  </p>
                </div>

                <div>
                  <img
                    src={pro3}
                    alt="projects"
                    className="aspect-[460/303] w-full object-contain"
                  />
                </div>
              </div>

              <div className="w-[calc(33.33%-26.66px)] rounded-[16px] bg-[#217EB93D] px-[36px] pt-[36px] flex flex-col justify-between max-xl:px-[20px] max-xl:pt-[20px] max-xl:w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:px-[15px] max-sm:pt-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)]  max-xs:w-full">
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[32px] font-semibold leading-[39px] text-white  max-xl:text-[26px] max-xl:leading-[32px]  max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Custom Web Applications
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Interactive web platforms built to streamline operations,
                    automate workflows, and deliver advanced business
                    functionality.
                  </p>
                </div>

                <div>
                  <img
                    src={pro4}
                    alt="projects"
                    className="aspect-[460/303] w-full object-contain"
                  />
                </div>
              </div>

              <div className="w-[calc(33.33%-26.66px)] rounded-[16px] bg-[#217EB93D] px-[36px] pt-[36px] flex flex-col justify-between max-xl:px-[20px] max-xl:pt-[20px] max-xl:w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:px-[15px] max-sm:pt-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)]  max-xs:w-full">
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[32px] font-semibold leading-[39px] text-white  max-xl:text-[26px] max-xl:leading-[32px]  max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Enterprise Portals
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Secure customer, employee, and partner portals that
                    centralize information and improve collaboration.
                  </p>
                </div>

                <div>
                  <img
                    src={pro5}
                    alt="projects"
                    className="aspect-[460/303] w-full object-contain"
                  />
                </div>
              </div>

              <div className="w-[calc(33.33%-26.66px)] rounded-[16px] bg-[#217EB93D] px-[36px] pt-[36px] flex flex-col justify-between max-xl:px-[20px] max-xl:pt-[20px] max-xl:w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:px-[15px] max-sm:pt-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%-7.5px)]  max-xs:w-full">
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[32px] font-semibold leading-[39px] text-white max-xl:text-[26px] max-xl:leading-[32px]  max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Business Websites
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Conversion-focused websites designed to generate leads,
                    showcase services, and support long-term growth.
                  </p>
                </div>

                <div>
                  <img
                    src={pro6}
                    alt="projects"
                    className="aspect-[460/303] w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* custom website  section end here */}

      {/************* Innovative AI *************/}
      <ProcessSteps />
      {/************* Innovative AI End *************/}

      {/****** Everything section start from here ***********/}
      <section className="pt-[80px] max-md:pt-[70px] max-sm:pt-[50px]">
        <div className="relative mx-auto max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap gap-[180px] max-xl:gap-[40px] item-center max-lg:gap-[30px] justify-center max-md:gap-[20px]">
            {/* Left Section */}
            <div className="flex flex-1 flex-col gap-[32px] justify-center py-[50px] max-xl:py-[30px] max-xl:gap-[20px] max-xl:w-[calc(100%-490px)] max-lg:pt-[0px] max-lg:w-[430px] max-md:w-full max-md:gap-[15px] max-md:py-[0px]">
              <h2 className="font-instrument text-[52px] font-bold leading-[62px] max-w-[750px] capitalize text-[#000] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Everything Your Website Needs to Succeed
              </h2>

              {/* List */}
              <div className="flex gap-[46px] flex-wrap max-xl:gap-[12px] max-lg:gap-[8px]">
                <ul className="flex flex-col gap-[8px] w-[calc(50%-23px)] max-xl:w-[calc(50%-6px)] max-lg:w-full max-md:w-[calc(50%-4px)] max-sm:w-full">
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Custom UI/UX Design
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Mobile-First Responsive Development
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      AI-Powered Features & Automation
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      SEO-Friendly Architecture
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Lightning-Fast Performance
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      CMS Integration
                    </span>
                  </li>
                </ul>
                <ul className="flex flex-col gap-[8px] w-[calc(50%-23px)] max-xl:w-[calc(50%-6px)] max-lg:w-full max-md:w-[calc(50%-4px)] max-sm:w-full">
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      API & Third-Party Integrations
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Analytics & Conversion Tracking
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Accessibility Best Practices
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Ongoing Maintenance & Support
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Future-Ready Scalable Architecture
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px] ">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Secure Development Practices
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Section */}
            <div className="w-[600px] flex justify-center item-center max-xl:w-[450px] max-lg:w-[400px] max-md:w-full max-md:max-w-[650px]">
              <img
                src={succeed}
                alt="Succeed"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/****** Everything section end here ***********/}

      {/************* That Drive Our Success section Start here *************/}
      <section className="abt_our-success-sec relative bg-no-repeat bg-cover bg-top-center py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[url('/tecno-new/images/our_success-bg.jpg')] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_our-success-wrapper relative flex flex-col gap-13 max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex flex-wrap items-center gap-23.5  max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-white m-0 max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  AI-Powered Website <br />
                  Capabilities
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-white opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  Enhance your website with AI-powered features that automate
                  tasks, personalize experiences, and improve customer
                  engagement.
                </p>
              </div>
            </div>

            <div className="abt_growth-dv p-10 bg-[rgba(33,126,185,0.24)] border border-[rgba(33,126,185,0.24)] backdrop-blur-[16px] rounded-[24px] flex flex-wrap gap-y-[30px] gap-x-[78px] max-xl:p-5 max-xl:gap-x-[50px] max-lg:gap-x-[30px] max-lg:rounded-[16px] max-sm:rounded-[10px]">
              <div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
                <img
                  className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]"
                  src={singleServiceIcon}
                  alt="innovation-growth-icon"
                />
                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    AI Chatbots
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Provide instant customer support, answer common questions,
                    and engage visitors 24/7.
                  </p>
                </div>
              </div>

              <div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px]  after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-md:[&:nth-child(2)]:after:hidden max-xs:w-full">
                <img
                  className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]"
                  src={singleServiceIcon1}
                  alt="quality-excellence-icon"
                />
                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Smart Search
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Deliver relevant search results, personalized content, and
                    product recommendations.
                  </p>
                </div>
              </div>

              <div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
                <img
                  className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]"
                  src={singleServiceIcon2}
                  alt="integrity-icon"
                />
                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    AI Content
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Generate pages, blogs, and product descriptions faster while
                    maintaining brand consistency.
                  </p>
                </div>
              </div>

              <div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative last:after:content-[unset] max-xl:py-0 max-xl:gap-[15px] max-xl:w-[calc(25%-37.5px)] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full">
                <img
                  className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]"
                  src={singleServiceIcon4}
                  alt="partnership-icon"
                />
                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Automation & Insights
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Automate workflows, manage leads, and gain AI-powered
                    insights to improve performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* That Drive Our Success section End here *************/}

      {/******** Al powered section start from here********/}
      <section className="abt_why-choose-sec relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[#217EB9]/5">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[600px]">
                  AI-Powered Technologies We Use
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  We build websites using modern, scalable technologies
                  carefully selected to align with your business goals, ensuring
                  high performance, flexibility, security, and long-term growth.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap">
              {/* ================= FRONTEND ================= */}
              <div className="relative flex w-1/5 flex-col gap-[16px] px-0 py-[12px] pr-[30px] max-xl:pr-[15px] max-lg:w-[50%] max-lg:gap-[10px] max-sm:w-[100%] max-sm:pr-[0] max-sm:py-[0_15px]">
                <h5 className="font-['Instrument_Sans'] text-[28px] font-semibold leading-[120%] text-[#111111] max-xl:text-[26px] max-xl:leading-[32px] max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                  Frontend
                </h5>

                <ul className="flex flex-wrap gap-[12px]">
                  <li className="flex items-center gap-[4px]">
                    <img
                      src={front1}
                      alt="HTML5"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      HTML5
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={front2}
                      alt="CSS3"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      CSS3
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={front3}
                      alt="React"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      React
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={front4}
                      alt="JavaScript"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      JavaScript
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={front5}
                      alt="TypeScript"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      TypeScript
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={front6}
                      alt="Tailwind CSS"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Tailwind CSS
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={front7}
                      alt="Next.js"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Next.js
                    </span>
                  </li>
                </ul>

                {/* Right Border */}
                <span className="absolute right-0 top-0 h-full w-px bg-[linear-gradient(to_bottom,rgba(33,126,185,0)_0%,#217eb963_50%,rgba(33,126,185,0)_100%)] max-sm:hidden"></span>
              </div>

              {/* ================= BACKEND ================= */}
              <div className="relative flex w-1/5 flex-col gap-[16px] px-[30px] py-[12px] max-xl:px-[15px] max-lg:w-[50%] max-lg:pr-[0] max-lg:gap-[10px] max-sm:w-[100%] max-sm:pl-[0px] max-sm:py-[0_15px]" >
                <h5 className="font-['Instrument_Sans'] text-[28px] font-semibold leading-[120%] text-[#111111] max-xl:text-[26px] max-xl:leading-[32px] max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                  Backend
                </h5>

                <ul className="flex flex-wrap gap-[12px]">
                  <li className="flex items-center gap-[4px]">
                    <img
                      src={backend1}
                      alt="Laravel"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Laravel
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={backend2}
                      alt="PHP"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      PHP
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={backend3}
                      alt="Node.js"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Node.js
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={backend4}
                      alt="Express.js"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Express.js
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={backend5}
                      alt="Python"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Python
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={backend6}
                      alt="Django"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Django
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={backend7}
                      alt="ASP.NET"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      ASP.NET
                    </span>
                  </li>
                </ul>

                <span className="absolute right-0 top-0 h-full w-px bg-[linear-gradient(to_bottom,rgba(33,126,185,0)_0%,#217eb963_50%,rgba(33,126,185,0)_100%)] max-lg:hidden"></span>
              </div>

              {/* ================= CMS ================= */}
              <div className="relative flex w-1/5 flex-col gap-[16px] px-[30px] py-[12px] max-xl:px-[15px] max-lg:w-[50%] max-lg:pl-[0] max-lg:gap-[10px] max-sm:w-full max-sm:pr-[0] max-sm:py-[0_15px]">
                <h5 className="font-['Instrument_Sans'] text-[28px] font-semibold leading-[120%] text-[#111111] max-xl:text-[26px] max-xl:leading-[32px] max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                  CMS
                </h5>

                <ul className="flex flex-wrap gap-[12px]">
                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cms1}
                      alt="WordPress"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      WordPress
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cms2}
                      alt="Shopify"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Shopify
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cms3}
                      alt="Webflow"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Webflow
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cms4}
                      alt="WooCommerce"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      WooCommerce
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cms5}
                      alt="Headless CMS"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Headless CMS
                    </span>
                  </li>
                </ul>

                <span className="absolute right-0 top-0 h-full w-px bg-[linear-gradient(to_bottom,rgba(33,126,185,0)_0%,#217eb963_50%,rgba(33,126,185,0)_100%)] max-sm:hidden"></span>
              </div>

              {/* ================= CLOUD ================= */} 
              <div className="relative flex w-1/5 flex-col gap-[16px] px-[30px] py-[12px] max-xl:px-[15px] max-lg:w-[50%] max-lg:pr-[0] max-lg:gap-[10px] max-sm:w-full max-sm:pl-[0] max-sm:py-[0_15px]" >
                <h5 className="font-['Instrument_Sans'] text-[28px] font-semibold leading-[120%] text-[#111111] max-xl:text-[26px] max-xl:leading-[32px] max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                  Cloud
                </h5>

                <ul className="flex flex-wrap gap-[12px]">
                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cloud1}
                      alt="AWS"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      AWS
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cloud2}
                      alt="Azure"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Azure
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cloud3}
                      alt="Vercel"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Vercel
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cloud4}
                      alt="Google Cloud"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Google Cloud
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={cloud5}
                      alt="Firebase"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Firebase
                    </span>
                  </li>
                </ul>

                <span className="absolute right-0 top-0 h-full w-px bg-[linear-gradient(to_bottom,rgba(33,126,185,0)_0%,#217eb963_50%,rgba(33,126,185,0)_100%)] max-lg:hidden"></span>
              </div>

              {/* ================= AI AUTOMATION ================= */}
              <div className="flex w-1/5 flex-col gap-[16px] px-[30px] py-[12px] pr-0 max-xl:px-[15px] max-lg:w-[50%] max-lg:pl-[0] max-lg:gap-[10px] max-sm:w-full max-sm:pr-[0] max-sm:py-[0px]">
                <h5 className="font-['Instrument_Sans'] text-[28px] font-semibold leading-[120%] text-[#111111] max-xl:text-[26px] max-xl:leading-[32px] max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                  AI Automation
                </h5>

                <ul className="flex flex-wrap gap-[12px]">
                  <li className="flex items-center gap-[4px]">
                    <img
                      src={ai1}
                      alt="OpenAI"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      OpenAI
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={ai2}
                      alt="Claude"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Claude
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={ai3}
                      alt="Google Gemini"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Google Gemini
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={ai4}
                      alt="LangChain"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      LangChain
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={ai5}
                      alt="n8n"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      n8n
                    </span>
                  </li>

                  <li className="flex items-center gap-[4px]">
                    <img
                      src={ai6}
                      alt="Zapier"
                      className="h-[32px] w-[32px] rounded-full shadow-[2px_2px_8px_rgba(0,128,190,0.08)]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-[#111111]">
                      Zapier
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/******  Al powered section end here******/}

      {/************ AI Solutions For Every Industry ************/}
      <AiSolutions />
      {/************ AI Solutions End ************/}

      {/************ Ready To Build — Contact Form ************/}
      <ContactForm />
      {/************ Contact Form End ************/}

      {/************ Latest News ************/}
      <LatestNews />
      {/************ Latest News End ************/}

      <Footer />
    </div>
  );
};

export default SingleService;
