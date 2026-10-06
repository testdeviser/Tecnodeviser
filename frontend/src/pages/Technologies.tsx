import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import AiSolutions from "../components/AiSolutions/AiSolutions.tsx";
import ProcessSteps from "../components/ProcessSteps/ProcessSteps.tsx";
import goalBg from "../assets/images/goal_bg-sec.jpg";
import goalIcon1 from "../assets/images/Icon_goal-1.svg";
import goalIcon2 from "../assets/images/Icon_goal-2.svg";
import goalIcon3 from "../assets/images/Icon_goal-3.svg";
import goalIcon4 from "../assets/images/Icon_goal-4.svg";
import tech1 from "../assets/images/tech-1.svg";
import tech2 from "../assets/images/tech2.svg";
import tech3 from "../assets/images/tech3.svg";
import tech4 from "../assets/images/tech4.svg";
import tech5 from "../assets/images/tech5.svg";
import tech6 from "../assets/images/tech6.svg";
import tech7 from "../assets/images/tech7.svg";
import tech8 from "../assets/images/tech8.svg";
import tech9 from "../assets/images/tech9.svg";


const goals = [
  {
    icon: goalIcon1,
    title: "Smarter Design Decisions",
    text: "We use AI heatmaps and behavioural data to validate UX choices before a single line of code is written, reducing costly rework. This ensures every design decision is backed by real user insight from day one.",
  },
  {
    icon: goalIcon2,
    title: "Continuous Optimisation",
    text: "Machine learning models monitor your campaigns and digital properties around the clock, flagging opportunities and risks before you do. This ensures smarter decisions and continuous growth.",
  },
  {
    icon: goalIcon3,
    title: "Rapid Campaign Starts",
    text: "AI-assisted content creation, scheduling automation, and audience targeting reduce time-to-live on campaigns from weeks to days. This means faster iteration cycles and more responsive marketing that adapts.",
  },
  {
    icon: goalIcon4,
    title: "Performance Insights",
    text: "AI dashboards show what's effective across social, search, and web, enabling data-driven actions. Real-time reporting surfaces trends and anomalies instantly, so your team can pivot with confidence.",
  },
];

const Technologies = () => {
  return (
    <>
      <Header />

      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
        <div className="container w-full max-w-[780px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end gap-[74px] max-xl:gap-7.5 max-lg:gap-5 flex justify-center">
            <div className=" max-w-[780px] abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
                  OUR TECHNOLOGY EXPERTISE
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  Building the Future with Modern Technologies
                </h1>
                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  From AI and cloud to React, Python, Java, and PHP, our
                  technology expertise helps businesses create faster, smarter,
                  and future-ready digital products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/************* We Choose Techno section Start here *************/}
      <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[510px]">
                  Powering Modern Digital Experiences
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[3px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                 We build responsive web apps, backend systems, and cloud solutions. We choose the right tech stack based on your project needs and goals.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-[40px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px]">
             <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech1}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">Shopify Development</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Launch fast, secure, and conversion-focused eCommerce stores with Shopify. We build storefronts, integrate apps, and optimize the experience to help businesses sell more.</p>
                  <a href="#" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
              <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech2}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">WordPress Development</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Create easy-to-manage and SEO-friendly websites with WordPress. From websites and blogs to themes and plugins, WordPress offers a solution for growing your online presence.</p>
                  <a href="#" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
              <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech3}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">React Development</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Create fast, interactive, and responsive user experiences with React. Our team builds modern web applications with reusable components, smooth performance, and scalable architecture.</p>
                  <a href="#" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
              <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech4}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">PHP Development</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Build secure, scalable, and high-performing web applications with PHP. We create custom websites, backend systems, APIs, and business solutions tailored to your requirements.</p>
                  <a href="/php-development-services" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
              <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech5}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">Python Development</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Build data-driven applications with Python. From web development and automation to AI, machine learning, and data solutions, Python helps turn ideas into powerful digital products.</p>
                  <a href="#" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
              <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech6}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">Node.js Development</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Build backend solutions with Node.js. Its event-driven architecture makes it an option for applications requiring real-time functionality, data exchange, and scalable API infrastructure.</p>
                  <a href="#" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
              <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech7}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">Next.js Development</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Build fast, SEO-friendly, and scalable web applications with Next.js. Its React framework supports server-side rendering, optimized performance, and features for creating experiences.</p>
                  <a href="#" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
              <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech8}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">Laravel Development</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Build high-performance web applications with Laravel. Its clean architecture and powerful features make it ideal for custom platforms, APIs, portals, and business solutions.</p>
                  <a href="#" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
              <div className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
                  <div className="icon-main-text flex gap-[12px] items-center">
                    <div className="icon-img-in w-[48px] h-[48px] shadow-[2px_2px_8px_rgba(33, 126, 185, 0.08);] rounded-[100px]">
                      <img  src={tech9}
                      alt="tech-img"/>
                    </div>
                    <div className="text-in-main">
                        <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] ">Javascript</h5>
                    </div>
                  </div>
                <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Develop reliable and enterprise-ready applications with Java. We use Java to build secure, robust, and scalable software solutions for complex business requirements.</p>
                  <a href="#" className="rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px]">Learn More</a>
                </div>
             </div>
            </div>
          </div>
        </div>
      </section>
      {/************* We Choose Techno section End here *************/}

      {/******** our_goal-section start here  ************/}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-[120px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px] before:content-[''] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${goalBg})` }}
      >
        {/* Background Effect */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(33,126,185,0.30),transparent_45%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[rgba(17,17,17,0.35)]" />
        {/* Container */}
        <div className="relative mx-auto max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP CONTENT */}
            <div className="flex flex-wrap items-center justify-between gap-[30px] max-lg:gap-[25px] max-sm:gap-[15px]">
              {/* LEFT CONTENT */}
              <div className="w-[calc(50%-15px)] max-lg:w-full">
                <h2 className="font-instrument text-[52px] font-bold leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[660px]">
                  Your Goal is Our Interest. AI is Our Advantage.
                </h2>
              </div>
              {/* RIGHT CONTENT */}
              <div className="w-[calc(50%-15px)] max-lg:w-full">
                <p className="border-l-2 border-[#217EB9] pl-[14px] font-dm text-[18px] font-normal leading-[29px] text-white max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  We embed AI into the way we work — not as a buzzword, but as a
                  real accelerator for faster timelines, sharper insights, and
                  better outcomes for your business.
                </p>
              </div>
            </div>
            {/* BOXES */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px]">
              {goals.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[rgba(33,126,185,0.5)] p-8 backdrop-blur-[16px] max-xl:p-5 max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:p-[15px]"
                >
                  {/* ICON */}
                  <div className="inline-flex">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="h-[72px] w-[72px] object-contain max-xl:h-[60px] max-xl:w-[60px] max-md:h-[50px] max-md:w-[50px] max-sm:h-[40px] max-sm:w-[40px]"
                    />
                  </div>
                  {/* CONTENT */}
                  <div className="flex flex-col gap-2">
                    <h4 className="font-instrument text-[24px] font-semibold leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                      {item.title}
                    </h4>
                    <p className="font-dm text-[18px] font-normal leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ******** our_goal-section end here ******** */}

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
    </>
  );
};

export default Technologies;
