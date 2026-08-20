import { useState } from "react";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import AiSolutions from "../components/AiSolutions/AiSolutions.tsx";
import ReviewSlider from "../components/ReviewSlider/ReviewSlider.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import goalIcon1 from "../assets/images/Icon_goal-1.svg";
import goalIcon2 from "../assets/images/Icon_goal-2.svg";
import goalIcon3 from "../assets/images/Icon_goal-3.svg";
import goalIcon4 from "../assets/images/Icon_goal-4.svg";
import goalBg from "../assets/images/goal_bg-sec.jpg";
import ellipseBs from "../assets/images/Ellipse_sec-1.png";
import stepLine from "../assets/images/step_line-img.png";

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

type ServiceTab = {
  label: string;
  icon: string;
  heading: string;
  descriptions: string[];
  offersLeft: string[];
  offersRight: string[];
  learnMoreLink?: string;
};

const serviceTabs: ServiceTab[] = [
  {
    label: "Website Design & Development",
    icon: "/src/assets/images/tab-1.svg",
    heading: "Website Design & Development",
    descriptions: [
      "Your website is often the first impression customers have of your business, making it one of your most valuable digital assets. We design and develop modern, responsive, and high-performing websites that strengthen your brand, build trust, generate leads, and deliver seamless user experiences across every device.",
      "From strategy and UI/UX design to custom development and launch, every website is tailored to your business goals. Whether it's a corporate website, eCommerce store, landing page, or custom web application, we create scalable, engaging digital experiences designed to convert visitors into customers.",
      "Built with performance, scalability, accessibility, security, and SEO best practices in mind, our websites are powered by modern technologies and AI-assisted workflows to accelerate development, improve efficiency, and ensure your business is ready for long-term growth.",
    ],
    offersLeft: [
      "Corporate Website Development",
      "Business Websites",
      "Landing Pages",
      "Custom Web Applications",
      "CMS Development",
    ],
    offersRight: [
      "WordPress Development",
      "Shopify Development",
      "Webflow Development",
      "Website Redesign",
      "Website Maintenance",
    ],
  },
  {
    label: "UI/UX & Graphics Design",
    icon: "/src/assets/images/tab-2.svg",
    heading: "UI/UX & Graphics Design",
    descriptions: [
      "Great design is more than aesthetics—it's how users feel when they interact with your brand. We craft intuitive, visually compelling interfaces that guide users effortlessly, reduce friction, and turn browsers into buyers.",
      "Our design process begins with deep user research, competitive analysis, and wireframing before a single pixel is placed. Every decision is grounded in UX principles and your brand identity.",
      "From mobile apps to enterprise dashboards, we deliver pixel-perfect designs that are accessible, responsive, and built to perform across all devices and screen sizes.",
    ],
    offersLeft: [
      "UI/UX Design",
      "Wireframing & Prototyping",
      "Mobile App Design",
      "Dashboard & Admin Design",
      "User Research & Testing",
    ],
    offersRight: [
      "Brand Identity Design",
      "Logo Design",
      "Marketing Collateral",
      "Social Media Graphics",
      "Presentation Design",
    ],
  },
  {
    label: "SEO & Digital Growth",
    icon: "/src/assets/images/tab-3.svg",
    heading: "SEO & Digital Growth",
    descriptions: [
      "Visibility drives growth. We help your business climb search rankings, attract qualified traffic, and convert more visitors with a comprehensive SEO and digital growth strategy built around your goals.",
      "Our AI-powered keyword research, technical audits, and content strategies are designed to sustainably grow your organic presence—while reducing your reliance on paid channels over time.",
      "We track every metric that matters, continuously refining your strategy with real data so that every effort compounds into long-term, measurable results.",
    ],
    offersLeft: [
      "Technical SEO Audits",
      "Keyword Research & Strategy",
      "On-Page Optimisation",
      "Link Building",
      "Local SEO",
    ],
    offersRight: [
      "Content Marketing",
      "Conversion Rate Optimisation",
      "Analytics & Reporting",
      "Competitor Analysis",
      "E-commerce SEO",
    ],
  },
  {
    label: "AI Social Media Marketing",
    icon: "/src/assets/images/tab-4.svg",
    heading: "AI Social Media Marketing",
    descriptions: [
      "Social media is your most direct channel to your audience. We combine creative strategy with AI-powered tools to build meaningful engagement, grow your following, and drive real business outcomes.",
      "Our team crafts platform-specific content strategies, schedules posts at optimal times, and uses audience intelligence to ensure every piece of content reaches the right people at the right moment.",
      "From organic growth to viral campaigns, we manage your social presence with a focus on building genuine community and brand loyalty that converts.",
    ],
    offersLeft: [
      "Social Media Strategy",
      "Content Creation & Scheduling",
      "Community Management",
      "Influencer Outreach",
      "Social Media Audits",
    ],
    offersRight: [
      "AI-Powered Targeting",
      "Campaign Management",
      "Performance Analytics",
      "Platform Setup & Optimisation",
      "Trend Monitoring",
    ],
  },
  {
    label: "Web Hosting & Maintenance",
    icon: "/src/assets/images/tab-5.svg",
    heading: "Web Hosting & Maintenance",
    descriptions: [
      "Your website needs a reliable home and a proactive team to keep it running at peak performance. We provide secure, fast, and scalable hosting solutions backed by 24/7 monitoring and expert support.",
      "Our maintenance plans cover everything from security patches and plugin updates to performance optimisation and regular backups—so you never have to worry about downtime or vulnerabilities.",
      "Whether you need managed hosting for a WordPress site or a high-availability cloud environment for a custom application, we tailor the infrastructure to your exact needs.",
    ],
    offersLeft: [
      "Managed Web Hosting",
      "Cloud Hosting (AWS / GCP)",
      "SSL Certificate Management",
      "Daily Backups",
      "Uptime Monitoring",
    ],
    offersRight: [
      "Security Patching",
      "CMS & Plugin Updates",
      "Performance Optimisation",
      "Domain Management",
      "Emergency Support",
    ],
  },
  {
    label: "Social Media Management",
    icon: "/src/assets/images/tab-6.svg",
    heading: "Social Media Management",
    descriptions: [
      "Consistent, high-quality social media presence takes time and expertise. We handle every aspect of your social channels—from content planning and creation to publishing and community engagement.",
      "Using AI-assisted tools, we identify the best content formats, posting times, and messaging angles for each platform, ensuring your brand always shows up at its best.",
      "Our monthly reports give you full visibility into growth, engagement, and ROI, with actionable insights to continuously sharpen your strategy.",
    ],
    offersLeft: [
      "Multi-Platform Management",
      "Content Calendar Planning",
      "Copywriting & Visuals",
      "Hashtag & Trend Research",
      "Audience Engagement",
    ],
    offersRight: [
      "Profile Optimisation",
      "Competitor Benchmarking",
      "Story & Reel Production",
      "Monthly Reporting",
      "Brand Voice Development",
    ],
  },
  {
    label: "Data Analysis & Business Consulting",
    icon: "/src/assets/images/tab-7.svg",
    heading: "Data Analysis & Business Consulting",
    descriptions: [
      "Data is only valuable when it drives action. We help you collect, structure, and analyse the right data to uncover insights that lead to smarter business decisions and faster growth.",
      "Our consulting engagements go beyond reporting—we work alongside your team to interpret findings, identify opportunities, and build the processes that turn intelligence into competitive advantage.",
      "From setting up analytics infrastructure to delivering boardroom-ready strategic reports, we bridge the gap between raw data and clear direction.",
    ],
    offersLeft: [
      "Analytics Infrastructure Setup",
      "Google Analytics & GA4",
      "Custom Dashboard Creation",
      "Data Visualisation",
      "KPI Framework Design",
    ],
    offersRight: [
      "Business Strategy Consulting",
      "Market Research & Analysis",
      "Growth Roadmapping",
      "Competitor Intelligence",
      "Reporting & Insights",
    ],
  },
  {
    label: "Pay-Per-Click (PPC) Advertising",
    icon: "/src/assets/images/tab-8.svg",
    heading: "Pay-Per-Click (PPC) Advertising",
    descriptions: [
      "PPC done right delivers immediate, measurable results. We design and manage high-performing paid campaigns across Google, Meta, LinkedIn, and more—ensuring every pound of your budget works as hard as possible.",
      "Our AI-powered bidding strategies, audience segmentation, and continuous A/B testing ensure your ads reach the most relevant users and convert at the lowest possible cost.",
      "With transparent reporting and ongoing optimisation, you always know exactly what your campaigns are achieving and how we're improving them.",
    ],
    offersLeft: [
      "Google Ads Management",
      "Meta (Facebook & Instagram) Ads",
      "LinkedIn Advertising",
      "Remarketing Campaigns",
      "Display & Banner Ads",
    ],
    offersRight: [
      "Keyword & Audience Research",
      "Ad Copywriting & Creatives",
      "Landing Page Optimisation",
      "Bid Strategy Management",
      "Campaign Reporting",
    ],
  },
];

const Services = () => {
  const [activeTab, setActiveTab] = useState(0);
  const activeService = serviceTabs[activeTab];

  return (
    <div>
      <Header />
      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative bg-white">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
                  OUR SERVICES
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  AI-Powered Digital Services That Help Businesses Grow
                </h1>
                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  At TechnoDeviser, we deliver more than websites and
                  applications—we create intelligent digital solutions that
                  solve real business challenges. By combining strategy,
                  creativity, modern technologies, and AI-powered workflows, we
                  help businesses improve customer experiences, streamline
                  operations, and accelerate growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/****** Everything You Need section start from here **********/}
      <section className=" diti_main-outer relative z-0  py-[120px] bg-[url('/src/assets/images/Services-bg.png')] bg-center bg-no-repeat bg-cover max-xl:py-[100px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="diti_outer-inn z-50 relative">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#fff] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[580px]">
                  Everything You Need. One Digital Partner.
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#fff] opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  Whether you're launching a startup, modernizing your business,
                  or scaling an enterprise, TechnoDeviser provides end-to-end
                  digital services that work together to strengthen your online
                  presence and accelerate growth.
                </p>
              </div>
            </div>
           <div className="relative mt-[52px] flex flex-wrap gap-10 pt-[52px] before:absolute before:left-0 before:right-0 before:top-0 before:h-px before:bg-[linear-gradient(to_right,transparent_0%,#ffffff63_50%,transparent_100%)] max-xl:pt-[30px] max-xl:mt-[30px] max-xl:gap-[30px] max-sm:gap-[15px] max-sm:pt-[20px] max-sm:mt-[20px]">

            {/* Tab Buttons */}
            <div className="w-full">
              <ul className="flex flex-wrap gap-4 max-xl:gap-[15px] max-xs:gap-[5px]">
                {serviceTabs.map((tab, index) => {
                  const isActive = activeTab === index;
                  return (
                    <li key={tab.label} className="w-[calc(25%-12px)] max-xl:w-[calc(25%-11.25px)] max-lg:w-[calc(33.33%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                      <button
                        onClick={() => setActiveTab(index)}
                        className={`flex w-full items-center gap-3 rounded-lg border px-5 py-3 text-left font-['Instrument_Sans'] text-[18px] font-normal leading-[130%] transition-colors duration-200 max-xl:text-[16px] max-md:text-[15px] max-sm:text-[14px] h-full max-sm:p-[5px] max-sm:rounded-[5px]
                          ${isActive
                            ? "border-[#217eb94d] bg-[#217eb94d] text-white"
                            : "border-[#217EB952] bg-[#217EB914] text-white hover:bg-[#217EB930] hover:border-[#217EB980]"
                          }`}
                        aria-selected={isActive}
                        role="tab"
                      >
                        <img
                          src={tab.icon}
                          alt=""
                          className="h-10 w-10 shrink-0 max-xl:h-9 max-xl:w-9"
                        />
                        <span>{tab.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Active Tab Content */}
            <div className="w-full">
              <div
                key={activeTab}
                className="flex gap-[70px] rounded-2xl bg-[#217EB93D] p-12 gap-10 p-10 flex-wrap max-xl:gap-[30px] max-xl:p-[30px] max-lg:gap-[20px] max-md:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px]"
              >
                {/* Left — description */}
                <div className="flex w-[calc(51%-35px)] flex-col gap-4 max-xl:w-[calc(50%-15px)] max-lg:w-full">
                  <h3 className="font-['Instrument_Sans'] text-[40px] font-semibold leading-[120%] text-white max-xl:text-[34px] max-lg:text-[30px] max-md:text-[26px] max-sm:text-[22px]">
                    {activeService.heading}
                  </h3>
                  <div className="flex flex-col gap-3">
                    {activeService.descriptions.map((para, i) => (
                      <p
                        key={i}
                        className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white max-sm:text-[16px] max-sm:leading-[24px]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Right — what we offer */}
                <div className="flex w-[calc(49%-35px)] flex-col gap-5 max-xl:w-[calc(50%-15px)] max-lg:w-full max-md:gap-[15px]">
                  <h4 className="font-['Instrument_Sans'] text-[28px] font-semibold leading-[120%] text-white max-xl:text-[24px] max-md:text-[22px]">
                    What We Offer
                  </h4>
                  <div className="flex flex-wrap gap-x-[50px] gap-y-4 max-xl:gap-x-8 max-sm:gap-x-0 p-[32px] bg-[#217EB93D] rounded-[16px] max-xl:p-[20px] max-lg:gap-[15px] max-sm:gap-[12px] max-sm:p-[15px] max-sm:rounded-[10px]">
                    <ul className="flex w-[calc(50%-25px)] flex-col gap-3 max-xl:w-[calc(50%-16px)]  max-lg:w-[calc(50%-7.5px)] max-sm:w-full">
                      {activeService.offersLeft.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white max-sm:text-[16px] max-sm:leading-[24px max-sm:gap-[8px]"
                        >
                          <img
                            src="/src/assets/images/tick.svg"
                            alt=""
                            className="mt-1 h-5 w-5 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="flex w-[calc(50%-25px)] flex-col gap-3 max-xl:w-[calc(50%-16px)]  max-lg:w-[calc(50%-7.5px)] max-sm:w-full">
                      {activeService.offersRight.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-white max-sm:text-[16px] max-sm:leading-[24px max-sm:gap-[8px]"
                        >
                          <img
                            src="/src/assets/images/tick.svg"
                            alt=""
                            className="mt-1 h-5 w-5 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                     <div className="mt-[10px] flex max-lg:mt-[0px]">
                    <a href="#" class=" px-6 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-dm text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:px-5 max-lg:py-2  max-sm:text-[16px]">Learn More</a>
                  </div>
                </div>
              </div>
            </div>

          </div>
          </div>
        </div>
      </section>
      {/****** Everything You Need section end here **********/}

      {/*************Why Our Services Are Different section Start here *************/}
      <section className="abt_why-choose-sec relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[#217EB9]/5">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[524px]">
                  Why Our Services Are Different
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
                    Business First{" "}
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    We align with your goals and audience. Our solutions enhance
                    experiences and support growth.{" "}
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
                    AI Enhanced{" "}
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    We integrate AI into research, planning, content creation,
                    and design — enabling faster delivery and smarter
                    decisions.{" "}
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
                    Built to Scale{" "}
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    Our solutions focus on scalability and flexibility. Your
                    digital ecosystem evolves with your business.{" "}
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
                    Long-Term Partnership{" "}
                  </h5>
                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    Launching your project is just the start. We provide
                    maintenance to keep your products valuable.{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Why Our Services Are Different section End here *************/}

      {/*************  Innovative AI start here   ************/}
      <section
        className=" overflow-hidden relative py-[120px] bg-cover bg-no-repeat bg-center bg-[url('/images/Ellipse_sec-1.png')] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] "
        style={{ backgroundImage: `url(${ellipseBs})` }}
      >
        <div className=" max-w-[1720px] mx-auto px-5  max-sm:px-[15px]">
          <div className=" flex flex-col gap-[44px]  max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP TITLE */}
            <div className=" max-w-[656px] mx-auto w-full ">
              <h2 className=" text-center font-instrument font-bold text-[52px] leading-[62px] text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                {" "}
                How We Build Innovative AI Solutions{" "}
              </h2>
            </div>
            {/* STEPS */}
            <div
              className="relative  flex flex-wrap gap-[91px] max-xl:gap-[30px] max-sm:gap-y-[20px] before:content-['']  max-md:before:content-none max-md:after:content-none before:absolute before:top-[22.5px] before:right-full before:w-screen before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat before:bg-[length:100%_100%] before:bg-center before:z-[1] after:content-[''] after:absolute after:top-[22.5px] after:left-full after:w-screen after:h-[1px] after:bg-[image:var(--line-bg)] after:bg-no-repeat after:bg-[length:100%_100%] after:bg-center after:z-[1] max-sm:gap-[15px]"
              style={{ "--line-bg": `url(${stepLine})` } as React.CSSProperties}
            >
              {/* STEP 1 */}
              <div className=" relative w-[calc(25%-68.25px)] max-xs:w-full max-md:w-[calc(50%-15px)] max-sm:w-[calc(50%-7.5px)] max-xl:w-[calc(25%-22.5px)] flex flex-col items-center gap-6 max-xl:gap-[20px] max-md:before:content-none before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] max-xl:before:w-[calc(100%+30px)]; before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat max-sm:gap-[15px]">
                <div className=" inline-flex relative z-[2] ">
                  <span className=" font-instrument font-medium text-[22px] leading-[26px] text-center capitalize text-[#217EB9] max-sm:text-[16px] max-sm:leading-[20px] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px] max-sm:px-[20px] max-sm:py-[5px]">
                    {" "}
                    Step-01{" "}
                  </span>
                </div>
                <div className=" flex flex-col items-center gap-2 ">
                  <h6 className=" font-instrument font-semibold text-[24px] leading-[31px] text-center text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {" "}
                    Discover & Define{" "}
                  </h6>
                  <p className=" font-dm font-normal text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px] ">
                    {" "}
                    We deep-dive into your goals, audience, and competitive
                    landscape, and market trends. AI analysis surfaces hidden
                    opportunities others miss.{" "}
                  </p>
                </div>
              </div>
              {/* STEP 2 */}
              <div className=" relative w-[calc(25%-68.25px)] max-xs:w-full max-xl:w-[calc(25%-22.5px)] max-sm:w-[calc(50%-7.5px)] max-sm:gap-[15px] max-md:w-[calc(50%-15px)] max-xl:before:w-[calc(100%+30px)] max-md:before:content-none flex flex-col items-center gap-6 max-xl:gap-[20px]  before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat ">
                <div className="inline-flex relative z-[2]">
                  <span className=" font-instrument font-medium text-[22px] max-sm:px-[20px] max-sm:py-[5px] leading-[26px]  max-sm:text-[16px] max-sm:leading-[20px] text-center text-[#217EB9] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px]">
                    {" "}
                    Step-02{" "}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <h6 className=" font-instrument font-semibold text-[24px] leading-[31px] max-sm:text-[18px] max-sm:leading-[26px] text-center text-[#111111]  max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px]">
                    {" "}
                    Strategy & Design{" "}
                  </h6>
                  <p className=" font-dm text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px] ">
                    {" "}
                    Our team crafts the architecture, UX wireframes, and content
                    strategy — with AI-assisted prototyping to validate before
                    full build.{" "}
                  </p>
                </div>
              </div>
              {/* STEP 3 */}
              <div className=" relative w-[calc(25%-68.25px)] max-xs:w-full max-xl:before:w-[calc(100%+30px)] max-sm:w-[calc(50%-7.5px)] max-sm:gap-[15px]  max-md:w-[calc(50%-15px)] max-xl:w-[calc(25%-22.5px)] flex flex-col items-center gap-6 max-xl:gap-[20px] max-md:before:content-none before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat ">
                <div className="inline-flex relative z-[2]">
                  <span className=" font-instrument font-medium text-[22px] max-sm:px-[20px] max-sm:py-[5px]  max-sm:text-[16px] max-sm:leading-[20px] leading-[26px] text-[#217EB9] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px]">
                    {" "}
                    Step-03{" "}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <h6 className=" font-instrument font-semibold text-[24px] leading-[31px] max-sm:text-[18px] max-sm:leading-[26px] text-center text-[#111111]  max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px]">
                    {" "}
                    Build & Integrate{" "}
                  </h6>
                  <p className=" font-dm text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px] ">
                    {" "}
                    We ship in focused sprints with demos at every milestone.
                    AI-powered workflows ensure nothing slips—quality stays
                    high, deadlines stay real.{" "}
                  </p>
                </div>
              </div>
              {/* STEP 4 */}
              <div className=" relative w-[calc(25%-68.25px)] max-xs:w-full max-xl:w-[calc(25%-22.5px)] max-sm:gap-[15px] max-sm:w-[calc(50%-7.5px)] max-md:w-[calc(50%-15px)] flex flex-col items-center gap-6 max-xl:gap-[20px] max-md:before:content-none  before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat">
                <div className="inline-flex relative z-[2]">
                  <span className=" font-instrument font-medium text-[22px] max-sm:px-[20px] max-sm:py-[5px] leading-[26px] text-[#217EB9] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px] max-sm:text-[16px] max-sm:leading-[20px]">
                    {" "}
                    Step-04{" "}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <h6 className=" font-instrument font-semibold text-[24px] max-sm:text-[18px] max-sm:leading-[26px] leading-[31px] text-center text-[#111111]  max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px]">
                    {" "}
                    Launch & Scale{" "}
                  </h6>
                  <p className=" font-dm text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px] ">
                    {" "}
                    Go live with confidence. Post-launch, we monitor, optimise,
                    and iterate using real data to keep your digital presence
                    growing.{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*************  Innovative AI end here   ************/}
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

      {/************* More Than Techno section Start here *************/}
      <section className="abt_why-choose-sec relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[#217EB9]/3">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[524px]">
                  More Than a Technology Partner
                </h2>
              </div>
              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  You need a team that understands why you're building
                  something, who you're building it for, and how technology can
                  create a measurable difference.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px]">
              <div className="flex flex-col items-center gap-5 rounded-2xl bg-[#217EB9]/[0.04] px-10 py-6 w-[calc(33.33%-26.66px)] max-xl:w-[calc(33.33%-20px)] max-xl:p-[20px] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px] max-xs:w-full">
                <img
                  src="/src/assets/images/icon-1.svg"
                  alt="icon"
                  className="h-16 w-16 max-xl:h-[40px] max-xl:w-[40px]"
                />
                <div className="flex flex-col gap-3">
                  <h5 className="text-center font-['Instrument_Sans'] text-2xl font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    AI-First Thinking
                  </h5>
                  <p className="text-center font-['DM_Sans'] text-lg font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    We look for opportunities to use AI where it creates genuine
                    business value — enhancing efficiency, improving decision
                    making, and delivering meaningful outcomes for our clients.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5 rounded-2xl bg-[#217EB9]/[0.04] px-10 py-6 w-[calc(33.33%-26.66px)] max-xl:w-[calc(33.33%-20px)] max-xl:p-[20px] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px] max-xs:w-full">
                <img
                  src="/src/assets/images/icon-2.svg"
                  alt="icon"
                  className="h-16 w-16 max-xl:h-[40px] max-xl:w-[40px]"
                />
                <div className="flex flex-col gap-3">
                  <h5 className="text-center font-['Instrument_Sans'] text-2xl font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Business Before Technology
                  </h5>
                  <p className="text-center font-['DM_Sans'] text-lg font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    With your problem not a predetermined technology stack.
                    Every solution we build is tailored to your unique
                    challenges, ensuring the right tools and approach are chosen
                    to deliver real, lasting results.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5 rounded-2xl bg-[#217EB9]/[0.04] px-10 py-6 w-[calc(33.33%-26.66px)] max-xl:w-[calc(33.33%-20px)] max-xl:p-[20px] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px] max-xs:w-full">
                <img
                  src="/src/assets/images/icon-3.svg"
                  alt="icon"
                  className="h-16 w-16 max-xl:h-[40px] max-xl:w-[40px]"
                />
                <div className="flex flex-col gap-3">
                  <h5 className="text-center font-['Instrument_Sans'] text-2xl font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Built to Scale
                  </h5>
                  <p className="text-center font-['DM_Sans'] text-lg font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Our solutions are engineered to scale seamlessly alongside
                    your growing user base, evolving data needs, and expanding
                    business objectives — ensuring long-term performance without
                    compromise.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5 rounded-2xl bg-[#217EB9]/[0.04] px-10 py-6 w-[calc(33.33%-26.66px)] max-xl:w-[calc(33.33%-20px)] max-xl:p-[20px] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px] max-xs:w-full">
                <img
                  src="/src/assets/images/icon-4.svg"
                  alt="icon"
                  className="h-16 w-16 max-xl:h-[40px] max-xl:w-[40px]"
                />
                <div className="flex flex-col gap-3">
                  <h5 className="text-center font-['Instrument_Sans'] text-2xl font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Human-Centred Experiences
                  </h5>
                  <p className="text-center font-['DM_Sans'] text-lg font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Powerful technology means little if people don't enjoy using
                    it. The best tools are the ones that feel invisible into the
                    background, letting people focus on what matters most: their
                    work, their creativity.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5 rounded-2xl bg-[#217EB9]/[0.04] px-10 py-6 w-[calc(33.33%-26.66px)] max-xl:w-[calc(33.33%-20px)] max-xl:p-[20px] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px] max-xs:w-full">
                <img
                  src="/src/assets/images/icon-5.svg"
                  alt="icon"
                  className="h-16 w-16 max-xl:h-[40px] max-xl:w-[40px]"
                />
                <div className="flex flex-col gap-3">
                  <h5 className="text-center font-['Instrument_Sans'] text-2xl font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    End-to-End Expertise
                  </h5>
                  <p className="text-center font-['DM_Sans'] text-lg font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Strategy, design, development, AI, integration, deployment,
                    optimisation, consulting, branding, user research,
                    analytics, ongoing support, and maintenance.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5 rounded-2xl bg-[#217EB9]/[0.04] px-10 py-6 w-[calc(33.33%-26.66px)] max-xl:w-[calc(33.33%-20px)] max-xl:p-[20px] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px] max-xs:w-full">
                <img
                  src="/src/assets/images/icon-6.svg"
                  alt="icon"
                  className="h-16 w-16 max-xl:h-[40px] max-xl:w-[40px]"
                />
                <div className="flex flex-col gap-3">
                  <h5 className="text-center font-['Instrument_Sans'] text-2xl font-semibold leading-[29px] text-[#111111] max-xl:text-[22px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    Long-Term Partnership
                  </h5>
                  <p className="text-center font-['DM_Sans'] text-lg font-normal leading-[160%] text-[#111111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    We build lasting relationships rooted in continuous
                    improvement, ongoing collaboration, and shared growth—not
                    one-off projects that end when the deliverables are handed
                    over.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* More Than Techno section End here *************/}
      {/************ AI Solutions For Every Industry ************/}
      <AiSolutions />
      {/************ AI Solutions End ************/}

      {/************ Businesses We've Helped Grow (Reviews) ************/}
      <ReviewSlider />
      {/************ Reviews End ************/}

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

export default Services;
