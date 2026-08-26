import { useEffect, useRef, useState } from "react";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import acwaPower from "../assets/images/01-acwa-power-copy@3x.webp";
import viking from "../assets/images/01-viking-copy@3x.webp";
import ucsf from "../assets/images/01-university-of-california-san-francisco-logo-copy@3x.webp";

// Counter Component
const Counter = ({ end, duration = 1800 }) => {
  const [count, setCount] = useState(0);

  const counterRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    let animationFrame;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const startTime = performance.now();

          const animate = (currentTime) => {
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
  const [activeAccordion, setActiveAccordion] = useState(0);

  const features = [
    {
      title: "Effortless Listing & Selling",
      description:
        "Users must handle easy posting and advertisement management through flexible listing solutions.",
      image: "src/assets/images/click-change-img1.png",
    },

    {
      title: "Live Chat & Call Support",
      description:
        "Platform users need to have immediate communication tools for buyers to interact with sellers.",
      image: "src/assets/images/click-change-img2.png",
    },

    {
      title: "Smart Search & Filters",
      description:
        "The system produces search results by implementing sophisticated search functionality along with category tools.",
      image: "src/assets/images/click-change-img3.png",
    },

    {
      title: "Instant Buy & Sell Requests",
      description:
        "Users can instantly start connecting by using quick inquiry options through a single touch.",
      image: "src/assets/images/click-change-img4.png",
    },

    {
      title: "Advanced Data Security",
      description:
        "The system maintains safe merchandise transactions through encryption methods combined with fraud detection.",
      image: "src/assets/images/click-change-img5.png",
    },

    {
      title: "Verified Reviews & Ratings",
      description:
        "Users can base their decisions on authentic feedback from the platform.",
      image: "src/assets/images/click-change-img6.png",
    },

    {
      title: "Timely Notifications & Alerts",
      description:
        "Users need to receive automatic alerts about new listings alongside their messages and current offers.",
      image: "src/assets/images/click-change-img7.png",
    },

    {
      title: "Flexible Subscription Plans",
      description:
        "The platform provides high-profile ads together with special commercial privileges for sellers.",
      image: "src/assets/images/click-change-img8.png",
    },

    {
      title: "Personalized Recommendations",
      description:
        "Recommend specific items that align with what users previously bought.",
      image: "src/assets/images/click-change-img9.png",
    },

    {
      title: "Insightful Blogs & Articles",
      description:
        "The platform provides market knowledge together with buying and selling recommendations.",
      image: "src/assets/images/click-change-img10.png",
    },

    {
      title: "Customizable UI & Dark Mode",
      description:
        "Enhance user experience with theme customization and dark mode support.",
      image: "src/assets/images/click-change-img11.png",
    },

    {
      title: "Multi-Language & Currency Support",
      description:
        "Allow users to browse in their selected language and transact in multiple currencies.",
      image: "src/assets/images/click-change-img12.png",
    },
  ];

  return (
    <>
      <Header />
      {/* Hero section start */}
      <section className="mx-auto max-w-[1860px] px-5 ">
        <div className="overflow-hidden rounded-[40px] bg-[linear-gradient(256.38deg,#D4E8FF_0.39%,#F8FBFF_99.61%)] px-5 pt-[120px]">
          <div className="relative mx-auto max-w-[1420px] overflow-hidden">
            {/* Slide 1 */}
            <div className="relative flex w-full flex-col gap-[60px] opacity-100 md:flex-row">
              {/* Left Content */}
              <div className="w-full pb-[120px] md:w-[669px]">
                {/* Subtitle */}
                <div className="flex items-center gap-3 text-black">
                  <img src="src/assets/images/subtitle-img.svg" alt="subtitle" className="h-auto w-auto" />
                  <span className="text-center font-['DM_Sans',sans-serif] text-[16px] font-semibold uppercase leading-[21px] text-black">
                    CUSTOM MARKETPLACE SOLUTION
                  </span>
                  <img src="src/assets/images/subtitle-img.svg" alt="subtitle" className="h-auto w-auto" />
                </div>
                {/* Heading */}
                <h1 className="my-4 font-['Clash_Display'] text-[72px] leading-[78px] font-semibold not-italic text-black">
                  Launch Your <span className="text-[#18B1F2] font-semibold">OLX-Like</span>{" "}
                  Marketplace in 2026!
                </h1>
                {/* Description */}
                <div>
                  <p className="font-['Clash_Display'] text-[18px] font-medium leading-[28px] text-black md:text-[24px] md:leading-[32px]">
                    Build a fully customized buy &amp; sell classified platform
                    with our pre-built OLX clone—ready in less than 30 days!
                  </p>
                </div>
                {/* Buttons */}
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a href="#" className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)]" >
                    Book Free Demo
                    <span className=" h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white flex">
                      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" > {" "} <path fillRule="evenodd" clipRule="evenodd" d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z" fill="#18B1F2" />{" "} </svg>
                    </span>
                  </a>
                  <a href="#" className="group flex items-center gap-[18px] rounded-[300px] bg-[transparent] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[#026fd4] hover:text-[#fff] focus:text-[] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)] border border-[#026FD4]" >
                    Buy Now
                    <span className="h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#026dd3] flex">
                      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" > {" "} <path fillRule="evenodd" clipRule="evenodd" d="M0.414488 15.7228C0.155444 15.4638 0.00653685 15.1158 0.000523729 14.7555C-0.00548942 14.3952 0.131884 14.052 0.382424 13.8014L11.3273 2.8566L3.07879 2.72087C2.718 2.71485 2.3696 2.56575 2.11023 2.30638C1.85086 2.04701 1.70177 1.69861 1.69574 1.33782C1.68972 0.97704 1.82727 0.633423 2.07813 0.382566C2.32898 0.13171 2.6726 -0.00583704 3.03339 0.000183722L14.5617 0.19257C14.7404 0.195326 14.918 0.233313 15.0843 0.304352C15.2506 0.375392 15.4023 0.478089 15.5308 0.606562C15.6592 0.735035 15.7619 0.88676 15.833 1.05305C15.904 1.21933 15.942 1.39691 15.9448 1.57561L16.1371 13.1039C16.1432 13.4647 16.0056 13.8083 15.7548 14.0592C15.5039 14.3101 15.1603 14.4476 14.7995 14.4416C14.4387 14.4356 14.0903 14.2865 13.8309 14.0271C13.5716 13.7677 13.4225 13.4193 13.4165 13.0585L13.2807 4.81005L2.33588 15.7549C2.08534 16.0054 1.74215 16.1428 1.38182 16.1368C1.02149 16.1308 0.673532 15.9819 0.414488 15.7228Z" fill="white" />{" "} </svg>
                    </span>
                  </a>
                </div>
              </div>
              {/* Right Image */}
              <div className="relative mt-auto w-full md:absolute md:bottom-0 md:right-0 md:top-0 md:w-[55%]">
                <img src="src/assets/images/banner-img.png" alt="OLX Marketplace" className="h-full w-full object-contain object-bottom" />
              </div>
            </div>
            {/* Navigation */}
            <div className="absolute bottom-[60px] left-1/2 z-20 flex -translate-x-1/2 items-center rounded-full border border-white bg-white/10 shadow-[0px_4px_10px_0px_rgba(1,107,210,0.1)] backdrop-blur-sm">
              {/* Previous */}
              <button type="button" aria-label="Previous slide" className="flex border-0 bg-transparent px-5 py-[15px]" >
                <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg" > {" "} <path d="M7.13395 11.91L6.07295 12.97L0.29395 7.193C0.200796 7.10043 0.126867 6.99036 0.0764193 6.86911C0.0259713 6.74786 0 6.61783 0 6.4865C0 6.35517 0.0259713 6.22514 0.0764193 6.10389C0.126867 5.98264 0.200796 5.87257 0.29395 5.78L6.07295 0L7.13295 1.06L1.70895 6.485L7.13395 11.91Z" fill="black" />{" "} </svg>
              </button>
              {/* Counter */}
              <div className="flex gap-[3px] border-x border-white px-5 py-[15px]">
                <span className="font-['Clash_Display'] text-[16px] font-medium leading-5 text-black"> 1 </span>
                <span className="font-['Clash_Display'] text-[16px] font-medium leading-5 text-black"> / </span>
                <span className="font-['Clash_Display'] text-[16px] font-medium leading-5 text-black"> 3 </span>
              </div>
              {/* Next */}
              <button type="button" aria-label="Next slide" className="flex border-0 bg-transparent px-5 py-[15px]" >
                <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg" > {" "} <path d="M0.000815392 1.05997L1.06182 -2.86102e-05L6.84082 5.77697C6.93397 5.86954 7.0079 5.97961 7.05835 6.10086C7.10879 6.22212 7.13477 6.35214 7.13477 6.48347C7.13477 6.6148 7.10879 6.74483 7.05835 6.86608C7.0079 6.98733 6.93397 7.0974 6.84082 7.18997L1.06182 12.97L0.00181532 11.91L5.42582 6.48497L0.000815392 1.05997Z" fill="black" />{" "} </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* trusted by leaders section start */}
      <section className="trusted-by_leaders relative m-0 overflow-hidden bg-white py-[100px]">
        <div className="brands_trusts-slider-div flex flex-col gap-[50px]">
          <div className="slider_rt-to-lt flex w-max items-center gap-[45px]">
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={acwaPower}
                alt="ACWA Power"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={viking}
                alt="Viking"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={ucsf}
                alt="University of California San Francisco"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={acwaPower}
                alt="ACWA Power"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={viking}
                alt="Viking"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={ucsf}
                alt="University of California San Francisco"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={acwaPower}
                alt="ACWA Power"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={viking}
                alt="Viking"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={ucsf}
                alt="University of California San Francisco"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={acwaPower}
                alt="ACWA Power"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={viking}
                alt="Viking"
                className="h-[56px] w-full object-contain"
              />
            </div>
            <div className="img flex h-[56px] w-[273px] shrink-0 items-center justify-center">
              <img
                src={ucsf}
                alt="University of California San Francisco"
                className="h-[56px] w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* End-to-End BuySell Solution section start */}
      <section className="relative bg-white px-[20px] pb-[50px]">
        <div
          className="mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-cover bg-right-top bg-no-repeat px-5 py-[120px]"
          style={{
            backgroundImage: "url('/src/assets/images/olx_bg-img.png')",
          }}
        >
          <div className="mx-auto max-w-[1420px]">
            <div className="flex flex-col gap-10">
              <div className="flex flex-wrap gap-5">
                <div className="flex w-[calc(100%-534px)] flex-col gap-5 max-lg:w-full">
                  <div className="flex items-center gap-5">
                    <img
                      src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                      alt="subtitle Img"
                      className="h-5 w-5 object-contain"
                    />

                    <span className="text-center font-['DM_Sans',sans-serif] text-[16px] font-semibold uppercase leading-[21px] text-white">
                      End-to-End BuySell Solution
                    </span>

                    <img
                      src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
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

                <div className="flex w-[514px] flex-col justify-center gap-5 max-lg:w-full">
                  <p className="m-0 !font-['Clash_Display',sans-serif] text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px]">
                    Launch a feature-rich OLX-style marketplace with a fully
                    customized web &amp; mobile solution. Enable users to buy,
                    sell, and connect seamlessly with advanced listings,
                    real-time chat, &amp; a powerful admin dashboard.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-10 rounded-[20px] bg-[rgb(255_255_255_/_5%)] p-[30px] max-md:gap-5 max-md:p-5">
                {[
                  {
                    icon: "/src/assets/images/Application.svg",
                    title: "Application & Website",
                    description:
                      "Modern, responsive and user-friendly platform for buyers and sellers.",
                  },
                  {
                    icon: "/src/assets/images/Chat.svg",
                    title: "Integrated Chat System",
                    description:
                      "Real-time messaging & negotiation between buyers and sellers.",
                  },
                  {
                    icon: "/src/assets/images/Buy.svg",
                    title: "Buy & Sell Listings",
                    description:
                      "Powerful listing system to post, manage & discover products easily.",
                  },
                  {
                    icon: "/src/assets/images/Management.svg",
                    title: "Management Dashboard",
                    description:
                      "Advanced admin dashboard to manage users, listings, and transactions.",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`flex w-[calc(25%-30px)] flex-col gap-5 pr-3 max-lg:w-[calc(50%-20px)] max-md:w-full ${
                      index < 3
                        ? "border-r border-[rgb(255_255_255_/_14%)] max-md:border-r-0 max-md:border-b max-md:pb-5"
                        : "pr-0"
                    }`}
                  >
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="h-[39px] w-[39px] object-contain"
                    />

                    <h6 className="m-0 !font-['Clash_Display',sans-serif] text-[24px] font-medium leading-[30px] text-white max-md:text-[21px]">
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
      <section className="relative px-5 max-sm:px-[20px]">
        <div className="mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(177.63deg,#F2F8FF_1.94%,rgba(248,251,255,0)_97.97%)] px-5 py-[115px] max-xl:py-[100px] max-lg:py-[80px] max-md:py-[60px] max-sm:rounded-[25px] max-sm:px-[15px] max-sm:py-[50px]">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex items-start gap-[30px] max-lg:flex-col">
              <div className="flex w-[calc(100%-790px)] flex-col gap-5 max-xl:w-[calc(100%-600px)] max-lg:w-full">
                <div className="flex items-center gap-5">
                  <img
                    src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                    alt="subtitle Img"
                    className="h-5 w-5 object-contain"
                  />

                  <span className="text-center font-['DM_Sans',sans-serif] text-[16px] font-semibold uppercase leading-[21px] text-black">
                    did you know
                  </span>

                  <img
                    src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                    alt="subtitle Img"
                    className="h-5 w-5 object-contain"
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
                    class="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)]"
                  >
                    Build Classifieds App
                    <span class="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {" "}
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                          fill="#18B1F2"
                        ></path>{" "}
                      </svg>
                    </span>
                  </a>
                </div>
              </div>

              <div className="w-[760px] max-xl:w-[600px] max-lg:w-full">
                <img
                  src="/src/assets/images/you-know-imgg.png"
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
      <section className="relative m-0 bg-transparent px-[20px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="-mt-[115px] flex flex-wrap gap-[80px] rounded-[20px] bg-white p-[30px] shadow-[0px_4px_64px_rgba(33,181,255,0.1)]">
            {[
              {
                icon: "/src/assets/images/user-icon1.svg",
                number: 200,
                suffix: "M+",
                text: "Monthly Active Users",
              },
              {
                icon: "/src/assets/images/user-icon2.svg",
                number: 150,
                suffix: "+",
                text: "Countries Covered",
              },
              {
                icon: "/src/assets/images/user-icon3.svg",
                number: 100,
                suffix: "M+",
                text: "Monthly New Items Posted",
              },
              {
                icon: "/src/assets/images/user-icon4.svg",
                number: 100,
                suffix: "+",
                text: "Languages Available In",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="flex w-[calc(25%-60px)] items-center gap-[20px] max-lg:w-[calc(50%-40px)] max-md:w-full"
              >
                <div className="h-[90px] w-[90px] shrink-0">
                  <img
                    src={stat.icon}
                    alt={stat.text}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div
                  className={`relative w-[calc(100%-110px)] ${
                    index < 3
                      ? "after:absolute after:right-[-40px] after:top-1/2 after:h-[64px] after:w-[1px] after:-translate-y-1/2 after:bg-[#E8E8E8] after:content-['']"
                      : ""
                  }`}
                >
                  <h4 className="mb-0 font-['Rajdhani'] text-[30px] font-semibold leading-[36px] text-black">
                    <Counter end={stat.number} />

                    {stat.suffix}
                  </h4>

                  <p className="mt-[4px] mb-0 font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-black">
                    {stat.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 100+ Platforms Delivered start*/}
      <section className="px-[20px]">
        <div className="mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(357.63deg,rgba(244,249,255,0.6)_1.94%,rgba(248,251,255,0)_97.97%)] px-[20px] py-[120px]">
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="flex flex-row-reverse items-center gap-[80px] max-lg:flex-col">
              <div className="flex w-[calc(100%-730px)] flex-col gap-[20px] max-lg:w-full">
                <div className="flex items-center gap-[20px]">
                  <img
                    src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                    alt="subtitle Img"
                    className="h-[20px] w-[20px] object-contain"
                  />

                  <span className="font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                    100+ Platforms Delivered
                  </span>

                  <img
                    src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                    alt="subtitle Img"
                    className="h-[20px] w-[20px] object-contain"
                  />
                </div>

                <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px]">
                  We’ve Built{" "}
                  <span className="font-semibold text-[#21B5FF]">
                    100+ Classifieds
                  </span>{" "}
                  Platforms
                </h2>

                <p className="font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-black">
                  The powerful solution you need to build your OLX-like
                  marketplace will help accelerate both your growth and revenue
                  potential.
                </p>

                <div className="flex">
                  <a
                    href="#"
                    class="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)]"
                  >
                    Start App Clone
                    <span class="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {" "}
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                          fill="#18B1F2"
                        ></path>{" "}
                      </svg>
                    </span>
                  </a>
                </div>
              </div>

              <div className="w-[650px] max-lg:w-full">
                <img
                  src="/src/assets/images/platform_deliver-img.png"
                  alt="growth_img"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Your Own Buy & Sell App  start */}
      <section className="px-[20px] py-0">
        <div className="mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-[url('/src/assets/images/olx_bg-img.png')] bg-cover bg-right-top bg-no-repeat px-[20px] py-[120px]">
          <div className="mx-auto w-full max-w-[1440px]">
            <div>
              <div className="flex items-center justify-between gap-[50px] max-lg:flex-col">
                <div className="flex flex-1 flex-col gap-5 max-lg:w-full">
                  <div className="flex items-center gap-[20px]">
                    <img
                      src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                      alt="subtitle Img"
                      className="h-[20px] w-[20px] object-contain"
                    />

                    <span className="font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-white">
                      Start Your Own Buy & Sell App
                    </span>

                    <img
                      src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                      alt="subtitle Img"
                      className="h-[20px] w-[20px] object-contain"
                    />
                  </div>

                  <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-white max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px]">
                    Create Your Own OLX App Duplicate Using a{" "}
                    <span className="font-semibold text-[#21B5FF]">
                      Complete Technical
                    </span>{" "}
                    Solution
                  </h2>

                  <p className="!font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white">
                    An advanced development toolkit available for classifieds
                    platforms enables users to launch online marketplaces that
                    allow full management and growth control.
                  </p>
                </div>

                <div className="w-[650px] shrink-0 max-lg:w-full">
                  <img
                    src="/src/assets/images/dashboard-ryt.png"
                    alt="platform_img"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-[50px] flex flex-wrap gap-[40px]">
                {/* Technical Box 1 */}
                <div className="flex w-[calc(50%-20px)] flex-row gap-[20px] rounded-[20px] border-none bg-white p-[20px] shadow-none max-lg:w-full">
                  <div className="shrink-0">
                    <div className="flex h-[70px] w-[70px] items-center justify-center rounded-[16px] bg-[#E0EDFD]">
                      <img
                        src="/src/assets/images/admin-icon1.svg"
                        alt="application-website_icon"
                        className="h-[40px] w-[47px] object-contain"
                      />
                    </div>
                  </div>

                  <div className="w-[calc(100%-90px)]">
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
                <div className="flex w-[calc(50%-20px)] flex-row gap-[20px] rounded-[20px] border-none bg-white p-[20px] shadow-none max-lg:w-full">
                  <div className="shrink-0">
                    <div className="flex h-[70px] w-[70px] items-center justify-center rounded-[16px] bg-[#E0EDFD]">
                      <img
                        src="/src/assets/images/admin-icon2.svg"
                        alt="admin-dashboard_icon"
                        className="h-[40px] w-[47px] object-contain"
                      />
                    </div>
                  </div>

                  <div className="w-[calc(100%-90px)]">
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
      <section className="relative bg-white px-[20px] py-[50px] pb-[70px]">
        <div className="mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(177.63deg,#F2F8FF_1.94%,rgba(248,251,255,0)_97.97%)] px-[20px] pt-[120px]">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col gap-[40px]">
              {/* Title */}
              <div className="flex flex-col items-center gap-[20px] text-center">
                <div className="flex items-center gap-[20px]">
                  <img
                    src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                    alt="subtitle Img"
                    className="h-[20px] w-[20px]"
                  />

                  <span className="font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-black">
                    Complete Solution Package
                  </span>

                  <img
                    src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                    alt="subtitle Img"
                    className="h-[20px] w-[20px]"
                  />
                </div>

                <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px]">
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
              <div className="flex flex-wrap gap-[28px]">
                {[
                  {
                    image: "src/assets/images/customer_app1.png",
                    alt: "Customer App (Android)",
                    title: "Customer App (Android)",
                    description:
                      "Browse, post and manage ads on a native Android app.",
                  },
                  {
                    image: "src/assets/images/customer_app2.png",
                    alt: "Customer App (iOS)",
                    title: "Customer App (iOS)",
                    description:
                      "Browse, post and manage ads on a native iOS app.",
                  },
                  {
                    image: "src/assets/images/customer_app3.png",
                    alt: "Website",
                    title: "Website",
                    description:
                      "Classifieds website featuring user registration, search, and seller profiles.",
                  },
                  {
                    image: "src/assets/images/customer_app4.png",
                    alt: "Admin Panel",
                    title: "Admin Panel",
                    description:
                      "Laravel dashboard to manage listings, users, categories and settings.",
                  },
                ].map((card, index) => (
                  <div
                    key={index}
                    className="flex w-[calc(25%-21px)] flex-col items-center justify-between gap-[20px] rounded-[20px] bg-[rgb(16_49_89_/_6%)] px-[20px] py-[30px] text-center max-lg:w-[calc(50%-14px)] max-md:w-full"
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
                        class="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)]"
                      >
                        Explore Demo
                        <span class="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white">
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 17 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            {" "}
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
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

      <section className="powerfull_news-sec relative bg-white px-[20px] pt-[50px]">
        <div className="mx-auto max-w-[1520px]">
          <div className="flex flex-col gap-[40px]">
            {/* Title */}

            <div className="buysell_csp-title flex flex-col items-center gap-[20px] text-center">
              <div className="subtitle_dv-wicon flex items-center gap-[20px]">
                <img
                  src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                  alt="subtitle"
                  className="h-[20px] w-[20px] object-contain"
                />

                <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                  Powerful News Features
                </span>

                <img
                  src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                  alt="subtitle"
                  className="h-[20px] w-[20px] object-contain"
                />
              </div>

              <h2 className="buysell_new-title m-0 !font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px]">
                Instant, Feature-Rich AstroTalk
                <br />
                <span className="font-semibold text-[#21B5FF]">
                  Clone App Solution
                </span>
              </h2>

              <p className="m-0 max-w-[1000px] !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-black max-md:text-[18px]">
                Our comprehensive development solution includes everything
                needed to seamlessly connect astrologers with clients for
                consultations and predictions.
              </p>
            </div>

            {/* Feature Area */}

            <div className="every_feature-outer flex items-center gap-[30px] max-lg:flex-col">
              {/* Cards */}

              <div className="every_lt-col flex w-[calc(100%-371px)] flex-wrap gap-[30px] max-lg:w-full max-sm:hidden">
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
                      
                      max-xl:w-[calc(33.333%-20px)]
                      max-md:w-[calc(50%-15px)]
                      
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
                <div className="shape_abs-img absolute right-[-86px] top-[-93px] z-0">
                  <img
                    src="src/assets/images/shape-img1.png"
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
              {/* Mobile Accordion */}

              <div className="accordion-container hidden w-full max-lg:block">
                {features.map((item, index) => (
                  <div
                    key={index}
                    className="accordion-Main border-b border-[#E2F0FF]"
                  >
                    <h4
                      onClick={() =>
                        setActiveAccordion(
                          activeAccordion === index ? -1 : index,
                        )
                      }
                      className="
            m-0
            cursor-pointer
            py-[18px]
            font-['Clash_Display']
            text-[20px]
            font-medium
            leading-[24px]
            text-black
            "
                    >
                      {item.title}
                    </h4>

                    <div
                      className={`
            flex-col
            gap-[15px]
            pb-[20px]

            ${activeAccordion === index ? "flex" : "hidden"}

            `}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="
            h-auto
            w-full
            object-contain
            "
                      />

                      <p
                        className="
            m-0
            font-['Clash_Display']
            text-[16px]
            leading-[24px]
            text-[rgba(0,0,0,0.8)]
            "
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powerful News Features Section End */}

      {/* Insight Hub section start from here */}
      <section className="relative bg-white px-[20px] py-[50px] pl-[30px] max-lg:px-[20px]">
        <div className="mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-cover bg-[right_top] bg-no-repeat py-[75px] pr-[14px] pl-[calc((100%-1440px)/2)] ">
          <div className="mx-auto max-w-full">
            <div className="flex flex-col gap-[40px]">
              {/* Top Section */}
              <div className="flex items-start gap-[30px] max-lg:flex-col">
                {/* Left Section */}
                <div className="flex w-[calc(50%-15px)] flex-col gap-[20px] max-lg:w-full">
                  {/* Subtitle */}
                  <div className="flex items-center gap-[20px]">
                    <img
                      src="src/assets/images/subtitle-img.svg"
                      alt="subtitle Img"
                      className="h-[20px] w-[20px] object-contain"
                    />

                    <span className="text-center font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-white">
                      Insight Hub
                    </span>

                    <img
                      src="src/assets/images/subtitle-img.svg"
                      alt="subtitle Img"
                      className="h-[20px] w-[20px] object-contain"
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
                    <ul className="m-0 grid list-none grid-cols-2 gap-x-[20px] gap-y-[12px] p-0 max-md:grid-cols-1">
                      {/* List Item 1 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Easy Dashboard Management
                        </span>
                      </li>

                      {/* List Item 2 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Seamless User Experience
                        </span>
                      </li>

                      {/* List Item 3 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Higher Engagement &amp; Interaction
                        </span>
                      </li>

                      {/* List Item 4 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Lightning-Fast Performance
                        </span>
                      </li>

                      {/* List Item 5 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Enhanced Customer Satisfaction
                        </span>
                      </li>

                      {/* List Item 6 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Intuitive &amp; User-Friendly Interface
                        </span>
                      </li>

                      {/* List Item 7 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Boosted User Retention
                        </span>
                      </li>

                      {/* List Item 8 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Secure Payments
                        </span>
                      </li>

                      {/* List Item 9 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Personalized AI Insights
                        </span>
                      </li>

                      {/* List Item 10 */}
                      <li className="flex items-center gap-[12px]">
                        <img
                          src="src/assets/images/blue-list-icon.svg"
                          alt="blue list icon"
                          className="h-[20px] w-[20px] shrink-0 object-contain"
                        />
                        <span className="w-[calc(100%-32px)] font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white/80 m-0">
                          Multi-Currency &amp; Languages
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Right Section */}
                <div className="relative flex w-[calc(50%-15px)] shrink-0 items-start max-lg:w-full">
                  {/* Main Image */}
                  <div className="relative z-10 w-full">
                    <img
                      src="src/assets/images/insight-sec-main-img.png"
                      alt="insight-sec-main-img"
                      className="h-auto w-full object-contain"
                    />

                    {/* Girl Image */}
                    <div className="absolute bottom-[-36px] left-[-80px] z-20 h-[438px] w-[300px]">
                      <img
                        src="src/assets/images/insight-girl-img.png"
                        alt="insight girl img"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Circle Shape */}
                  <div className="absolute top-[-25px] left-0">
                    <img
                      src="src/assets/images/insight-circle-shape.png"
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
      <section className="px-5">
        <div className=" mx-auto max-w-[1820px] rounded-[40px] bg-gradient-to-b from-[#F2F8FF] to-transparent px-5 pt-[120px] pb-[70px] max-lg:rounded-[30px] max-md:px-4 max-md:pt-[70px] max-md:pb-[50px] ">
          <div className="mx-auto max-w-[1420px]">
            <div className="flex flex-col gap-10">
              {/* Section Title */}
              <div className="flex flex-col items-center gap-5 text-center">
                {/* Subtitle */}
                <div className="flex items-center justify-center gap-3">
                  <img
                    src="src/assets/images/subtitle-img.svg"
                    alt="subtitle Img"
                    className="block h-auto w-auto"
                  />
                  <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                    Boost Your Revenue
                  </span>
                  <img
                    src="src/assets/images/subtitle-img.svg"
                    alt="subtitle Img"
                    className="block h-auto w-auto"
                  />
                </div>

                {/* Heading */}
                <h2 className="buysell_new-title m-0 !font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px] ">
                  How to Maximize Revenue from
                  <br className="max-md:hidden" />
                  <span className="text-[#21B5FF] font-semibold">
                    Your Classified App?
                  </span>
                </h2>
              </div>

              {/* Revenue Grid */}
              <div className=" grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-6 ">
                {/* Premium Ad Listings */}
                <div className=" rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:col-span-2 lg:row-span-2 ">
                  <img
                    src="src/assets/images/boost-img1.jpg"
                    alt="Premium Ad Listings"
                    className=" block h-auto w-full rounded-[20px] "
                  />
                  <div className="flex flex-col gap-5 px-5 pt-[30px] pb-5">
                    <h3 className=" font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-md:text-[24px] max-md:leading-[30px] ">
                      Premium Ad Listings
                    </h3>
                    <p className=" !font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      Generate more sales by allowing sellers to pay for
                      featured product placements, increasing visibility.
                    </p>
                  </div>
                </div>

                {/* Subscription-Based Services */}
                <div className=" flex flex-col gap-[30px] rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 md:flex-row md:items-center lg:col-span-4 ">
                  <img
                    src="src/assets/images/boost-img2.jpg"
                    alt="Subscription-Based Services"
                    className=" block h-auto w-full rounded-[20px] md:w-[370px] md:flex-shrink-0 max-md:max-h-[300px] max-md:object-cover "
                  />
                  <div className=" flex w-full flex-col gap-5 md:w-[calc(100%-400px)] ">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-md:text-[24px] max-md:leading-[30px] ">
                      Subscription-Based Services
                    </h3>

                    <p className="!font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      Membership levels with different offerings should include
                      priority listings and advanced seller tools.
                    </p>
                  </div>
                </div>

                {/* Targeted Ads & Promotions */}
                <div className=" rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:col-span-2 ">
                  <img
                    src="src/assets/images/boost-img3.jpg"
                    alt="Targeted Ads and Promotions"
                    className=" block h-auto w-full rounded-[20px] "
                  />

                  <div className="flex flex-col gap-5 px-5 pt-[30px] pb-5">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-md:text-[24px] max-md:leading-[30px] ">
                      Targeted Ads &amp; Promotions
                    </h3>
                    <p className="!font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      Sellers can run location-based ads with pricing based on
                      display time &amp; user engagement.
                    </p>
                  </div>
                </div>

                {/* Transaction Commissions */}
                <div className=" rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:col-span-2 ">
                  <img
                    src="src/assets/images/boost-img4.jpg"
                    alt="Transaction Commissions"
                    className=" block h-auto w-full rounded-[20px] "
                  />
                  <div className="flex flex-col gap-5 px-5 pt-[30px] pb-5">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-md:text-[24px] max-md:leading-[30px] ">
                      Transaction Commissions
                    </h3>

                    <p className="!font-['Clash_Display'] m-0 text-[16px] font-normal leading-6 text-black/80 ">
                      You receive a financial percentage of successful
                      transactions which happen on the platform.
                    </p>
                  </div>
                </div>

                {/* Loyalty & Referral Programs */}
                <div className=" flex flex-col gap-[30px] rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 md:flex-row md:items-center lg:col-span-4 ">
                  <img
                    src="src/assets/images/boost-img5.jpg"
                    alt="Loyalty and Referral Programs"
                    className=" block h-auto w-full rounded-[20px] md:w-[350px] md:flex-shrink-0 max-md:max-h-[300px] max-md:object-cover "
                  />

                  <div className=" flex w-full flex-col gap-5 md:w-[calc(100%-380px)] ">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-md:text-[24px] max-md:leading-[30px] ">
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
                <div className=" rounded-[30px] border border-[#1031591A] bg-[#1031590A] p-5 lg:col-span-2 ">
                  <img
                    src="src/assets/images/boost-img6.jpg"
                    alt="In-App Purchases"
                    className=" block h-auto w-full rounded-[20px] "
                  />
                  <div className="flex flex-col gap-5 px-5 pt-[30px] pb-5">
                    <h3 className="font-['Golos_Text'] m-0 text-[28px] font-semibold leading-[34px] tracking-normal text-black max-md:text-[24px] max-md:leading-[30px] ">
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
      <section className="relative bg-white px-[30px] pb-[120px] pt-[50px]">
        <div className="mx-auto max-w-[1520px]">
          <div className="flex flex-wrap items-center gap-[60px]">
            <div className="flex w-[calc(50%-30px)] flex-col gap-5">
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/images/subtitle-img.svg"
                  alt="subtitle Img"
                />

                <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                  Powered by Innovation
                </span>

                <img
                  src="src/assets/images/subtitle-img.svg"
                  alt="subtitle Img"
                />
              </div>

              <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px]">
                Tehnologies That Make{" "}
                <span className="text-[#21B5FF]">TD BuySell Powerful</span>
              </h2>

              <div>
                <p className="m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-[#717171] ">
                  Built with modern technologies to deliver speed, security,
                  scalability, &amp; a seamless marketplace experience.
                </p>
              </div>

              <div className="m-0 flex">
                <a
                  href="#"
                  className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)]"
                >
                  Explore Our Tech Stack
                  <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white">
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

            <div className="w-[calc(50%-30px)]">
              <img
                src="src/assets/images/powered-by-img.png"
                alt="powered by img"
                className="w-full object-contain align-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* #1 Classifieds Solution section start from here*/}
      <section className="bg-white px-5 pb-[50px]">
        <div className="relative mx-auto max-w-[1820px] rounded-[40px] bg-[url('src/assets/images/classified-solutions.jpg')] bg-cover bg-no-repeat px-5 py-[120px]">
          <div className="mx-auto">
            <div className="mx-auto flex max-w-[855px] flex-col gap-5 text-center">
              {/* Subtitle */}
              <div className="flex items-center justify-center gap-3">
                <img
                  src="src/assets/images/subtitle-img.svg"
                  alt="subtitle Img"
                />

                <span className="font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-white">
                  #1 Classifieds Solution
                </span>

                <img
                  src="src/assets/images/subtitle-img.svg"
                  alt="subtitle Img"
                />
              </div>

              {/* Heading */}
              <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#fff] max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] ">
                Develop a Feature-Rich OLX Clone to Succeed in the{" "}
                <span className="text-[#21B5FF]">
                  Online Classifieds Market
                </span>
              </h2>

              {/* Button */}
              <div className="mt-[10px] flex justify-center">
                <a
                  href="#"
                  className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)]"
                >
                  Your Demo
                  <span
                    flex
                    className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white"
                  >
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
      <section className="relative bg-white px-5">
        <div className=" mx-auto max-w-[1820px] rounded-[40px] bg-gradient-to-b from-[#F2F8FF] to-[rgba(248,251,255,0)] px-5 pt-[120px] pb-[70px] ">
          <div className=" mx-auto w-full max-w-[1440px] px-0">
            <div className="flex flex-wrap gap-[50px]">
              {/* Title Section */}
              <div className="flex w-full gap-[50px]">
                {/* Left Content */}
                <div className="flex w-[calc(50%-25px)] flex-col gap-5">
                  {/* Subtitle */}
                  <div className="flex items-center gap-3">
                    <img
                      src="src/assets/images/subtitle-img.svg"
                      alt="subtitle Img"
                    />
                    <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                      From Setup to Success
                    </span>
                    <img
                      src="src/assets/images/subtitle-img.svg"
                      alt="subtitle Img"
                    />
                  </div>

                  {/* Heading */}
                  <h2 className="m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px]">
                    Launch Your Marketplace in{" "}
                    <span className="text-[#21B5FF]">3 Easy Steps</span>
                  </h2>
                </div>

                {/* Right Description */}
                <div className="flex w-[calc(50%-25px)] items-center">
                  <p className=" m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-[#717171] ">
                    Turn your app, web platform, and admin panel into a fully
                    functional live marketplace with fast deployment, expert
                    implementation, &amp; dedicated support every step of the
                    way.
                  </p>
                </div>
              </div>

              {/* Steps */}
              <div className="flex w-full flex-wrap gap-[190px]">
                {/* Step 01 */}
                <div className=" relative w-[calc(33.33%-126.66px)] rounded-[20px] border border-[#E2F0FF] bg-white px-5 py-[30px] ">
                  <span className=" inline-block rounded-[300px] bg-gradient-to-r from-[#016BD2] to-[#19B3F3] px-5 py-[9px] font-['Golos_Text'] text-base font-medium leading-[19px] capitalize text-white ">
                    Step : 01
                  </span>
                  <div className="mt-5 flex flex-col gap-3">
                    <h6 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black ">
                      Purchase Script
                    </h6>
                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-black ">
                      Buy eClassify on Envato Marketplace with secure payment
                      options.
                    </p>
                  </div>

                  {/* Arrow */}
                  <span className=" absolute right-[-165px] top-1/2 h-[86px] w-[134px] -translate-y-1/2 bg-[url('src/assets/images/step_center-img.svg')] bg-contain bg-center bg-no-repeat " />
                </div>
                {/* Step 02 */}
                <div className=" relative w-[calc(33.33%-126.66px)] rounded-[20px] border border-[#E2F0FF] bg-white px-5 py-[30px] ">
                  <span className=" inline-block rounded-[300px] bg-gradient-to-r from-[#016BD2] to-[#19B3F3] px-5 py-[9px] font-['Golos_Text'] text-base font-medium leading-[19px] capitalize text-white ">
                    Step : 02
                  </span>
                  <div className="mt-5 flex flex-col gap-3">
                    <h6 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black ">
                      Install &amp; Configure
                    </h6>
                    <p className=" m-0 !font-['Clash_Display'] text-base font-normal leading-6 text-black ">
                      Download, set up, &amp; configure your app, web, &amp;
                      admin panel with expert support.
                    </p>
                  </div>

                  {/* Arrow */}
                  <span className=" absolute right-[-165px] top-1/2 h-[86px] w-[134px] -translate-y-1/2 bg-[url('src/assets/images/step_center-img.svg')] bg-contain bg-center bg-no-repeat " />
                </div>
                {/* Step 03 */}
                <div className=" relative w-[calc(33.33%-126.66px)] rounded-[20px] border border-[#E2F0FF] bg-white px-5 py-[30px] ">
                  <span className=" inline-block rounded-[300px] bg-gradient-to-r from-[#016BD2] to-[#19B3F3] px-5 py-[9px] font-['Golos_Text'] text-base font-medium leading-[19px] capitalize text-white ">
                    Step : 03
                  </span>
                  <div className="mt-5 flex flex-col gap-3">
                    <h6 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black ">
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
      <section className="management_core-sec relative overflow-hidden bg-white px-5 py-20 max-[767px]:px-[15px] max-[767px]:py-[45px] max-[480px]:px-3 max-[480px]:py-10">
        <div className="container mx-auto w-full max-w-[1520px]">
          <div className="csp_inner-wrapper flex w-full flex-col gap-[50px] max-[1199px]:gap-10 max-[767px]:gap-[30px]">
            {/* Tailwind: Section Heading */}
            <div className="buysell_csp-title mx-auto w-full max-w-[1420px]">
              <div className="subtitle_dv-wicon mb-[18px] flex items-center justify-center gap-3 max-[767px]:mb-3 max-[767px]:gap-2">
                <img
                  src="src/assets/images/subtitle-img.svg"
                  alt="subtitle Img"
                  className="block w-[22px] max-[767px]:w-[18px]"
                />
                <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                  Management Core
                </span>
                <img
                  src="src/assets/images/subtitle-img.svg"
                  alt="subtitle Img"
                  className="block w-[22px] max-[767px]:w-[18px]"
                />
              </div>
              <h2 className="buysell_new-title m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] text-center">
                Effortlessly Manage &amp; Optimize Your&nbsp;OLX Clone with an{" "}
                <span className="text-[#21B5FF]">
                  Advanced&nbsp;Admin Panel
                </span>
              </h2>
            </div>
            {/* Tailwind: Management Core Slider */}
            <div className="main-slider-efrr relative w-full">
              <div className="effr_sld-nv -mx-[15px] max-[991px]:-mx-[10px] max-[480px]:-mx-[7px]">
                {/* Card 01 */}
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Push Notifications &amp; Alerts
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash10.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Multi-Language &amp; Multi-Currency Support
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash11.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Ad Promotion &amp; Featured Listings
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash12.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Offer &amp; Discount Management
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash1.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Security &amp; Compliance Controls
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash2.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Listings &amp; Seller Management
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash3.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Comprehensive Dashboard
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash4.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    User Management
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash5.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Real-Time Activity Monitoring
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash6.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Revenue &amp; Earnings Management
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash7.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Advanced Analytics &amp; Reporting
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash8.png"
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
                <div className="effr_sld-col mx-[15px] h-full rounded-[20px] bg-[rgba(16,49,89,0.06)] p-[30px_20px] max-[1400px]:p-[25px_18px] max-[991px]:mx-[10px] max-[991px]:p-[22px_18px] max-[767px]:rounded-2xl max-[767px]:p-5 max-[480px]:mx-[7px] max-[480px]:p-[18px_14px]">
                  <h5 className="mb-[22px] min-h-[48px] font-['Golos_Text'] text-[20px] font-semibold leading-6 tracking-normal text-black max-[1199px]:text-[18px] max-[1199px]:leading-[23px] max-[767px]:mb-[18px] max-[767px]:min-h-0 max-[480px]:text-[17px] max-[480px]:leading-[22px]">
                    Custom Pricing &amp; Commission Setup
                  </h5>
                  <div className="mb-[22px] w-full max-[767px]:mb-[18px]">
                    <img
                      src="src/assets/images/new_dash9.png"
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
              </div>

              {/* Tailwind: Slider Navigation */}
              <div className="slider-icn mt-[30px] flex items-center justify-center gap-3 max-[767px]:mt-[22px]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Ready section start from here*/}
      <section className="relative bg-white px-5">
        <div className=" relative mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-[url('src/assets/images/content.png')] bg-cover bg-[right_top] bg-no-repeat px-5 py-[120px] ">
          <div className="mx-auto w-full max-w-[1440px] px-0">
            <div className="flex flex-col gap-10">
              {/* Marketplace Title */}
              <div className="flex gap-[60px]">
                {/* Left Column */}
                <div className="flex w-[calc(50%-30px)] flex-col gap-5">
                  {/* Subtitle */}
                  <div className="flex items-center gap-3">
                    <img
                      src="src/assets/images/subtitle-img.svg"
                      alt="subtitle Img"
                    />
                    <span className="font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-white">
                      {" "}
                      Marketplace Ready{" "}
                    </span>
                    <img
                      src="src/assets/images/subtitle-img.svg"
                      alt="subtitle Img"
                    />
                  </div>
                  {/* Heading */}
                  <h2 className=" m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#fff] max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] ">
                    Build Your Marketplace{" "}
                    <span className="text-[#21B5FF]">with Confidence</span>
                  </h2>
                </div>
                {/* Right Column */}
                <div className="w-[calc(50%-30px)] pl-[128px]">
                  <p className=" m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-white opacity-80 ">
                    From planning and development to launch and ongoing support,
                    we help you create a powerful, scalable classified
                    marketplace platform.
                  </p>
                </div>
              </div>

              {/* Support Grid */}
              <div className=" grid grid-cols-2 overflow-hidden rounded-[20px] border border-[rgba(255,255,255,0.08)] ">
                {/* Card 01 */}
                <div className=" flex flex-col gap-[30px] border-b border-r border-[rgba(255,255,255,0.08)] p-10 text-white ">
                  <div className="flex items-center justify-between">
                    <span className=" font-['Clash_Display'] text-[32px] font-medium uppercase leading-[39px] text-white ">
                      01
                    </span>
                    <img
                      src="src/assets/images/tech-support1.svg"
                      alt="Technical Support"
                      className="h-auto w-auto align-top"
                    />
                  </div>
                  <div className="flex flex-col gap-5">
                    <h3 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 text-white ">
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
                      className=" inline-block w-max font-['Golos_Text'] text-[20px] font-semibold leading-6 capitalize text-[#21B5FF] underline decoration-1 underline-offset-2 transition-all duration-300 hover:text-white "
                    >
                      {" "}
                      Contact Support{" "}
                    </a>
                  </div>
                </div>

                {/* Card 02 */}
                <div className=" flex flex-col gap-[30px] border-b border-[rgba(255,255,255,0.08)] p-10 text-white ">
                  <div className="flex items-center justify-between">
                    <span className=" font-['Clash_Display'] text-[32px] font-medium uppercase leading-[39px] text-white ">
                      02
                    </span>
                    <img
                      src="src/assets/images/tech-support2.svg"
                      alt="Setup Guide"
                      className="h-auto w-auto align-top"
                    />
                  </div>
                  <div className="flex flex-col gap-5">
                    <h3 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 text-white ">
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
                      className=" inline-block w-max font-['Golos_Text'] text-[20px] font-semibold leading-6 capitalize text-[#21B5FF] underline decoration-1 underline-offset-2 transition-all duration-300 hover:text-white "
                    >
                      {" "}
                      View Documentation{" "}
                    </a>
                  </div>
                </div>
                {/* Card 03 */}
                <div className=" flex flex-col gap-[30px] border-r border-[rgba(255,255,255,0.08)] p-10 text-white ">
                  <div className="flex items-center justify-between">
                    <span className=" font-['Clash_Display'] text-[32px] font-medium uppercase leading-[39px] text-white ">
                      03
                    </span>
                    <img
                      src="src/assets/images/tech-support3.svg"
                      alt="Installation"
                      className="h-auto w-auto align-top"
                    />
                  </div>

                  <div className="flex flex-col gap-5">
                    <h3 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 text-white ">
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
                      className=" inline-block w-max font-['Golos_Text'] text-[20px] font-semibold leading-6 capitalize text-[#21B5FF] underline decoration-1 underline-offset-2 transition-all duration-300 hover:text-white "
                    >
                      Request Installation
                    </a>
                  </div>
                </div>

                {/* Card 04 */}
                <div className=" flex flex-col gap-[30px] p-10 text-white ">
                  <div className="flex items-center justify-between">
                    <span className=" font-['Clash_Display'] text-[32px] font-medium uppercase leading-[39px] text-white ">
                      04
                    </span>
                    <img
                      src="src/assets/images/tech-support4.svg"
                      alt="Custom Development"
                      className="h-auto w-auto align-top"
                    />
                  </div>

                  <div className="flex flex-col gap-5">
                    <h3 className=" m-0 font-['Golos_Text'] text-[20px] font-semibold leading-6 text-white ">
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
                      className=" inline-block w-max font-['Golos_Text'] text-[20px] font-semibold leading-6 capitalize text-[#21B5FF] underline decoration-1 underline-offset-2 transition-all duration-300 hover:text-white "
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
      <section className="relative bg-white px-5 py-[50px]">
        <div className="mx-auto max-w-[1820px] rounded-[40px] bg-gradient-to-b from-[#F2F8FF] to-[rgba(248,251,255,0)] px-5 pt-[120px] pb-10">
          <div className="mx-auto w-full max-w-[1420px]">
            <div className="flex flex-wrap items-center gap-[60px]">
              <div className="w-[572px] max-w-full">
                <img
                  src="src/assets/images/pay-way-img.png"
                  alt="powered by img"
                  className="w-full object-contain align-top"
                />
              </div>
              <div className="flex w-[calc(100%-632px)] max-w-full flex-col gap-5">
                <div className="flex items-center gap-3">
                  <img
                    src="src/assets/images/subtitle-img.svg"
                    alt="subtitle Img"
                  />
                  <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                    Pay your way, with confidence
                  </span>
                  <img
                    src="src/assets/images/subtitle-img.svg"
                    alt="subtitle Img"
                  />
                </div>

                <h2 className=" m-0 font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-[#000] max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] ">
                  Secure Payments with <br />
                  <span className="text-[#21B5FF]">9+ Easy Options</span>
                </h2>

                <div>
                  <p className="m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-[#717171]">
                    Enjoy secure, hassle-free payments with support for Stripe,
                    PhonePe, Razorpay, Paystack, Flutterwave, bank transfer,
                    cheque, cash, and more—with additional payment methods
                    coming soon.
                  </p>
                </div>

                <div className="m-0 flex">
                  <a
                    href="#"
                    className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)]"
                  >
                    Explore Payment Options
                    <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white">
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
        </div>
      </section>

      {/* Client Success section start from here*/}
      <section className="client_success-story-np buysell-client-sucess-story-sec relative bg-white px-5">
        <div
          className="css_outer-dv mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-cover bg-right-top bg-no-repeat py-[120px] pl-[calc((100%-1420px)/2)] max-[1199px]:px-[40px] max-[1199px]:py-[80px] max-[767px]:rounded-[25px] max-[767px]:px-[25px] max-[767px]:py-[60px] max-[480px]:px-5 max-[480px]:py-[45px]"
          style={{ backgroundImage: "url('src/assets/images/content.png')" }}
        >
          <div className="container w-full max-w-full">
            <div className="css_inner-dv-col flex flex-wrap gap-10 max-[1199px]:gap-[30px]">
              {/* Tailwind: Left Content */}
              <div className="tech-left-section flex w-[506px] flex-col gap-5 max-[1199px]:w-full max-[767px]:gap-[15px]">
                {/* Tailwind: Section Subtitle */}
                <div className="subtitle_dv-wicon flex items-center gap-3 max-[767px]:gap-2">
                  <img
                    src="src/assets/images/subtitle-img.svg"
                    alt="subtitle Img"
                    className="block w-[22px] max-[767px]:w-[18px]"
                  />
                  <span className="!font-['DM_Sans'] text-[16px] font-semibold uppercase leading-[21px] text-white max-[767px]:text-[14px]">
                    {" "}
                    Client Success{" "}
                  </span>
                  <img
                    src="src/assets/images/subtitle-img.svg"
                    alt="subtitle Img"
                    className="block w-[22px] max-[767px]:w-[18px]"
                  />
                </div>
                {/* Tailwind: Section Heading */}
                <h2 className="buysell_new-title m-0 !font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-white max-[1399px]:text-[52px] max-[1399px]:leading-[64px] max-[1199px]:text-[48px] max-[1199px]:leading-[58px] max-[767px]:text-[40px] max-[767px]:leading-[50px] max-[480px]:text-[32px] max-[480px]:leading-[40px]">
                  Success Stories from Our Clients
                </h2>
                {/* Tailwind: Description */}
                <div className="global_desc-col mt-[10px]">
                  <p className="m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-[rgba(255,255,255,0.8)] max-[767px]:text-[17px] max-[767px]:leading-[26px] max-[480px]:text-[15px] max-[480px]:leading-[23px]">
                    They’ve unlocked new opportunities and gained a competitive
                    advantage with our news app development services.
                  </p>
                </div>
              </div>
              {/* Tailwind: Success Slider */}
              <div className="success_slider-main w-[calc(100%-546px)] min-w-0 max-[1199px]:w-full">
                <div className="success_np-slider -mx-[15px] max-[767px]:-mx-[10px]">
                  {/* Tailwind: Success Card 01 */}
                  <div className="succ_st-main mx-[15px] flex h-full flex-col justify-start gap-0 border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.05)] p-[30px_20px] max-[767px]:mx-[10px] max-[767px]:rounded-[15px] max-[767px]:p-5 max-[480px]:p-[18px_15px]">
                    {/* Tailwind: Client Details */}
                    <div className="det_ad-suc flex items-center justify-between">
                      <div className="left-client-name flex items-center gap-3">
                        <div className="ad_img-suc w-10 min-w-10">
                          <img
                            src="src/assets/images/images-4.jpg"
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
                          src="src/assets/images/google.svg"
                          alt="Google"
                          className="block h-auto w-auto"
                        />
                      </div>
                    </div>
                    {/* Tailwind: Rating */}
                    <div className="rating-icon my-[14px] mb-[25px] flex items-center gap-[10px]">
                      <ul className="star-list-icon m-0 flex list-none gap-[1px] p-0">
                        <li>
                          {" "}
                          <img
                            src="src/assets/images/star.svg"
                            alt="star"
                            className="block"
                          />
                        </li>
                        <li>
                          {" "}
                          <img
                            src="src/assets/images/star.svg"
                            alt="star"
                            className="block"
                          />
                        </li>
                        <li>
                          {" "}
                          <img
                            src="src/assets/images/star.svg"
                            alt="star"
                            className="block"
                          />
                        </li>
                        <li>
                          {" "}
                          <img
                            src="src/assets/images/star.svg"
                            alt="star"
                            className="block"
                          />
                        </li>
                        <li>
                          {" "}
                          <img
                            src="src/assets/images/star.svg"
                            alt="star"
                            className="block"
                          />
                        </li>
                      </ul>
                      <div className="blue-tick">
                        <img
                          src="src/assets/images/blue-tick.png"
                          alt="Verified"
                          className="block"
                        />
                      </div>
                    </div>
                    {/* Tailwind: Review Content */}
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
                  {/* Tailwind: Success Card 02 */}
                  <div className="succ_st-main mx-[15px] flex h-full flex-col justify-start gap-0 border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.05)] p-[30px_20px] max-[767px]:mx-[10px] max-[767px]:rounded-[15px] max-[767px]:p-5 max-[480px]:p-[18px_15px]">
                    <div className="det_ad-suc flex items-center justify-between">
                      <div className="left-client-name flex items-center gap-3">
                        <div className="ad_img-suc w-10 min-w-10">
                          <img
                            src="src/assets/images/images-4.jpg"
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
                          src="src/assets/images/google.svg"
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
                              src="src/assets/images/star.svg"
                              alt="star"
                              className="block"
                            />
                          </li>
                        ))}
                      </ul>
                      <div className="blue-tick">
                        <img
                          src="src/assets/images/blue-tick.png"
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
                  <div className="succ_st-main mx-[15px] flex h-full flex-col justify-start gap-0 border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.05)] p-[30px_20px] max-[767px]:mx-[10px] max-[767px]:rounded-[15px] max-[767px]:p-5 max-[480px]:p-[18px_15px]">
                    <div className="det_ad-suc flex items-center justify-between">
                      <div className="left-client-name flex items-center gap-3">
                        <div className="ad_img-suc w-10 min-w-10">
                          <img
                            src="src/assets/images/images-4.jpg"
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
                          src="src/assets/images/google.svg"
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
                              src="src/assets/images/star.svg"
                              alt="star"
                              className="block"
                            />
                          </li>
                        ))}
                      </ul>
                      <div className="blue-tick">
                        <img
                          src="src/assets/images/blue-tick.png"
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
                  <div className="succ_st-main mx-[15px] flex h-full flex-col justify-start gap-0 border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.05)] p-[30px_20px] max-[767px]:mx-[10px] max-[767px]:rounded-[15px] max-[767px]:p-5 max-[480px]:p-[18px_15px]">
                    <div className="det_ad-suc flex items-center justify-between">
                      <div className="left-client-name flex items-center gap-3">
                        <div className="ad_img-suc w-10 min-w-10">
                          <img
                            src="src/assets/images/images-4.jpg"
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
                          src="src/assets/images/google.svg"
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
                              src="src/assets/images/star.svg"
                              alt="star"
                              className="block"
                            />
                          </li>
                        ))}
                      </ul>
                      <div className="blue-tick">
                        <img
                          src="src/assets/images/blue-tick.png"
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
                </div>
                {/* Tailwind: Slider Navigation */}
                <div className="slider-nav mt-5 ml-[15px] flex justify-start gap-3 max-[767px]:ml-[10px]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Help & guidance section start from here*/}
      <section className="news_buy-faq-sec relative bg-white px-5 py-[50px]">
        <div className="news_faq-outer-dv mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(177.63deg,#F2F8FF_1.94%,rgba(248,251,255,0)_97.97%)] px-5 pb-[30px] pt-[120px]">
          <div className="container mx-auto w-full">
            <div className="news_faq-inner-dv mx-auto flex w-full max-w-[1180px] flex-col gap-10">
              {/* Tailwind: FAQ Heading */}
              <div className="buysell_csp-title w-full">
                <div className="subtitle_dv-wicon mb-[18px] flex items-center justify-center gap-3 max-[767px]:mb-3 max-[767px]:gap-2">
                  <img
                    src="src/assets/images/subtitle-img.svg"
                    alt="subtitle Img"
                    className="block w-[22px] max-[767px]:w-[18px]"
                  />
                  <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                    {" "}
                    Help Guidance{" "}
                  </span>
                  <img
                    src="src/assets/images/subtitle-img.svg"
                    alt="subtitle Img"
                    className="block w-[22px] max-[767px]:w-[18px]"
                  />
                </div>
                <h2 className="buysell_new-title m-0 text-center font-['Clash_Display'] text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-[767px]:text-[32px] max-[767px]:leading-[40px] max-[480px]:text-[28px] max-[480px]:leading-[36px]">
                  Frequently Asked Questions
                </h2>
              </div>
              {/* Tailwind: FAQ Accordion */}
              <div className="accordion_faq-news flex flex-col gap-6">
                {/* FAQ 01 */}
                <div className="accordion-item border-0 border-b border-[#016BD2]/[0.15] last:border-0">
                  <div className="accordion-item-header flex cursor-pointer items-center justify-between gap-5 pb-6 max-[767px]:gap-3 max-[767px]:pb-5">
                    <h5 className="m-0 w-[calc(100%-60px)] font-['Clash_Display'] text-[20px] font-medium leading-[25px] tracking-normal text-[#151515] max-[767px]:text-[18px] max-[767px]:leading-6 max-[480px]:text-[16px] max-[480px]:leading-[22px]">
                      Will the OLX clone scale with thousands of users?
                    </h5>
                    <span
                      className="block h-[10px] w-[19px] shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-300"
                      style={{
                        backgroundImage:
                          "url('src/assets/images/faq_down-arrow.svg')",
                      }}
                    />
                  </div>
                  <div className="accordion-item-body hidden">
                    <div className="all_cnt-faq pb-6">
                      <p className="m-0 font-['Clash_Display'] text-[16px] font-normal leading-6 text-[#717171]">
                        The system provides a dependable solution for managing
                        large numbers of users who access the platform.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 02 */}
                <div className="accordion-item border-0 border-b border-[#016BD2]/[0.15] last:border-0">
                  <div className="accordion-item-header flex cursor-pointer items-center justify-between gap-5 pb-6 max-[767px]:gap-3 max-[767px]:pb-5">
                    <h5 className="m-0 w-[calc(100%-60px)] font-['Clash_Display'] text-[20px] font-medium leading-[25px] tracking-normal text-[#151515] max-[767px]:text-[18px] max-[767px]:leading-6 max-[480px]:text-[16px] max-[480px]:leading-[22px]">
                      What tech stack is used for the OLX clone?
                    </h5>
                    <span
                      className="block h-[10px] w-[19px] shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-300"
                      style={{
                        backgroundImage:
                          "url('src/assets/images/faq_down-arrow.svg')",
                      }}
                    />
                  </div>
                  <div className="accordion-item-body hidden">
                    <div className="all_cnt-faq pb-6">
                      <p className="m-0 font-['Clash_Display'] text-[16px] font-normal leading-6 text-[#717171]">
                        The project depends on current tech frameworks,
                        including React Native alongside Node.js and Laravel and
                        MySQL for achieving high performance.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 03 */}
                <div className="accordion-item border-0 border-b border-[#016BD2]/[0.15] last:border-0">
                  <div className="accordion-item-header flex cursor-pointer items-center justify-between gap-5 pb-6 max-[767px]:gap-3 max-[767px]:pb-5">
                    <h5 className="m-0 w-[calc(100%-60px)] font-['Clash_Display'] text-[20px] font-medium leading-[25px] tracking-normal text-[#151515] max-[767px]:text-[18px] max-[767px]:leading-6 max-[480px]:text-[16px] max-[480px]:leading-[22px]">
                      Is there a mobile app for the OLX clone?
                    </h5>
                    <span
                      className="block h-[10px] w-[19px] shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-300"
                      style={{
                        backgroundImage:
                          "url('src/assets/images/faq_down-arrow.svg')",
                      }}
                    />
                  </div>
                  <div className="accordion-item-body hidden">
                    <div className="all_cnt-faq pb-6">
                      <p className="m-0 font-['Clash_Display'] text-[16px] font-normal leading-6 text-[#717171]">
                        The solution comes with dedicated mobile applications
                        for both Android and iOS platforms that guarantee an
                        optimal user interface.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 04 */}
                <div className="accordion-item border-0 border-b border-[#016BD2]/[0.15] last:border-0">
                  <div className="accordion-item-header flex cursor-pointer items-center justify-between gap-5 pb-6 max-[767px]:gap-3 max-[767px]:pb-5">
                    <h5 className="m-0 w-[calc(100%-60px)] font-['Clash_Display'] text-[20px] font-medium leading-[25px] tracking-normal text-[#151515] max-[767px]:text-[18px] max-[767px]:leading-6 max-[480px]:text-[16px] max-[480px]:leading-[22px]">
                      Can the OLX clone be customized to my business needs?
                    </h5>

                    <span
                      className="block h-[10px] w-[19px] shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-300"
                      style={{
                        backgroundImage:
                          "url('src/assets/images/faq_down-arrow.svg')",
                      }}
                    />
                  </div>
                  <div className="accordion-item-body hidden">
                    <div className="all_cnt-faq pb-6">
                      <p className="m-0 font-['Clash_Display'] text-[16px] font-normal leading-6 text-[#717171]">
                        Absolutely! Your business needs are the foundation for
                        this app because it allows full customization.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 05 */}
                <div className="accordion-item border-0 border-b border-[#016BD2]/[0.15] last:border-0">
                  <div className="accordion-item-header flex cursor-pointer items-center justify-between gap-5 pb-6 max-[767px]:gap-3 max-[767px]:pb-5">
                    <h5 className="m-0 w-[calc(100%-60px)] font-['Clash_Display'] text-[20px] font-medium leading-[25px] tracking-normal text-[#151515] max-[767px]:text-[18px] max-[767px]:leading-6 max-[480px]:text-[16px] max-[480px]:leading-[22px]">
                      Can I integrate additional payment gateways and services
                      in the OLX clone?
                    </h5>
                    <span
                      className="block h-[10px] w-[19px] shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-300"
                      style={{
                        backgroundImage:
                          "url('src/assets/images/faq_down-arrow.svg')",
                      }}
                    />
                  </div>
                  <div className="accordion-item-body hidden">
                    <div className="all_cnt-faq pb-6">
                      <p className="m-0 font-['Clash_Display'] text-[16px] font-normal leading-6 text-[#717171]">
                        Our company enables businesses to use multiple payment
                        gateways as well as APIs and third-party services
                        integrated into their systems.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 06 */}
                <div className="accordion-item border-0 border-b border-[#016BD2]/[0.15] last:border-0">
                  <div className="accordion-item-header flex cursor-pointer items-center justify-between gap-5 pb-6 max-[767px]:gap-3 max-[767px]:pb-5">
                    <h5 className="m-0 w-[calc(100%-60px)] font-['Clash_Display'] text-[20px] font-medium leading-[25px] tracking-normal text-[#151515] max-[767px]:text-[18px] max-[767px]:leading-6 max-[480px]:text-[16px] max-[480px]:leading-[22px]">
                      What services does This ’n That Digital offer?
                    </h5>
                    <span
                      className="block h-[10px] w-[19px] shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-300"
                      style={{
                        backgroundImage:
                          "url('src/assets/images/faq_down-arrow.svg')",
                      }}
                    />
                  </div>
                  <div className="accordion-item-body hidden">
                    <div className="all_cnt-faq pb-6">
                      <p className="m-0 font-['Clash_Display'] text-[16px] font-normal leading-6 text-[#717171]">
                        The system provides multilingual support combined with
                        multi-currency capabilities to serve a universal user
                        base.
                      </p>
                    </div>
                  </div>
                </div>
                {/* FAQ 07 */}
                <div className="accordion-item border-0 last:border-0">
                  <div className="accordion-item-header flex cursor-pointer items-center justify-between gap-5 pb-0 max-[767px]:gap-3">
                    <h5 className="m-0 w-[calc(100%-60px)] font-['Clash_Display'] text-[20px] font-medium leading-[25px] tracking-normal text-[#151515] max-[767px]:text-[18px] max-[767px]:leading-6 max-[480px]:text-[16px] max-[480px]:leading-[22px]">
                      What services does This ’n That Digital offer?
                    </h5>
                    <span
                      className="block h-[10px] w-[19px] shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-300"
                      style={{
                        backgroundImage:
                          "url('src/assets/images/faq_down-arrow.svg')",
                      }}
                    />
                  </div>
                  <div className="accordion-item-body hidden">
                    <div className="all_cnt-faq">
                      <p className="m-0 font-['Clash_Display'] text-[16px] font-normal leading-6 text-[#717171]">
                        Users of Techno Deviser receive a solution based on
                        flexible scaling and security features with
                        round-the-clock support and customizable services.
                      </p>
                    </div>
                  </div>
                </div>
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
