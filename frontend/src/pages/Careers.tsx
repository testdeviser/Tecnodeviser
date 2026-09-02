import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const jobs = [
  {
    title: "PPC Executive",
  },
  {
    title: "Software",
  },
  {
    title: "Shopify Developer",
  },
  {
    title: "Web Developer - PHP Fresher",
  },
  {
    title: "Web Designer - Fresher",
  },
  {
    title: "Web Designer - Fresher",
  },
];

const Careers = () => {
  return (
    <>
      <Header />
      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative bg-[#217EB9]/[3%]">
        <div className="container w-full max-w-[690px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end  gap-[74px] max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px] flex">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sm:leading-[14px]">
                  CAREERS • PEOPLE • POSSIBILITY
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  Build What’s Next With Us.
                </h1>

                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  Technology is changing how the world works. We seek curious
                  minds and creative thinkers to join us at Techno Deviser,
                  where you’ll create digital products and solutions that make a
                  difference.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/********* Current openings section start from here ******/}
      <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="max-w-[490px] glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Current Openings – Join Our Team!
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  Be part of a dynamic, growth-driven workplace where innovation
                  and passion thrive. Explore our latest opportunities and take
                  the next step in your career with Techno Deviser!
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-[40px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px]">
              {jobs.map((job, index) => (
                <div
                  key={index}
                  className="w-[calc(33.33%-26.66px)] rounded-[24px] bg-[#217EB914] px-[24px] pb-[40px] flex flex-col gap-[32px] items-center max-xl:w-[calc(33.33%-20px)] max-xl:gap-[20px] max-xl:px-[20px] max-xl:pb-[20px] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-md:rounded-[20px] max-sm:w-full max-sm:gap-[15px] max-sm:rounded-[10px]"
                >
                  <span className="px-[32px] py-[12px] bg-[#217EB9] rounded-b-[16px] font-['Instrument_Sans'] font-semibold text-[22px] leading-[27px] text-center text-white max-xl:px-[20px] max-xl:text-[20px] max-lg:text-[18px] max-lg:leading-[26px] max-lg:p-[10px_15px] max-md:text-[16px] max-md:leading-[24px] max-sm:py-[5px] max-sm:rounded-[0_0_10px_10px]">
                    {job.title}
                  </span>

                  <div className="flex flex-wrap gap-[20px] max-xl:gap-[15px] max-sm:gap-[10px]">
                    <ul className="flex flex-wrap gap-[12px] w-full max-xl:gap-[10px] justify-center">
                      <li className="px-[20px] py-[16px] bg-[#217EB914] rounded-full font-['Instrument_Sans'] font-medium text-[16px] leading-[120%] text-center text-[#111111] w-[calc(33.33%-8px)] max-xl:px-[15px] max-xl:py-[10px] max-xl:text-[14px] flex justify-center items-center max-xl:w-auto">
                        Mohali, Punjab
                      </li>

                      <li className="px-[20px] py-[16px] bg-[#217EB914] rounded-full font-['Instrument_Sans'] font-medium text-[16px] leading-[120%] text-center text-[#111111] w-[calc(33.33%-8px)] max-xl:px-[15px] max-xl:py-[10px] max-xl:text-[14px] flex justify-center items-center max-xl:w-auto">
                        Full-Time
                      </li>

                      <li className="px-[20px] py-[16px] bg-[#217EB914] rounded-full font-['Instrument_Sans'] font-medium text-[16px] leading-[120%] text-center text-[#111111] w-[calc(33.33%-8px)] max-xl:px-[15px] max-xl:py-[10px] max-xl:text-[14px] flex justify-center items-center max-xl:w-auto">
                        1-3 Years
                      </li>
                    </ul>

                    <p className="font-['DM_Sans'] font-normal text-[18px] leading-[160%] text-center text-[rgba(17,17,17,0.8)] max-sm:text-[16px] max-sm:leading-[24px]">
                      Techno Deviser seeks a{" "}
                      <strong className="text-[#111111]">PPC Executive</strong>{" "}
                      to manage campaigns on{" "}
                      <strong className="text-[#111111]">
                        Google, Meta, LinkedIn, and more.
                      </strong>{" "}
                      You will drive traffic, generate leads, and achieve goals.
                    </p>
                  </div>

                  <a
                    href="#"
                    className="font-['Instrument_Sans'] font-medium text-[18px] leading-[150%] text-center bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text text-transparent px-[31px] py-[11px] border border-[#01BDD0] rounded-full transition-all duration-300 ease-in-out hover:bg-[#217EB9] hover:text-white hover:bg-clip-border hover:border-[#217EB9] max-lg:p-[7px_20px] max-sm:text-[16px]"
                  >
                    Apply Now
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/*********  Current openings section end here *******/}

      {/***** life at techno section  start from here  *******/}
      <section className="abt_our-success-sec relative bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[url('/src/assets/images/life-banner.png')] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px]">
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="relative flex gap-[60px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] flex-wrap items-center">
            <div className="tech_life-left w-[calc(50%-30px)] max-xl:w-[calc(50%-15px)]  max-lg:w-[calc(50%-10px)] max-md:w-full">
              <img
                src="src/assets/images/life.png"
                alt="life"
                className="rounded-[24px] max-md:rounded-[20px] max-sm:rounded-[10px]"
              />
            </div>

            <div className="tech_life-ryt w-[calc(50%-30px)] flex flex-col gap-[16px] max-xl:w-[calc(50%-15px)]  max-lg:w-[calc(50%-10px)] max-md:w-full max-sm:gap-[10px]">
              <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#fff] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Life at Techno Deviser
              </h2>

              <div className="tech_text-outer flex flex-col gap-[8px]">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                  We take our work seriously—but that doesn't mean we take
                  ourselves too seriously.
                </p>

                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                  Our workplace brings together designers, developers,
                  marketers, strategists, project managers, QA specialists, and
                  technology enthusiasts. Each person brings different skills,
                  experiences, and perspectives, but together we work as one
                  team toward a shared goal.
                </p>

                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                  Whether we're solving a challenging technical problem,
                  brainstorming a new idea, collaborating on an exciting
                  project, celebrating a win, or simply taking a break together,
                  we believe great work comes from great people. That’s why we
                  create an environment where everyone feels comfortable sharing
                  ideas, learning from each other, taking ownership, and being
                  themselves.
                </p>

                <p className="font-['DM_Sans'] font-bold text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                  Good people. Big ideas. Better work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/***** life at techno section  end here  *******/}

      {/*************Why Our Services Are Different section Start here *************/}
      <section className="abt_why-choose-sec relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[#217EB9]/5">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[524px]">
                  Build Technology That Matters.
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  Every service is backed by business strategy, AI-powered
                  insights, user-centered design, and measurable
                  performance—ensuring every investment contributes to your
                  long-term growth.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-[40px] max-xl:gap-[20px] max-sm:gap-[15px]">
              {/* Box 1 */}
              <div className=" relative flex flex-col gap-[12px] p-[20px] w-[calc(25%-30px)] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-[linear-gradient(to_bottom,transparent_0%,rgba(33,126,185,0.1)_15%,rgba(33,126,185,0.3)_45%,rgba(33,126,185,0.45)_55%,rgba(33,126,185,0.1)_85%,transparent_100%)] before:content-[''] max-xl:w-[calc(25%-15px)] max-lg:w-[calc(50%-10px)] max-sm:p-[15px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="h-[64px] w-[64px] max-lg:h-[40px] max-lg:w-[40px]">
                  {" "}
                  <img
                    src="src/assets/images/enha-1.svg"
                    alt="icon"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-lg:text-[20px] max-lg:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {" "}
                    AI & Intelligent Technology{" "}
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    Build smarter solutions with AI, automation, intelligent
                    applications, AI assistants, and data-driven
                    technologies.{" "}
                  </p>
                </div>
              </div>
              {/* Box 2 */}
              <div className=" relative flex flex-col gap-[12px] p-[20px] w-[calc(25%-30px)] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-[linear-gradient(to_bottom,transparent_0%,rgba(33,126,185,0.1)_15%,rgba(33,126,185,0.3)_45%,rgba(33,126,185,0.45)_55%,rgba(33,126,185,0.1)_85%,transparent_100%)] before:content-[''] max-xl:w-[calc(25%-15px)] max-lg:w-[calc(50%-10px)] max-sm:p-[15px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="h-[64px] w-[64px] max-lg:h-[40px] max-lg:w-[40px]">
                  <img
                    src="src/assets/images/enha-2.svg"
                    alt="icon"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-lg:text-[20px] max-lg:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {" "}
                    Digital Products{" "}
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    Create websites, web applications, eCommerce platforms,
                    mobile apps, SaaS products, and scalable digital
                    experiences.{" "}
                  </p>
                </div>
              </div>
              {/* Box 3 */}
              <div className=" relative flex flex-col gap-[12px] p-[20px] w-[calc(25%-30px)] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-[linear-gradient(to_bottom,transparent_0%,rgba(33,126,185,0.1)_15%,rgba(33,126,185,0.3)_45%,rgba(33,126,185,0.45)_55%,rgba(33,126,185,0.1)_85%,transparent_100%)] before:content-[''] max-xl:w-[calc(25%-15px)] max-lg:w-[calc(50%-10px)] max-sm:p-[15px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="h-[64px] w-[64px] max-lg:h-[40px] max-lg:w-[40px]">
                  <img
                    src="src/assets/images/enha-3.svg"
                    alt="icon"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-lg:text-[20px] max-lg:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {" "}
                    Creative Experiences{" "}
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    Shape engaging brands, interfaces, visual systems, and
                    digital experiences that balance creativity, clarity, and
                    usability{" "}
                  </p>
                </div>
              </div>

              {/* Box 4 */}
              <div className=" relative flex  flex-col gap-[12px] p-[20px] w-[calc(25%-30px)] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-[linear-gradient(to_bottom,transparent_0%,rgba(33,126,185,0.1)_15%,rgba(33,126,185,0.3)_45%,rgba(33,126,185,0.45)_55%,rgba(33,126,185,0.1)_85%,transparent_100%)] before:content-[''] max-xl:w-[calc(25%-15px)] max-lg:w-[calc(50%-10px)] max-sm:p-[15px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                <div className="h-[64px] w-[64px] max-lg:h-[40px] max-lg:w-[40px]">
                  <img
                    src="src/assets/images/enha-4.svg"
                    alt="icon"
                    className="h-full w-full"
                  />
                </div>

                <div className="flex flex-col gap-[8px]">
                  <h5 className="font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-lg:text-[20px] max-lg:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {" "}
                    Digital Growth{" "}
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    Drive digital growth through better performance, visibility,
                    customer acquisition, system integration, and scalable
                    technology.{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Why Our Services Are Different section End here *************/}
      {/************* That Drive Our Success section Start here *************/}
      <section className="abt_our-success-sec relative bg-no-repeat bg-cover bg-top-center py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[url('/src/assets/images/our_success-bg.jpg')] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_our-success-wrapper relative flex flex-col gap-13 max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex flex-wrap items-center gap-23.5  max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-white m-0 max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Why Techno Deviser?
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-white opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  Your career should keep moving forward. We create an
                  environment where people can develop their skills, take
                  ownership, experiment, and grow with the company.
                </p>
              </div>
            </div>

            <div className="abt_growth-dv p-10 bg-[rgba(33,126,185,0.24)] border border-[rgba(33,126,185,0.24)] backdrop-blur-[16px] rounded-[24px] flex flex-wrap gap-y-[30px] gap-x-[78px] max-xl:p-5 max-xl:gap-x-[50px] max-lg:gap-x-[30px] max-lg:rounded-[16px] max-sm:rounded-[10px]">
              <div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/src/assets/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
                <img
                  className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]"
                  src="/src/assets/images/icon-new-1.svg"
                  alt="innovation-growth-icon"
                />
                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Modern Technology
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Work with technologies shaping the future from AI and
                    automation to modern web, mobile, cloud, and digital
                    platforms.
                  </p>
                </div>
              </div>

              <div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px]  after:bg-[url('/src/assets/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-md:[&:nth-child(2)]:after:hidden max-xs:w-full">
                <img
                  className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]"
                  src="/src/assets/images/icon-new-2.svg"
                  alt="quality-excellence-icon"
                />
                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Work Challenges
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Every project brings a new problem to solve. Take on diverse
                    challenges across industries while expanding your skills and
                    experience.
                  </p>
                </div>
              </div>

              <div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/src/assets/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
                <img
                  className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]"
                  src="/src/assets/images/icon-new-3.svg"
                  alt="integrity-icon"
                />
                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Ideas Are Welcome
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Good ideas can come from anywhere. Ask questions, challenge
                    assumptions, share your perspective, and help shape better
                    solutions.
                  </p>
                </div>
              </div>

              <div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative last:after:content-[unset] max-xl:py-0 max-xl:gap-[15px] max-xl:w-[calc(25%-37.5px)] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full">
                <img
                  className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]"
                  src="/src/assets/images/icon-new-4.svg"
                  alt="partnership-icon"
                />
                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Learn & Collaborate
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Keep building your skills through projects, teamwork,
                    experimentation, and new responsibilities while growing
                    alongside the people around you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* That Drive Our Success section End here *************/}

      {/************* next challenge section start from here  ***********/}
      <section className="abt_why-choose-sec relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[#217EB9]/5">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="chlng_outer-section flex flex-wrap gap-[100px] items-center max-xl:gap-[30px] max-md:gap-[20px] max-md:justify-center">
            <div className="chlng_outer-lft w-[calc(100%-777px)] flex  flex-col gap-[32px] max-xl:w-[calc(100%-530px)] max-lg:gap-[20px] max-md:w-full">
              <div className="chlng_outer-top flex flex-col gap-[20px] max-lg:gap-[15px] max-sm:gap-[10px]">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111] m-0 max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Your Next Challenge
                </h2>

                <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text[#111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  Your work can lead in many directions. You could design
                  experiences, solve challenges, build systems, or help
                  businesses grow through innovation. From AI to creative
                  experiences, you’ll explore ideas, solve problems, and build
                  impactful technology.
                </p>
              </div>

              <div className="could_outer-main p-[24px] rounded-[12px] border border-[rgb(33_126_185_/_16%)] bg-[#217EB91F] flex flex-col gap-[12px] max-lg:p-[20px] max-sm:p-[15px]">
                <h5 className="font-['Instrument_Sans'] not-italic font-bold text-[32px] leading-[120%] text-[#111111] m-0 max-xl:text-[26px] max-xl:leading-[34px] max-lg:text-[22px] max-md:text-[22px] max-md:leading-[28px] max-sm:text-[20px] ">
                  What You Could Work On
                </h5>

                <ul className="flex flex-col gap-[12px]">
                  <li className="p-[0_0_12px] pl-[40px] border-b border-[#217EB91F] font-['Instrument_Sans'] font-normal text-[18px] leading-[160%] text-[#111111] relative before:absolute before:top-0 before:left-0 before:w-[28px] before:h-[34px] before:bg-[url('/src/assets/images/tk.svg')] before:bg-[length:28px] before:bg-no-repeat first:pt-0 last:pb-0 last:border-none  max-lg:before:bg-[length:22px] max-lg:pl-[32px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:before:bg-[length:22px]">
                    <strong>AI & Intelligent Technology — </strong>
                    Build AI-powered applications, automation solutions,
                    intelligent assistants, and data-driven systems.
                  </li>

                  <li className="p-[0_0_12px] pl-[40px] border-b border-[#217EB91F] font-['Instrument_Sans'] font-normal text-[18px] leading-[160%] text-[#111111] relative before:absolute before:top-0 before:left-0 before:w-[28px] before:h-[34px] before:bg-[url('/src/assets/images/tk.svg')] before:bg-[length:28px] before:bg-no-repeat first:pt-0 last:pb-0 last:border-none max-lg:before:bg-[length:22px] max-lg:pl-[32px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:before:bg-[length:22px]">
                    <strong>Digital Products — </strong>
                    Design and develop websites, web applications, eCommerce
                    platforms, mobile apps, and SaaS products.
                  </li>

                  <li className="p-[0_0_12px] pl-[40px] border-b border-[#217EB91F] font-['Instrument_Sans'] font-normal text-[18px] leading-[160%] text-[#111111] relative before:absolute before:top-0 before:left-0 before:w-[28px] before:h-[34px] before:bg-[url('/src/assets/images/tk.svg')] before:bg-[length:28px] before:bg-no-repeat first:pt-0 last:pb-0 last:border-none max-lg:before:bg-[length:22px] max-lg:pl-[32px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:before:bg-[length:22px]">
                    <strong>Creative Experiences — </strong>
                    Create interfaces, brands, visual systems, and digital
                    experiences that balance creativity with usability.
                  </li>

                  <li className="p-[0_0_12px] pl-[40px] border-b border-[#217EB91F] font-['Instrument_Sans'] font-normal text-[18px] leading-[160%] text-[#111111] relative before:absolute before:top-0 before:left-0 before:w-[28px] before:h-[34px] before:bg-[url('/src/assets/images/tk.svg')] before:bg-[length:28px] before:bg-no-repeat first:pt-0 last:pb-0 last:border-none max-lg:before:bg-[length:22px] max-lg:pl-[32px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:before:bg-[length:22px]">
                    <strong>Engineering & Innovation — </strong>
                    Solve complex challenges, integrate systems, optimise
                    performance, and build scalable technology.
                  </li>
                </ul>
              </div>
            </div>

            <div className="chlng_outer-ryt w-[677px] max-xl:w-[500px]  max-md:w-full max-md:max-w-[600px]">
              <img src="src/assets/images/robe-main-img.png" alt="img" />
            </div>
          </div>
        </div>
      </section>
      {/******** next challenge section end here********/}

      {/************** values section start from here ***********/}
      <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="max-w-[490px] glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  The Values That Drive Our Success
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  We believe in integrity, collaboration, and relentless
                  innovation. These principles guide every decision we make and
                  every solution we deliver for our clients.
                </p>
              </div>
            </div>
            <div className="success_main-section flex flex-wrap gap-[40px]">
              <div className="success-box-inn w-[calc(33.33%-26.66px)] p-[40px] rounded-[40px] border border-[#217EB91F] bg-[#217EB914] flex gap-[24px]">
                <div className="success_lft-section w-[64px]">
                  <img src="src/assets/images/stay-img-1.svg" alt="stay" />
                </div>

                <div className="success_ryt-section w-[calc(100%-88px)] flex flex-col gap-[8px]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-[#111111] m-0">
                    Stay Curious
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Technology changes quickly. We stay curious, keep learning,
                    and never stop asking “what's possible?”
                  </p>
                </div>
              </div>

              <div className="success-box-inn w-[calc(33.33%-26.66px)] p-[40px] rounded-[40px] border border-[#217EB91F] bg-[#217EB914] flex gap-[24px]">
                <div className="success_lft-section w-[64px]">
                  <img src="src/assets/images/stay-img-2.svg" alt="stay" />
                </div>

                <div className="success_ryt-section w-[calc(100%-88px)] flex flex-col gap-[8px]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-[#111111] m-0">
                    Think Beyond the Brief
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    We don't just follow instructions. We look for better ideas,
                    smarter solutions, and opportunities to create more value.
                  </p>
                </div>
              </div>

              <div className="success-box-inn w-[calc(33.33%-26.66px)] p-[40px] rounded-[40px] border border-[#217EB91F] bg-[#217EB914] flex gap-[24px]">
                <div className="success_lft-section w-[64px]">
                  <img src="src/assets/images/stay-img-3.svg" alt="stay" />
                </div>

                <div className="success_ryt-section w-[calc(100%-88px)] flex flex-col gap-[8px]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-[#111111] m-0">
                    Build Together
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Great work is rarely created alone. We collaborate,
                    communicate, and support each other
                  </p>
                </div>
              </div>

              <div className="success-box-inn w-[calc(33.33%-26.66px)] p-[40px] rounded-[40px] border border-[#217EB91F] bg-[#217EB914] flex gap-[24px]">
                <div className="success_lft-section w-[64px]">
                  <img src="src/assets/images/stay-img-4.svg" alt="stay" />
                </div>

                <div className="success_ryt-section w-[calc(100%-88px)] flex flex-col gap-[8px]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-[#111111] m-0">
                    Own the Outcome
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Take responsibility for your work, learn from challenges,
                    and care about the result—not just the task.
                  </p>
                </div>
              </div>

              <div className="success-box-inn w-[calc(33.33%-26.66px)] p-[40px] rounded-[40px] border border-[#217EB91F] bg-[#217EB914] flex gap-[24px]">
                <div className="success_lft-section w-[64px]">
                  <img src="src/assets/images/stay-img-5.svg" alt="stay" />
                </div>

                <div className="success_ryt-section w-[calc(100%-88px)] flex flex-col gap-[8px]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-[#111111] m-0">
                    Keep It Human
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Behind every product, project, and line of code is a person.
                    We build technology with people in mind.
                  </p>
                </div>
              </div>

              <div className="success-box-inn w-[calc(33.33%-26.66px)] p-[40px] rounded-[40px] border border-[#217EB91F] bg-[#217EB914] flex gap-[24px]">
                <div className="success_lft-section w-[64px]">
                  <img src="src/assets/images/stay-img-6.svg" alt="stay" />
                </div>

                <div className="success_ryt-section w-[calc(100%-88px)] flex flex-col gap-[8px]">
                  <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-[#111111] m-0">
                    Improve Every Day
                  </h6>
                  <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Small improvements become big progress. We believe in
                    continuously improving our skills, processes, products, and
                    ourselves.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*********** values section end here  ************/}

      <Footer />
    </>
  );
};

export default Careers;
