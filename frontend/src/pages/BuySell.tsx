import { useEffect, useRef, useState } from "react";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import acwaPower from "../assets/images/01-acwa-power-copy@3x.webp";
import viking from "../assets/images/01-viking-copy@3x.webp";
import ucsf from "../assets/images/01-university-of-california-san-francisco-logo-copy@3x.webp";
import bannerImg from "../assets/images/banner-img.png";
import subtitleImg from "../assets/images/subtitle-img.svg";
import olxBgImg from "../assets/images/olx_bg-img.png";
import applicationIcon from "../assets/images/Application.svg";
import chatIcon from "../assets/images/Chat.svg";
import buyIcon from "../assets/images/Buy.svg";
import managementIcon from "../assets/images/Management.svg";
import youKnowImg from "../assets/images/you-know-imgg.png";
import userIcon1 from "../assets/images/user-icon1.svg";
import userIcon2 from "../assets/images/user-icon2.svg";
import userIcon3 from "../assets/images/user-icon3.svg";
import userIcon4 from "../assets/images/user-icon4.svg";
import platformImg from "../assets/images/platform_deliver-img.png";
import dashboardImg from "../assets/images/dashboard-ryt.png";
import adminIcon1 from "../assets/images/admin-icon1.svg";
import adminIcon2 from "../assets/images/admin-icon2.svg";
import customerApp1 from "../assets/images/customer_app1.png";
import customerApp2 from "../assets/images/customer_app2.png";
import customerApp3 from "../assets/images/customer_app3.png";
import customerApp4 from "../assets/images/customer_app4.png";
import shapeImg1 from "../assets/images/shape-img1.png";
import clickChange1 from "../assets/images/click-change-img1.png";
import clickChange2 from "../assets/images/click-change-img2.png";
import clickChange3 from "../assets/images/click-change-img3.png";
import clickChange4 from "../assets/images/click-change-img4.png";
import clickChange5 from "../assets/images/click-change-img5.png";
import clickChange6 from "../assets/images/click-change-img6.png";
import clickChange7 from "../assets/images/click-change-img7.png";
import clickChange8 from "../assets/images/click-change-img8.png";
import clickChange9 from "../assets/images/click-change-img9.png";
import clickChange10 from "../assets/images/click-change-img10.png";
import clickChange11 from "../assets/images/click-change-img11.png";
import clickChange12 from "../assets/images/click-change-img12.png";
import blueListIcon from "../assets/images/blue-list-icon.svg";
import boost1 from "../assets/images/boost-img1.jpg";
import boost2 from "../assets/images/boost-img2.jpg";
import boost3 from "../assets/images/boost-img3.jpg";
import boost4 from "../assets/images/boost-img4.jpg";
import boost5 from "../assets/images/boost-img5.jpg";
import boost6 from "../assets/images/boost-img6.jpg";
import poweredByImg from "../assets/images/powered-by-img.png";
import classifiedSolutions from "../assets/images/classified-solutions.jpg";
import insightMainImg from "../assets/images/insight-sec-main-img.png";
import insightGirlImg from "../assets/images/insight-girl-img.png";
import insightCircle from "../assets/images/insight-circle-shape.png";
import SliderLib from "react-slick";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Slider = (SliderLib as any).default ?? SliderLib;
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";



// Add class on body
function updateBgClass() {
    if (window.location.pathname === "/buysell") {
        document.body.classList.add("bg-remove_class");
    } else {
        document.body.classList.remove("bg-remove_class");
    }
}

document.addEventListener("DOMContentLoaded", updateBgClass);

// Browser back/forward
window.addEventListener("popstate", updateBgClass);

// Link/navigation detect
document.addEventListener("click", function () {
    setTimeout(updateBgClass, 100);
});

// Add class on body




// Counter Component
const Counter = ({ end, duration = 1800 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);

  const counterRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    let animationFrame: number;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);

            const easeOut = 1 - Math.pow(1 - progress, 3);

            setCount(Math.floor(end * easeOut));

            if (progress < 1) {
              animationFrame = requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };

          animationFrame = requestAnimationFrame(animate);

          observer.unobserve(element);
        }
      },
      {
        threshold: 0.3,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration]);

  return <span ref={counterRef}>{count}</span>;
};

// BuySell Component
const BuySell = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  const managementSliderSettings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    autoplay: false,
    autoplaySpeed: 3000,
    slidesToShow: 3,
    slidesToScroll: 1,

    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const successSliderSettings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    autoplay: false,
    autoplaySpeed: 3000,
    slidesToShow: 2,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '150px',

    responsive: [
      {
        breakpoint: 1441,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 1201,
        settings: {
        slidesToShow: 1,
         centerPadding: '100px',
        },
        
      },
       {
        breakpoint: 991,
        settings: {
        slidesToShow: 2,
         centerPadding: '100px',
        },
        
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
       
           centerPadding: '0px',
        },
      },
    ],
  };

  const features = [
    {
      title: "Effortless Listing & Selling",
      description:
        "Users must handle easy posting and advertisement management through flexible listing solutions.",
      image: clickChange1,
    },

    {
      title: "Live Chat & Call Support",
      description:
        "Platform users need to have immediate communication tools for buyers to interact with sellers.",
      image: clickChange2,
    },

    {
      title: "Smart Search & Filters",
      description:
        "The system produces search results by implementing sophisticated search functionality along with category tools.",
      image: clickChange3,
    },

    {
      title: "Instant Buy & Sell Requests",
      description:
        "Users can instantly start connecting by using quick inquiry options through a single touch.",
      image: clickChange4,
    },

    {
      title: "Advanced Data Security",
      description:
        "The system maintains safe merchandise transactions through encryption methods combined with fraud detection.",
      image: clickChange5,
    },

    {
      title: "Verified Reviews & Ratings",
      description:
        "Users can base their decisions on authentic feedback from the platform.",
      image: clickChange6,
    },

    {
      title: "Timely Notifications & Alerts",
      description:
        "Users need to receive automatic alerts about new listings alongside their messages and current offers.",
      image: clickChange7,
    },

    {
      title: "Flexible Subscription Plans",
      description:
        "The platform provides high-profile ads together with special commercial privileges for sellers.",
      image: clickChange8,
    },

    {
      title: "Personalized Recommendations",
      description:
        "Recommend specific items that align with what users previously bought.",
      image: clickChange9,
    },

    {
      title: "Insightful Blogs & Articles",
      description:
        "The platform provides market knowledge together with buying and selling recommendations.",
      image: clickChange10,
    },

    {
      title: "Customizable UI & Dark Mode",
      description:
        "Enhance user experience with theme customization and dark mode support.",
      image: clickChange11,
    },

    {
      title: "Multi-Language & Currency Support",
      description:
        "Allow users to browse in their selected language and transact in multiple currencies.",
      image: clickChange12,
    },
  ];

  const faqData = [
    {
      question: "Will the OLX clone scale with thousands of users?",
      answer:
        "Yes, the OLX clone solution is built with scalable architecture that can handle large numbers of users, listings, and transactions efficiently.",
    },
    {
      question: "What tech stack is used for the OLX clone?",
      answer:
        "The platform can be developed using modern technologies like React Native, Laravel, Node.js, and MySQL for better performance and scalability.",
    },
    {
      question: "Is there a mobile app for the OLX clone?",
      answer:
        "Yes, the solution includes dedicated Android and iOS applications with a smooth user experience.",
    },
    {
      question: "Can the OLX clone be customized to my business needs?",
      answer:
        "Absolutely. The platform can be customized with your branding, features, workflows, and business requirements.",
    },
    {
      question:
        "Can I integrate additional payment gateways and services in the OLX clone?",
      answer:
        "Yes, multiple payment gateways, APIs, and third-party services can be integrated according to your business needs.",
    },
    {
      question: "Does the platform support multiple languages and currencies?",
      answer:
        "Yes, the platform can support multiple languages and currencies to help you serve users globally.",
    },
    {
      question: "What support is available after launch?",
      answer:
        "You get technical assistance, maintenance support, updates, and customization services after deployment.",
    },
  ];

  const heroSliderRef = useRef<{ slickPrev: () => void; slickNext: () => void } | null>(null);

  const [heroCurrent, setHeroCurrent] = useState(1);

  const heroSliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    fade: true,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,

    beforeChange: (_oldIndex: number, newIndex: number) => {
      setHeroCurrent(newIndex + 1);
    },
  };

  const heroSlides = [
    {
      subtitle: "CUSTOM MARKETPLACE SOLUTION",

      title: (
        <>
          Launch Your <span className="text-[#18B1F2]">OLX-Like</span>{" "}
          Marketplace in 2026!
        </>
      ),

      description:
        "Build a fully customized buy & sell classified platform with our pre-built OLX clone—ready in less than 30 days!",

      image: bannerImg,
    },

    {
      subtitle: "ADVANCED CLASSIFIED PLATFORM",

      title: (
        <>
          Build Your Own <span className="text-[#18B1F2]">Buy & Sell</span>{" "}
          Marketplace Faster!
        </>
      ),

      description:
        "Launch a powerful marketplace solution with advanced features, seamless user experience, and complete customization.",

      image: bannerImg,
    },

    {
      subtitle: "SMART MARKETPLACE SOLUTION",

      title: (
        <>
          Scale Your Business With A{" "}
          <span className="text-[#18B1F2]">Powerful Marketplace</span>
        </>
      ),

      description:
        "Create a scalable OLX-style platform with modern technology, secure transactions, and flexible features.",

      image: bannerImg,
    },
  ];

  return (
    <>
      <Header />
      {/* Hero section start */}
      <section className="hero-main-slider mx-auto max-w-[1860px] px-5 max-sm:px-[15px]">
        <div className=" overflow-hidden rounded-[40px] bg-[linear-gradient(256.38deg,#D4E8FF_0.39%,#F8FBFF_99.61%)] px-5 pt-[120px] max-xl:rounded-[30px] max-xl:pt-[100px] max-lg:rounded-[20px] max-lg:pt-[80px] max-md:pt-[60px] max-sm:rounded-[15px] max-sm:px-[15px] max-sm:pt-[50px] " >
          <div className=" relative mx-auto max-w-[1420px] overflow-hidden " >
            <Slider ref={heroSliderRef} {...heroSliderSettings}>
              {heroSlides.map((slide, index) => (
                <div key={index}>
                  <div className=" relative flex w-full flex-row justify-between gap-[180px] max-xxl:gap-[80px] max-xl:gap-[40px] max-md:flex-col max-md:gap-[30px] " >
                    {/* Left Content */}

                    <div className=" pb-[120px] w-[calc(100%_-_760px)] max-xxl:w-[calc(100%_-_650px)] max-xl:w-[calc(100%_-_540px)] max-lg:w-[calc(100%_-_400px)] max-lg:pb-[90px] max-md:w-full max-md:pb-0 " >
                      {/* Subtitle */}

                      <div className=" flex items-center gap-3 text-black max-sm:gap-2 " >
                        <img src={subtitleImg} alt="subtitle" className="h-auto w-auto" />

                        <span className=" font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] max-md:text-[14px] max-md:leading-[20px] max-sm:text-[13px] " >
                          {slide.subtitle}
                        </span>
                        <img src={subtitleImg} alt="subtitle" className="h-auto w-auto" />
                      </div>

                      {/* Heading */}

                      <h1 className=" my-4 font-['Clash_Display'] text-[72px] leading-[78px] font-semibold text-black max-xl:text-[60px] max-xl:leading-[68px] max-lg:text-[48px] max-lg:leading-[58px] max-md:text-[42px] max-md:leading-[50px] max-sm:my-3 max-sm:text-[32px] max-sm:leading-[40px] " >
                        {slide.title}
                      </h1>

                      {/* Description */}

                      <p className=" font-['Clash_Display'] text-[24px] font-medium leading-[32px] text-black max-lg:text-[20px] max-lg:leading-[30px] max-md:text-[18px] max-md:leading-[28px] max-sm:text-[16px] max-sm:leading-[26px] " >
                        {slide.description}
                      </p>

                      {/* Buttons */}

                      <div className=" mt-10 flex flex-wrap items-center gap-5 max-lg:mt-8 max-sm:mt-6 max-sm:flex-nowrap max-sm:gap-3 max-xs:w-full max-xs:gap-2 " >
                        <a href="#product-demo" className=" group flex shrink-0 items-center gap-[18px] whitespace-nowrap rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold text-white transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] max-lg:gap-[12px] max-lg:pl-[20px] max-lg:text-[18px] max-sm:text-[16px] max-xs:flex-1 max-xs:justify-between max-xs:gap-[5px] max-xs:pl-[10px] max-xs:text-[13px] max-xs:leading-[16px] max-[374px]:whitespace-normal max-[374px]:text-[12px] " >
                          Book Free Demo
                          <span className=" flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white max-lg:h-[44px] max-lg:w-[44px] max-sm:h-[38px] max-sm:w-[38px] max-xs:h-[28px] max-xs:w-[28px] " >
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="max-xs:h-[13px] max-xs:w-[13px]"> <path fillRule="evenodd" clipRule="evenodd" d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z" fill="#18B1F2"></path> </svg>
                          </span>
                        </a>

                        <a href="#" className=" group flex shrink-0 items-center gap-[18px] whitespace-nowrap rounded-[300px] bg-[transparent] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold text-[#026fd4] border-1 border-[#026fd4] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] hover:text-[#fff] max-lg:gap-[12px] max-lg:pl-[20px] max-lg:text-[18px] max-sm:text-[16px] max-xs:flex-1 max-xs:justify-between max-xs:gap-[5px] max-xs:pl-[10px] max-xs:text-[13px] max-xs:leading-[16px] max-[374px]:whitespace-normal max-[374px]:text-[12px]" >
                          Buy Now
                          <span className=" flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#026fd4] max-lg:h-[44px] max-lg:w-[44px] max-sm:h-[38px] max-sm:w-[38px] max-xs:h-[28px] max-xs:w-[28px] "><svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="max-xs:h-[13px] max-xs:w-[13px]"> <path fillRule="evenodd" clipRule="evenodd" d="M0.414488 15.7228C0.155444 15.4638 0.00653685 15.1158 0.000523729 14.7555C-0.00548942 14.3952 0.131884 14.052 0.382424 13.8014L11.3273 2.8566L3.07879 2.72087C2.718 2.71485 2.3696 2.56575 2.11023 2.30638C1.85086 2.04701 1.70177 1.69861 1.69574 1.33782C1.68972 0.97704 1.82727 0.633423 2.07813 0.382566C2.32898 0.13171 2.6726 -0.00583704 3.03339 0.000183722L14.5617 0.19257C14.7404 0.195326 14.918 0.233313 15.0843 0.304352C15.2506 0.375392 15.4023 0.478089 15.5308 0.606562C15.6592 0.735035 15.7619 0.88676 15.833 1.05305C15.904 1.21933 15.942 1.39691 15.9448 1.57561L16.1371 13.1039C16.1432 13.4647 16.0056 13.8083 15.7548 14.0592C15.5039 14.3101 15.1603 14.4476 14.7995 14.4416C14.4387 14.4356 14.0903 14.2865 13.8309 14.0271C13.5716 13.7677 13.4225 13.4193 13.4165 13.0585L13.2807 4.81005L2.33588 15.7549C2.08534 16.0054 1.74215 16.1428 1.38182 16.1368C1.02149 16.1308 0.673532 15.9819 0.414488 15.7228Z" fill="white"></path> </svg> </span>
                        </a>
                      </div>
                    </div>

                    {/* Right Image */}

                    <div className="  relative flex items-end justify-end w-[570px] max-xxl:w-[500px] max-xl:w-[420px] max-lg:w-[340px] max-md:w-full max-md:max-w-[480px] max-md:mx-auto max-md:justify-center max-sm:max-w-full " >
                      <img src={slide.image} alt="Marketplace" className=" h-full w-full object-contain object-bottom " />
                    </div>
                  </div>
                </div>
              ))}
            </Slider>

            {/* Navigation */}

            <div className=" absolute bottom-[60px] left-1/2 z-20 flex -translate-x-1/2 items-center rounded-full border border-white bg-white/10 shadow-[0px_4px_10px_0px_rgba(1,107,210,0.1)] backdrop-blur-sm max-lg:bottom-[30px] max-md:bottom-[15px] " >
              <button onClick={() => heroSliderRef.current?.slickPrev()} className=" px-5 py-[15px] max-sm:px-4 max-sm:py-[10px] " >
                <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg" > <path d="M7.13395 11.91L6.07295 12.97L0.29395 7.193C0.200796 7.10043 0.126867 6.99036 0.0764193 6.86911C0.0259713 6.74786 0 6.61783 0 6.4865C0 6.35517 0.0259713 6.22514 0.0764193 6.10389C0.126867 5.98264 0.200796 5.87257 0.29395 5.78L6.07295 0L7.13295 1.06L1.70895 6.485L7.13395 11.91Z" fill="black" ></path> </svg>
              </button>

              <div className=" flex gap-[3px] border-x border-white px-5 py-[15px] max-sm:px-4 max-sm:py-[10px] " >
                <span>{heroCurrent}</span>
                <span>/</span>
                <span>{heroSlides.length}</span>
              </div>
              <button onClick={() => heroSliderRef.current?.slickNext()} className=" px-5 py-[15px] max-sm:px-4 max-sm:py-[10px] " >
               <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M0.000815392 1.05997L1.06182 -2.86102e-05L6.84082 5.77697C6.93397 5.86954 7.0079 5.97961 7.05835 6.10086C7.10879 6.22212 7.13477 6.35214 7.13477 6.48347C7.13477 6.6148 7.10879 6.74483 7.05835 6.86608C7.0079 6.98733 6.93397 7.0974 6.84082 7.18997L1.06182 12.97L0.00181532 11.91L5.42582 6.48497L0.000815392 1.05997Z" fill="black"></path>
						</svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* trusted by leaders section start */}
      <section className="trusted-by_leaders relative m-0 overflow-hidden bg-white py-[100px] max-xl:py-[80px] max-lg:py-[70px] max-md:py-[60px]">
        <div className="brands_trusts-slider-div flex flex-col gap-[50px] max-lg:gap-[30px] max-md:gap-[20px]">
          <div className="slider_rt-to-lt flex w-max items-center gap-[45px] max-lg:gap-[30px]">
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={acwaPower}
                alt="ACWA Power"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={viking}
                alt="Viking"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={ucsf}
                alt="University of California San Francisco"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={acwaPower}
                alt="ACWA Power"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={viking}
                alt="Viking"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={ucsf}
                alt="University of California San Francisco"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={acwaPower}
                alt="ACWA Power"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={viking}
                alt="Viking"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={ucsf}
                alt="University of California San Francisco"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={acwaPower}
                alt="ACWA Power"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={viking}
                alt="Viking"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center max-lg:h-[45px] max-lg:w-[210px] max-md:h-[40px] max-md:w-[180px]">
              <img
                src={ucsf}
                alt="University of California San Francisco"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* End-to-End BuySell Solution section start */}
      <section className="relative bg-white px-[20px] pb-[50px] max-sm:px-[15px]">
        <div
          className="mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-cover bg-right-top bg-no-repeat px-5 py-[120px] max-xl:rounded-[30px] max-xl:py-[100px] max-lg:rounded-[20px] max-lg:py-[90px] max-md:py-[70px] max-sm:rounded-[15px] max-sm:px-[15px] max-sm:py-[50px]"
          style={{
            backgroundImage: `url(${olxBgImg})`,
          }}
        >
          <div className="mx-auto max-w-[1420px]">
            <div className="flex flex-col gap-10 max-lg:gap-[30px] max-sm:gap-[20px]">
              <div className="flex flex-wrap gap-5">
                <div className="flex w-[calc(100%-534px)] flex-col gap-5 max-xl:w-[calc(100%-450px)] max-lg:w-full">
                  <div className="flex items-center gap-5">
                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="h-5 w-5 object-contain"
                    />

                    <span className="text-center font-['DM_Sans',sans-serif] text-[16px] font-semibold uppercase leading-[21px] text-white">
                      End-to-End BuySell Solution
                    </span>

                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="h-5 w-5 object-contain"
                    />
                  </div>

                  <h2 className="m-0 font-['Clash_Display',sans-serif] text-[60px] font-medium leading-[74px] text-white max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px]">
                    OLX Clone Development:
                    <br />
                    From Idea to Launch –
                    <br />
                    Full Solution
                  </h2>
                </div>

                <div className="flex w-[514px] flex-col justify-center gap-5 max-xl:w-[430px] max-lg:w-full">
                  <p className="m-0 !font-['Clash_Display',sans-serif] text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px]">
                    Launch a feature-rich OLX-style marketplace with a fully
                    customized web &amp; mobile solution. Enable users to buy,
                    sell, and connect seamlessly with advanced listings,
                    real-time chat, &amp; a powerful admin dashboard.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-10 rounded-[20px] bg-[rgb(255_255_255_/_5%)] p-[30px] max-lg:gap-[30px] max-md:gap-5 max-md:p-5 max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                {[
                  {
                    icon: applicationIcon,
                    title: "Application & Website",
                    description:
                      "Modern, responsive and user-friendly platform for buyers and sellers.",
                  },
                  {
                    icon: chatIcon,
                    title: "Integrated Chat System",
                    description:
                      "Real-time messaging & negotiation between buyers and sellers.",
                  },
                  {
                    icon: buyIcon,
                    title: "Buy & Sell Listings",
                    description:
                      "Powerful listing system to post, manage & discover products easily.",
                  },
                  {
                    icon: managementIcon,
                    title: "Management Dashboard",
                    description:
                      "Advanced admin dashboard to manage users, listings, and transactions.",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`flex w-[calc(25%-30px)] flex-col gap-5 border-[rgb(255_255_255_/_14%)] pr-3 max-lg:w-[calc(50%-15px)] max-lg:border-r-0 max-lg:pr-0 max-md:w-[calc(50%-10px)] max-sm:w-full max-sm:gap-[15px] ${
                      index < 3 ? "border-r" : "pr-0"
                    } ${
                      /* below 1201 the only rule is under the first row */
                      index === 0 || index === 1
                        ? "max-lg:border-b max-lg:pb-[30px] max-md:pb-5"
                        : ""
                    } ${
                      /* single column (<768): rule under each item except the last */
                      index < 3 ? "max-sm:border-b max-sm:pb-5" : "max-sm:border-b-0 max-sm:pb-0"
                    }`}
                  >
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="h-[39px] w-[39px] object-contain"
                    />

                    <h6 className="m-0 !font-['Clash_Display',sans-serif] text-[24px] font-medium leading-[30px] text-white max-md:text-[21px] max-sm:text-[19px] max-sm:leading-[26px]">
                      {item.title}
                    </h6>

                    <p className="m-0 !font-['Clash_Display',sans-serif] text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End-to-End BuySell Solution section end */}

      {/* Did you know section start */}
      <section className="relative px-5 max-sm:px-[15px]">
        <div className="mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(177.63deg,#F2F8FF_1.94%,rgba(248,251,255,0)_97.97%)] px-5 py-[115px] max-xl:py-[100px] max-lg:py-[80px] max-md:py-[60px] max-sm:rounded-[25px] max-sm:px-[15px] max-sm:py-[50px]">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex items-start gap-[30px] max-md:flex-col max-md:gap-[30px] max-sm:gap-[20px]">
              <div className="flex w-[calc(100%-790px)] flex-col gap-5 max-xl:w-[calc(100%-600px)] max-lg:w-[calc(55%-15px)] max-md:w-full max-sm:gap-[15px]">
                <div className="flex items-center gap-5 max-md:gap-[10px]">
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />

                  <span className="text-center font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000]k">
                    did you know
                  </span>

                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                   className="block w-[22px] max-md:w-[18px]"
                  />
                </div>

                <h2 className="m-0 font-['Clash_Display',sans-serif] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px]">
                  Online classifieds markets worldwide will achieve{" "}
                  <span className="font-semibold text-[#21B5FF]">
                    $380 Billion
                  </span>{" "}
                  by 2031
                </h2>

                <p className="m-0 font-['Clash_Display',sans-serif] text-[20px] font-normal leading-[30px] text-black max-md:text-[18px] max-md:leading-[28px]">
                  The global online classifieds market is set to reach $380
                  billion by 2031, fueled by growing internet usage, mobile
                  adoption, and increasing demand for digital marketplaces. From
                  jobs and real estate to vehicles and consumer goods, online
                  classifieds platforms continue to transform how people buy,
                  sell, and connect worldwide.
                </p>

                <div className="mt-0 flex">
                  <a
                    href="#"
                    className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] max-lg:gap-[12px] max-lg:pl-[20px] max-lg:text-[18px] max-sm:text-[16px]"
                  >
                    Build Classifieds App
                    <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white max-lg:h-[44px] max-lg:w-[44px] max-sm:h-[38px] max-sm:w-[38px]">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {" "}
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                          fill="#18B1F2"
                        ></path>{" "}
                      </svg>
                    </span>
                  </a>
                </div>
              </div>

              <div className="w-[760px] max-xl:w-[600px] max-lg:w-[calc(45%-15px)] max-md:w-full max-md:max-w-[600px] max-md:mx-auto max-sm:max-w-full">
                <img
                  src={youKnowImg}
                  alt="growth_img"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats section */}
      {/* Stats section */}
      <section className="relative m-0 bg-transparent px-[20px] max-sm:px-[15px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="-mt-[115px] flex flex-wrap gap-[80px] rounded-[20px] bg-white p-[30px] shadow-[0px_4px_64px_rgba(33,181,255,0.1)] max-xl:-mt-[90px] max-xl:gap-[40px] max-lg:-mt-[70px] max-md:-mt-[50px] max-md:gap-[30px] max-sm:-mt-[35px] max-sm:gap-[20px] max-sm:rounded-[15px] max-sm:p-[20px]">
            {[
              {
                icon: userIcon1,
                number: 200,
                suffix: "M+",
                text: "Monthly Active Users",
              },
              {
                icon: userIcon2,
                number: 150,
                suffix: "+",
                text: "Countries Covered",
              },
              {
                icon: userIcon3,
                number: 100,
                suffix: "M+",
                text: "Monthly New Items Posted",
              },
              {
                icon: userIcon4,
                number: 100,
                suffix: "+",
                text: "Languages Available In",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="flex w-[calc(25%-60px)] items-center gap-[20px] max-xl:w-[calc(25%-30px)] max-lg:w-[calc(50%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-[calc(50%-10px)] max-sm:gap-[15px] max-xs:w-full"
              >
                <div className="h-[90px] w-[90px] shrink-0 max-lg:h-[70px] max-lg:w-[70px] max-md:h-[60px] max-md:w-[60px] max-sm:h-[50px] max-sm:w-[50px]">
                  <img
                    src={stat.icon}
                    alt={stat.text}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div
                  className={`relative w-[calc(100%-110px)] max-lg:w-[calc(100%-90px)] max-md:w-[calc(100%-75px)] max-sm:w-[calc(100%-65px)] ${
                    index < 3
                      ? "after:absolute after:right-[-40px] after:top-1/2 after:h-[64px] after:w-[1px] after:-translate-y-1/2 after:bg-[#E8E8E8] after:content-[''] max-xl:after:right-[-20px] max-md:after:right-[-15px] max-sm:after:right-[-10px] max-sm:after:h-[48px] max-xs:after:hidden"
                      : ""
                  } ${index === 1 ? "max-lg:after:hidden" : ""}`}
                >
                  <h4 className="mb-0 font-['Rajdhani'] text-[30px] font-semibold leading-[36px] text-black max-md:text-[26px] max-md:leading-[32px] max-sm:text-[22px] max-sm:leading-[28px]">
                    <Counter end={stat.number} />

                    {stat.suffix}
                  </h4>

                  <p className="mt-[4px] mb-0 font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-black max-sm:text-[14px] max-sm:leading-[20px]">
                    {stat.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 100+ Platforms Delivered start*/}
      <section className="px-[20px] max-sm:px-[15px]">
        <div className="mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(357.63deg,rgba(244,249,255,0.6)_1.94%,rgba(248,251,255,0)_97.97%)] px-[20px] py-[120px] max-xl:rounded-[30px] max-xl:py-[100px] max-lg:rounded-[20px] max-lg:py-[90px] max-md:py-[70px] max-sm:rounded-[15px] max-sm:px-[15px] max-sm:py-[50px]">
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="flex flex-row-reverse items-center gap-[80px] max-xl:gap-[40px] max-md:flex-col max-md:gap-[30px] max-sm:gap-[20px]">
              <div className="flex w-[calc(100%-730px)] flex-col gap-[20px] max-xl:w-[calc(100%-540px)] max-lg:w-[calc(55%-20px)] max-md:w-full max-sm:gap-[15px]">
                <div className="flex items-center gap-[20px] max-md:gap-[10px]">
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />

                  <span className="text-center font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000]">
                    100+ Platforms Delivered
                  </span>

                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />
                </div>

                <h2 className=" buysell_new-title m-0  font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#000] max-xl:text-[48px] max-xl:leading-[60px] max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] ">
                  We’ve Built{" "}
                  <span className="font-semibold text-[#21B5FF]">
                    100+ Classifieds
                  </span>{" "}
                  Platforms
                </h2>

                <p className="font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-black max-md:text-[18px] max-md:leading-[28px] max-sm:text-[16px] max-sm:leading-[24px]">
                  The powerful solution you need to build your OLX-like
                  marketplace will help accelerate both your growth and revenue
                  potential.
                </p>

                <div className="flex">
                  <a
                    href="#"
                    className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] max-lg:gap-[12px] max-lg:pl-[20px] max-lg:text-[18px] max-sm:text-[16px]"
                  >
                    Start App Clone
                    <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white max-lg:h-[44px] max-lg:w-[44px] max-sm:h-[38px] max-sm:w-[38px]">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {" "}
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                          fill="#18B1F2"
                        ></path>{" "}
                      </svg>
                    </span>
                  </a>
                </div>
              </div>

              <div className="w-[650px] max-xl:w-[500px] max-lg:w-[calc(45%-20px)] max-md:w-full max-md:max-w-[600px] max-md:mx-auto max-sm:max-w-full">
                <img
                  src={platformImg}
                  alt="growth_img"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Your Own Buy & Sell App  start */}
      <section className="px-[20px] py-0 max-sm:px-[15px]">
        <div className="mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-cover bg-right-top bg-no-repeat px-[20px] py-[120px] max-xl:rounded-[30px] max-xl:py-[100px] max-lg:rounded-[20px] max-lg:py-[90px] max-md:py-[70px] max-sm:rounded-[15px] max-sm:px-[15px] max-sm:py-[50px]"
          style={{ backgroundImage: `url(${olxBgImg})` }}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <div>
              <div className="flex items-center justify-between gap-[50px] max-xl:gap-[30px] max-md:flex-col max-md:gap-[30px] max-sm:gap-[20px]">
                <div className="flex flex-1 flex-col gap-5 max-md:w-full max-sm:gap-[15px]">
                  <div className="flex items-center gap-[20px] max-md:gap-[10px]">
                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="block w-[22px] max-md:w-[18px]"
                    />

                    <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#fff] max-md:text-[14px] max-md:leading-[20px]">
                      Start Your Own Buy & Sell App
                    </span>

                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="block w-[22px] max-md:w-[18px]"
                    />
                  </div>

                  <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-white max-xl:text-[50px] max-xl:leading-[62px] max-lg:text-[40px] max-lg:leading-[50px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                    Create Your Own OLX App Duplicate Using a{" "}
                    <span className="font-semibold text-[#21B5FF]">
                      Complete Technical
                    </span>{" "}
                    Solution
                  </h2>

                  <p className="!font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px] max-sm:text-[16px] max-sm:leading-[24px]">
                    An advanced development toolkit available for classifieds
                    platforms enables users to launch online marketplaces that
                    allow full management and growth control.
                  </p>
                </div>

                <div className="w-[650px] shrink-0 max-xl:w-[500px] max-lg:w-[420px] max-md:w-full max-md:max-w-[600px] max-md:mx-auto max-sm:max-w-full">
                  <img
                    src={dashboardImg}
                    alt="platform_img"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-[50px] flex flex-wrap gap-[40px] max-xl:mt-[40px] max-xl:gap-[30px] max-lg:mt-[30px] max-lg:gap-[20px] max-sm:mt-[20px] max-sm:gap-[15px]">
                {/* Technical Box 1 */}
                <div className="flex w-[calc(50%-20px)] flex-row gap-[20px] rounded-[20px] border-none bg-white p-[20px] shadow-none max-xl:w-[calc(50%-15px)] max-lg:w-full max-sm:gap-[15px] max-sm:rounded-[15px] max-sm:p-[15px]">
                  <div className="shrink-0">
                    <div className="flex h-[70px] w-[70px] items-center justify-center rounded-[16px] bg-[#E0EDFD] max-sm:h-[56px] max-sm:w-[56px] max-sm:rounded-[12px]">
                      <img
                        src={adminIcon1}
                        alt="application-website_icon"
                        className="h-[40px] w-[47px] object-contain"
                      />
                    </div>
                  </div>

                  <div className="w-[calc(100%-90px)] max-sm:w-[calc(100%-71px)]">
                    <h3 className="mb-[5px] flex items-center font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-[#016BD2]">
                      Classifieds App &amp; Website
                    </h3>

                    <p className="!font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-black">
                      Develop an online marketplace with your brand logo that
                      will allow users to create listings while connecting to
                      both buyers and sellers for secure transactions.
                    </p>
                  </div>
                </div>

                {/* Technical Box 2 */}
                <div className="flex w-[calc(50%-20px)] flex-row gap-[20px] rounded-[20px] border-none bg-white p-[20px] shadow-none max-xl:w-[calc(50%-15px)] max-lg:w-full max-sm:gap-[15px] max-sm:rounded-[15px] max-sm:p-[15px]">
                  <div className="shrink-0">
                    <div className="flex h-[70px] w-[70px] items-center justify-center rounded-[16px] bg-[#E0EDFD] max-sm:h-[56px] max-sm:w-[56px] max-sm:rounded-[12px]">
                      <img
                        src={adminIcon2}
                        alt="admin-dashboard_icon"
                        className="h-[40px] w-[47px] object-contain"
                      />
                    </div>
                  </div>

                  <div className="w-[calc(100%-90px)] max-sm:w-[calc(100%-71px)]">
                    <h3 className="mb-[5px] flex items-center font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-[#016BD2]">
                      Advanced Admin Dashboard
                    </h3>

                    <p className="!font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-black">
                      Through one unified interface, you gain access to robust
                      tools for user control as well as listing authorization
                      along with market analytics and profit monitoring.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Solution Package  start from here*/}
      <section className="relative bg-white px-[20px] py-[50px] pb-[70px] max-sm:px-[15px]" id="product-demo">
        <div className="mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(177.63deg,#F2F8FF_1.94%,rgba(248,251,255,0)_97.97%)] px-[20px] pt-[120px] max-xl:rounded-[30px] max-xl:pt-[100px] max-lg:rounded-[20px] max-lg:pt-[90px] max-md:pt-[70px] max-sm:rounded-[15px] max-sm:px-[15px] max-sm:pt-[50px]">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col gap-[40px] max-lg:gap-[30px] max-sm:gap-[20px]">
              {/* Title */}
              <div className="flex flex-col items-center gap-[20px] text-center max-sm:gap-[15px]">
                <div className="flex items-center gap-[20px] max-md:gap-[10px]">
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />

                  <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000] max-md:text-[14px] max-md:leading-[20px]">
                    Complete Solution Package
                  </span>

                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />
                </div>

                <h2 className=" buysell_new-title m-0  font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#000] max-xl:text-[48px] max-xl:leading-[60px] max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] ">
                  What Will You Get with&nbsp;This{" "}
                  <span className="font-semibold text-[#21B5FF]">
                    OLX Clone
                  </span>
                  ?
                </h2>

                <div className="max-w-[1000px]">
                  <p className="m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-black max-md:text-[18px] max-md:leading-[28px]">
                    The OLX Clone package provides full Flutter and Laravel
                    source code for Android, iOS and website, plus an admin
                    panel—so you can launch your classifieds marketplace
                    quickly.
                  </p>
                </div>
              </div>

              {/* Cards */}
              <div className="flex flex-wrap gap-[28px] max-lg:gap-[20px] max-sm:gap-[15px]">
                {[
                  {
                    image: customerApp1,
                    alt: "Customer App (Android)",
                    title: "Customer App (Android)",
                    description:
                      "Browse, post and manage ads on a native Android app.",
                  },
                  {
                    image: customerApp2,
                    alt: "Customer App (iOS)",
                    title: "Customer App (iOS)",
                    description:
                      "Browse, post and manage ads on a native iOS app.",
                  },
                  {
                    image: customerApp3,
                    alt: "Website",
                    title: "Website",
                    description:
                      "Classifieds website featuring user registration, search, and seller profiles.",
                  },
                  {
                    image: customerApp4,
                    alt: "Admin Panel",
                    title: "Admin Panel",
                    description:
                      "Laravel dashboard to manage listings, users, categories and settings.",
                  },
                ].map((card, index) => (
                  <div
                    key={index}
                    className="flex w-[calc(25%-21px)] flex-col items-center justify-between gap-[20px] rounded-[20px] bg-[rgb(16_49_89_/_6%)] justify-center px-[20px] py-[30px] text-center max-xl:w-[calc(33.33%-18.66px)] max-lg:w-[calc(50%-10px)] max-md:w-full max-sm:gap-[15px] max-sm:rounded-[15px] max-sm:p-[20px_15px]"
                  >
                    <div className="flex flex-col gap-[20px]">
                      <div>
                        <img
                          className="mx-auto max-w-full"
                          src={card.image}
                          alt={card.alt}
                        />
                      </div>

                      <div className="flex flex-col gap-[20px]">
                        <h5 className="m-0 font-['Golos_Text'] text-[20px] font-semibold leading-[24px] tracking-[0] text-black">
                          {card.title}
                        </h5>

                        <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-black">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    <div className="m-0">
                      <a
                        href="#"
                        className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] max-lg:gap-[12px] max-lg:pl-[20px] max-lg:text-[18px] max-sm:text-[16px]"
                      >
                        Explore Demo
                        <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white max-lg:h-[44px] max-lg:w-[44px] max-sm:h-[38px] max-sm:w-[38px]">
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 17 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            {" "}
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                              fill="#18B1F2"
                            ></path>{" "}
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powerful News Features Section Start */}

      <section className="powerfull_news-sec relative overflow-hidden bg-white px-[20px] pt-[50px] max-sm:px-[15px]">
        <div className="mx-auto max-w-[1520px]">
          <div className="flex flex-col gap-[40px] max-lg:gap-[30px] max-sm:gap-[20px]">
            {/* Title */}

            <div className="buysell_csp-title flex flex-col items-center gap-[20px] text-center max-sm:gap-[15px]">
              <div className="subtitle_dv-wicon flex items-center gap-[20px] max-md:gap-[10px]">
                <img
                  src={subtitleImg}
                  alt="subtitle"
                  className="block w-[22px] max-md:w-[18px]"
                />

                <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000] max-md:text-[14px] max-md:leading-[20px]">
                  Powerful News Features
                </span>

                <img
                  src={subtitleImg}
                  alt="subtitle"
                  className="block w-[22px] max-md:w-[18px]"
                />
              </div>

              <h2 className="buysell_new-title m-0 !font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px]">
                Instant, Feature-Rich AstroTalk
                <br />
                <span className="font-semibold text-[#21B5FF]">
                  Clone App Solution
                </span>
              </h2>

              <p className="m-0 max-w-[1000px] !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-black max-md:text-[18px] max-md:leading-[28px] max-sm:text-[16px] max-sm:leading-[24px]">
                Our comprehensive development solution includes everything
                needed to seamlessly connect astrologers with clients for
                consultations and predictions.
              </p>
            </div>

            {/* Feature Area */}

            <div className="every_feature-outer flex items-center gap-[30px] max-lg:flex-col max-lg:gap-[20px]">
              {/* Cards */}

              <div className="every_lt-col flex w-[calc(100%-371px)] flex-wrap gap-[30px] max-xl:gap-[20px] max-lg:w-full max-lg:snap-x max-lg:snap-mandatory max-lg:flex-nowrap max-lg:overflow-x-auto max-lg:scroll-smooth max-lg:pb-[15px] max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden !max-sm:gap-[15px]">
                {features.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`
                      
                      cursor-pointer
                      
                      flex 
                      w-[calc(25%-22.5px)]
                      flex-col
                      rounded-[20px]
                      px-[20px]
                      py-[30px]
                      transition-all
                      duration-300
                      
                      max-xl:w-[calc(33.333%-13.33px)]
                      max-lg:w-[320px]
                      max-lg:shrink-0
                      max-lg:snap-start
                      max-md:w-[280px]
                      max-sm:w-[260px]
                      max-sm:px-[15px]
                      max-sm:py-[15px]
                      
                      ${
                        activeFeature === index
                          ? "border border-[#016BD2] bg-[#016BD2]"
                          : "border border-[#E2F0FF] bg-white"
                      }

                      `}
                  >
                    <h5
                      className={`
                      
                      relative
                      m-0
                      mb-[20px]
                      pb-[15px]
                      
                      !font-['Golos_Text']
                      text-[20px]
                      font-semibold
                      leading-[24px]
                      
                      after:absolute
                      after:left-0
                      after:bottom-0
                      after:h-[2px]
                      after:w-[57px]
                      
                      ${
                        activeFeature === index
                          ? "text-white after:bg-white"
                          : "text-black after:bg-[#0C7BE8]"
                      }

                      `}
                    >
                      {item.title}
                    </h5>

                    <p
                      className={`
                      
                      m-0
                      
                      !font-['Clash_Display']
                      text-[16px]
                      leading-[24px]
                      
                      ${
                        activeFeature === index
                          ? "text-white"
                          : "text-[rgba(0,0,0,0.8)]"
                      }

                      `}
                    >
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Dynamic Image */}

              <div className="fetch_img-particularDiv relative w-[341px] shrink-0 max-lg:hidden">
                <div className="shape_abs-img pointer-events-none absolute right-[-86px] top-[-93px] z-0">
                  <img
                    src={shapeImg1}
                    alt="shape"
                    className="h-[276px] w-[274px] object-contain"
                  />
                </div>

                <div className="cate_img-select-new relative z-10">
                  <img
                    key={activeFeature}
                    src={features[activeFeature].image}
                    alt={features[activeFeature].title}
                    className="
                    h-auto
                    w-full
                    object-contain
                    transition-all
                    duration-500
                    "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powerful News Features Section End */}

      {/* Insight Hub section start from here */}
      <section className="relative bg-white px-[20px] py-[50px] pl-[20px] max-lg:px-[20px] max-sm:px-[15px] max-sm:py-[30px]">
        <div className="mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-cover bg-[right_top] bg-no-repeat py-[75px] pr-[14px] pl-[calc((100%-1440px)/2)] max-xxl:pl-[40px] max-xl:rounded-[30px] max-xl:py-[60px] max-xl:pr-[40px] max-lg:rounded-[20px] max-lg:px-[30px] max-lg:py-[50px] max-sm:rounded-[15px] max-sm:px-[15px] max-sm:py-[40px]">
          <div className="mx-auto max-w-full">
            <div className="flex flex-col gap-[40px] max-lg:gap-[30px] max-sm:gap-[20px]">
              {/* Top Section */}
              <div className="flex items-start gap-[30px] max-lg:flex-col max-lg:gap-[40px] max-sm:gap-[30px]">
                {/* Left Section */}
                <div className="flex w-[calc(50%-15px)] flex-col gap-[20px] max-lg:w-full max-sm:gap-[15px]">
                  {/* Subtitle */}
                  <div className="flex items-center gap-[20px] max-md:gap-[10px]">
                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="block w-[22px] max-md:w-[18px]"
                    />

                    <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#fff] max-md:text-[14px] max-md:leading-[20px]">
                      Insight Hub
                    </span>

                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="block w-[22px] max-md:w-[18px]"
                    />
                  </div>

                  {/* Heading */}
                  <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-white max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px]">
                    Empower Your Astrology Business with{" "}
                    <span className="font-semibold text-[#21B5FF]">
                      Smart Management
                    </span>
                  </h2>

                  {/* Feature List */}
                  <div className="mt-[5px]">
                    <ul className="m-0 grid list-none grid-cols-2 gap-x-[20px] gap-y-[12px] p-0 max-md:gap-y-[10px] max-xs:grid-cols-1">
                      {/* List Item 1 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Easy Dashboard Management
                        </span>
                      </li>

                      {/* List Item 2 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Seamless User Experience
                        </span>
                      </li>

                      {/* List Item 3 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Higher Engagement &amp; Interaction
                        </span>
                      </li>

                      {/* List Item 4 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Lightning-Fast Performance
                        </span>
                      </li>

                      {/* List Item 5 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Enhanced Customer Satisfaction
                        </span>
                      </li>

                      {/* List Item 6 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Intuitive &amp; User-Friendly Interface
                        </span>
                      </li>

                      {/* List Item 7 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Boosted User Retention
                        </span>
                      </li>

                      {/* List Item 8 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Secure Payments
                        </span>
                      </li>

                      {/* List Item 9 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Personalized AI Insights
                        </span>
                      </li>

                      {/* List Item 10 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src={blueListIcon}
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          Multi-Currency &amp; Languages
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Right Section */}
                <div className="relative flex w-[calc(50%-15px)] shrink-0 items-start max-lg:w-full max-lg:max-w-[640px] max-lg:mx-auto max-lg:pl-[80px] max-md:pl-[60px] max-sm:max-w-full max-sm:pl-0">
                  {/* Main Image */}
                  <div className="relative z-10 w-full">
                    <img
                      src={insightMainImg}
                      alt="insight-sec-main-img"
                      className="h-auto w-full object-contain"
                    />

                    {/* Girl Image */}
                    <div className="absolute bottom-[-36px] left-[-80px] z-20 h-[438px] w-[300px] max-xl:h-auto max-xl:w-[240px] max-lg:left-[-60px] max-lg:w-[200px] max-md:left-[-40px] max-md:w-[160px] max-sm:hidden">
                      <img
                        src={insightGirlImg}
                        alt="insight girl img"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Circle Shape */}
                  <div className="absolute top-[-25px] left-0 max-lg:hidden">
                    <img
                    src={insightCircle}
                      alt="insight circle shape"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boost Your Revenueicon  section start from here*/}
      <section className="px-5 max-sm:px-[15px]">
        <div className=" mx-auto max-w-[1820px] rounded-[40px] bg-gradient-to-b from-[#F2F8FF] to-transparent px-5 pt-[120px] pb-[70px] max-xl:rounded-[30px] max-xl:pt-[100px] max-lg:rounded-[20px] max-lg:pt-[90px] max-md:px-4 max-md:pt-[70px] max-md:pb-[50px] max-sm:rounded-[15px] max-sm:px-[15px] max-sm:pt-[50px] ">
          <div className="mx-auto max-w-[1420px]">
            <div className="flex flex-col gap-10 max-lg:gap-[30px] max-sm:gap-[20px]">
              {/* Section Title */}
              <div className="flex flex-col items-center gap-5 text-center max-sm:gap-[10px]">
                {/* Subtitle */}
                <div className="flex items-center justify-center gap-3 max-md:gap-[10px]">
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />
                  <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000] max-md:text-[14px] max-md:leading-[20px]">
                    Boost Your Revenue
                  </span>
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />
                </div>

                {/* Heading */}
                <h2 className="buysell_new-title m-0 !font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px] ">
                  How to Maximize Revenue from{" "}
                  <br className="max-md:hidden" />
                  <span className="text-[#21B5FF] font-semibold">
                    Your Classified App?
                  </span>
                </h2>
              </div>

              {/* Revenue Grid */}
              <div className=" grid grid-cols-2 gap-[30px] lg:grid-cols-6 max-lg:gap-[20px] max-sm:gap-[15px] max-xs:grid-cols-1 ">
                {/* Premium Ad Listings */}
                <div className=" flex flex-col rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:col-span-2 lg:row-span-2 max-sm:rounded-[20px] max-sm:p-[15px] ">
                  <img
                    src={boost1}
                    alt="Premium Ad Listings"
                    className=" block h-auto w-full rounded-[20px] max-lg:aspect-[16/10] max-lg:h-auto max-lg:object-cover "
                  />
                  <div className="flex flex-col gap-5 px-5 pt-[30px] pb-5 max-lg:gap-[15px] max-lg:px-0 max-lg:pt-[20px] max-lg:pb-0 max-sm:pt-[15px]">
                    <h3 className=" font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-lg:text-[22px] max-lg:leading-[28px] max-sm:text-[19px] max-sm:leading-[26px] ">
                      Premium Ad Listings
                    </h3>
                    <p className=" !font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      Generate more sales by allowing sellers to pay for
                      featured product placements, increasing visibility.
                    </p>
                  </div>
                </div>

                {/* Subscription-Based Services */}
                <div className=" flex flex-col gap-[30px] rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:flex-row lg:items-center lg:col-span-4 max-lg:gap-[20px] max-sm:rounded-[20px] max-sm:p-[15px] ">
                  <img
                    src={boost2}
                    alt="Subscription-Based Services"
                    className=" block h-auto w-full rounded-[20px] lg:w-[370px] lg:flex-shrink-0 max-lg:aspect-[16/10] max-lg:h-auto max-lg:object-cover "
                  />
                  <div className=" flex w-full flex-col gap-5 lg:w-[calc(100%-400px)] ">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-lg:text-[22px] max-lg:leading-[28px] max-sm:text-[19px] max-sm:leading-[26px] ">
                      Subscription-Based Services
                    </h3>

                    <p className="!font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      Membership levels with different offerings should include
                      priority listings and advanced seller tools.
                    </p>
                  </div>
                </div>

                {/* Targeted Ads & Promotions */}
                <div className=" flex flex-col rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:col-span-2 max-sm:rounded-[20px] max-sm:p-[15px] ">
                  <img
                    src={boost3}
                    alt="Targeted Ads and Promotions"
                    className=" block h-auto w-full rounded-[20px] max-lg:aspect-[16/10] max-lg:h-auto max-lg:object-cover "
                  />

                  <div className="flex flex-col gap-5 px-5 pt-[30px] pb-5 max-lg:gap-[15px] max-lg:px-0 max-lg:pt-[20px] max-lg:pb-0 max-sm:pt-[15px]">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-lg:text-[22px] max-lg:leading-[28px] max-sm:text-[19px] max-sm:leading-[26px] ">
                      Targeted Ads &amp; Promotions
                    </h3>
                    <p className="!font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      Sellers can run location-based ads with pricing based on
                      display time &amp; user engagement.
                    </p>
                  </div>
                </div>

                {/* Transaction Commissions */}
                <div className=" flex flex-col rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:col-span-2 max-sm:rounded-[20px] max-sm:p-[15px] ">
                  <img
                    src={boost4}
                    alt="Transaction Commissions"
                    className=" block h-auto w-full rounded-[20px] max-lg:aspect-[16/10] max-lg:h-auto max-lg:object-cover "
                  />
                  <div className="flex flex-col gap-5 px-5 pt-[30px] pb-5 max-lg:gap-[15px] max-lg:px-0 max-lg:pt-[20px] max-lg:pb-0 max-sm:pt-[15px]">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-lg:text-[22px] max-lg:leading-[28px] max-sm:text-[19px] max-sm:leading-[26px] ">
                      Transaction Commissions
                    </h3>

                    <p className="!font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      You receive a financial percentage of successful
                      transactions which happen on the platform.
                    </p>
                  </div>
                </div>

                {/* Loyalty & Referral Programs */}
                <div className=" flex flex-col gap-[30px] rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:flex-row lg:items-center lg:col-span-4 max-lg:gap-[20px] max-sm:rounded-[20px] max-sm:p-[15px] ">
                  <img
                    src={boost5}
                    alt="Loyalty and Referral Programs"
                    className=" block h-auto w-full rounded-[20px] lg:w-[350px] lg:flex-shrink-0 max-lg:aspect-[16/10] max-lg:h-auto max-lg:object-cover "
                  />

                  <div className=" flex w-full flex-col gap-5 lg:w-[calc(100%-380px)] ">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-lg:text-[22px] max-lg:leading-[28px] max-sm:text-[19px] max-sm:leading-[26px] ">
                      Loyalty &amp; Referral Programs
                    </h3>

                    <p className="!font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      Users will have greater retention when they receive
                      rewards alongside promotional discounts that make them
                      refer other active users to the platform.
                    </p>
                  </div>
                </div>

                {/* In-App Purchases */}
                <div className=" flex flex-col rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:col-span-2 max-sm:rounded-[20px] max-sm:p-[15px] ">
                  <img
                    src={boost6}
                    alt="In-App Purchases"
                    className=" block h-auto w-full rounded-[20px] max-lg:aspect-[16/10] max-lg:h-auto max-lg:object-cover "
                  />
                  <div className="flex flex-col gap-5 px-5 pt-[30px] pb-5 max-lg:gap-[15px] max-lg:px-0 max-lg:pt-[20px] max-lg:pb-0 max-sm:pt-[15px]">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-lg:text-[22px] max-lg:leading-[28px] max-sm:text-[19px] max-sm:leading-[26px] ">
                      In-App Purchases
                    </h3>
                    <p className="!font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      Premium services offered by the platform allow users to
                      boost their ads, gain extended visibility and claim
                      premium badges.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powered by Innovation section start from here*/}
      <section className="relative bg-white px-[30px] pb-[120px] pt-[50px] max-xl:pb-[100px] max-lg:pb-[90px] max-md:pb-[70px] max-sm:px-[15px] max-sm:pb-[50px]">
        <div className="mx-auto max-w-[1520px]">
          <div className="flex flex-wrap items-center gap-[60px] max-xl:gap-[40px] max-lg:gap-[30px] max-sm:gap-[20px]">
            <div className="flex w-[calc(50%-30px)] flex-col gap-5 max-xl:w-[calc(50%-20px)] max-lg:w-[calc(50%-20px)] max-md:w-full max-sm:gap-[15px]">
              <div className="flex items-center gap-3 max-md:gap-[10px]">
                <img
                  src={subtitleImg}
                  alt="subtitle Img"
                  className="block w-[22px] max-md:w-[18px]"
                />

                <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000] max-md:text-[14px] max-md:leading-[20px]">
                  Powered by Innovation
                </span>

                <img
                  src={subtitleImg}
                  alt="subtitle Img"
                  className="block w-[22px] max-md:w-[18px]"
                />
              </div>

              <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-lg:text-[40px] max-lg:leading-[50px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Tehnologies That Make{" "}
                <span className="text-[#21B5FF]">TD BuySell Powerful</span>
              </h2>

              <div>
                <p className="m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-[#717171] max-md:text-[18px] max-md:leading-[28px] max-sm:text-[16px] max-sm:leading-[24px]">
                  Built with modern technologies to deliver speed, security,
                  scalability, &amp; a seamless marketplace experience.
                </p>
              </div>

              <div className="m-0 flex">
                <a
                  href="#"
                  className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] max-lg:gap-[12px] max-lg:pl-[20px] max-lg:text-[18px] max-sm:text-[16px]"
                >
                  Explore Our Tech Stack
                  <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white max-lg:h-[44px] max-lg:w-[44px] max-sm:h-[38px] max-sm:w-[38px]">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 17 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {" "}
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                        fill="#18B1F2"
                      />{" "}
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            <div className="w-[calc(50%-30px)] max-xl:w-[calc(50%-20px)] max-lg:w-[calc(50%-20px)] max-md:w-full max-md:max-w-[600px] max-md:mx-auto max-sm:max-w-full">
              <img
                src={poweredByImg}
                alt="powered by img"
                className="w-full object-contain align-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* #1 Classifieds Solution section start from here*/}
      <section className="bg-white px-5 pb-[50px] max-sm:px-[15px]">
        <div className="relative mx-auto max-w-[1820px] rounded-[40px] bg-cover bg-center bg-no-repeat px-5 py-[120px] max-xl:rounded-[30px] max-xl:py-[100px] max-lg:rounded-[20px] max-lg:py-[90px] max-md:py-[70px] max-sm:rounded-[15px] max-sm:px-[15px] max-sm:py-[50px]" style={{ backgroundImage: `url(${classifiedSolutions})` }}>
          <div className="mx-auto">
            <div className="mx-auto flex max-w-[855px] flex-col gap-5 text-center max-sm:gap-[15px]">
              {/* Subtitle */}
              <div className="flex items-center justify-center gap-3 max-md:gap-[10px]">
                <img
                  src={subtitleImg}
                  alt="subtitle Img"
                  className="block w-[22px] max-md:w-[18px]"
                />

                <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#fff] max-md:text-[14px] max-md:leading-[20px]">
                  #1 Classifieds Solution
                </span>

                <img
                  src={subtitleImg}
                  alt="subtitle Img"
                  className="block w-[22px] max-md:w-[18px]"
                />
              </div>

              {/* Heading */}
              <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#fff] max-xl:text-[50px] max-xl:leading-[62px] max-lg:text-[40px] max-lg:leading-[50px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] ">
                Develop a Feature-Rich OLX Clone to Succeed in the{" "}
                <span className="text-[#21B5FF]">
                  Online Classifieds Market
                </span>
              </h2>

              {/* Button */}
              <div className="mt-[10px] flex justify-center">
                <a
                  href="#"
                  className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] max-lg:gap-[12px] max-lg:pl-[20px] max-lg:text-[18px] max-sm:text-[16px]"
                >
                  Your Demo
                  <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white max-lg:h-[44px] max-lg:w-[44px] max-sm:h-[38px] max-sm:w-[38px]">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 17 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {" "}
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                        fill="#18B1F2"
                      />{" "}
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From Setup to Success section start from here*/}
      <section className="relative bg-white px-5 display-block max-sm:px-[15px]">
        <div className=" mx-auto max-w-[1820px] rounded-[40px] bg-gradient-to-b from-[#F2F8FF] to-[rgba(248,251,255,0)] px-5 pt-[120px] pb-[70px] max-xl:rounded-[30px] max-xl:py-[100px_50px] max-lg:py-[90px_40px] max-lg:rounded-[20px] max-md:py-[70px_20px] max-sm:py-[50px_0px] max-sm:px-[15px] max-sm:rounded-[15px]">
          <div className=" mx-auto w-full max-w-[1440px] px-0">
            <div className="flex flex-wrap gap-[50px] max-xl:gap-[30px] max-lg:gap-[20px]">
              {/* Title Section */}
              <div className="flex w-full gap-[50px] max-xl:gap-[30px] max-lg:gap-[20px] flex-wrap max-sm:gap-[15px]">
                {/* Left Content */}
                <div className="flex w-[calc(50%-25px)] flex-col gap-5 max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:gap-[10px] max-sm:w-full">
                  {/* Subtitle */}
                  <div className="flex items-center gap-3 max-md:gap-[10px]">
                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="block w-[22px] max-md:w-[18px]"
                    />
                    <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000] max-md:text-[14px] max-md:leading-[20px]">
                      From Setup to Success
                    </span>
                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="block w-[22px] max-md:w-[18px]"
                    />
                  </div>

                  {/* Heading */}
                  <h2 className=" buysell_new-title m-0  font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#000] max-xl:text-[48px] max-xl:leading-[60px] max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] ">
                    Launch Your Marketplace in{" "}
                    <span className="text-[#21B5FF]">3 Easy Steps</span>
                  </h2>
                </div>

                {/* Right Description */}
                <div className="flex w-[calc(50%-25px)] max-xl:w-[calc(50%-15px)] items-center max-lg:w-[calc(50%-10px)] max-sm:w-full">
                  <p className=" m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-[#717171] max-md:text-[18px] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    Turn your app, web platform, and admin panel into a fully
                    functional live marketplace with fast deployment, expert
                    implementation, &amp; dedicated support every step of the
                    way.
                  </p>
                </div>
              </div>

              {/* Steps */}
              <div className="flex w-full flex-wrap gap-[190px] max-lg:gap-[20px] max-sm:gap-[15px]">
                {/* Step 01 */}
                <div className=" relative w-[calc(33.33%-126.66px)] rounded-[20px] border border-[#E2F0FF] bg-white px-5 py-[30px] max-lg:p-[20px] max-lg:w-[calc(33.33%-13.33px)] max-sm:p-[15px] max-sm:rounded-[15px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                  <span className=" inline-block rounded-[300px] bg-gradient-to-r from-[#016BD2] to-[#19B3F3] px-5 py-[9px] font-['Golos_Text'] text-base font-medium leading-[19px] capitalize text-white ">
                    Step : 01
                  </span>
                  <div className="mt-5 flex flex-col gap-3 max-md:mt-[15px]">
                    <h6 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-md:text-[18px] max-md:leading-[26px]">
                      Purchase Script
                    </h6>
                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-black ">
                      Buy eClassify on Envato Marketplace with secure payment
                      options.
                    </p>
                  </div>

                  {/* Arrow */}
                  <span className=" absolute right-[-165px] top-1/2 h-[86px] w-[134px] -translate-y-1/2 bg-[url('/tecno-new/images/step_center-img.svg')] bg-contain bg-center bg-no-repeat max-lg:hidden" />
                </div>
                {/* Step 02 */}
                <div className=" relative w-[calc(33.33%-126.66px)] rounded-[20px] border border-[#E2F0FF] bg-white px-5 py-[30px] max-lg:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-sm:p-[15px] max-sm:rounded-[15px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                  <span className=" inline-block rounded-[300px] bg-gradient-to-r from-[#016BD2] to-[#19B3F3] px-5 py-[9px] font-['Golos_Text'] text-base font-medium leading-[19px] capitalize text-white ">
                    Step : 02
                  </span>
                  <div className="mt-5 flex flex-col gap-3 max-md:mt-[15px]">
                    <h6 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-md:text-[18px] max-md:leading-[26px]">
                      Install &amp; Configure
                    </h6>
                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-black ">
                      Download, set up, &amp; configure your app, web, &amp;
                      admin panel with expert support.
                    </p>
                  </div>

                  {/* Arrow */}
                  <span className=" absolute right-[-165px] top-1/2 h-[86px] w-[134px] -translate-y-1/2 bg-[url('/tecno-new/images/step_center-img.svg')] bg-contain bg-center bg-no-repeat max-lg:hidden" />
                </div>
                {/* Step 03 */}
                <div className=" relative w-[calc(33.33%-126.66px)] rounded-[20px] border border-[#E2F0FF] bg-white px-5 py-[30px] max-lg:p-[20px] max-lg:w-[calc(33.33%-13.33px)] max-sm:p-[15px] max-sm:rounded-[15px] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
                  <span className=" inline-block rounded-[300px] bg-gradient-to-r from-[#016BD2] to-[#19B3F3] px-5 py-[9px] font-['Golos_Text'] text-base font-medium leading-[19px] capitalize text-white ">
                    Step : 03
                  </span>
                  <div className="mt-5 flex flex-col gap-3 max-md:mt-[15px]">
                    <h6 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-md:text-[18px] max-md:leading-[26px]">
                      Publish App
                    </h6>
                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-black ">
                      Customize with your branding &amp; launch to reach your
                      audience worldwide.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Management Core section start from here*/}
      <section className="management_core-sec relative overflow-hidden bg-white px-5 py-[50px] display-block max-sm:px-[15px]">
        <div className=" mx-auto w-full max-w-[1520px]">
          <div className="csp_inner-wrapper flex w-full flex-col gap-[50px] max-xl:gap-[30px] max-lg:gap-[20px]">
            {/* Tailwind: Section Heading */}
            <div className="buysell_csp-title mx-auto w-full max-w-[1420px]">
              <div className="subtitle_dv-wicon mb-[18px] flex items-center justify-center gap-3 max-md:gap-[10px] max-md:mb-[10px]">
                <img
                  src={subtitleImg}
                  alt="subtitle Img"
                  className="block w-[22px] max-md:w-[18px]"
                />
                <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000] max-md:text-[14px] max-md:leading-[20px]">
                  Management Core
                </span>
                <img
                  src={subtitleImg}
                  alt="subtitle Img"
                  className="block w-[22px] max-md:w-[18px]"
                />
              </div>
              <h2 className="buysell_new-title m-0 text-center font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[48px] max-xl:leading-[60px] max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Effortlessly Manage &amp; Optimize Your&nbsp;OLX Clone with an{" "}
                <span className="text-[#21B5FF]">
                  Advanced&nbsp;Admin Panel
                </span>
              </h2>
            </div>
            {/* Tailwind: Management Core Slider */}
            <div className="main-slider-efrr relative w-full">
              <Slider
                {...managementSliderSettings}
                className="effr_sld-nv "
              >
                {/* Card 01 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Push Notifications &amp; Alerts
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash10.png`}
                      alt="Push Notifications & Alerts"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>

                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Send real-time updates on messages, offers, and
                      transaction changes.
                    </p>
                  </div>
                </div>
                {/* Card 02 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Multi-Language &amp; Multi-Currency Support
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash11.png`}
                      alt="Multi-Language & Multi-Currency Support"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>

                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Expand globally with localized language and payment
                      options.
                    </p>
                  </div>
                </div>
                {/* Card 03 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Ad Promotion &amp; Featured Listings
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash12.png`}
                      alt="Ad Promotion & Featured Listings"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Allow sellers to boost visibility with paid promotions and
                      featured ad placements.
                    </p>
                  </div>
                </div>
                {/* Card 04 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Offer &amp; Discount Management
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash1.png`}
                      alt="Offer & Discount Management"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Drive Customer Engagement &amp; Loyalty with Exclusive
                      Deals, Personalized Discounts, &amp; Valuable Rewards.
                    </p>
                  </div>
                </div>
                {/* Card 05 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Security &amp; Compliance Controls
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash2.png`}
                      alt="Security & Compliance Controls"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Expand Your Business Globally with Localized Languages,
                      Currencies, &amp; Flexible Payment Options.
                    </p>
                  </div>
                </div>

                {/* Card 06 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Listings &amp; Seller Management
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash3.png`}
                      alt="Listings & Seller Management"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Build Trust with Consistent Listing Monitoring, Verified
                      Seller Credentials, &amp; High-Quality Advertisements.
                    </p>
                  </div>
                </div>

                {/* Card 07 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Comprehensive Dashboard
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash4.png`}
                      alt="Comprehensive Dashboard"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Manage everything from one unified interface without
                      switching screens.
                    </p>
                  </div>
                </div>

                {/* Card 08 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    User Management
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash5.png`}
                      alt="User Management"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Verify and monitor user accounts for smooth and secure
                      interactions.
                    </p>
                  </div>
                </div>
                {/* Card 09 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Real-Time Activity Monitoring
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash6.png`}
                      alt="Real-Time Activity Monitoring"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Track live chats, transactions, and listing updates to
                      maintain platform integrity.
                    </p>
                  </div>
                </div>
                {/* Card 10 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Revenue &amp; Earnings Management
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash7.png`}
                      alt="Revenue & Earnings Management"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Get a clear view of seller earnings, platform fees, and
                      transactions.
                    </p>
                  </div>
                </div>

                {/* Card 11 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Advanced Analytics &amp; Reporting
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash8.png`}
                      alt="Advanced Analytics & Reporting"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Gain insights into user behavior, listing performance, and
                      platform growth.
                    </p>
                  </div>
                </div>
                {/* Card 12 */}
                <div className="bg-[rgb(16_49_89_/_6%)] border-0 p-[30px_20px] !flex flex-col gap-5 rounded-[20px] max-md:gap-[15px] max-lg:p-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[15px]">
                  <h5 className="font-['Golos_Text'] not-italic font-semibold text-[20px] leading-[24px] text-black m-0 tracking-[0] max-sm:text-[18px] max-sm:leading-[26px]">
                    Custom Pricing &amp; Commission Setup
                  </h5>
                  <div className="w-full">
                    <img
                      src={`${import.meta.env.BASE_URL}images/new_dash9.png`}
                      alt="Custom Pricing & Commission Setup"
                      className="block aspect-[447/195] w-full rounded-[20px] object-cover max-[767px]:rounded-[14px]"
                    />
                  </div>
                  <div className="global_desc-col w-full">
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-black max-[1199px]:text-[15px] max-[1199px]:leading-[22px] max-[767px]:text-[15px] max-[767px]:leading-[22px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
                      Set platform commissions and allow sellers to adjust
                      pricing structures.
                    </p>
                  </div>
                </div>
              </Slider>

              {/* Tailwind: Slider Navigation */}
              <div className="slider-icn"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Ready section start from here*/}
      <section className="relative bg-white px-5 display-block max-sm:px-[15px]">
        <div className=" relative mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-[url('/tecno-new/images/content.png')] bg-cover bg-[right_top] bg-no-repeat px-5 py-[120px] max-xl:py-[100px] max-xl:rounded-[30px] max-lg:py-[90px] max-lg:rounded-[20px] max-md:py-[70px] max-sm:py-[50px] max-sm:px-[15px] max-sm:rounded-[15px]">
          <div className="mx-auto w-full max-w-[1440px] px-0">
            <div className="flex flex-col gap-10 max-xl:gap-[30px] max-lg:gap-[20px]">
              {/* Marketplace Title */}
              <div className="flex gap-[60px] max-xl:gap-[30px] max-lg:gap-[20px] flex-wrap max-md:gap-[15px]">
                {/* Left Column */}
                <div className="flex w-[calc(50%-30px)] flex-col gap-5 max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:gap-[10px] max-sm:w-full">
                  {/* Subtitle */}
                  <div className="flex items-center gap-3">
                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                      className="block w-[22px] max-md:w-[18px]"
                    />
                    <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#fff] max-md:text-[14px] max-md:leading-[20px]">
                      {" "}
                      Marketplace Ready{" "}
                    </span>
                    <img
                      src={subtitleImg}
                      alt="subtitle Img"
                       className="block w-[22px] max-md:w-[18px]"
                    />
                  </div>
                  {/* Heading */}
                  <h2 className=" buysell_new-title m-0  font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#fff] max-xl:text-[48px] max-xl:leading-[60px] max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] ">
                    Build Your Marketplace{" "}
                    <span className="text-[#21B5FF]">with Confidence</span>
                  </h2>
                </div>
                {/* Right Column */}
                <div className="w-[calc(50%-30px)] pl-[128px] max-xl:pl-[0] max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-sm:w-full">
                  <p className=" m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white opacity-80 max-md:text-[18px] max-md:leading-[26px]">
                    From planning and development to launch and ongoing support,
                    we help you create a powerful, scalable classified
                    marketplace platform.
                  </p>
                </div>
              </div>

              {/* Support Grid */}
              <div className=" grid grid-cols-2 overflow-hidden rounded-[20px] border border-[rgba(255,255,255,0.08)] max-sm:grid-cols-1 max-sm:rounded-[15px]">
                {/* Card 01 */}
                <div className=" flex flex-col gap-[30px] border-b border-r border-[rgba(255,255,255,0.08)] p-10 text-white max-xl:p-[30px] max-lg:gap-[20px]  max-lg:p-[20px] max-sm:p-[15px] max-sm:gap-[15px]">
                  <div className="flex items-center justify-between">
                    <span className=" font-['Clash_Display'] text-[32px] font-medium uppercase leading-[39px] text-white max-md:text-[24px] max-md:leading-[32px]">
                      01
                    </span>
                    <img
                      src={`${import.meta.env.BASE_URL}images/tech-support1.svg`}
                      alt="Technical Support"
                      className="h-auto w-auto align-top max-md:h-[40px] max-md:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                    />
                  </div>
                  <div className="flex flex-col gap-5 max-lg:gap-[15px]">
                    <h3 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 text-white max-sm:text-[18px] max-sm:leading-[26px]">
                      Technical Support
                    </h3>
                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-white opacity-80 ">
                      Get reliable assistance with installation, configuration,
                      troubleshooting, updates, and technical questions. Our
                      expert team helps resolve issues quickly so your
                      marketplace stays stable, secure, and fully operational.
                    </p>
                    <a
                      href="#"
                      className=" inline-block w-max font-['Golos_Text'] text-[20px] font-semibold leading-6 capitalize text-[#21B5FF] underline decoration-1 underline-offset-2 transition-all duration-300 hover:text-white max-md:text-[18px]"
                    >
                      {" "}
                      Contact Support{" "}
                    </a>
                  </div>
                </div>

                {/* Card 02 */}
                <div className=" flex flex-col gap-[30px] border-b border-[rgba(255,255,255,0.08)] p-10 text-white max-xl:p-[30px] max-lg:gap-[20px]  max-lg:p-[20px] max-sm:p-[15px] max-sm:gap-[15px]">
                  <div className="flex items-center justify-between">
                    <span className=" font-['Clash_Display'] text-[32px] font-medium uppercase leading-[39px] text-white max-md:text-[24px] max-md:leading-[32px]">
                      02
                    </span>
                    <img
                      src={`${import.meta.env.BASE_URL}images/tech-support2.svg`}
                      alt="Setup Guide"
                      className="h-auto w-auto align-top max-md:h-[40px] max-md:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                    />
                  </div>
                  <div className="flex flex-col gap-5 max-lg:gap-[15px]">
                    <h3 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 text-white max-sm:text-[18px] max-sm:leading-[26px]">
                      Setup &amp; Integration Guides
                    </h3>

                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-white opacity-80 ">
                      Explore detailed setup guides, tutorials, feature
                      instructions, &amp; API references designed to simplify
                      development and platform management. Find clear answers
                      &amp; complete essential tasks with confidence.
                    </p>
                    <a
                      href="#"
                      className=" inline-block w-max font-['Golos_Text'] text-[20px] font-semibold leading-6 capitalize text-[#21B5FF] underline decoration-1 underline-offset-2 transition-all duration-300 hover:text-white max-md:text-[18px]"
                    >
                      {" "}
                      View Documentation{" "}
                    </a>
                  </div>
                </div>
                {/* Card 03 */}
                <div className=" flex flex-col gap-[30px] border-r border-[rgba(255,255,255,0.08)] p-10 text-white max-xl:p-[30px] max-lg:gap-[20px]  max-lg:p-[20px] max-sm:p-[15px] max-sm:border-b max-sm:border-[rgba(255,255,255,0.08)] max-sm:gap-[15px]">
                  <div className="flex items-center justify-between">
                    <span className=" font-['Clash_Display'] text-[32px] font-medium uppercase leading-[39px] text-white max-md:text-[24px] max-md:leading-[32px] ">
                      03
                    </span>
                    <img
                      src={`${import.meta.env.BASE_URL}images/tech-support3.svg`}
                      alt="Installation"
                      className="h-auto w-auto align-top max-md:h-[40px] max-md:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                    />
                  </div>

                  <div className="flex flex-col gap-5 max-lg:gap-[15px]">
                    <h3 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 text-white max-sm:text-[18px] max-sm:leading-[26px]">
                      Installation Service
                    </h3>

                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-white opacity-80 ">
                      Let our experienced team install and configure your
                      website, mobile apps, admin panel, server, and database.
                      We handle the technical setup to prepare your marketplace
                      for a smooth and successful launch.
                    </p>
                    <a
                      href="#"
                      className=" inline-block w-max font-['Golos_Text'] text-[20px] font-semibold leading-6 capitalize text-[#21B5FF] underline decoration-1 underline-offset-2 transition-all duration-300 hover:text-white max-md:text-[18px]"
                    >
                      Request Installation
                    </a>
                  </div>
                </div>

                {/* Card 04 */}
                <div className=" flex flex-col gap-[30px] p-10 text-white max-xl:p-[30px] max-lg:gap-[20px]  max-lg:p-[20px] max-sm:p-[15px] max-sm:gap-[15px]">
                  <div className="flex items-center justify-between">
                    <span className=" font-['Clash_Display'] text-[32px] font-medium uppercase leading-[39px] text-white max-md:text-[24px] max-md:leading-[32px]">
                      04
                    </span>
                    <img
                      src={`${import.meta.env.BASE_URL}images/tech-support4.svg`}
                      alt="Custom Development"
                      className="h-auto w-auto align-top max-md:h-[40px] max-md:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                    />
                  </div>

                  <div className="flex flex-col gap-5 max-lg:gap-[15px]">
                    <h3 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 text-white max-sm:text-[18px] max-sm:leading-[26px]">
                      Custom Development
                    </h3>
                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-white opacity-80 ">
                      Extend your marketplace with custom features, third-party
                      integrations, specialized workflows, and business-specific
                      tools. Our developers tailor the platform around your
                      unique goals and operational requirements.
                    </p>
                    <a
                      href="#"
                      className=" inline-block w-max font-['Golos_Text'] text-[20px] font-semibold leading-6 capitalize text-[#21B5FF] underline decoration-1 underline-offset-2 transition-all duration-300 hover:text-white max-md:text-[18px]"
                    >
                      {" "}
                      Discuss Your Project{" "}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Pay your way, with confidence section start from here*/}
      <section className="relative bg-white px-5 py-[50px] display-block max-sm:px-[15px]">
        <div className="mx-auto max-w-[1820px] rounded-[40px] bg-gradient-to-b from-[#F2F8FF] to-[rgba(248,251,255,0)] px-5 pt-[120px] pb-10 max-xl:rounded-[30px] max-xl:pt-[100px] max-lg:pt-[90px] max-lg:rounded-[20px] max-md:py-[70px_20px] max-sm:py-[50px_0px] max-sm:px-[15px] max-sm:rounded-[15px]">
          <div className="mx-auto w-full max-w-[1420px]">
            <div className="flex flex-wrap items-center gap-[60px] max-xl:gap-[30px] max-lg:gap-[20px]">
              <div className="w-[572px] max-w-full max-lg:w-[calc(50%-10px)] max-sm:w-full">
                <img
                  src={poweredByImg}
                  alt="powered by img"
                  className="w-full object-contain align-top"
                />
              </div>
              <div className="flex w-[calc(100%-632px)] max-w-full flex-col gap-5 max-xl:w-[calc(100%-602px)] max-lg:w-[calc(50%-10px)] max-md:gap-[10px] max-sm:w-full">
                <div className="flex items-center gap-3 max-md:gap-[10px]">
                  <img src={`${import.meta.env.BASE_URL}images/subtitle-img.svg`} alt="subtitle Img" className="block w-[22px] max-md:w-[18px]"/>
                  <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#000] max-md:text-[14px] max-md:leading-[20px]">
                    Pay your way, with confidence
                  </span>
                  <img src={`${import.meta.env.BASE_URL}images/subtitle-img.svg`} alt="subtitle Img" className="block w-[22px] max-md:w-[18px]"/>
                </div>

                <h2 className=" buysell_new-title m-0  font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#000] max-xl:text-[48px] max-xl:leading-[60px] max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] ">
                  Secure Payments with 
                  <span className="text-[#21B5FF]"> 9+ Easy Options</span>
                </h2>

                <div>
                  <p className="m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-[#717171] max-md:text-[18px] max-md:leading-[26px] max-md:my-[5px] max-sm:text-[16px] max-sm:leading-[24px]">
                    Enjoy secure, hassle-free payments with support for Stripe,
                    PhonePe, Razorpay, Paystack, Flutterwave, bank transfer,
                    cheque, cash, and more—with additional payment methods
                    coming soon.
                  </p>
                </div>

                <div className="m-0 flex">
                  <a
                    href="#"
                    className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] max-lg:text-[18px] max-lg:leading-[26px] max-lg:gap-[10px] max-lg:pl-[20px] max-sm:text-[16px] max-sm:leading-[24px]" 
                  >
                    Explore Payment Options
                    <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white max-lg:h-[40px] max-lg:w-[40px] max-md:h-[35px] max-md:w-[35px] ">
                      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="max-md:w-[15px] max-md:h-[15px]">
                        {" "}
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                          fill="#18B1F2"
                        />{" "}
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Success section start from here*/}
      <section className="client_success-story-np buysell-client-sucess-story-sec relative bg-white px-5 display-block max-sm:px-[15px]">
        <div
          className="css_outer-dv mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-cover bg-right-top bg-no-repeat py-[120px] pl-[calc((100%-1420px)/2)] max-xl:py-[100px] max-xl:rounded-[30px]  max-lg:py-[90px] max-lg:rounded-[20px] max-md:py-[70px] max-sm:py-[50px] max-sm:px-[15px] max-sm:rounded-[15px]"
                  style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/content.png)` }}
        >
          <div className=" w-full max-w-full">
            <div className="css_inner-dv-col flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px]">
              {/* Tailwind: Left Content */}
              <div className="tech-left-section flex w-[506px] flex-col gap-5 max-lg:w-[calc(50%-10px)]  max-md:w-full max-md:gap-[10px]">
                {/* Tailwind: Section Subtitle */}
                <div className="subtitle_dv-wicon flex items-center gap-3 max-[767px]:gap-2 max-md:gap-[10px]">
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />
                  <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-[#fff] max-md:text-[14px] max-md:leading-[20px]">
                    {" "}
                    Client Success{" "}
                  </span>
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />
                </div>
                {/* Tailwind: Section Heading */}
                <h2 className="buysell_new-title m-0  font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#fff] max-xl:text-[48px] max-xl:leading-[60px] max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Success Stories from Our Clients
                </h2>
                {/* Tailwind: Description */}
                <div className="global_desc-col mt-[10px] max-xl:mt-[0px]">
                  <p className="m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-[rgba(255,255,255,0.8)] max-md:text-[18px] max-md:leading-[26px] max-md:mt-[5px] max-sm:text-[16px] max-sm:leading-[24px]">
                    They’ve unlocked new opportunities and gained a competitive
                    advantage with our news app development services.
                  </p>
                </div>
              </div>
              {/* Tailwind: Success Slider */}
              <div className="success_slider-main w-[calc(100%-546px)] max-xl:w-[calc(100%-536px)] max-lg:w-[calc(50%-10px)]  max-md:w-full">
                <Slider
                  {...successSliderSettings}
                  className="success_np-slider "
                >
                  {/* Tailwind: Success Card 01 */}
                  <div className="succ_st-main  flex h-full flex-col justify-start gap-0 border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.05)] p-[30px_20px]  rounded-[20px] max-sm:p-[15px] max-sm:rounded-[15px]">
                    {/* Tailwind: Client Details */}
                    <div className="det_ad-suc flex items-center justify-between">
                      <div className="left-client-name flex items-center gap-3">
                        <div className="ad_img-suc w-10 min-w-10">
                          <img
                            src={`${import.meta.env.BASE_URL}images/images-4.jpg`}
                            alt="client-img"
                            className="block h-10 w-10 rounded-full object-cover"
                          />
                        </div>
                        <div className="ad_cnt-suc w-full">
                          <h5 className="m-0 !font-['Clash_Display'] text-[20px] font-medium leading-[30px] text-white max-[480px]:text-[17px] max-[480px]:leading-[25px]">
                            Meera N.
                          </h5>
                        </div>
                      </div>
                      {/* Tailwind: Google Icon */}
                      <div className="google-icon">
                        <img
                          src={`${import.meta.env.BASE_URL}images/google.svg`}
                          alt="Google"
                          className="block h-auto w-auto"
                        />
                      </div>
                    </div>
                    {/* Tailwind: Rating */}
                    <div className="rating-icon my-[14px] mb-[25px] flex items-center gap-[10px] max-md:mt-[14px] max-md:mb-[20px]">
                      <ul className="star-list-icon m-0 flex list-none gap-[1px] p-0">
                        <li>
                          {" "}
                          <img
                            src={`${import.meta.env.BASE_URL}images/star.svg`}
                            alt="star"
                            className="block"
                          />
                        </li>
                        <li>
                          {" "}
                          <img
                            src={`${import.meta.env.BASE_URL}images/star.svg`}
                            alt="star"
                            className="block"
                          />
                        </li>
                        <li>
                          {" "}
                          <img
                            src={`${import.meta.env.BASE_URL}images/star.svg`}
                            alt="star"
                            className="block"
                          />
                        </li>
                        <li>
                          {" "}
                          <img
                            src={`${import.meta.env.BASE_URL}images/star.svg`}
                            alt="star"
                            className="block"
                          />
                        </li>
                        <li>
                          {" "}
                          <img
                            src={`${import.meta.env.BASE_URL}images/star.svg`}
                            alt="star"
                            className="block"
                          />
                        </li>
                      </ul>
                      <div className="blue-tick">
                        <img
                          src={`${import.meta.env.BASE_URL}images/blue-tick.png`}
                          alt="Verified"
                          className="block"
                        />
                      </div>
                    </div>
                    {/* Tailwind: Review Content */}
                    <div className="img_cnt-suc">
                      <div className="global_desc-col">
                        <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-[rgba(255,255,255,0.8)] max-[480px]:text-[14px] max-[480px]:leading-[22px]">
                         The tailored options within the solution matched my requirements exactly. Using
										the platform turns out to be simple because I find it natural to list products
										and maintain their management. The team has always delivered top-tier assistance
										since the project’s commencement.
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Tailwind: Success Card 02 */}
                  <div className="succ_st-main  flex h-full flex-col justify-start gap-0 border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.05)] p-[30px_20px] rounded-[20px] max-sm:p-[15px] max-sm:rounded-[15px]">
                    <div className="det_ad-suc flex items-center justify-between">
                      <div className="left-client-name flex items-center gap-3">
                        <div className="ad_img-suc w-10 min-w-10">
                          <img
                            src={`${import.meta.env.BASE_URL}images/images-4.jpg`}
                            alt="client-img"
                            className="block h-10 w-10 rounded-full object-cover"
                          />
                        </div>
                        <div className="ad_cnt-suc w-full">
                          <h5 className="m-0 !font-['Clash_Display'] text-[20px] font-medium leading-[30px] text-white max-[480px]:text-[17px]">
                            Meera N.
                          </h5>
                        </div>
                      </div>
                      <div className="google-icon">
                        <img
                          src={`${import.meta.env.BASE_URL}images/google.svg`}
                          alt="Google"
                          className="block h-auto w-auto"
                        />
                      </div>
                    </div>
                    <div className="rating-icon my-[14px] mb-[25px] flex items-center gap-[10px]">
                      <ul className="star-list-icon m-0 flex list-none gap-[1px] p-0">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <li key={star}>
                            <img
                              src={`${import.meta.env.BASE_URL}images/star.svg`}
                              alt="star"
                              className="block"
                            />
                          </li>
                        ))}
                      </ul>
                      <div className="blue-tick">
                        <img
                          src={`${import.meta.env.BASE_URL}images/blue-tick.png`}
                          alt="Verified"
                          className="block"
                        />
                      </div>
                    </div>
                    <div className="img_cnt-suc">
                      <div className="global_desc-col">
                        <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-[rgba(255,255,255,0.8)] max-[480px]:text-[14px] max-[480px]:leading-[22px]">
                          The platform that Techno Deviser developed along with
                          us included geo-location capabilities, together with
                          payment processing features and a strong admin control
                          dashboard. Their support was excellent!
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Tailwind: Success Card 03 */}
                  <div className="succ_st-main  flex h-full flex-col justify-start gap-0 border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.05)] p-[30px_20px]  rounded-[20px] max-sm:p-[15px] max-sm:rounded-[15px]">
                    <div className="det_ad-suc flex items-center justify-between">
                      <div className="left-client-name flex items-center gap-3">
                        <div className="ad_img-suc w-10 min-w-10">
                          <img
                            src={`${import.meta.env.BASE_URL}images/images-4.jpg`}
                            alt="client-img"
                            className="block h-10 w-10 rounded-full object-cover"
                          />
                        </div>
                        <div className="ad_cnt-suc w-full">
                          <h5 className="m-0 !font-['Clash_Display'] text-[20px] font-medium leading-[30px] text-white">
                            Meera N.
                          </h5>
                        </div>
                      </div>
                      <div className="google-icon">
                        <img
                          src={`${import.meta.env.BASE_URL}images/google.svg`}
                          alt="Google"
                          className="block h-auto w-auto"
                        />
                      </div>
                    </div>
                    <div className="rating-icon my-[14px] mb-[25px] flex items-center gap-[10px]">
                      <ul className="star-list-icon m-0 flex list-none gap-[1px] p-0">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <li key={star}>
                            <img
                              src={`${import.meta.env.BASE_URL}images/star.svg`}
                              alt="star"
                              className="block"
                            />
                          </li>
                        ))}
                      </ul>
                      <div className="blue-tick">
                        <img
                          src={`${import.meta.env.BASE_URL}images/blue-tick.png`}
                          alt="Verified"
                          className="block"
                        />
                      </div>
                    </div>
                    <div className="img_cnt-suc">
                      <div className="global_desc-col">
                        <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-[rgba(255,255,255,0.8)] max-[480px]:text-[14px] max-[480px]:leading-[22px]">
                          The platform that Techno Deviser developed along with
                          us included geo-location capabilities, together with
                          payment processing features and a strong admin control
                          dashboard. Their support was excellent!
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Tailwind: Success Card 04 */}
                  <div className="succ_st-main  flex h-full flex-col justify-start gap-0 border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.05)] p-[30px_20px]  rounded-[20px] max-sm:p-[15px] max-sm:rounded-[15px]">
                    <div className="det_ad-suc flex items-center justify-between">
                      <div className="left-client-name flex items-center gap-3">
                        <div className="ad_img-suc w-10 min-w-10">
                          <img
                            src={`${import.meta.env.BASE_URL}images/images-4.jpg`}
                            alt="client-img"
                            className="block h-10 w-10 rounded-full object-cover"
                          />
                        </div>
                        <div className="ad_cnt-suc w-full">
                          <h5 className="m-0 !font-['Clash_Display'] text-[20px] font-medium leading-[30px] text-white">
                            Meera N.
                          </h5>
                        </div>
                      </div>

                      <div className="google-icon">
                        <img
                          src={`${import.meta.env.BASE_URL}images/google.svg`}
                          alt="Google"
                          className="block h-auto w-auto"
                        />
                      </div>
                    </div>
                    <div className="rating-icon my-[14px] mb-[25px] flex items-center gap-[10px]">
                      <ul className="star-list-icon m-0 flex list-none gap-[1px] p-0">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <li key={star}>
                            <img
                              src={`${import.meta.env.BASE_URL}images/star.svg`}
                              alt="star"
                              className="block"
                            />
                          </li>
                        ))}
                      </ul>
                      <div className="blue-tick">
                        <img
                          src={`${import.meta.env.BASE_URL}images/blue-tick.png`}
                          alt="Verified"
                          className="block"
                        />
                      </div>
                    </div>
                    <div className="img_cnt-suc">
                      <div className="global_desc-col">
                        <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-6 text-[rgba(255,255,255,0.8)] max-[480px]:text-[14px] max-[480px]:leading-[22px]">
                          The platform that Techno Deviser developed along with
                          us included geo-location capabilities, together with
                          payment processing features and a strong admin control
                          dashboard. Their support was excellent!
                        </p>
                      </div>
                    </div>
                  </div>
                </Slider>
                {/* Tailwind: Slider Navigation */}
                <div className="slider-nav"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Help & guidance section start from here*/}
      <section className="news_buy-faq-sec relative bg-white px-5 py-[50px] display-block max-sm:px-[15px]">
        <div className="news_faq-outer-dv mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(177.63deg,#F2F8FF_1.94%,rgba(248,251,255,0)_97.97%)] px-5 pb-[30px] pt-[120px] max-xl:pt-[100px] max-xl:rounded-[30px] max-lg:pt-[90px] max-lg:rounded-[20px] max-md:pt-[70px] max-sm:pt-[50px] max-sm:px-[15px] max-sm:rounded-[15px] max-sm:pb-[0px]">
          <div className=" mx-auto w-full max-sm:max-w-full">
            <div className="news_faq-inner-dv mx-auto flex w-full max-w-[1180px] flex-col gap-10 max-xl:gap-[30px] max-sm:gap-[20px]">
              {/* Tailwind: FAQ Heading */}
              <div className="buysell_csp-title w-full">
                <div className="subtitle_dv-wicon mb-[18px] flex items-center justify-center gap-3 max-[767px]:mb-3 max-[767px]:gap-2 max-md:mb-[10px] max-md:gap-[10px]">
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />
                  <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black max-md:text-[14px] max-md:leading-[20px]">
                    {" "}
                    Help Guidance{" "}
                  </span>
                  <img
                    src={subtitleImg}
                    alt="subtitle Img"
                    className="block w-[22px] max-md:w-[18px]"
                  />
                </div>
                <h2 className="buysell_new-title m-0 text-center font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[48px] max-xl:leading-[60px] max-lg:text-[40px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Frequently Asked Questions
                </h2>
              </div>
              {/* Tailwind: FAQ Accordion */}
              <div className="accordion_faq-news flex flex-col gap-6 max-md:gap-[20px] max-sm:gap-[15px]">
                {faqData.map((faq, index) => (
                  <div
                    key={index}
                    className="accordion-item border-0 border-b border-[#016BD2]/[0.15] last:border-0"
                  >
                    {/* Question */}
                    <div
                      onClick={() =>
                        setActiveFaq(activeFaq === index ? -1 : index)
                      }
                      className="accordion-item-header flex cursor-pointer items-center justify-between gap-5 pb-6 max-md:pb-[20px] max-sm:pb-[15px]"
                    >
                      <h5 className="m-0 w-[calc(100%-60px)] font-['Clash_Display'] text-[20px] font-medium leading-[25px] text-[#151515] max-md:text-[18px]">
                        {faq.question}
                      </h5>

                      <span
                        className={`block h-[10px] w-[18px] shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-300 ${
                          activeFaq === index ? "rotate-180" : ""
                        }`}
                        style={{
                          backgroundImage: "url('/tecno-new/images/faq_down-arrow.svg')"
                        }}
                      />
                    </div>

                    {/* Answer */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        activeFaq === index
                          ? "max-h-[300px] opacity-100 pb-6 max-md:pb-[20px] max-sm:pb-[15px]"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="m-0 !font-['Clash_Display'] text-[16px] leading-6 text-[#717171]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default BuySell;
