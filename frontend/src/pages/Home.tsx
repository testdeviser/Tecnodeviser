import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { homeServices } from "../data/services.data";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import Counter from "../components/Counter/Counter.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import AiSolutions from "../components/AiSolutions/AiSolutions.tsx";
import ReviewSlider from "../components/ReviewSlider/ReviewSlider.tsx";
import ProcessSteps from "../components/ProcessSteps/ProcessSteps.tsx";

// Shared images
import {
  partnerLogo2,
  partnerLogo3,
  partnerLogo5,
  goalIcon1,
  goalIcon2,
  goalIcon3,
  goalIcon4,
} from "../assets/images";
import googlePartnerLogo from "../assets/images/google-partner.jpg";

// Home-specific images
import {
  robotImg,
  futureBg,
  userImg,
  robImg,
  quoteImg,
  groupImg,
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo7,
  logo8,
  logo9,
  ellipseBg,
  logoAll,
  leftFade,
  rightFade,
  goalBg,
  servicesBg,
  arrow,
  PortfolioOption,
  projectImg1,
  projectImg2,
  projectImg3,
  projectImg4,
} from "../assets/images/home.images";

const Home = () => {
  const logoupdate = [
    partnerLogo2,
    partnerLogo3,
    partnerLogo5,
    googlePartnerLogo,
  ];
  // Only a few logos, so repeat them: each marquee group must be wider than the screen or a gap shows while it scrolls.
  const marqueeLogos = [...logoupdate, ...logoupdate, ...logoupdate];


  const logos = [
    { img: logo1, name: "JavaScript" },
    { img: logo2, name: "PHP" },
    { img: logo3, name: "Zapier" },
    { img: logo4, name: "Webflow" },
    { img: logo5, name: "Photoshop" },
    { img: logo6, name: "MongoDB" },
    { img: logo7, name: "Bootstrap" },
    { img: logo8, name: "Tailwind CSS" },
    { img: logo9, name: "Wix" },
  ];

  // "Your Goal Is Our Interest" section is hidden on the home page; flip to true to show it again.
  const showGoalSection = false;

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

  const projectCategories = [
    { label: "All Projects", value: "all" },
    { label: "E-commerce Platform", value: "ecommerce" },
    { label: "Patient Care App", value: "patient-care" },
    { label: "Learning Platform", value: "learning" },
    { label: "Real Estate App", value: "real-estate" },
  //   { label: "Operations Hub", value: "operations" },
  //   { label: "UI/UX & Graphics", value: "uiux" },
  ];

  const projects = [
    {
      id: "pinnacle-retail",
      title: "Car Cover World",
      sub: "E-commerce Platform",
      category: "ecommerce",
      img: projectImg1,
      description:
        "An automotive retail experience showcasing custom car covers, seat covers, floor mats, sun shades and vehicle protection accessories.",
      tags: ["UI/UX Design", "E-Commerce", "Brand Storytelling", "SEO-Friendly Structure"],
      link: "/case-studies/Car-Cover-World",
    },
    {
      id: "care-connect",
      title: "Clarisound",
      sub: "Patient Care App",
      category: "patient-care",
      img: projectImg2,
      description:
        "A hearing-care website that makes professional services, hearing-aid information, clinic locations and patient guidance easier to explore.",
      tags: ["UI/UX Design", "Responsive", "Web Development","SEO-Friendly Architecture"],
      link: "/case-studies/Clarisound",
    },
    {
      id: "learn-sphere",
      title: "Verive",
      sub: "Learning Platform",
      category: "learning",
      img: projectImg3,
      description:
        "A sustainability-led B2B website presenting reusable and disposable food packaging, circular solutions and European distribution information.",
      tags: ["Product Showcase", "Brand", "UI/UX Design"],
      link: "/case-studies/Verive",
    },
    {
      id: "estate-flow",
      title: "Jupiter Consultants",
      sub: "Real Estate App",
      category: "real-estate",
      img: projectImg4,
      description:
        "An overseas education website guiding students through study destinations, counselling, admissions and visa assistance.",
      tags: ["Lead Generation", "Brand", "Meta Ads"],
      link: "/case-studies/Jupite-Consultants",
    },
    // {
    //   id: "operations-hub",
    //   title: "Operations Hub",
    //   sub: "Business Dashboard",
    //   category: "operations",
    //   img: projectImg2,
    //   description:
    //     "A centralized operations dashboard built to simplify workflows, reporting and everyday business management.",
    //   tags: ["Dashboard", "Automation", "Development"],
    //   link: "#",
    // },
    // {
    //   id: "brand-nova",
    //   title: "BrandNova",
    //   sub: "UI/UX & Graphics",
    //   category: "uiux",
    //   img: projectImg3,
    //   description:
    //     "A complete UI/UX and visual branding project designed to create a consistent and memorable digital identity.",
    //   tags: ["UI/UX Design", "Graphics", "Branding"],
    //   link: "#",
    // },
  ];

  const [activeCategory, setActiveCategory] = useState("all");

  const [activeProjectId, setActiveProjectId] = useState(projects[0].id);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const activeProject =
    filteredProjects.find((project) => project.id === activeProjectId) ||
    filteredProjects[0] ||
    projects[0];

  const handleCategoryChange = (category: string) => {
    const nextProjects =
      category === "all"
        ? projects
        : projects.filter((project) => project.category === category);

    setActiveCategory(category);

    if (nextProjects.length > 0) {
      setActiveProjectId(nextProjects[0].id);
    }
  };

  const handleProjectChange = (projectId: string) => {
    setActiveProjectId(projectId);
  };

  return (
    <div className="before-cl-main ">
      <Header />
      {/************* Banner  Section start from here  ************/}
      <section className=" relative pt-[52px] pb-[100px] overflow-hidden  max-xl:pb-[90px] max-lg:pb-[70px] max-sm:pb-[50px]  max-sm:pt-[50px] ">
        {/* Glow Background */}

        {/* Robot Image */}
        <div className=" w-[620px] h-[600px] max-xxl:w-[550px] max-xxl:h-[530px] max-xl:w-[500px] max-xl:h-[480px] absolute left-1/2 bottom-0 -translate-x-1/2 p-[24px_24px_0_24px] bg-[#217EB9]/10 rounded-t-full z-0 max-xl:opacity-20 max-md:w-[450px] max-md:h-[430px]">
          <img
            src={robotImg}
            alt="robot"
            className=" w-full h-full object-contain "
          />
        </div>
        <div className=" max-w-[1720px] mx-auto px-5  max-sm:px-[15px] ">
          <div className=" flex flex-col gap-[33px] relative z-10 max-lg:gap-[30px] max-md:gap-[20px] max-sm:gap-[15px]">
            {/* TOP SECTION */}{" "}
            <div className=" flex items-center gap-[30px] flex-wrap max-sm:gap-[15px]">
              {/* LEFT */}{" "}
              <div className=" w-[calc(100%-652px)] max-lg:w-[calc(50%-15px)] max-sm:w-full">
                <h1 className=" max-w-[830px] font-instrument font-bold text-[72px] leading-[120%] text-[#111111] max-xxl:text-[60px] max-xl:text-[48px] max-lg:text-[40px] max-md:text-[36px] max-sm:text-[32px] ">
                  {" "}
                  Building the Future with AI-Powered Digital Solutions{" "}
                </h1>
              </div>
              {/* RIGHT */}
              <div className=" w-[622px] py-[51px] pl-[44px] relative max-lg:w-[calc(50%-15px)] max-lg:py-[30px] max-lg:pl-[30px] max-md:pl-[20px] max-sm:w-full max-sm:p-0">
                {/* Future Powered Background */}
                <div
                  className=" absolute top-1/2 left-0 w-full h-full -translate-y-1/2 bg-contain bg-no-repeat bg-center z-0 "
                  style={{ backgroundImage: `url(${futureBg})` }}
                ></div>
                <div className=" relative z-10 flex flex-col gap-[12px] bg-white/50 p-4 rounded-lg backdrop-blur-[8px] ">
                  <Counter
                    end={11}
                    padStart={2}
                    suffix="+"
                    duration={2000}
                    className="font-instrument font-semibold text-[48px] leading-[110%] text-[#217EB9] max-xl:text-[40px] max-lg:text-[34px] max-md:text-[28px]"
                  />
                  <h6 className=" font-dm font-normal text-[22px] leading-[110%] text-[#111111] max-lg:text-[20px] max-md:text-[18px] max-sm:text-[16px]">
                    {" "}
                    Years Of Experience{" "}
                  </h6>
                  <p className=" font-dm text-[16px] leading-[160%] text-[#111]/80 max-w-[406px] ">
                    {" "}
                    Trusted by businesses worldwide to deliver innovative,
                    scalable solutions that drive lasting value.{" "}
                  </p>
                </div>
              </div>
            </div>
            {/* BOTTOM SECTION */}
            <div className=" flex items-end justify-between gap-[30px] flex-wrap max-md:gap-[20px] max-sm:gap-[15px]">
              {/* LEFT */}
              <div className=" flex flex-col gap-[42px] max-xl:gap-[30px] max-md:w-[calc(50%_-_10px)] max-md:gap-[20px] max-sm:w-full max-sm:gap-[15px]">
                {/* Satisfaction */}
                <div className="flex-wrap p-[32px] bg-[#217EB9]/5 flex items-center gap-[20px] justify-between rounded-xl max-lg:p-[20px] max-lg:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <div className=" w-[195px] max-md:w-[140px]">
                    <img src={userImg} alt="user" className=" w-full h-full " />
                  </div>
                  <div className=" flex flex-col gap-[4px] items-end max-md:w-[calc(100%_-_155px)] ">
                    <Counter
                      end={98}
                      suffix="%"
                      duration={2000}
                      className="font-instrument font-medium text-[44px] leading-[110%] text-right text-[#217EB9] max-xl:text-[40px] max-lg:text-[34px] max-md:text-[28px]"
                    />
                    <h6 className=" font-dm font-normal text-[22px] leading-[110%] text-[#111111] max-lg:text-[20px] max-md:text-[18px] max-sm:text-[16px]">
                      {" "}
                      Client Satisfaction{" "}
                    </h6>
                  </div>
                </div>
                {/* Projects */}
                <div className=" p-[36px] rounded-lg bg-white/50 flex flex-col gap-[12px]  max-lg:p-[20px]  max-sm:rounded-[10px] max-sm:p-[15px] max-sm:gap-[10px]">
                  <Counter
                    end={2050}
                    suffix="+"
                    duration={2500}
                    className="font-instrument font-semibold text-[48px] leading-[110%] text-[#217EB9] max-xl:text-[40px] max-lg:text-[34px] max-md:text-[28px]"
                  />
                  <h6 className=" font-dm font-normal text-[22px] leading-[110%] text-[#111111] max-lg:text-[20px] max-md:text-[18px] max-sm:text-[16px] ">
                    {" "}
                    Projects Delivered{" "}
                  </h6>
                  <p className=" font-dm text-[16px] leading-[160%] text-[#111]/80 max-w-[430px]  max-sm:max-w-full">
                    {" "}
                    Delivering innovative digital solutions that drive growth,
                    efficiency, and measurable results.{" "}
                  </p>
                </div>
              </div>
              {/* RIGHT */}
              <div className=" w-[410px] flex flex-col gap-[36px] items-end max-lg:gap[30px] max-md:w-[calc(50%_-_10px)] max-md:gap-[20px] max-sm:gap-[15px] max-sm:w-full max-sm:items-start">
                <p className=" font-dm text-[20px] leading-[160%] text-right text-[#111]/80 max-lg:text-[18px] max-sm:text-[16px] max-sm:text-left">
                  {" "}
                  TechnoDeviser builds AI-enhanced websites, mobile apps,
                  enterprise portals, and social media strategies turning your
                  goals into measurable digital growth.{" "}
                </p>
                <a
                  href="#busineid-in"
                  className=" px-6 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-dm text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:px-5 max-lg:py-2  max-sm:text-[16px]"
                >
                  {" "}
                  Start Your Project{" "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Banner  Section end here  ************/}

      {/************* MRQ Logo Section start from here ************/}
      <section className="logo-marquee-section relative bg-white py-[64px] overflow-hidden max-xxl:py-[40px] max-xl:py-[30px] max-md:py-[20px]">
        <div className="logo-marquee-track">
          {/* First logo group */}
          <div className="logo-marquee-group max-xxl:gap-[30px]">
            {marqueeLogos.map((logo, index) => (
              <div
                key={`logo-first-${index}`}
                className="w-[254px] h-[108px] flex-shrink-0 max-md:w-[180px] max-md:h-[80px]"
              >
                <img
                  src={logo}
                  alt={`Client logo ${(index % logoupdate.length) + 1}`}
                  className="w-full h-full object-contain transition-all duration-300 "
                />
              </div>
            ))}
          </div>

          {/* Duplicate logo group for infinite scrolling */}
          <div
            className="logo-marquee-group  max-xxl:gap-[30px]"
            aria-hidden="true"
          >
            {marqueeLogos.map((logo, index) => (
              <div
                key={`logo-second-${index}`}
                className="w-[254px] h-[108px] flex-shrink-0 max-md:w-[180px] max-md:h-[80px]"
              >
                <img
                  src={logo}
                  alt=""
                  className="w-full h-full object-contain  transition-all duration-300 "
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/************* MRQ Logo Section end here ************/}

      {/*************  Partnering section start from here ************/}
      <section className=" relative py-[120px] overflow-hidden  max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        {/* Left Blur */}{" "}
        <div className=" absolute w-[1179px] h-[1179px] top-[-287px] left-[-650px] bg-[#0080BE] opacity-10 blur-[300px] " />
        {/* Right Blur */}
        <div className=" absolute w-[998px] h-[998px] bottom-[-499px] right-[-499px] bg-[#0080BE] opacity-10 blur-[300px] " />
        <div className=" max-w-[1720px] mx-auto px-5 max-sm:px-[15px] ">
          <div className=" relative flex flex-wrap gap-[50px] items-center max-xl:gap-[30px] max-md:gap-[30px] max-sm:gap-[20px]">
            {/* LEFT SECTION */}
            <div className=" w-[calc(50%_-_25px)] pl-[260px] relative  max-xl:pl-[150px] max-xl:w-[calc(50%_-_15px)] max-md:w-full max-md:gap-[20px] max-md:items-center max-md:flex max-md:flex-wrap max-md: flex-col max-md:pl-[0px] max-sm:gap-[15px]">
              {/* Floating Quote */}
              <div className=" absolute left-0 top-[92px] max-w-[530px] max-xl:max-w-[460px] max-md:relative max-md:top-[0px] max-md:max-w-full max-sm:rounded-[10px]">
                <div className=" w-[260px] h-[248px] max-xl:w-[150px] max-xl:h-full max-md:hidden">
                  <img src={robImg} alt="img" className=" w-full h-full " />
                </div>
                <div className=" bg-[#0080BE]/80 backdrop-blur-lg rounded-2xl p-6 flex flex-col gap-4 max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] ">
                  <img
                    src={quoteImg}
                    alt="quote"
                    className=" w-[44px] h-[44px] max-sm:rounded-[10px] max-sm:w-[35px] max-sm:w-[35px]"
                  />
                  <p className=" font-dm italic text-[18px] leading-[29px] text-white/80  max-sm:leading-[26px]">
                    {" "}
                    "TechnoDeviser enhanced our digital presence. Social media
                    grew by 300% in six months, and lead quality improved with
                    AI campaigns."{" "}
                  </p>
                  <div className=" flex flex-col gap-1 ">
                    <span className=" font-dm font-semibold text-[18px] leading-[23px] text-white ">
                      {" "}
                      Ahmed Al-Farsi{" "}
                    </span>
                    <p className=" font-dm font-light text-[16px] leading-[25px] text-white  max-sm:leading-[24px]">
                      {" "}
                      Operations Manager, Al Farsi Logistics{" "}
                    </p>
                  </div>
                </div>
              </div>
              {/* Main Image */}
              <div>
                {" "}
                <img
                  src={groupImg}
                  alt="group"
                  className=" rounded-2xl  max-sm:rounded-[10px]"
                />
              </div>
            </div>
            {/* RIGHT SECTION */}
            <div className=" w-[calc(50%_-_25px)] max-xl:w-[calc(50%_-_15px)] max-md:w-full">
              <h2 className=" font-instrument font-bold text-[52px] leading-[62px] text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                {" "}
                Partnering in Your Success, Every Step of the Way.{" "}
              </h2>
              <div className=" my-5 mb-[30px] max-xl:mb-[20px] max-md:mb-[15px]">
                <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80  max-sm:text-[16px] max-sm:leading-[24px]">
                  {" "}
                  <strong>
                    {" "}
                    Founded in 2016, TechnoDeviser is an AI-powered digital
                    agency with a simple belief:{" "}
                  </strong>{" "}
                  your success is our success. We combine deep technical
                  expertise with genuine business understanding — always working
                  as a partner, never just a vendor.{" "}
                </p>
                {/* Counter Box */}
                <div className=" flex items-center gap-4 my-6 p-4 max-w-[493px] rounded-tl-lg rounded-bl-lg border-l border-[#217EB9] bg-gradient-to-r from-[#0080BE]/10 to-transparent  max-lg:my-[20px] max-md:max-w-full max-md:my-[15px]">
                  <div>
                    <span className=" font-instrument font-bold text-[42px] leading-[50px] text-[#111] max-xl:text-[40px] max-xl:leading-[48px]  max-lg:text-[34px] max-lg:leading-[42px] max-md:text-[28px] max-md:leading-[34px]">
                      {" "}
                      50+{" "}
                    </span>
                  </div>
                  <h6 className=" font-dm font-normal text-[20px] leading-[30px] text-[#111] max-lg:text-[18px] max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    specialists in design, development, marketing & AI{" "}
                  </h6>
                </div>
                <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[24px] ">
                  {" "}
                  For over 11 years, we've helped businesses in various sectors
                  build digital products that people love. Our team works in
                  integrated squads, ensuring every project has the right expert
                  at the right stage.{" "}
                </p>
              </div>
              <Link
                to="/about-us"
                className=" inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px] max-sm:px-[20px]"
              >
                {" "}
                More About Us{" "}
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/*************  Partnering section end here ************/}

      {/*************  AI-Driven section start from here  ************/}
      <section
        className=" relative py-[120px] bg-cover bg-center bg-no-repeat max-xl:py-[100px] max-lg:py-[90px]  max-md:py-[70px] max-md:py-[70px] max-sm:py-[50px] max-sm::py-[50px]"
        style={{ backgroundImage: `url(${servicesBg})` }}
      >
        <div className=" absolute inset-0 bg-black/40 " />
        <div className=" relative max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className=" flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP */}
            <div className=" flex items-center gap-[30px] max-sm:gap-[15px] flex-wrap">
              <div className=" w-[calc(100%_-_584px)] max-lg:w-[calc(50%_-_15px)] max-sm:w-full ">
                <h2 className=" max-w-[734px] font-instrument font-bold text-[52px] leading-[62px] text-white  max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  {" "}
                  AI-Driven Services Built Around Your Business{" "}
                </h2>
              </div>
              <div className=" w-[554px] pl-4 border-l-2 border-[#217EB9] max-lg:w-[calc(50%_-_15px)] max-sm:w-full ">
                <p className=" font-dm text-[18px] leading-[29px] text-white  max-sm:text-[16px] max-sm:leading-[24px] max-md:leading-[26px]">
                  {" "}
                  Every service we offer is enhanced with AI-powered tools — so
                  you get faster delivery, smarter campaigns, and outcomes that
                  scale with your growth.{" "}
                </p>
              </div>
            </div>
            {/* BOXES */}
            <div className="flex flex-wrap gap-x-[40px] items-center max-xl:gap-x-[30px] justify-center max-[992px]:flex-nowrap max-[992px]:justify-start max-[992px]20px max-[992px]:overflow-x-auto max-[992px]:overflow-y-hidden max-[992px]:overscroll-x-contain max-[992px]:[touch-action:pan-xpan-y] max-[992px]:scroll-smooth max-[992px]:snap-x max-[992px]:snap-mandatory max-[992px]:scroll-px-0 max-[992px]14px max-[992px]20px max-[992px]:[scrollbar-width:thin] max-[992px]:[scrollbar-color:#217EB9rgba(255,255,255,0.14)] max-[992px]:[&::-webkit-scrollbar]5px max-[992px]:[&::-webkit-scrollbar-track]:rounded-full max-[992px]:[&::-webkit-scrollbar-track]:bg-white/10 max-[992px]:[&::-webkit-scrollbar-thumb]:rounded-full max-[992px]:[&::-webkit-scrollbar-thumb]#217EB9 max-[768px]15px max-[768px]15px max-md:w-[calc(100%+20px)] max-sm:w-[calc(100%+15px)]">
              {homeServices.map((item) => (
                <Link
                  key={item.slug}
                  to={item.link}
                  className="[mask-image:var(--service-mask)] [-webkit-mask-image:var(--service-mask)] max-[768px]:[mask-image:none] max-[768px]:[-webkit-mask-image:none] relative w-[calc(25%_-_30px)] rounded-xl overflow-hidden group max-xl:w-[calc(25%_-_22.5px)] max-[992px]:box-border max-[992px]:w-[46%] max-[992px]:min-w-[46%] max-[992px]:shrink-0 max-[992px]:snap-start max-[768px]:w-[60%] max-[768px]:min-w-[60%] max-sm:rounded-[10px] max-xs:w-[86%] max-xs:min-w-[86%]"
                  style={{
                    "--service-mask": `url(${item.mask})`,
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskSize: "100% 100%",
                    maskSize: "100% 100%",
                  } as CSSProperties}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full aspect-[390/485] object-cover transition-all duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/70 to-[#111] transition-all duration-500 group-hover:bg-gradient-to-b group-hover:from-transparent group-hover:via-[#0080be]/70 group-hover:to-[#111]" />

                  <div className="absolute bottom-[44px] left-1/2 -translate-x-1/2 w-[calc(100%_-_48px)] z-10 flex flex-col gap-5 max-xl:gap-[20px] max-lg:w-[calc(100%_-_48px)] max-sm:gap-[15px] max-sm:w-[calc(100%_-_30px)]">
                    <div className="w-[52px] h-[52px] rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-transparent transition-all duration-300 group-hover:bg-[#217EB9] group-hover:border-white max-xl:w-[40px] max-xl:h-[40px] max-sm:w-[30px] max-sm:h-[30px]">
                      <img
                        src={arrow}
                        alt=""
                        className="w-5 h-5 max-xl:w-4 max-xl:h-4 max-sm:w-3 max-sm:h-3"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-instrument font-semibold text-[28px] leading-[36px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-lg:text-[18px] max-lg:leading-[26px]">
                        {item.title}
                      </h3>

                      <p className="font-dm text-[18px] leading-[29px] text-white opacity-0 hidden transition-all duration-300 group-hover:block group-hover:opacity-100 max-xl:text-[16px] max-xl:leading-[24px]">
                        We simplify journeys into intuitive experiences using AI
                        and usability testing for effortless interfaces.
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/************* AI-Driven section End here  ************/}

      {/************* Innovative AI *************/}
      <ProcessSteps />
      {/************* Innovative AI End *************/}

      {/******** Building AI-Powered section start from here ************/}
      <section
        className="relative py-[120px] bg-cover bg-center bg-no-repeat max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${PortfolioOption})` }}
      >
        <div className="relative max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP SECTION */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-[30px] max-sm:gap-[15px]">
              <div className="w-[calc(100%-584px)] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <h2 className="max-w-[766px] font-instrument font-bold text-[52px] leading-[62px] text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px]">
                  Building AI-Powered Solutions That Drive Innovation
                </h2>
              </div>

              <div className="w-[554px] pl-4 relative border-l-2 border-[#217EB9] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <p className="font-dm text-[18px] leading-[29px] text-white max-lg:leading-[26px] max-sm:text-[16px]  max-sm:leading-[24px]">
                  Explore our portfolio of innovative digital solutions crafted
                  to deliver measurable results and lasting business impact.
                </p>
              </div>
            </div>

            {/* PROJECT GRID */}
            <div className="grid grid-cols-1 grid-cols-[310px_minmax(0,1fr)_390px] gap-[40px] items-start max-xl:gap-[30px] max-xl:grid-cols-[250px_minmax(0,1fr)_300px] max-[992px]:grid-cols-1 max-[992px]:gap-[20px]">
              {/* LEFT CATEGORY TABS */}
              {/* Left column: categories + project card. It stretches to the row height; the categories panel takes the spare space. */}
              <div className="flex flex-col gap-[24px] self-stretch max-xl:gap-[20px] max-[992px]:contents">
                <div className="flex flex-col gap-6 p-4 rounded-2xl bg-white/[0.04] border border-[#217EB9]/20 backdrop-blur-[16px] max-xl:gap-[15px] min-[993px]:flex-1 min-[993px]:justify-between max-[992px]:flex-row max-[992px]:gap-2 max-[992px]:p-0 max-[992px]:px-5 max-sm:px-[15px] max-[992px]:-mx-5 max-sm:-mx-[15px] max-[992px]:rounded-none max-[992px]:border-0 max-[992px]:bg-transparent max-[992px]:backdrop-blur-none max-[992px]:overflow-x-auto max-[992px]:overflow-y-hidden max-[992px]:overscroll-x-contain max-[992px]:scroll-smooth max-[992px]:snap-x max-[992px]:snap-proximity max-[992px]:scroll-px-5 max-sm:scroll-px-[15px] max-[992px]:[scrollbar-width:none] max-[992px]:[&::-webkit-scrollbar]:hidden">
                  {projectCategories.map((category) => {
                    const isActive = activeCategory === category.value;

                    return (
                      <button
                        type="button"
                        key={category.value}
                        onClick={(event) => {
                          handleCategoryChange(category.value);
                          if (window.innerWidth <= 992)
                            event.currentTarget.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "center",
                            });
                        }}
                        className={`w-full px-5 py-2 max-xl:px-4 text-left cursor-pointer rounded border-l-2 font-dm text-[20px] leading-[32px] text-white transition-all duration-300 max-xl:text-[18px] max-xl:leading-[26px] max-[992px]:w-auto max-[992px]:shrink-0 max-[992px]:snap-start max-[992px]:whitespace-nowrap max-[992px]:rounded-full max-[992px]:border max-[992px]:px-[18px] max-[992px]:py-[9px] max-[992px]:text-center max-[992px]:text-[15px] max-[992px]:leading-[22px] ${isActive ? "bg-[#217EB9]/50 border-[#217EB9] max-[992px]:border-transparent max-[992px]:bg-gradient-to-r max-[992px]:from-[#047AF9] max-[992px]:to-[#00C3D3] max-[992px]:font-medium" : "border-transparent hover:bg-[#217EB9]/50 hover:border-[#217EB9] max-[992px]:border-white/15 max-[992px]:bg-white/[0.06]"}`}
                      >
                        {category.label}
                      </button>
                    );
                  })}
                </div>

                {/* "Have a project in mind?" card under the categories (3-column desktop layout only) */}
                <div className="relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-[#217EB9]/20 max-xl:gap-2 bg-gradient-to-br from-[#047AF9]/30 via-[#047AF9]/10 to-[#00C3D3]/20 p-[30px] backdrop-blur-[16px] max-xxl:p-6 max-xl:p-5 max-[992px]:hidden">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-[60px] -top-[60px] h-[200px] w-[200px] rounded-full bg-[#00C3D3] opacity-25 blur-[70px]" />
                  <h3 className="relative font-instrument font-semibold text-[28px] leading-[36px] text-white max-xxl:text-[24px] max-xxl:leading-[31px] max-xl:text-[20px] max-xl:leading-[26px]">
                    Have a project in mind?
                  </h3>
                  <p className="relative font-dm text-[18px] leading-[28px] text-white/70 max-xxl:text-[16px] max-xxl:leading-[25px] max-xl:hidden">
                    Let&apos;s build something that drives real results for your business.
                  </p>
                  <Link
                    to="/contact-us"
                    className="group/start relative mt-1 inline-flex w-fit items-center gap-2 font-instrument font-medium text-[18px] text-white max-xl:text-[16px]"
                  >
                    Start Your Project
                    <ArrowRight className="h-[20px] w-[20px] transition-transform duration-300 group-hover/start:translate-x-1 max-xl:h-[18px] max-xl:w-[18px]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* MAIN PROJECT CARD */}
              <article
                key={activeProject.id}
                className="overflow-hidden bg-white/[0.04] border border-[#217EB9]/20 rounded-2xl backdrop-blur-[16px] max-sm:rounded-[10px] min-[993px]:flex min-[993px]:flex-col min-[993px]:self-stretch"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden bg-black">
                  <img
                    src={activeProject.img}
                    alt={activeProject.title}
                    className="w-full aspect-[892/534] object-cover transition-all duration-500 hover:scale-105"
                  />

                  <Link
                    to={`${import.meta.env.BASE_URL}${activeProject.link.replace(/^\//, '')}`}
                    className="absolute right-[40px] bottom-[40px] max-xl:right-[20px] max-xl:bottom-[20px] max-sm:hidden  w-[118px] h-[118px] max-xl:w-[90px] max-xl:h-[90px] max-lg:w-[70px] max-lg:h-[70px] flex items-center justify-center rounded-full border border-white bg-[#217EB9] text-white font-instrument font-medium text-[32px] hover:bg-black transition-all duration-300 max-xl:text-[22px] max-lg:text-[18px]"
                  >
                    View
                  </Link>
                </div>

                {/* CONTENT */}
                <div className="flex flex-wrap lg:flex-nowrap justify-between gap-6 min-[993px]:flex-1 p-[32px_30px_24px] max-xl:p-[20px] max-lg:gap-[15px] items-center max-sm:p-[15px]">
                  <div className="max-w-[380px] flex flex-col gap-2 max-md:max-w-full">
                    <h2 className="font-instrument font-semibold text-[32px] leading-[45px] text-white max-xl:text-[26px] max-xl:leading-[34px] max-lg:text-[22px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[28px]">
                      {activeProject.title}
                    </h2>

                    <p className="font-dm text-[18px] leading-[29px] text-white/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-start lg:justify-end items-center gap-4 max-xl:gap-[5px] max-sm:gap-2">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1 rounded-full bg-white/10 text-white font-dm text-[16px] max-xl:text-[14px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Phones: a clear full-width button instead of the "View" circle on the image */}
                  <Link
                    to={`${import.meta.env.BASE_URL}${activeProject.link.replace(/^\//, '')}`}
                    className="hidden max-sm:flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] py-3 font-instrument font-medium text-[16px] text-white transition-colors duration-300 active:bg-[#217EB9]"
                  >
                    View Case Study
                    <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* RIGHT PROJECT TABS: stretches to the row height so its bottom lines up with the main card */}
              <div className="flex flex-col gap-4 min-[993px]:self-stretch">
                {/* Phones: tells people the row below can be swiped */}
                <p className="hidden max-sm:flex items-center justify-between font-dm text-[14px] text-white/60">
                  <span className="font-instrument font-semibold uppercase tracking-[0.12em] text-[12px] text-white/70">More projects</span>
                  {filteredProjects.length > 1 && (<span className="inline-flex items-center gap-1">Swipe <ArrowRight className="h-[14px] w-[14px]" aria-hidden="true" /></span>)}
                </p>
                <div className="contents max-[992px]:grid max-[992px]:grid-flow-col max-[992px]:auto-cols-[46%] max-[992px]:items-stretch max-[992px]:gap-[20px] max-[992px]:overflow-x-auto max-[992px]:overflow-y-hidden max-[992px]:overscroll-x-contain max-[992px]:[touch-action:pan-x_pan-y] max-[992px]:scroll-smooth max-[992px]:snap-x max-[992px]:snap-mandatory max-[992px]:pb-[14px] max-[992px]:-mx-5 max-[992px]:px-5 max-[992px]:scroll-px-5 max-sm:-mx-[15px] max-sm:px-[15px] max-sm:scroll-px-[15px] max-[992px]:[scrollbar-width:thin] max-[992px]:[scrollbar-color:#217EB9_rgba(255,255,255,0.14)] max-[992px]:[&::-webkit-scrollbar]:h-[5px] max-[992px]:[&::-webkit-scrollbar-track]:rounded-full max-[992px]:[&::-webkit-scrollbar-track]:bg-white/10 max-[992px]:[&::-webkit-scrollbar-thumb]:rounded-full max-[992px]:[&::-webkit-scrollbar-thumb]:bg-[#217EB9] max-sm:auto-cols-[60%] max-xs:auto-cols-[64%] max-[768px]:gap-[15px] max-[768px]:pb-[0] ">
                  {filteredProjects.slice(0, 4).map((project) => {
                    const isActive = activeProject.id === project.id;

                    return (
                      <button
                        type="button"
                        key={project.id}
                        onClick={(event) => {
                          handleProjectChange(project.id);
                          if (window.innerWidth <= 992)
                            event.currentTarget.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "start",
                            });
                        }}
                        className={`
                  grid
                  grid-cols-[151px_1fr]
                  gap-4
                  items-center
                  p-3
                  rounded-lg
                  bg-white/[0.08]
                  border
                  transition-all
                  duration-300
                  text-left
                  max-xl:grid-cols-[100px_1fr]
                  max-lg:grid-cols-[80px_1fr]
                  max-sm:grid-cols-1
                  max-sm:items-start
                  max-sm:gap-3
                  max-sm:p-2.5
                  max-[992px]:box-border
                  max-[992px]:w-full
                  max-[992px]:h-full
                  max-[992px]:min-w-0
                  max-[992px]:overflow-hidden
                  max-[992px]:snap-start
                  max-[992px]:snap-always
                  cursor-pointer
                  min-[993px]:flex-1
                  ${isActive
                            ? "border-[#217EB9] bg-[#217EB9]/20"
                            : "border-white/10 hover:border-[#217EB9]"
                          }
                `}
                      >
                        <img
                          src={project.img}
                          alt={project.title}
                          className="w-[151px] h-[117px] shrink-0 object-cover rounded max-xl:w-[100px] max-xl:h-[80px] max-lg:w-[80px] max-lg:h-[60px] max-sm:w-full max-sm:h-auto max-sm:aspect-[16/10] max-sm:rounded-md"
                        />

                        <span className="min-w-0 flex flex-col gap-2 max-lg:gap-[2px] max-sm:px-1 max-sm:pb-1">
                          <span className="break-words font-instrument font-semibold text-[24px] leading-[29px] text-white  max-xl:text-[22px] max-lg:text-[20px] max-lg:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                            {project.title}
                          </span>

                          <span className="font-dm text-[16px] text-white max-lg:text-[14px]">
                            {project.sub}
                          </span>
                        </span>
                      </button>
                    );
                  })}

                  {filteredProjects.length === 0 && (
                    <p className="text-white font-dm max-[992px]:col-span-full">
                      No projects found in this category.
                    </p>
                  )}
                </div>

                <Link
                  to="/case-studies"
                  className="w-fit mt-4 px-5 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] max-lg:py-2 max-sm:text-[16px] max-lg:mt-0 max-[992px]:max-w-full max-[992px]:self-start max-[992px]:whitespace-nowrap max-sm:w-full max-sm:self-stretch max-sm:text-center max-sm:py-3"
                >
                  View All Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/******** Building AI-Powered section end here ************/}
      {/******** latest ai start here ************/}
      <AiSolutions />
      {/******** latest ai  End here ************/}

      {/******** our_goal-section start here  ************/}
      {/* Hidden from the home page for now (takes too much space). Set showGoalSection to true to bring it back. */}
      {showGoalSection && (
      <section
        className=" relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:backdrop-blur-[12px] before:bg-[rgba(17,17,17,0.4)] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${goalBg})` }}
      >
        <div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
          <div className=" relative flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP CONTENT */}
            <div className=" flex flex-wrap items-center gap-[282px] max-xxl:gap-[60px] max-xl:gap-[30px] max-sm:gap-[15px]">
              <div className=" w-[calc(100%_-_1022px)] max-xxl:w-[calc(100%_-_710px)] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <h2 className=" font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  {" "}
                  Your Goal is Our Interest. AI is Our Advantage.{" "}
                </h2>
              </div>
              <div className=" w-[740px] flex flex-col gap-5 max-xxl:w-[650px] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <p className=" font-dm font-normal text-[18px] leading-[29px] text-white pl-[14px] border-l-2 border-[#217EB9] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  {" "}
                  We embed AI into the way we work — not as a buzzword, but as a
                  real accelerator for faster timelines, sharper insights, and
                  better outcomes for your business.{" "}
                </p>
              </div>
            </div>
            {/* BOXES */}{" "}
            <div className=" flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
              {" "}
              {goals.map((item, index) => (
                <div
                  key={index}
                  className="w-[calc(25%_-_30px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)]  max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full"
                >
                  <div className="inline-flex">
                    {" "}
                    <img
                      src={item.icon}
                      alt="icon"
                      className=" w-[72px] h-[72px] max-xl:w-[60px] max-xl:h-[60px] max-md:w-[50px] max-md:h-[50px] max-sm:w-[40px] max-sm:h-[40px]"
                    />{" "}
                  </div>
                  <div className=" flex flex-col gap-2 ">
                    <h4 className=" font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                      {" "}
                      {item.title}{" "}
                    </h4>
                    <p className=" font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                      {" "}
                      {item.text}{" "}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/******** Our_goal-section end here ************/}

      {/**** ai_tech-section start here ************/}
      <section
        className="relative bg-cover bg-no-repeat pb-[60px] max-sm:pb-[50px]"
        style={{ backgroundImage: `url(${ellipseBg})` }}
      >
        <div className="max-w-[1480px] mx-auto relative pt-[365px] pb-[304px] px-5 max-xl:pt-[220px] max-xl:pb-[220px] max-lg:pt-[160px] max-lg:pb-[160px] max-md:pt-[120px] max-md:pb-[120px] max-sm:pt-[50px] max-sm:pb-[50px] max-sm:px-[15px]">
          <img
            src={logoAll}
            alt=""
            className="absolute inset-0 w-full h-full object-contain pointer-events-none max-sm:hidden"
          />
          <div className="relative z-[2] max-w-[637px] mx-auto flex flex-col items-center gap-3 max-xl:max-w-[500px] max-lg:max-w-[400px] max-md:max-w-[350px] max-sm:max-w-full">
            <h2 className="text-center font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px]">
              {" "}
              AI-Powered Technologies We Use{" "}
            </h2>
            <p className="text-center font-dm font-normal text-[18px] leading-[29px] text-[#111]/70 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
              {" "}
              We use top frameworks, cloud platforms, and AI tools to create
              scalable, high-performance digital products for your
              business.{" "}
            </p>
          </div>
        </div>

        {/* Logo marquee */}
        <div className="logo-marquee relative overflow-hidden ">
          {/* Left fade */}
          <div
            className="absolute left-0 top-0 w-[419px] max-w-[25%] h-full bg-no-repeat bg-cover bg-left z-[10] pointer-events-none max-lg:w-[100px] max-sm:hidden"
            style={{ backgroundImage: `url(${leftFade})` }}
          />
          {/* Right fade */}
          <div
            className="absolute right-0 top-0 w-[419px] max-w-[25%] h-full bg-no-repeat bg-cover bg-right z-[10] pointer-events-none max-lg:w-[100px] max-sm:hidden"
            style={{ backgroundImage: `url(${rightFade})` }}
          />
          <div className="logo-marquee-track">
            {/* First logo group */}
            <div className="logo-marquee-group">
              {logos.map((item, index) => (
                <div
                  key={`first-${item.name}-${index}`}
                  className="flex items-center gap-3 shrink-0 whitespace-nowrap max-md:gap-[5px]"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-full max-md:w-[40px] max-md:h-[40px]"
                  />
                  <span className="font-dm font-normal text-[18px] leading-[29px] text-[#111] max-md:text-[16px] max-md:leading-[24px]">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
            {/* Duplicate group for infinite scrolling */}
            <div className="logo-marquee-group" aria-hidden="true">
              {logos.map((item, index) => (
                <div
                  key={`second-${item.name}-${index}`}
                  className="flex items-center gap-3 shrink-0 whitespace-nowrap  max-md:gap-[5px]"
                >
                  <img
                    src={item.img}
                    alt=""
                    className="w-16 h-16 object-cover rounded-full max-md:w-[40px] max-md:h-[40px]"
                  />
                  <span className="font-dm font-normal text-[18px] leading-[29px] text-[#111] max-md:text-[16px] max-md:leading-[24px]">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/**** ai_tech-section end here ************/}

      {/**** Businesses Grow start here *************/}
      <ReviewSlider />
      {/************* Businesses Grow end here *************/}

      {/**** Ready section start here ****/}
       <ContactForm />
      {/**** Ready section end here ****/}

      {/**** Latest section start here ****/}
      <LatestNews />
      {/***** Latest section end here ********/}

      <Footer />
    </div>
  );
};

export default Home;
