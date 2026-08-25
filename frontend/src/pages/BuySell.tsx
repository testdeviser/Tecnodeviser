import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const BuySell = () => {
  return (
    <>
      <Header />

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
      <section className="relative m-0 bg-transparent px-[20px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="-mt-[115px] flex flex-wrap gap-[80px] rounded-[20px] bg-white p-[30px] shadow-[0px_4px_64px_rgba(33,181,255,0.1)]">
            {[
              {
                icon: "/src/assets/images/user-icon1.svg",
                number: "200",
                suffix: "M+",
                text: "Monthly Active Users",
              },
              {
                icon: "/src/assets/images/user-icon2.svg",
                number: "150",
                suffix: "+",
                text: "Countries Covered",
              },
              {
                icon: "/src/assets/images/user-icon3.svg",
                number: "100",
                suffix: "M+",
                text: "Monthly New Items Posted",
              },
              {
                icon: "/src/assets/images/user-icon4.svg",
                number: "100",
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
                    <span>{stat.number}</span>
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

      {/* Complete Solution Package start*/}
      <section className="powerfull_news-sec relative bg-white px-[20px] pt-[50px]">
        <div className="mx-auto max-w-[1520px]">
          <div className="flex flex-col gap-[40px]">
            {/* Title Section */}
            <div className="buysell_csp-title flex flex-col items-center gap-[20px] text-center">
              <div className="subtitle_dv-wicon flex items-center gap-[20px]">
                <img
                  src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                  alt="subtitle Img"
                  className="h-[20px] w-[20px] object-contain"
                />

                <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                  Powerful News Features
                </span>

                <img
                  src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                  alt="subtitle Img"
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

              <div className="global_desc-col">
                <p className="m-0 !font-['Clash_Display'] text-[20px] font-normal leading-[30px] text-black max-md:text-[18px] max-md:leading-[28px]">
                  Our comprehensive development solution includes everything
                  needed to seamlessly connect astrologers with
                  <br className="max-md:hidden" />
                  clients for consultations and predictions.
                </p>
              </div>
            </div>

            {/* Feature Section */}
            <div className="every_feature-outer flex items-center gap-[30px] max-lg:flex-col">
              {/* Left Cards */}
              <div className="every_lt-col flex w-[calc(100%-371px)] flex-wrap gap-[30px] max-lg:w-full max-sm:hidden">
                {/* Card 1 */}
                <div className="group flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Effortless Listing &amp; Selling
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Users must handle easy posting and advertisement
                      management through flexible listing solutions.
                    </p>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="group flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Live Chat &amp; Call Support
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Platform users need to have immediate communication tools
                      for buyers to interact with sellers.
                    </p>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="group flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Smart Search &amp; Filters
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      The system produces search results by implementing
                      sophisticated search functionality along with category
                      tools.
                    </p>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="group flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Instant Buy &amp; Sell Requests
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Users can instantly start connecting by using quick
                      inquiry options through a single touch.
                    </p>
                  </div>
                </div>

                {/* Card 5 - Active */}
                <div className="flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#016BD2] bg-[#016BD2] px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-white">
                    Advanced Data Security
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-white">
                      The system maintains safe merchandise transactions through
                      encryption methods combined with fraud detection.
                    </p>
                  </div>
                </div>

                {/* Card 6 */}
                <div className="flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Verified Reviews &amp; Ratings
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Users can base their decisions on authentic feedback from
                      the platform.
                    </p>
                  </div>
                </div>

                {/* Card 7 */}
                <div className="flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Timely Notifications &amp; Alerts
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Users need to receive automatic alerts about new listings
                      alongside their messages and current offers.
                    </p>
                  </div>
                </div>

                {/* Card 8 */}
                <div className="flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Flexible Subscription Plans
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      The platform provides high-profile ads together with
                      special commercial privileges for sellers.
                    </p>
                  </div>
                </div>

                {/* Card 9 */}
                <div className="flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Personalized Recommendations
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Recommend specific items that align with what users
                      previously bought.
                    </p>
                  </div>
                </div>

                {/* Card 10 */}
                <div className="flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Insightful Blogs &amp; Articles
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      The platform provides market knowledge together with
                      buying and selling recommendations and industry data for
                      both groups.
                    </p>
                  </div>
                </div>

                {/* Card 11 */}
                <div className="flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Customizable UI &amp; Dark Mode
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Enhance user experience with theme customization and dark
                      mode support for a comfortable browsing experience.
                    </p>
                  </div>
                </div>

                {/* Card 12 */}
                <div className="flex w-[calc(25%-22.5px)] flex-col rounded-[20px] border border-[#E2F0FF] bg-white px-[20px] py-[30px] max-xl:w-[calc(33.333%-20px)] max-md:w-[calc(50%-15px)] max-sm:w-full">
                  <h5 className="relative m-0 mb-[20px] border-none pb-[15px] !font-['Golos_Text'] text-[20px] font-semibold leading-[24px] text-black after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-[57px] after:rounded-[20px] after:bg-[#0C7BE8]">
                    Multi-Language &amp; Currency Support
                  </h5>

                  <div>
                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Allow users to browse in their selected language and
                      transact in multiple currencies.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Image Area */}
              <div className="fetch_img-particularDiv relative w-[341px] shrink-0 max-lg:hidden">
                {/* Shape */}
                <div className="shape_abs-img absolute right-[-86px] top-[-93px] z-0">
                  <img
                    src="src/assets/images/shape-img1.png"
                    alt="shape img"
                    className="h-[276px] w-[274px] object-contain align-top"
                  />
                </div>

                {/* Image 1 */}
                <div className="cate_img-select-new z-1 relative">
                  <img
                    src="src/assets/images/click-change-img1.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-1"
                  />
                </div>

                {/* Image 2 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img2.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-2"
                  />
                </div>

                {/* Image 3 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img3.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-3"
                  />
                </div>

                {/* Image 4 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img4.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-4"
                  />
                </div>

                {/* Image 5 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img5.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-5"
                  />
                </div>

                {/* Image 6 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img6.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-6"
                  />
                </div>

                {/* Image 7 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img7.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-7"
                  />
                </div>

                {/* Image 8 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img8.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-8"
                  />
                </div>

                {/* Image 9 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img9.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-9"
                  />
                </div>

                {/* Image 10 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img10.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-10"
                  />
                </div>

                {/* Image 11 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img11.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-11"
                  />
                </div>

                {/* Image 12 */}
                <div className="hidden">
                  <img
                    src="src/assets/images/click-change-img12.png"
                    className="h-auto w-full object-contain"
                    alt="img-responsive-12"
                  />
                </div>
              </div>

              {/* Mobile Accordion */}
              <div
                id="accordion"
                className="accordion-container hidden w-full max-lg:block"
              >
                {/* Accordion 1 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Effortless Listing &amp; Selling
                  </h4>

                  <div className="flex flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img1.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-1"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Users must handle easy posting and advertisement
                      management through flexible listing solutions.
                    </p>
                  </div>
                </div>

                {/* Accordion 2 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Live Chat &amp; Call Support
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img2.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-2"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Platform users need to have immediate communication tools
                      for buyers to interact with sellers.
                    </p>
                  </div>
                </div>

                {/* Accordion 3 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Smart Search &amp; Filters
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img3.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-3"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      The system produces search results by implementing
                      sophisticated search functionality along with category
                      tools.
                    </p>
                  </div>
                </div>

                {/* Accordion 4 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Instant Buy &amp; Sell Requests
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img4.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-4"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Users can instantly start connecting by using quick
                      inquiry options through a single touch.
                    </p>
                  </div>
                </div>

                {/* Accordion 5 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Advanced Data Security
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img5.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-5"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      The system maintains safe merchandise transactions through
                      encryption methods combined with fraud detection.
                    </p>
                  </div>
                </div>

                {/* Accordion 6 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Verified Reviews &amp; Ratings
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img6.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-6"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Users can base their decisions on authentic feedback from
                      the platform.
                    </p>
                  </div>
                </div>

                {/* Accordion 7 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Timely Notifications &amp; Alerts
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img7.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-7"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Users need to receive automatic alerts about new listings
                      alongside their messages and current offers.
                    </p>
                  </div>
                </div>

                {/* Accordion 8 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Flexible Subscription Plans
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img8.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-8"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      The platform provides high-profile ads together with
                      special commercial privileges for sellers.
                    </p>
                  </div>
                </div>

                {/* Accordion 9 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Personalized Recommendations
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img9.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-9"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Recommend specific items that align with what users
                      previously bought.
                    </p>
                  </div>
                </div>

                {/* Accordion 10 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Insightful Blogs &amp; Articles
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img10.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-10"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      The platform provides market knowledge together with
                      buying and selling recommendations and industry data for
                      both groups.
                    </p>
                  </div>
                </div>

                {/* Accordion 11 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Customizable UI &amp; Dark Mode
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img11.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-11"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Enhance user experience with theme customization and dark
                      mode support for a comfortable browsing experience.
                    </p>
                  </div>
                </div>

                {/* Accordion 12 */}
                <div className="accordion-Main border-b border-[#E2F0FF]">
                  <h4 className="m-0 cursor-pointer !font-['Clash_Display'] text-[20px] font-[500] leading-[24px] text-black py-[18px]">
                    Multi-Language &amp; Currency Support
                  </h4>

                  <div className="hidden flex-col gap-[15px] pb-[20px]">
                    <img
                      src="src/assets/images/click-change-img12.png"
                      className="h-auto w-full object-contain"
                      alt="img-responsive-12"
                    />

                    <p className="m-0 !font-['Clash_Display'] text-[16px] font-normal leading-[24px] text-[rgba(0,0,0,0.8)]">
                      Allow users to browse in their selected language and
                      transact in multiple currencies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                <img src="src/assets/images/pay-way-img.png" alt="powered by img" className="w-full object-contain align-top" />
              </div>

              <div className="flex w-[calc(100%-632px)] max-w-full flex-col gap-5">
                <div className="flex items-center gap-3">
                  <img src="src/assets/images/subtitle-img.svg" alt="subtitle Img" />
                  <span className="!font-['DM_Sans'] text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
                    Pay your way, with confidence
                  </span>
                  <img src="src/assets/images/subtitle-img.svg" alt="subtitle Img" />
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
                  <a href="#" className="group flex items-center gap-[18px] rounded-[300px] bg-[linear-gradient(90deg,#016BD2_0%,#19B3F3_100%)] px-[5px] py-[5px] pl-[30px] font-['Golos_Text'] text-[20px] font-semibold leading-[24px] capitalize text-[rgba(255,255,255,0.8)] transition-all duration-[400ms] ease-in-out hover:bg-[linear-gradient(-90deg,#016BD2_0%,#19B3F3_100%)]" >
                    Explore Payment Options
                    <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white">
                      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" > <path fillRule="evenodd" clipRule="evenodd" d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z" fill="#18B1F2" /> </svg>
                    </span>
                  </a>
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
