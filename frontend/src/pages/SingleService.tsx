import { useParams, Link } from "react-router-dom";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import AiSolutions from "../components/AiSolutions/AiSolutions.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import ProcessSteps from "../components/ProcessSteps/ProcessSteps.tsx";
import { serviceTabs } from "../data/services.data";
import whyImage from "../assets/images/why-image.png";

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
      <section className="abt-main-scn overflow-hidden relative bg-[#217EB9]/[3%] ">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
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
      <section className="why_outer-main py-[120px_60px] max-xl">
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px] ">
          <div className="flex flex-row gap-[63px] max-lg:flex-col items-center">
            {/* Left Section */}
            <div className="w-[677px] max-xl:w-[50%] max-lg:w-full">
              <img
                src={whyImage}
                alt="Why choose us"
                className="block h-auto w-full"
              />
            </div>

            {/* Right Section */}
            <div className="w-[calc(100%-740px)] max-xl:w-[calc(50%-32px)] max-lg:w-full">
              <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Why Modern Businesses Need AI-Powered Websites
              </h2>

              <p className="mt-[30px] font-dm text-[18px] font-normal leading-[27px] text-[#111111] max-md:mt-[20px] max-sm:text-[16px] max-sm:leading-[24px]">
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

      {/************* Innovative AI *************/}
      <ProcessSteps />
      {/************* Innovative AI End *************/}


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
