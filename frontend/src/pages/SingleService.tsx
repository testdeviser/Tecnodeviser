import { useParams, Link } from "react-router-dom";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import AiSolutions from "../components/AiSolutions/AiSolutions.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import ProcessSteps from "../components/ProcessSteps/ProcessSteps.tsx";
import { serviceTabs } from "../data/services.data";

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
      <section className="abt-main-scn overflow-hidden relative bg-[#217EB9]/[3%]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  Website Design & Development
                </h1>
                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  Your website is more than a digital presence—it's your most valuable business asset. At TechnoDeviser, we design and develop intelligent, high-performance websites that combine stunning design, seamless user experiences, and AI-powered innovation to help businesses attract customers, generate leads, and accelerate growth.
                </p>
                <p className="font-instrument font-semibold text-[24px] leading-[120%] text-center text-[#217EB9]">Let's build a website that works as hard as you do.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}
      
      {/************* Why Section *************/}
      <section className="ss-why-sec relative overflow-hidden bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap items-center gap-[60px] max-xl:gap-[40px] max-lg:gap-[30px] max-md:flex-col max-md:gap-[30px]">

            {/* Left — circular image */}
            <div className="w-[calc(45%-30px)] max-xl:w-[calc(45%-20px)] max-lg:w-[calc(45%-15px)] max-md:w-full flex items-center justify-center">
              <div className="relative w-[480px] h-[480px] max-xl:w-[420px] max-xl:h-[420px] max-lg:w-[360px] max-lg:h-[360px] max-md:w-[300px] max-md:h-[300px] max-sm:w-[260px] max-sm:h-[260px] rounded-full overflow-hidden bg-gradient-to-b from-[#E8F4FF] to-[#F0F8FF] flex-shrink-0">
                <img
                  src={service.whyImage}
                  alt={service.whyTitle}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Right — text */}
            <div className="flex w-[calc(55%-30px)] flex-col gap-6 max-xl:w-[calc(55%-20px)] max-lg:w-[calc(55%-15px)] max-md:w-full max-xl:gap-5 max-sm:gap-4">
              <h2 className="m-0 font-['Instrument_Sans'] text-[44px] font-bold leading-[120%] text-[#111111] max-xl:text-[38px] max-lg:text-[32px] max-md:text-[28px] max-sm:text-[24px] max-sm:leading-[32px]">
                {service.whyTitle}
              </h2>
              <div className="flex flex-col gap-4 max-sm:gap-3">
                {service.whyParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="m-0 font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111]/70 max-lg:text-[17px] max-sm:text-[15px] max-sm:leading-[150%]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
      {/************* Why Section End *************/}

      {/************* Innovative AI *************/}
      <ProcessSteps />
      {/************* Innovative AI End *************/}

      {/************* Everything You Need Section *************/}
      <section className="ss-features-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap items-center gap-[60px] max-xl:gap-[40px] max-lg:gap-[30px] max-md:flex-col-reverse max-md:gap-[30px]">

            {/* Left — title + two-column tick list */}
            <div className="flex w-[calc(55%-30px)] flex-col gap-8 max-xl:w-[calc(55%-20px)] max-lg:w-[calc(55%-15px)] max-md:w-full max-xl:gap-6 max-sm:gap-5">
              <h2 className="m-0 font-['Instrument_Sans'] text-[44px] font-bold leading-[120%] text-[#111111] max-xl:text-[38px] max-lg:text-[32px] max-md:text-[28px] max-sm:text-[24px] max-sm:leading-[32px]">
                {service.featuresTitle}
              </h2>

              <div className="flex flex-wrap gap-x-[40px] gap-y-0 max-xl:gap-x-[30px]">
                {/* Left column */}
                <ul className="flex w-[calc(50%-20px)] flex-col gap-[14px] max-xl:w-[calc(50%-15px)] max-sm:w-full max-sm:gap-[12px]">
                  {service.featuresLeft.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-['DM_Sans'] text-[17px] font-normal leading-[150%] text-[#111111]/80 max-lg:text-[16px] max-sm:text-[15px]"
                    >
                      <img
                        src="/src/assets/images/tick.svg"
                        alt=""
                        className="mt-[3px] h-5 w-5 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Right column */}
                <ul className="flex w-[calc(50%-20px)] flex-col gap-[14px] max-xl:w-[calc(50%-15px)] max-sm:w-full max-sm:gap-[12px]">
                  {service.featuresRight.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-['DM_Sans'] text-[17px] font-normal leading-[150%] text-[#111111]/80 max-lg:text-[16px] max-sm:text-[15px]"
                    >
                      <img
                        src="/src/assets/images/tick.svg"
                        alt=""
                        className="mt-[3px] h-5 w-5 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right — illustration */}
            <div className="flex w-[calc(45%-30px)] items-center justify-center max-xl:w-[calc(45%-20px)] max-lg:w-[calc(45%-15px)] max-md:w-full">
              <img
                src={service.featuresImage}
                alt={service.featuresTitle}
                className="w-full max-w-[520px] object-contain max-lg:max-w-[400px] max-md:max-w-[320px]"
              />
            </div>

          </div>
        </div>
      </section>
      {/************* Everything You Need Section End *************/}

      {/************* AI Capabilities Section *************/}
      <section
        className="ss-capabilities-sec relative overflow-hidden bg-cover bg-center bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: "url(/src/assets/images/build_ai-imgbg.png)" }}
      >
        {/* Dark overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[rgba(10,18,35,0.82)]" />

        <div className="relative container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[52px] max-xl:gap-[40px] max-lg:gap-[30px] max-sm:gap-[24px]">

            {/* Top row — title left, description right */}
            <div className="flex flex-wrap items-center gap-[60px] max-xl:gap-[40px] max-lg:gap-[30px] max-md:gap-5">
              <div className="w-[calc(45%-30px)] max-xl:w-[calc(45%-20px)] max-lg:w-[calc(50%-15px)] max-md:w-full">
                <h2 className="m-0 font-['Instrument_Sans'] text-[44px] font-bold leading-[120%] text-white max-xl:text-[38px] max-lg:text-[32px] max-md:text-[28px] max-sm:text-[24px] max-sm:leading-[32px]">
                  {service.capabilitiesTitle}
                </h2>
              </div>
              <div className="w-[calc(55%-30px)] max-xl:w-[calc(55%-20px)] max-lg:w-[calc(50%-15px)] max-md:w-full">
                <p className="m-0 font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white/70 max-lg:text-[17px] max-sm:text-[15px]">
                  {service.capabilitiesDescription}
                </p>
              </div>
            </div>

            {/* Cards row */}
            <div className="rounded-2xl bg-white/[0.06] backdrop-blur-[12px] border border-white/10 p-10 max-xl:p-8 max-lg:p-6 max-sm:p-4 max-sm:rounded-[12px]">
              <div className="flex flex-wrap gap-[40px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px]">
                {service.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="flex w-[calc(25%-30px)] flex-col gap-4 max-xl:w-[calc(25%-22.5px)] max-lg:w-[calc(50%-10px)] max-sm:w-full max-xl:gap-3"
                  >
                    {/* Icon */}
                    <div className="inline-flex">
                      <img
                        src={cap.icon}
                        alt={cap.title}
                        className="h-12 w-12 object-contain max-xl:h-10 max-xl:w-10"
                      />
                    </div>
                    {/* Title + description */}
                    <div className="flex flex-col gap-2">
                      <h4 className="m-0 font-['Instrument_Sans'] text-[22px] font-semibold leading-[130%] text-white max-xl:text-[20px] max-md:text-[18px]">
                        {cap.title}
                      </h4>
                      <p className="m-0 font-['DM_Sans'] text-[16px] font-normal leading-[160%] text-white/70 max-sm:text-[15px]">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
      {/************* AI Capabilities Section End *************/}

      {/************* Technologies Section *************/}
      <section className="ss-tech-sec relative bg-[#F5F7FA] py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">

          {/* Top row — title left, description right */}
          <div className="flex flex-wrap items-start gap-[60px] mb-[52px] max-xl:gap-[40px] max-xl:mb-[40px] max-lg:gap-[30px] max-lg:mb-[30px] max-md:gap-5 max-md:mb-5">
            <div className="w-[calc(40%-30px)] max-xl:w-[calc(40%-20px)] max-lg:w-[calc(45%-15px)] max-md:w-full">
              <h2 className="m-0 font-['Instrument_Sans'] text-[44px] font-bold leading-[120%] text-[#111111] max-xl:text-[38px] max-lg:text-[32px] max-md:text-[28px] max-sm:text-[24px] max-sm:leading-[32px]">
                AI-Powered Technologies We Use
              </h2>
            </div>
            <div className="w-[calc(60%-30px)] max-xl:w-[calc(60%-20px)] max-lg:w-[calc(55%-15px)] max-md:w-full pl-[14px] border-l-[3px] border-[#217EB9] max-lg:border-l-2">
              <p className="m-0 font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111]/70 max-lg:text-[17px] max-sm:text-[15px]">
                We build websites using modern, scalable technologies carefully selected to align with your business goals, ensuring high performance, flexibility, security, and long-term growth.
              </p>
            </div>
          </div>

          {/* Tech category grid */}
          <div className="flex flex-wrap gap-x-[60px] gap-y-[40px] max-xl:gap-x-[40px] max-lg:gap-x-[30px] max-md:gap-x-[20px] max-md:gap-y-[30px]">

            {/* Frontend */}
            <div className="flex flex-col gap-4 w-[calc(20%-48px)] max-xl:w-[calc(20%-32px)] max-lg:w-[calc(33.33%-20px)] max-md:w-[calc(50%-10px)] max-sm:w-full">
              <h5 className="m-0 font-['Instrument_Sans'] text-[18px] font-semibold leading-[130%] text-[#111111] max-sm:text-[16px]">
                Frontend
              </h5>
              <ul className="flex flex-col gap-3">
                {[
                  { name: "HTML5",       icon: "https://cdn.simpleicons.org/html5/E34F26"       },
                  { name: "CSS3",        icon: "https://cdn.simpleicons.org/css3/1572B6"        },
                  { name: "React",       icon: "https://cdn.simpleicons.org/react/61DAFB"       },
                  { name: "JavaScript",  icon: "https://cdn.simpleicons.org/javascript/F7DF1E"  },
                  { name: "TypeScript",  icon: "https://cdn.simpleicons.org/typescript/3178C6"  },
                  { name: "Tailwind CSS",icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
                  { name: "Next.js",     icon: "https://cdn.simpleicons.org/nextdotjs/000000"   },
                ].map((t) => (
                  <li key={t.name} className="flex items-center gap-2 font-['DM_Sans'] text-[15px] font-normal leading-[150%] text-[#111111]/70">
                    <img src={t.icon} alt={t.name} className="h-[18px] w-[18px] object-contain shrink-0" />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Backend */}
            <div className="flex flex-col gap-4 w-[calc(20%-48px)] max-xl:w-[calc(20%-32px)] max-lg:w-[calc(33.33%-20px)] max-md:w-[calc(50%-10px)] max-sm:w-full">
              <h5 className="m-0 font-['Instrument_Sans'] text-[18px] font-semibold leading-[130%] text-[#111111] max-sm:text-[16px]">
                Backend
              </h5>
              <ul className="flex flex-col gap-3">
                {[
                  { name: "Laravel",    icon: "https://cdn.simpleicons.org/laravel/FF2D20"    },
                  { name: "PHP",        icon: "https://cdn.simpleicons.org/php/777BB4"        },
                  { name: "Node.js",    icon: "https://cdn.simpleicons.org/nodedotjs/339933"  },
                  { name: "Express.js", icon: "https://cdn.simpleicons.org/express/000000"    },
                  { name: "Python",     icon: "https://cdn.simpleicons.org/python/3776AB"     },
                  { name: "Django",     icon: "https://cdn.simpleicons.org/django/092E20"     },
                  { name: "ASP.NET",    icon: "https://cdn.simpleicons.org/dotnet/512BD4"     },
                ].map((t) => (
                  <li key={t.name} className="flex items-center gap-2 font-['DM_Sans'] text-[15px] font-normal leading-[150%] text-[#111111]/70">
                    <img src={t.icon} alt={t.name} className="h-[18px] w-[18px] object-contain shrink-0" />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CMS */}
            <div className="flex flex-col gap-4 w-[calc(20%-48px)] max-xl:w-[calc(20%-32px)] max-lg:w-[calc(33.33%-20px)] max-md:w-[calc(50%-10px)] max-sm:w-full">
              <h5 className="m-0 font-['Instrument_Sans'] text-[18px] font-semibold leading-[130%] text-[#111111] max-sm:text-[16px]">
                CMS
              </h5>
              <ul className="flex flex-col gap-3">
                {[
                  { name: "WordPress",   icon: "https://cdn.simpleicons.org/wordpress/21759B"   },
                  { name: "Shopify",     icon: "https://cdn.simpleicons.org/shopify/96BF48"     },
                  { name: "Webflow",     icon: "https://cdn.simpleicons.org/webflow/4353FF"     },
                  { name: "WooCommerce", icon: "https://cdn.simpleicons.org/woocommerce/96588A" },
                  { name: "Headless CMS",icon: "https://cdn.simpleicons.org/contentful/2478CC"  },
                ].map((t) => (
                  <li key={t.name} className="flex items-center gap-2 font-['DM_Sans'] text-[15px] font-normal leading-[150%] text-[#111111]/70">
                    <img src={t.icon} alt={t.name} className="h-[18px] w-[18px] object-contain shrink-0" />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cloud */}
            <div className="flex flex-col gap-4 w-[calc(20%-48px)] max-xl:w-[calc(20%-32px)] max-lg:w-[calc(33.33%-20px)] max-md:w-[calc(50%-10px)] max-sm:w-full">
              <h5 className="m-0 font-['Instrument_Sans'] text-[18px] font-semibold leading-[130%] text-[#111111] max-sm:text-[16px]">
                Cloud
              </h5>
              <ul className="flex flex-col gap-3">
                {[
                  { name: "AWS",          icon: "https://cdn.simpleicons.org/amazonaws/FF9900"       },
                  { name: "Azure",        icon: "https://cdn.simpleicons.org/microsoftazure/0078D4"  },
                  { name: "Vercel",       icon: "https://cdn.simpleicons.org/vercel/000000"          },
                  { name: "Google Cloud", icon: "https://cdn.simpleicons.org/googlecloud/4285F4"     },
                  { name: "Firebase",     icon: "https://cdn.simpleicons.org/firebase/FFCA28"        },
                ].map((t) => (
                  <li key={t.name} className="flex items-center gap-2 font-['DM_Sans'] text-[15px] font-normal leading-[150%] text-[#111111]/70">
                    <img src={t.icon} alt={t.name} className="h-[18px] w-[18px] object-contain shrink-0" />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AI Automation */}
            <div className="flex flex-col gap-4 w-[calc(20%-48px)] max-xl:w-[calc(20%-32px)] max-lg:w-[calc(33.33%-20px)] max-md:w-[calc(50%-10px)] max-sm:w-full">
              <h5 className="m-0 font-['Instrument_Sans'] text-[18px] font-semibold leading-[130%] text-[#111111] max-sm:text-[16px]">
                AI Automation
              </h5>
              <ul className="flex flex-col gap-3">
                {[
                  { name: "OpenAI",       icon: "https://cdn.simpleicons.org/openai/000000"       },
                  { name: "Claude",       icon: "https://cdn.simpleicons.org/anthropic/D4A27F"    },
                  { name: "Google Gemini",icon: "https://cdn.simpleicons.org/googlegemini/8E75B2"  },
                  { name: "LangChain",    icon: "https://cdn.simpleicons.org/langchain/1C3C3C"    },
                  { name: "n8n",          icon: "https://cdn.simpleicons.org/n8n/EA4B71"          },
                  { name: "Zapier",       icon: "https://cdn.simpleicons.org/zapier/FF4A00"       },
                ].map((t) => (
                  <li key={t.name} className="flex items-center gap-2 font-['DM_Sans'] text-[15px] font-normal leading-[150%] text-[#111111]/70">
                    <img src={t.icon} alt={t.name} className="h-[18px] w-[18px] object-contain shrink-0" />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>
      {/************* Technologies Section End *************/}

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
