import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { technologies, type TechnologyContent } from "../data/technologies.data";
import Header from "../components/Header/Header";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import ReviewSlider from "../components/ReviewSlider/ReviewSlider.tsx";
import Footer from "../components/Footer/Footer";
import lifeBanner from "../assets/images/life-banner.png";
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

import {
  PortfolioOption,
  projectImg1,
  projectImg2,
  projectImg3,
  projectImg4,
} from "../assets/images/home.images";

const faqItems = [
  {
    question: "How much does it cost to develop a PHP website?",
    answer:
      "Costs vary by complexity—basic sites start around USD 5k, enterprise systems can exceed USD 50k",
  },
  {
    question: "How do I hire dedicated PHP developers?",
    answer:
      "You can hire dedicated PHP developers by sharing your project requirements, required skills, timeline, and team size. We can then match you with experienced developers who fit your project needs.",
  },
  {
    question: "Do you work with all PHP frameworks?",
    answer:
      "Yes, we work with popular PHP frameworks including Laravel, Symfony, CodeIgniter, Yii, and other PHP-based technologies.",
  },
  {
    question: "Can you migrate my existing website to PHP?",
    answer:
      "Yes, we can migrate your existing website or application to PHP while preserving your data, functionality, and user experience, with minimal disruption",
  },
   {
    question: "Do you offer PHP maintenance services?",
    answer:
      "Yes, we offer ongoing PHP maintenance and support, including bug fixes, security updates, performance optimization, feature enhancements, and regular monitoring.",
  },
];

const PHP = ({ technology: propTechnology }: { technology?: TechnologyContent }) => {
  const { slug } = useParams<{ slug?: string }>();
  const technology =
    propTechnology ||
    (slug ? technologies.find((t) => t.slug === slug) : undefined);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenAccordion((currentIndex) => (currentIndex === index ? null : index));
  };

  const projectCategories = [
    { label: "All Projects", value: "all" },
    { label: "E-commerce Platform", value: "ecommerce" },
    { label: "Patient Care App", value: "patient-care" },
    { label: "Learning Platform", value: "learning" },
    { label: "Real Estate App", value: "real-estate" },
    // { label: "Operations Hub", value: "operations" },
    // { label: "UI/UX & Graphics", value: "uiux" },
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
    setActiveCategory(category);

    const nextProjects =
      category === "all"
        ? projects
        : projects.filter((project) => project.category === category);

    if (nextProjects.length) {
      setActiveProjectId(nextProjects[0].id);
    }
  };

  const handleProjectChange = (projectId: string) => {
    setActiveProjectId(projectId);
  };
  const normalizeImagePath = (path?: string) => {
    if (!path) return "";
    let cleaned = path.replace(/^(\/?technology\/)+/i, "/");
    cleaned = cleaned.replace(/\/technology\/(images|assets)\//i, "/$1/");
    if (!cleaned.startsWith("/") && !cleaned.startsWith("http") && !cleaned.startsWith("data:")) {
      cleaned = "/" + cleaned;
    }
    return cleaned;
  };
  return (
    <>
      <Header />

      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end pr-[0px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-[calc(100%-764px)] pt-[84px] pb-[126px] flex flex-col gap-5 max-xl:w-[calc(100%-630px)] max-xl:pb-[90px] max-lg:w-[calc(50%-10px)] max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px]">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
                  {technology ? `${technology.name} Development` : "PHP Development"}
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">
                  {technology ? technology.heroTitle : "Build Smarter PHP Applications with AI-Powered Development"}
                </h1>
                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  {technology ? technology.heroDescription : "Transform your business ideas into secure, scalable, and intelligent web applications with our PHP development expertise combined with AI capabilities. We build high-performance solutions that automate processes, enhance user experiences, and help businesses grow faster."}
                </p>
                <div className="btn_lat-nes flex w-full justify-start mt-[15px]">
                  <a
                    href="#busineid-in"
                    className="glb_btn-bl font-['Instrument_Sans'] not-italic font-medium text-[20px] leading-[30px] text-white text-center py-[12px] px-[32px] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] rounded-full transition-all duration-[400ms] ease-in-out hover:bg-gradient-to-l hover:from-[#3578F1] hover:to-[#00BFD0] focus:bg-gradient-to-l focus:from-[#3578F1] focus:to-[#00BFD0] active:bg-gradient-to-l active:from-[#3578F1] active:to-[#00BFD0] max-lg:py-[8.5px] max-md:py-[8px] max-sm:text-[16px] max-sm:px-[20px] max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:leading-[24px] max-xl:py-[10.5px]"
                  >
                    Start Your {technology?.name ?? "PHP"} Project
                  </a>
                </div>
              </div>
            </div>

            <div className="abt_ryt-section relative z-[1] w-[690px] rounded-full flex items-center justify-center pt-[30px] px-[108px] max-xl:w-[600px] max-lg:w-[calc(50%-10px)] max-md:hidden">
              <div className="absolute top-0 left-1/2 w-[690px] h-[690px] max-xl:w-[600px] max-xl:h-[600px] max-lg:w-[470px] max-lg:h-[470px] bg-gradient-to-b from-[#0080BE] to-[rgba(0,128,190,0)] z-0 opacity-10 rounded-[500px] -translate-x-1/2"></div>
              <img
                src={normalizeImagePath(technology?.icon ?? "/images/aws-bnnr-image.png")}
                alt={technology ? `${technology.name} development` : "About TechnoDeviser"}
                className="w-full h-full object-contain align-top aspect-[474/510]"
              />
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/************* Trust Expertise Start *************/}
      <section className="trust_expertise-sec relative bg-[#ffffff] py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="tes_inner-col flex flex-col gap-[50px] max-xl:gap-[30px] max-md:gap-[20px]">
            <div className="tp_ai-div flex flex-col gap-5 max-sm:gap-[15px]">
              <h2 className="glb_sc-hd text-center font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px]">
                Trust Highlights
              </h2>
              <div className="global_white-desc-dv flex flex-col gap-3 items-center">
                <p className="font-['DM_Sans'] text-center font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  Combining deep {technology?.name ?? "PHP"} expertise with AI innovation, we deliver
                  intelligent, reliable, and high-performance{" "}
                  <br className="max-md:hidden" />
                  solutions built for modern businesses.
                </p>
              </div>
            </div>
            <div className="tp_success_p flex flex-wrap gap-[30px] max-[992px]:flex-nowrap max-[992px]:overflow-x-auto max-[992px]:gap-[20px] max-[992px]:pb-[10px] max-sm:gap-[15px] max-md:w-[calc(100%+20px)] max-md:pr-[20px] max-sm:w-[calc(100%+15px)] max-sm:pr-[15px]">
              {/* Box 1 */}
              <div className="tp-success-box w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)]  max-lg:w-[calc(33.33%-10px)] shrink-0 rounded-[20px] border-2 border-[#CFE5FF] p-[30px] text-center flex flex-col gap-[15px] min-w-0 max-xl:p-[24px] max-[992px]:w-[calc(33.33%-13.33px)] max-[992px]:min-w-[300px] max-[992px]:p-[20px] max-sm:w-[calc(33.33%-10px)] max-sm:min-w-[280px] max-sm:gap-[12px] max-sm:rounded-[10px] max-sm:p-[15px]">
                <div className="tp_s-iconBox w-[100px] h-[100px] flex items-center justify-center mx-auto rounded-full border border-[#CFE5FF] shadow-[inset_0_8px_24px_rgba(207,229,255,0.3)] max-lg:w-[80px] max-lg:h-[80px] max-sm:w-[70px] max-sm:h-[70px]">
                  <img
                    src={normalizeImagePath("/images/trust-icon1.png")}
                    alt="trust-icon1"
                    className="w-[60px] h-[60px] object-contain"
                  />
                </div>

                <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                  11+ Years Experience
                </h6>

                <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  {technology ? `Delivering reliable ${technology.name} solutions for your business workflows.` : "Delivering reliable PHP solutions for businesses worldwide."}
                </p>
              </div>

              {/* Box 2 */}
              <div className="tp-success-box w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)]  max-lg:w-[calc(33.33%-10px)] shrink-0 rounded-[20px] border-2 border-[#CFE5FF] p-[30px] text-center flex flex-col gap-[15px] min-w-0 max-xl:p-[24px] max-[992px]:w-[calc(33.33%-13.33px)] max-[992px]:min-w-[300px] max-[992px]:p-[20px] max-sm:w-[calc(33.33%-10px)] max-sm:min-w-[280px] max-sm:gap-[12px] max-sm:rounded-[10px] max-sm:p-[15px]">
                <div className="tp_s-iconBox w-[100px] h-[100px] flex items-center justify-center mx-auto rounded-full border border-[#CFE5FF] shadow-[inset_0_8px_24px_rgba(207,229,255,0.3)] max-lg:w-[80px] max-lg:h-[80px] max-sm:w-[70px] max-sm:h-[70px]">
                  <img
                    src={normalizeImagePath("/images/trust-icon2.png")}
                    alt="trust-icon2"
                    className="w-[60px] h-[60px] object-contain"
                  />
                </div>

                <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                  2050+ Projects Delivered
                </h6>

                <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  Building custom web applications, platforms, and enterprise
                  solutions.
                </p>
              </div>

              {/* Box 3 */}
              <div className="tp-success-box w-[calc(33.33%-20px)] max-lg:w-[calc(33.33%-13.33px)]  max-lg:w-[calc(33.33%-10px)] shrink-0 rounded-[20px] border-2 border-[#CFE5FF] p-[30px] text-center flex flex-col gap-[15px] min-w-0 max-xl:p-[24px] max-[992px]:w-[calc(33.33%-13.33px)] max-[992px]:min-w-[300px] max-[992px]:p-[20px] max-sm:w-[calc(33.33%-10px)] max-sm:min-w-[280px] max-sm:gap-[12px] max-sm:rounded-[10px] max-sm:p-[15px]">
                <div className="tp_s-iconBox w-[100px] h-[100px] flex items-center justify-center mx-auto rounded-full border border-[#CFE5FF] shadow-[inset_0_8px_24px_rgba(207,229,255,0.3)] max-lg:w-[80px] max-lg:h-[80px] max-sm:w-[70px] max-sm:h-[70px]">
                  <img
                    src={normalizeImagePath("/images/trust-icon3.png")}
                    alt="trust-icon3"
                    className="w-[60px] h-[60px] object-contain"
                  />
                </div>

                <h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                  AI-Ready Development
                </h6>

                <p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  {technology ? `Connecting ${technology.name} solutions with automation and suitable AI services.` : "Integrating automation, intelligence, and modern technologies into PHP applications."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Trust Expertise End *************/}

      {/************* Trust Expertise End *************/}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:backdrop-blur-[12px] before:bg-[rgba(17,17,17,0.4)] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${normalizeImagePath("/images/goal_bg-sec.jpg")})` }}
      >
        <div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
          <div className="relative flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            <div className="flex flex-wrap items-center gap-[282px] max-xxl:gap-[60px] max-xl:gap-[30px] max-sm:gap-[15px]">
              <div className="w-[calc(100%_-_1022px)] max-xxl:w-[calc(100%_-_710px)] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  {technology ? `Our ${technology.name} Development Expertise` : "Our PHP Development Expertise"}
                </h2>
              </div>
              <div className="w-[740px] flex flex-col gap-5 max-xxl:w-[650px] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <p className="font-dm font-normal text-[18px] leading-[29px] text-white pl-[14px] border-l-2 border-[#217EB9] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  {technology ? `End-to-end ${technology.name} services to help you build, integrate, modernize, and maintain your digital product.` : "End-to-end PHP development and integration services to help you build, migrate, modernize, and innovate with confidence."}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
              <div className="w-[calc(33.33%_-_26.66px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
                <div className="inline-flex">
                  <img
                    src={normalizeImagePath("/images/php-icon1.svg")}
                    alt="php-icon1"
                    className="w-[60px] h-[60px] object-contain  max-sm:w-[40px] max-sm:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {technology ? technology.services?.[0].title : "Custom PHP Web Development"}
                  </h4>
                  <p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                    {technology ? technology.services?.[0].description : "Build unique, workflow-driven web apps with custom PHP web development."}
                  </p>
                </div>
              </div>
              <div className="w-[calc(33.33%_-_26.66px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
                <div className="inline-flex">
                  <img
                    src={normalizeImagePath("/images/php-icon2.svg")}
                    alt="php-icon2"
                    className="w-[60px] h-[60px] object-contain  max-sm:w-[40px] max-sm:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {technology ? technology.services?.[1].title : "Enterprise PHP Solutions"}
                  </h4>
                  <p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                    {technology ? technology.services?.[1].description : "Reliable, secure systems for large-scale businesses with compliance-ready architecture."}
                  </p>
                </div>
              </div>
              <div className="w-[calc(33.33%_-_26.66px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
                <div className="inline-flex">
                  <img
                    src={normalizeImagePath("/images/php-icon3.svg")}
                    alt="php-icon3"
                    className="w-[60px] h-[60px] object-contain  max-sm:w-[40px] max-sm:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {technology ? technology.services?.[2].title : "PHP E-commerce Development"}
                  </h4>
                  <p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                    {technology ? technology.services?.[2].description : "High-converting online stores with PHP e-commerce development on Magento, WooCommerce, or custom platforms."}
                  </p>
                </div>
              </div>
              <div className="w-[calc(33.33%_-_26.66px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
                <div className="inline-flex">
                  <img
                    src={normalizeImagePath("/images/php-icon4.svg")}
                    alt="php-icon4"
                    className="w-[60px] h-[60px] object-contain  max-sm:w-[40px] max-sm:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {technology ? technology.services?.[3].title : "PHP API Development & Integration"}
                  </h4>
                  <p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                    {technology ? technology.services?.[3].description : "Connect CRMs, ERPs, and third-party services seamlessly."}
                  </p>
                </div>
              </div>
              <div className="w-[calc(33.33%_-_26.66px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
                <div className="inline-flex">
                  <img
                    src={normalizeImagePath("/images/php-icon5.svg")}
                    alt="php-icon5"
                    className="w-[60px] h-[60px] object-contain  max-sm:w-[40px] max-sm:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {technology ? technology.services?.[4].title : "PHP CMS Development"}
                  </h4>
                  <p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                    {technology ? technology.services?.[4].description : "Tailored WordPress, Drupal, Joomla, or custom CMS solutions."}
                  </p>
                </div>
              </div>
              <div className="w-[calc(33.33%_-_26.66px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
                <div className="inline-flex">
                  <img
                    src={normalizeImagePath("/images/php-icon6.svg")}
                    alt="php-icon6"
                    className="w-[60px] h-[60px] object-contain  max-sm:w-[40px] max-sm:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {technology ? technology.services?.[5].title : "PHP Migration & Upgradation Services"}
                  </h4>
                  <p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                    {technology ? technology.services?.[5].description : "Upgrade legacy systems to modern PHP frameworks with zero downtime."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/************* Trust Expertise End *************/}

      {/************* Trust Expertise End *************/}
      <section className="why-choose-section-tech relative bg-[#ffffff] py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container max-w-[1720px] mx-auto">
          <div className="why_tech-outer flex flex-wrap gap-[50px] max-xl:gap-[30px] max-lg:gap-[20px]">
            <div className="why-content-lt w-[600px] flex flex-col gap-[44px] max-xl:gap-[30px] max-lg:gap-[20px] max-md:w-full max-md:py-[0] max-sm:gap-[15px] min-w-0 max-xl:w-full ">
              <div className="why_title-col flex flex-col gap-3">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-xl:max-w-full">
                  {" "}
                  Why Choose <br className="max-xl:hidden" />
                  Techno Deviser for <br className=" max-xl:hidden" />
                  <span>
                    {technology ? `${technology.name} Development?` : "PHP Development?"}
                  </span>
                </h2>
                <p className="font-dm text-[18px] leading-[29px] text-[#111] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  {technology ? `Our team builds ${technology.name} solutions around your goals, with clear communication, careful implementation, and ongoing support.` : "With 20+ years of experience, a skilled team, and a commitment to quality, we deliver reliable, scalable, and future-ready PHP solutions tailored to your business goals."}
                </p>
              </div>
              <div className="btn_lat-nes flex w-full justify-start">
                <a
                  href="#busineid-in"
                  className="glb_btn-bl font-['Instrument_Sans'] not-italic font-medium text-[20px] leading-[30px] text-white text-center py-[12px] px-[32px] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] rounded-full transition-all duration-[400ms] ease-in-out hover:bg-gradient-to-l hover:from-[#3578F1] hover:to-[#00BFD0] focus:bg-gradient-to-l focus:from-[#3578F1] focus:to-[#00BFD0] active:bg-gradient-to-l active:from-[#3578F1] active:to-[#00BFD0] max-lg:py-[8.5px] max-md:py-[8px] max-sm:text-[16px] max-sm:px-[20px] max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:leading-[24px] max-xl:py-[10.5px]"
                >
                  Get Started
                </a>
              </div>
            </div>

            <div className="feature-grid w-[calc(100%-650px)] grid grid-cols-2 border-l border-[#e4e9f2] min-w-0 max-xl:w-full max-xl:border-l-0 max-sm:grid-cols-1">
              <div className="feature-item p-[20px] border-b border-[#e4e9f2] odd:border-r odd:border-[#e4e9f2] last:border-b-0 nth-last-[2]:border-b-0 min-w-0 max-sm:px-0  max-sm:odd:border-r-0 max-sm:[&:nth-last-child(2)]:border-b max-sm:pt-[0] max-sm:pb-[15px]">
                <div className="icon-box w-[80px] h-[80px] bg-[#eaf2ff] rounded-[18px] flex justify-center items-center mb-[25px] max-lg:w-[60px] max-lg:h-[60px] max-sm:w-[50px] max-sm:h-[50px] max-sm:mb-[15px] max-sm:[&>img]:w-[35px] max-sm:[&>img]:h-[35px] max-sm:rounded-[10px]">
                  <img
                    src={normalizeImagePath("/images/why-choose-icon1.svg")}
                    alt="why-choose-icon1"
                    className="w-[50px] h-[50px] object-contain  max-lg:w-[40px] max-lg:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] relative">
                    Proven Expertise
                  </h3>
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    {technology ? `Practical ${technology.name} development aligned with your project requirements.` : "20+ years delivering PHP development services worldwide."}
                  </p>
                </div>
              </div>

              <div className="feature-item p-[20px] border-b border-[#e4e9f2] odd:border-r odd:border-[#e4e9f2] last:border-b-0 nth-last-[2]:border-b-0 min-w-0 max-sm:px-0 max-sm:py-[15px_0] max-sm:odd:border-r-0 max-sm:[&:nth-last-child(2)]:border-b max-sm:pb-[15px]">
                <div className="icon-box w-[80px] h-[80px] bg-[#eaf2ff] rounded-[18px] flex justify-center items-center mb-[25px] max-lg:w-[60px] max-lg:h-[60px] max-sm:w-[50px] max-sm:h-[50px] max-sm:mb-[15px] max-sm:[&>img]:w-[35px] max-sm:[&>img]:h-[35px] max-sm:rounded-[10px]">
                  <img
                    src={normalizeImagePath("/images/why-choose-icon2.svg")}
                    alt="why-choose-icon2"
                    className="w-[50px] h-[50px] object-contain  max-lg:w-[40px] max-lg:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] relative">
                    Dedicated Talent
                  </h3>
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    {technology ? `Work with ${technology.name} developers and supporting specialists as needed.` : "Hire PHP developers and full-stack teams as needed."}
                  </p>
                </div>
              </div>

              <div className="feature-item p-[20px] border-b border-[#e4e9f2] odd:border-r odd:border-[#e4e9f2] last:border-b-0 nth-last-[2]:border-b-0 min-w-0 max-sm:px-0 max-sm:py-[15px_0] max-sm:odd:border-r-0 max-sm:[&:nth-last-child(2)]:border-b max-sm:pb-[15px]">
                <div className="icon-box w-[80px] h-[80px] bg-[#eaf2ff] rounded-[18px] flex justify-center items-center mb-[25px] max-lg:w-[60px] max-lg:h-[60px] max-sm:w-[50px] max-sm:h-[50px] max-sm:mb-[15px] max-sm:[&>img]:w-[35px] max-sm:[&>img]:h-[35px] max-sm:rounded-[10px]">
                  <img
                    src={normalizeImagePath("/images/why-choose-icon3.svg")}
                    alt="why-choose-icon3"
                    className="w-[50px] h-[50px] object-contain  max-lg:w-[40px] max-lg:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] relative">
                    Full-Cycle Services
                  </h3>
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    From ideation to deployment and post-launch support.
                  </p>
                </div>
              </div>

              <div className="feature-item p-[20px] border-b border-[#e4e9f2] odd:border-r odd:border-[#e4e9f2] last:border-b-0 nth-last-[2]:border-b-0 min-w-0 max-sm:px-0 max-sm:py-[15px_0] max-sm:odd:border-r-0 max-sm:[&:nth-last-child(2)]:border-b max-sm:pb-[15px]">
                <div className="icon-box w-[80px] h-[80px] bg-[#eaf2ff] rounded-[18px] flex justify-center items-center mb-[25px] max-lg:w-[60px] max-lg:h-[60px] max-sm:w-[50px] max-sm:h-[50px] max-sm:mb-[15px] max-sm:[&>img]:w-[35px] max-sm:[&>img]:h-[35px] max-sm:rounded-[10px]">
                  <img
                    src={normalizeImagePath("/images/why-choose-icon4.svg")}
                    alt="why-choose-icon4"
                    className="w-[50px] h-[50px] object-contain  max-lg:w-[40px] max-lg:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] relative">
                    Performance & Security
                  </h3>
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Optimized, secure, and thoroughly tested code.
                  </p>
                </div>
              </div>

              <div className="feature-item p-[20px] border-b border-[#e4e9f2] odd:border-r odd:border-[#e4e9f2] last:border-b-0 nth-last-[2]:border-b-0 min-w-0 max-sm:px-0 max-sm:py-[15px_0] max-sm:odd:border-r-0 max-sm:[&:nth-last-child(2)]:border-b max-sm:pb-[15px]">
                <div className="icon-box w-[80px] h-[80px] bg-[#eaf2ff] rounded-[18px] flex justify-center items-center mb-[25px] max-lg:w-[60px] max-lg:h-[60px] max-sm:w-[50px] max-sm:h-[50px] max-sm:mb-[15px] max-sm:[&>img]:w-[35px] max-sm:[&>img]:h-[35px] max-sm:rounded-[10px]">
                  <img
                    src={normalizeImagePath("/images/why-choose-icon5.svg")}
                    alt="why-choose-icon5"
                    className="w-[50px] h-[50px] object-contain  max-lg:w-[40px] max-lg:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] relative">
                    {technology ? "Technology Expertise" : "Framework Mastery"}
                  </h3>
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    {technology ? technology.stack : "Laravel, CodeIgniter, Symfony, CakePHP, and Zend."}
                  </p>
                </div>
              </div>

              <div className="feature-item p-[20px] border-b border-[#e4e9f2] odd:border-r odd:border-[#e4e9f2] last:border-b-0 nth-last-[2]:border-b-0 min-w-0 max-sm:px-0 max-sm:py-[15px_0]  max-sm:odd:border-r-0 max-sm:[&:nth-last-child(2)]:border-b max-sm:pb-[0px]">
                <div className="icon-box w-[80px] h-[80px] bg-[#eaf2ff] rounded-[18px] flex justify-center items-center mb-[25px] max-lg:w-[60px] max-lg:h-[60px] max-sm:w-[50px] max-sm:h-[50px] max-sm:mb-[15px] max-sm:[&>img]:w-[35px] max-sm:[&>img]:h-[35px] max-sm:rounded-[10px]">
                  <img
                    src={normalizeImagePath("/images/why-choose-icon6.svg")}
                    alt="why-choose-icon6"
                    className="w-[50px] h-[50px] object-contain max-lg:w-[40px] max-lg:h-[40px]"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] relative">
                    Innovation at Core
                  </h3>
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Integrations with AI, IoT, cloud-native, and real-time data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Trust Expertise End *************/}

      {/************* We Choose Techno section End here *************/}
      <section className="engagement-section relative bg-no-repeat bg-cover bg-center py-[120px] bg-[url('/images/we-build-bg.jpg')] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="engagement_outer-col relative flex flex-col flex-wrap gap-y-[50px] max-md:gap-y-5 max-md:gap-y-[15px] max-xl:gap-[30px]">
            <div className="title_glb-div flex flex-col items-center gap-6 max-lg:gap-4">
              <h2 className="w-full text-center glb_sc-hd font-['Instrument_Sans'] not-italic font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                {technology ? `Flexible ${technology.name} Engagement Models` : "Flexible PHP Engagement Models"}
              </h2>
              <div className="global_white-desc-dv flex flex-col gap-3 w-full">
                <p className="font-['DM_Sans'] text-center not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  {technology ? `Choose project delivery, a dedicated team, or ongoing support to build and maintain your ${technology.name} solution.` : "Choose the engagement model that fits your business goals, timeline, and project requirements. We offer flexible options to help you build, scale, and maintain PHP solutions with ease."}
                </p>
              </div>
            </div>

            <div className="engagement-grid-dv flex flex-wrap gap-[30px] max-xl:gap-[20px] max-sm:gap-[15px]">
              <div className="eng-card blue relative p-[30px] rounded-[16px] border border-[rgba(33,126,185,0.5)] flex flex-col overflow-hidden transition-all duration-300 ease-in-out bg-gradient-to-b from-[#f4f8ff] to-[#ffffff] w-[calc(25%-22.5px)] min-w-0 max-[1536px]:p-[20px] max-[1536px]:[&_.number]:text-[52px] max-xl:w-[calc((100%_-_20px)/2)] max-sm:w-full max-sm:[&_li]:text-[16px] max-sm:[&_li]:leading-[24px] max-sm:p-[15px] max-sm:rounded-[10px]">
                <div className="card-top flex justify-between gap-[15px] items-start max-xl:gap-[12px] [&>h3]:min-w-0 [&>h3]:flex-1 [&>.number]:shrink-0">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Prototype & MVP Development
                  </h3>
                  <div className="number text-[70px] leading-none font-extrabold text-[#217EB9] opacity-10 font-['Instrument_Sans'] m-0">
                    01
                  </div>
                </div>
                <div className="global_white-desc-dv flex flex-col gap-3">
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 border-b border-[#d7d7d7] py-[10px] pb-[15px] m-0 mb-[15px] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Validate your idea with a functional prototype and get to
                    market faster with our MVP development services.
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Rapid prototyping
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Lean feature development
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Investor-ready demos
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Quick time-to-market
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Cost-effective approach
                    </span>
                  </li>
                </ul>
                <div className="ideal-box mt-[30px] mb-0 bg-[#217eb90d] rounded-[10px] p-[15px] flex flex-col gap-[10px] max-sm:mt-[15px]">
                  <strong className="text-[18px] leading-[26px] font-bold text-[#111111] m-0 font-['Instrument_Sans']">
                    Ideal For
                  </strong>
                  <p className="text-[15px] leading-[20px] text-[#111111]/80 font-normal m-0 font-['DM_Sans']">
                    Startups, entrepreneurs, and businesses testing
                    product-market fit.
                  </p>
                </div>
              </div>

              <div className="eng-card blue relative p-[30px] rounded-[16px] border border-[rgba(33,126,185,0.5)] flex flex-col overflow-hidden transition-all duration-300 ease-in-out bg-gradient-to-b from-[#f4f8ff] to-[#ffffff] w-[calc(25%-22.5px)] min-w-0 max-[1536px]:p-[20px] max-[1536px]:[&_.number]:text-[52px] max-xl:w-[calc((100%_-_20px)/2)] max-sm:w-full max-sm:[&_li]:text-[16px] max-sm:[&_li]:leading-[24px] max-sm:p-[15px] max-sm:rounded-[10px]">
                <div className="card-top flex justify-between gap-[15px] items-start max-xl:gap-[12px] [&>h3]:min-w-0 [&>h3]:flex-1 [&>.number]:shrink-0">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    {technology ? `End-to-End ${technology.name} Development` : "End-to-End PHP Development"}
                  </h3>
                  <div className="number text-[70px] leading-none font-extrabold text-[#217EB9] opacity-10 font-['Instrument_Sans'] m-0">
                    02
                  </div>
                </div>
                <div className="global_white-desc-dv flex flex-col gap-3">
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 border-b border-[#d7d7d7] py-[10px] pb-[15px] m-0 mb-[15px] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    {technology ? `Develop your ${technology.name} solution from requirements and design through implementation, testing, and launch.` : "Get a complete, scalable, and secure PHP solution tailored to your business needs, from planning to deployment."}
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Full development cycle
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Custom web applications
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      CMS / eCommerce development
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      API integration
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Scalable architecture
                    </span>
                  </li>
                </ul>
                <div className="ideal-box mt-[30px] mb-0 bg-[#217eb90d] rounded-[10px] p-[15px] flex flex-col gap-[10px] max-sm:mt-[15px]">
                  <strong className="text-[18px] leading-[26px] font-bold text-[#111111] m-0 font-['Instrument_Sans']">
                    Ideal For
                  </strong>
                  <p className="text-[15px] leading-[20px] text-[#111111]/80 font-normal m-0 font-['DM_Sans']">
                    Businesses looking for a full-cycle development partner.
                  </p>
                </div>
              </div>

              <div className="eng-card blue relative p-[30px] rounded-[16px] border border-[rgba(33,126,185,0.5)] flex flex-col overflow-hidden transition-all duration-300 ease-in-out bg-gradient-to-b from-[#f4f8ff] to-[#ffffff] w-[calc(25%-22.5px)] min-w-0 max-[1536px]:p-[20px] max-[1536px]:[&_.number]:text-[52px] max-xl:w-[calc((100%_-_20px)/2)] max-sm:w-full max-sm:[&_li]:text-[16px] max-sm:[&_li]:leading-[24px] max-sm:p-[15px] max-sm:rounded-[10px]">
                <div className="card-top flex justify-between gap-[15px] items-start max-xl:gap-[12px] [&>h3]:min-w-0 [&>h3]:flex-1 [&>.number]:shrink-0">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    {technology ? `Dedicated ${technology.name} Teams` : "Dedicated PHP Teams"}
                  </h3>
                  <div className="number text-[70px] leading-none font-extrabold text-[#217EB9] opacity-10 font-['Instrument_Sans'] m-0">
                    03
                  </div>
                </div>
                <div className="global_white-desc-dv flex flex-col gap-3">
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 border-b border-[#d7d7d7] py-[10px] pb-[15px] m-0 mb-[15px] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    {technology ? `Bring ${technology.name} developers into your project with an engagement suited to your roadmap and collaboration needs.` : "Hire a team of skilled PHP developers who work exclusively on your project and align with your goals."}
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Skilled developers
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Flexible hiring models
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Direct communication
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">Agile process</span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Long-term collaboration
                    </span>
                  </li>
                </ul>
                <div className="ideal-box mt-[30px] mb-0 bg-[#217eb90d] rounded-[10px] p-[15px] flex flex-col gap-[10px] max-sm:mt-[15px]">
                  <strong className="text-[18px] leading-[26px] font-bold text-[#111111] m-0 font-['Instrument_Sans']">
                    Ideal For
                  </strong>
                  <p className="text-[15px] leading-[20px] text-[#111111]/80 font-normal m-0 font-['DM_Sans']">
                    Enterprises expanding applications or long-term projects.
                  </p>
                </div>
              </div>

              <div className="eng-card blue relative p-[30px] rounded-[16px] border border-[rgba(33,126,185,0.5)] flex flex-col overflow-hidden transition-all duration-300 ease-in-out bg-gradient-to-b from-[#f4f8ff] to-[#ffffff] w-[calc(25%-22.5px)] min-w-0 max-[1536px]:p-[20px] max-[1536px]:[&_.number]:text-[52px] max-xl:w-[calc((100%_-_20px)/2)] max-sm:w-full max-sm:[&_li]:text-[16px] max-sm:[&_li]:leading-[24px] max-sm:p-[15px] max-sm:rounded-[10px]">
                <div className="card-top flex justify-between gap-[15px] items-start max-xl:gap-[12px] [&>h3]:min-w-0 [&>h3]:flex-1 [&>.number]:shrink-0">
                  <h3 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Ongoing Support & Maintenance
                  </h3>
                  <div className="number text-[70px] leading-none font-extrabold text-[#217EB9] opacity-10 font-['Instrument_Sans'] m-0 max-sm:text-[50px]">
                    04
                  </div>
                </div>
                <div className="global_white-desc-dv flex flex-col gap-3">
                  <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 border-b border-[#d7d7d7] py-[10px] pb-[15px] m-0 mb-[15px] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    {technology ? `Maintain your ${technology.name} solution with monitoring, updates, bug fixes, and planned enhancements.` : "Ensure your PHP applications run smoothly with reliable support, updates, and enhancement services."}
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Continuous monitoring
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Security updates & patches
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Performance optimization
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Feature enhancements
                    </span>
                  </li>
                  <li className="flex gap-[10px] items-start text-[18px] leading-[26px] text-[#111111]/80 font-normal font-['DM_Sans']">
                    <img
                      src={normalizeImagePath("/images/tick.svg")}
                      alt="tick"
                      className="w-[18px] h-[18px] relative top-1"
                    />
                    <span className="w-[calc(100%_-_28px)]">
                      Technical support
                    </span>
                  </li>
                </ul>
                <div className="ideal-box mt-[30px] mb-0 bg-[#217eb90d] rounded-[10px] p-[15px] flex flex-col gap-[10px] max-sm:mt-[15px]">
                  <strong className="text-[18px] leading-[26px] font-bold text-[#111111] m-0 font-['Instrument_Sans']">
                    Ideal For
                  </strong>
                  <p className="text-[15px] leading-[20px] text-[#111111]/80 font-normal m-0 font-['DM_Sans']">
                    Businesses requiring long-term stability, security, and
                    growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* We Choose Techno section End here *************/}

      {/************* We Choose Techno section Start here *************/}
      <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  {technology ? `${technology.name} Solutions for Every Industry` : "AI-Driven PHP Solutions for Every Industry"}
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[6px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  {technology ? `Adapt ${technology.name} to your industry workflows, connecting useful integrations and automation where they support your business.` : "Build intelligent, scalable PHP applications powered by AI to streamline operations and accelerate growth across industries."}
                </p>
              </div>
            </div>

            <div className="wc_img-ct-dv flex flex-wrap gap-10 max-xl:gap-7.5 max-lg:gap-5 max-sm:gap-[15px]">
              <div className="wc_img-dv-lt flex gap-10 w-[calc(50%-20px)] max-xl:w-[calc(50%-15px)] max-xl:gap-7.5 max-lg:gap-5 max-md:w-full max-sm:gap-[15px]">
                <img
                  className="wc_first-img w-[calc(100%-342px)] rounded-[16px] align-top object-cover max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:aspect-[1/1.2] max-sm:w-[calc(50%-7.5px)] max-sm:rounded-[10px] aspect-[478/635]"
                  src={normalizeImagePath("/images/why_choose-img1.jpg")}
                  alt="why_choose-img1"
                />
                <img
                  className="wc_sec-img w-[302px] rounded-[16px] align-top object-cover max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:aspect-[1/1.2] max-sm:w-[calc(50%-7.5px)] max-sm:rounded-[10px] aspect-[302/635]"
                  src={normalizeImagePath("/images/why_choose-img2.jpg")}
                  alt="why_choose-img2"
                />
              </div>

              <div className="wc_ct-dv-rt w-[calc(50%-20px)] max-xl:w-[calc(50%-15px)] max-md:w-full">
                <div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/images/line-img.png')] after:bg-no-repeat after:bg-contain pt-[0]">
                  <h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">
                    Healthcare
                  </h6>
                  <div className="global_white-desc-dv flex flex-col gap-3">
                    <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                      {technology ? technology.industries?.[0] : "AI-powered healthcare platforms, HIPAA-compliant portals, and intelligent telemedicine solutions built with secure PHP technologies."}
                    </p>
                  </div>
                </div>

                <div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/images/line-img.png')] after:bg-no-repeat after:bg-contain">
                  <h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">
                    Retail & E-commerce
                  </h6>
                  <div className="global_white-desc-dv flex flex-col gap-3">
                    <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                      {technology ? technology.industries?.[1] : "AI-driven e-commerce platforms with smart recommendations, automation, and scalable PHP solutions to enhance customer experiences."}
                    </p>
                  </div>
                </div>

                <div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/images/line-img.png')] after:bg-no-repeat after:bg-contain ">
                  <h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">
                    FinTech
                  </h6>
                  <div className="global_white-desc-dv flex flex-col gap-3">
                    <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                      {technology ? technology.industries?.[2] : "Secure financial platforms with AI-powered analytics, automated workflows, and enterprise PHP solutions for modern banking needs."}
                    </p>
                  </div>
                </div>

                <div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/images/line-img.png')] after:bg-no-repeat after:bg-contain ">
                  <h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">
                    Logistics & Transportation
                  </h6>
                  <div className="global_white-desc-dv flex flex-col gap-3">
                    <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                      {technology ? technology.industries?.[3] : "Intelligent logistics platforms with AI-based tracking, predictive insights, and real-time PHP-powered management systems."}
                    </p>
                  </div>
                </div>

                <div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-no-repeat after:bg-contain pb-[0]">
                  <h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">
                    Education & E-Learning
                  </h6>
                  <div className="global_white-desc-dv flex flex-col gap-3">
                    <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                      {technology ? technology.industries?.[4] : "AI-enabled learning platforms, digital classrooms, and scalable PHP applications designed for personalized education experiences."}
                    </p>
                  </div>
                </div>

                <div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-no-repeat after:bg-contain pb-[0]">
                  <h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">
                    Real Estate
                  </h6>
                  <div className="global_white-desc-dv flex flex-col gap-3">
                    <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                      {technology ? technology.industries?.[5] : "Smart property platforms with AI-powered search, automation, and custom PHP solutions for seamless real estate management."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* We Choose Techno section End here *************/}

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
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-[#217EB9]/20 backdrop-blur-[16px] flex flex-col gap-6 max-xl:gap-[15px] max-[992px]:flex-row max-[992px]10px max-[992px]:overflow-x-auto max-[992px]:overflow-y-hidden max-[992px]:overscroll-x-contain max-[992px]:[touch-action:pan-xpan-y] max-[992px]:scroll-smooth max-[992px]:snap-x max-[992px]:snap-mandatory max-[992px]:scroll-px-4 max-[992px]10px max-[992px]:[scrollbar-width:thin] max-[992px]:[scrollbar-color:#217EB9rgba(255,255,255,0.14)] max-[992px]:[&::-webkit-scrollbar]5px max-[992px]:[&::-webkit-scrollbar-track]:rounded-full max-[992px]:[&::-webkit-scrollbar-track]:bg-white/10 max-[992px]:[&::-webkit-scrollbar-thumb]:rounded-full max-[992px]:[&::-webkit-scrollbar-thumb]#217EB9 max-sm:p-[5px] max-md:rounded-[10px] max-sm:rounded-[5px]">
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
                      className={` w-full px-5 py-2 max-xl:px-4 text-left cursor-pointer rounded border-l-2 font-dm text-[20px] leading-[32px] text-white transition-all duration-300 max-xl:text-[18px] max-xl:leading-[26px] max-[992px]:w-auto max-[992px]:shrink-0 max-[992px]:snap-center max-[992px]:snap-always max-[992px]:whitespace-nowrap max-[992px]:border max-[992px]:text-center max-[992px]:text-[16px] max-[992px]:leading-[24px] max-[768px]:px-[12px] max-[768px]:py-[8px] max-[768px]:text-[14px] max-[768px]:leading-[20px] ${isActive ? "bg-[#217EB9]/50 border-[#217EB9]" : "border-transparent hover:bg-[#217EB9]/50 hover:border-[#217EB9]"} `}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* MAIN PROJECT CARD */}
              <article
                key={activeProject.id}
                className="overflow-hidden bg-white/[0.04] border border-[#217EB9]/20 rounded-2xl backdrop-blur-[16px] max-sm:rounded-[10px]"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden bg-black">
                  <img
                    src={normalizeImagePath(activeProject.img)}
                    alt={activeProject.title}
                    className="w-full aspect-[892/534] object-cover transition-all duration-500 hover:scale-105"
                  />

                  <a
                    href={activeProject.link}
                    className="absolute right-[40px] bottom-[40px] max-xl:right-[20px] max-xl:bottom-[20px] max-sm:right-[15px] max-sm:bottom-[15px]  w-[118px] h-[118px] max-xl:w-[90px] max-xl:h-[90px] max-lg:w-[70px] max-lg:h-[70px] flex items-center justify-center rounded-full border border-white bg-[#217EB9] text-white font-instrument font-medium text-[32px] hover:bg-black transition-all duration-300 max-xl:text-[22px] max-lg:text-[18px]"
                  >
                    View
                  </a>
                </div>

                {/* CONTENT */}
                <div className="flex flex-wrap lg:flex-nowrap justify-between gap-6 p-[32px_30px_24px] max-xl:p-[20px] max-lg:gap-[15px] items-center max-sm:p-[15px]">
                  <div className="max-w-[380px] flex flex-col gap-2 max-md:max-w-full">
                    <h2 className="font-instrument font-semibold text-[32px] leading-[45px] text-white max-xl:text-[26px] max-xl:leading-[34px] max-lg:text-[22px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[28px]">
                      {activeProject.title}
                    </h2>

                    <p className="font-dm text-[18px] leading-[29px] text-white/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-start lg:justify-end items-center gap-4 max-xl:gap-[5px]">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1 rounded-full bg-white/10 text-white font-dm text-[16px] max-xl:text-[14px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              {/* RIGHT PROJECT TABS */}
              <div className="flex flex-col gap-4">
                <div className="contents max-[992px]:grid max-[992px]:grid-flow-col max-[992px]:auto-cols-[46%] max-[992px]:items-stretch max-[992px]:gap-[20px] max-[992px]:overflow-x-auto max-[992px]:overflow-y-hidden max-[992px]:overscroll-x-contain max-[992px]:[touch-action:pan-x_pan-y] max-[992px]:scroll-smooth max-[992px]:snap-x max-[992px]:snap-mandatory max-[992px]:scroll-px-0 max-[992px]:pb-[14px] max-[992px]:pr-[0] max-[992px]:[scrollbar-width:thin] max-[992px]:[scrollbar-color:#217EB9_rgba(255,255,255,0.14)] max-[992px]:[&::-webkit-scrollbar]:h-[5px] max-[992px]:[&::-webkit-scrollbar-track]:rounded-full max-[992px]:[&::-webkit-scrollbar-track]:bg-white/10 max-[992px]:[&::-webkit-scrollbar-thumb]:rounded-full max-[992px]:[&::-webkit-scrollbar-thumb]:bg-[#217EB9] max-[768px]:auto-cols-[100%] max-[768px]:gap-[15px] max-[768px]:pr-[00px] max-[768px]:pb-[0]">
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
                  max-[992px]:box-border
                  max-[992px]:w-full
                  max-[992px]:h-full
                  max-[992px]:min-w-0
                  max-[992px]:overflow-hidden
                  max-[992px]:snap-start
                  max-[992px]:snap-always
                  cursor-pointer
                  ${
                    isActive
                      ? "border-[#217EB9] bg-[#217EB9]/20"
                      : "border-white/10 hover:border-[#217EB9]"
                  }
                `}
                      >
                        <img
                          src={normalizeImagePath(project.img)}
                          alt={project.title}
                          className="w-[151px] h-[117px] shrink-0 object-cover rounded max-xl:w-[100px] max-xl:h-[80px] max-lg:w-[80px] max-lg:h-[60px]"
                        />

                        <span className="min-w-0 flex flex-col gap-2 max-lg:gap-[2px]">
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
                  className="w-fit mt-4 px-5 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] max-lg:py-2 max-sm:text-[16px] max-lg:mt-0 max-[992px]:max-w-full max-[992px]:self-start max-[992px]:whitespace-nowrap"
                >
                  View All Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/******** Building AI-Powered section end here ************/}
      {/******  Php Process section Start here******/}
      <section className="php-process-section relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] overflow-hidden">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="process_outer-dv flex flex-col gap-[50px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex flex-col items-center gap-6 max-lg:gap-4">
              <h2 className="w-full text-center glb_sc-hd font-['Instrument_Sans'] not-italic font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                {technology ? `Our ${technology.name} Development Process` : "Our PHP Development Process"}
              </h2>
              <div className="global_white-desc-dv flex flex-col gap-3 w-full">
                <p className="font-['DM_Sans'] text-center not-italic font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  From idea to impact, we follow a structured process to deliver
                  secure, scalable, <br />
                  and future-ready {technology?.name ?? "PHP"} solutions.
                </p>
              </div>
            </div>

            <div className="flex gap-[30px] overflow-x-auto min-[1441px]:overflow-x-visible max-xl:w-[calc(100%+50px)] max-xl:pr-[50px] max-lg:w-[calc(100%+20px)] max-lg:pr-[20px] max-lg:gap-[20px] max-sm:gap-[15px]   max-lg:w-[calc(100%+20px)] max-lg:pr-[20px]  max-sm:w-[calc(100%+15px)] max-sm:pr-[15px]">
              {[
                {
                  number: "01",
                  icon: normalizeImagePath("/images/process-icon1.svg"),
                  title: "Discovery &",
                  subtitle: "Requirements",
                  description:
                    "Analyze goals, gather requirements, and define the right solution.",
                },
                {
                  number: "02",
                  icon: normalizeImagePath("/images/process-icon2.svg"),
                  title: "Architecture &",
                  subtitle: "Design",
                  description:
                    "Plan system architecture, database structure, and UI/UX design.",
                },
                {
                  number: "03",
                  icon: normalizeImagePath("/images/process-icon3.svg"),
                  title: "Development &",
                  subtitle: "Testing",
                  description:
                    "Agile development with automated testing and quality assurance.",
                },
                {
                  number: "04",
                  icon: normalizeImagePath("/images/process-icon4.svg"),
                  title: "Deployment &",
                  subtitle: "Optimization",
                  description:
                    "Secure deployment, performance tuning, and cloud readiness.",
                },
                {
                  number: "05",
                  icon: normalizeImagePath("/images/process-icon5.svg"),
                  title: "Maintenance &",
                  subtitle: "Growth",
                  description:
                    "Continuous support, updates, and scalability improvements.",
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className=" relative w-[calc(20%_-_24px)] min-w-[300px] shrink-0 rounded-[20px] border border-[#217EB9] p-[30px] drop-shadow-[0px_10px_20px_#dddddd99] min-[1441px]:min-w-0 max-xl:p-[20px] max-lg:w-[calc(20%_-_16px)] max-sm:p-[15px] max-sm:rounded-[10px]"
                >
                  <div className="flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-[100px] bg-[#217EB9] max-sm:w-[50px] max-sm:h-[50px]">
                    <img
                      src={normalizeImagePath(step.icon)}
                      alt={`process-icon${Number(step.number)}`}
                      className="h-auto w-[30px] brightness-0 invert"
                    />
                  </div>

                  <div className="absolute right-[30px] top-[40px] font-['DM_Sans'] text-[40px] font-semibold leading-[40px] text-white [-webkit-text-stroke:2px_rgba(17,17,17,0.2)] max-xl:top-[30px] max-xl:right-[20px] max-lg:text-[30px] max-lg:leading-[30px]">
                    {step.number}
                  </div>

                  <h3 className="my-[15px] font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-[#111] max-lg:text-[20px] max-lg:leading-[26px] max-sm:m-[10px_0] max-sm:text-[18px] max-sm:leading-[26px]">
                    {step.title}
                    <br />
                    {step.subtitle}
                  </h3>

                  <p className="text-[18px] font-normal leading-[29px] text-[#111]/80 max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/******  Php Process section End here******/}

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
              <div className="relative flex w-1/5 flex-col gap-[16px] px-[30px] py-[12px] max-xl:px-[15px] max-lg:w-[50%] max-lg:pr-[0] max-lg:gap-[10px] max-sm:w-[100%] max-sm:pl-[0px] max-sm:py-[0_15px]">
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
              <div className="relative flex w-1/5 flex-col gap-[16px] px-[30px] py-[12px] max-xl:px-[15px] max-lg:w-[50%] max-lg:pr-[0] max-lg:gap-[10px] max-sm:w-full max-sm:pl-[0] max-sm:py-[0_15px]">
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

      <section
        className="abt_our-success-sec relative bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px]"
        style={{ backgroundImage: `url(${lifeBanner})` }}
      >
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="solution_outer-dv-p flex flex-col gap-13 max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px] relative">
            <div className="sol_title-col flex flex-col gap-5 items-center text-center max-md:gap-[15px]">
              <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#fff] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] w-full">
                Frequently asked questions
              </h2>
           
            </div>
            <div className="accordion flex flex-col gap-4 max-sm:gap-[15px] max-w-[1080px] m-[0_auto]">
              {(technology?.faqs ?? faqItems).map((faq, index) => {
                const isOpen = openAccordion === index;
                const buttonId = `accordion-button-${index}`;
                const contentId = `accordion-content-${index}`;

                return (
                  <div
                    key={faq.question}
                    className={`accordion-item w-full rounded-xl border bg-[#fff] p-5 backdrop-blur-[12px] transition-colors duration-300 max-sm:rounded-[10px] max-sm:p-[15px] ${isOpen ? "border-[rgba(33,126,185,0.45)]" : "border-[rgba(33,126,185,0.16)]"}`}
                  >
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      onClick={() => toggleAccordion(index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent text-left"
                    >
                      <span className="accordion-title font-['DM_Sans'] text-[20px] leading-[32px] font-normal not-italic text-[#111111] max-lg:text-[18px] max-lg:leading-[26px]">
                        {faq.question}
                      </span>
                      <span
                        className={`icon h-2 w-4 shrink-0 bg-[url('/images/faq_ac-icn.svg')] bg-center bg-no-repeat bg-[length:16px_8px] transition-transform duration-[400ms] ease-in-out max-lg:h-[7px] max-lg:w-[12px] max-lg:bg-[length:12px_7px] ${isOpen ? "rotate-180" : "rotate-0"}`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={contentId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`accordion-content overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px] pt-2.5 opacity-100" : "max-h-0 pt-0 opacity-0"}`}
                    >
                      <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[rgba(17,17,17,0.7)] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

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
    </>
  );
};

export default PHP;
