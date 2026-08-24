import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const BuySell = () => {
  return (
    <>
      <Header />
    {/******* End-to-End BuySell Solution section start from here*****/}
      <section className="relative bg-white px-5 pb-[50px]">
        <div
          className="mx-auto max-w-[1820px] overflow-hidden rounded-[40px] bg-[#00234C] bg-cover bg-right-top bg-no-repeat px-5 py-[120px]"
          style={{
            backgroundImage:
              "url('src/assets/images/olx_bg-img.png')",
          }}
        >
          <div className="mx-auto max-w-[1420px]">
            <div className="flex flex-col gap-10">
              {/* Title Section */}
              <div className="flex flex-wrap gap-5">
                {/* Left Column */}
                <div className="flex w-[calc(100%-534px)] flex-col gap-5 max-lg:w-full">
                  <div className="flex items-center gap-5">
                    <img
                      src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                      alt="subtitle Img"
                      className="h-5 w-5 object-contain"
                    />

                    <span className="font-dm text-center text-[16px] font-semibold uppercase leading-[21px] text-white font-['DM_Sans',sans-serif]">
                      End-to-End BuySell Solution
                    </span>

                    <img
                      src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
                      alt="subtitle Img"
                      className="h-5 w-5 object-contain"
                    />
                  </div>

                  <h2 className="m-0 font-clash text-[60px] font-medium leading-[74px] text-white max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px] font-['Clash_Display',sans-serif]">
                    OLX Clone Development:
                    <br />
                    From Idea to Launch –
                    <br />
                    Full Solution
                  </h2>
                </div>

                {/* Right Column */}
                <div className="flex w-[514px] flex-col justify-center gap-5 max-lg:w-full">
                  <p className="m-0 font-clash text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px] !font-['Clash_Display',sans-serif]">
                    Launch a feature-rich OLX-style marketplace with a fully
                    customized web &amp; mobile solution. Enable users to buy,
                    sell, and connect seamlessly with advanced listings,
                    real-time chat, &amp; a powerful admin dashboard.
                  </p>
                </div>
              </div>

              {/* Feature Boxes */}
              <div className="flex flex-wrap gap-10 rounded-[20px] bg-[rgb(255_255_255_/_5%)] p-[30px] max-md:gap-5 max-md:p-5">
                {/* Box 1 */}
                <div className="flex w-[calc(25%-30px)] flex-col gap-5 border-r border-[rgb(255_255_255_/_14%)] pr-3 max-lg:w-[calc(50%-20px)] max-md:w-full max-md:border-r-0 max-md:border-b max-md:pb-5">
                  <img
                    src="src/assets/images/Application.svg"
                    alt="app olx icon"
                    className="h-[39px] w-[39px] object-contain"
                  />

                  <h6 className="m-0 font-clash text-[24px] font-medium leading-[30px] text-white max-md:text-[21px] !font-['Clash_Display',sans-serif]">
                    Application &amp; Website
                  </h6>

                  <p className="m-0 font-clash text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px] !font-['Clash_Display',sans-serif]">
                    Modern, responsive and user-friendly platform for buyers and
                    sellers.
                  </p>
                </div>

                {/* Box 2 */}
                <div className="flex w-[calc(25%-30px)] flex-col gap-5 border-r border-[rgb(255_255_255_/_14%)] pr-3 max-lg:w-[calc(50%-20px)] max-md:w-full max-md:border-r-0 max-md:border-b max-md:pb-5">
                  <img
                    src="src/assets/images/Chat.svg"
                    alt="app olx icon"
                    className="h-[39px] w-[39px] object-contain"
                  />

                  <h6 className="m-0 font-clash text-[24px] font-medium leading-[30px] text-white max-md:text-[21px] !font-['Clash_Display',sans-serif]">
                    Integrated Chat System
                  </h6>

                  <p className="m-0 font-clash text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px] !font-['Clash_Display',sans-serif]">
                    Real-time messaging &amp; negotiation between buyers and
                    sellers.
                  </p>
                </div>

                {/* Box 3 */}
                <div className="flex w-[calc(25%-30px)] flex-col gap-5 border-r border-[rgb(255_255_255_/_14%)] pr-3 max-lg:w-[calc(50%-20px)] max-md:w-full max-md:border-r-0 max-md:border-b max-md:pb-5">
                  <img
                    src="src/assets/images/Buy.svg"
                    alt="app olx icon"
                    className="h-[39px] w-[39px] object-contain"
                  />

                  <h6 className="m-0 font-clash text-[24px] font-medium leading-[30px] text-white max-md:text-[21px] !font-['Clash_Display',sans-serif]">
                    Buy &amp; Sell Listings
                  </h6>

                  <p className="m-0 font-clash text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px] !font-['Clash_Display',sans-serif]">
                    Powerful listing system to post, manage &amp; discover
                    products easily.
                  </p>
                </div>

                {/* Box 4 */}
                <div className="flex w-[calc(25%-30px)] flex-col gap-5 pr-0 max-lg:w-[calc(50%-20px)] max-md:w-full">
                  <img
                    src="src/assets/images/Management.svg"
                    alt="app olx icon"
                    className="h-[39px] w-[39px] object-contain"
                  />

                  <h6 className="m-0 font-clash text-[24px] font-medium leading-[30px] text-white max-md:text-[21px] !font-['Clash_Display',sans-serif]">
                    Management Dashboard
                  </h6>

                  <p className="m-0 font-clash text-[20px] font-normal leading-[30px] text-white max-md:text-[18px] max-md:leading-[28px] !font-['Clash_Display',sans-serif]">
                    Advanced admin dashboard to manage users, listings, and
                    transactions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
        {/******* End-to-End BuySell Solution section end here*****/}     

        <section className="relative px-5 max-sm:px-[15px]">
  <div className="mx-auto max-w-[1820px] rounded-[40px] bg-[linear-gradient(177.63deg,#F2F8FF_1.94%,rgba(248,251,255,0)_97.97%)] px-5 py-[120px] max-xl:py-[100px] max-lg:py-[80px] max-md:py-[60px] max-sm:rounded-[25px] max-sm:px-[15px] max-sm:py-[50px]">
    <div className="mx-auto max-w-[1440px]">
      <div className="flex items-start gap-[30px] max-lg:flex-col">

        {/* Left Column */}
        <div className="flex w-[calc(100%-790px)] flex-col gap-5 max-xl:w-[calc(100%-600px)] max-lg:w-full">

          {/* Subtitle */}
          <div className="flex items-center gap-5">
            <img
              src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
              alt="subtitle Img"
              className="h-5 w-5 object-contain"
            />

            <span className="font-dm text-center text-[16px] font-semibold uppercase leading-[21px] text-black">
              did you know
            </span>

            <img
              src="https://technodeviser.com/my-content/uploads/2026/07/subtitle-img.svg"
              alt="subtitle Img"
              className="h-5 w-5 object-contain"
            />
          </div>

          {/* Heading */}
          <h2 className="m-0 font-clash text-[60px] font-medium leading-[74px] text-black max-xl:text-[50px] max-xl:leading-[62px] max-md:text-[40px] max-md:leading-[50px] max-sm:text-[30px] max-sm:leading-[40px]">
            Online classifieds markets worldwide will achieve{" "}
            <span className="font-semibold text-[#21B5FF]">
              $380 Billion
            </span>{" "}
            by 2031
          </h2>

          {/* Description */}
          <div>
            <p className="m-0 font-clash text-[20px] font-normal leading-[30px] text-black max-md:text-[18px] max-md:leading-[28px]">
              The global online classifieds market is set to reach $380
              billion by 2031, fueled by growing internet usage, mobile
              adoption, and increasing demand for digital marketplaces. From
              jobs and real estate to vehicles and consumer goods, online
              classifieds platforms continue to transform how people buy,
              sell, and connect worldwide.
            </p>
          </div>

          {/* Button */}
          <div className="mt-1">
            <a
              href="#"
              className="group inline-flex items-center gap-3 rounded-full bg-[#18B1F2] px-[28px] py-[15px] font-clash text-[18px] font-medium leading-[24px] text-white transition-all duration-300 hover:bg-[#21B5FF]"
            >
              Build Classifieds App

              <span className="flex h-[17px] w-[17px] items-center justify-center">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.414488 15.7231C0.155444 15.464 0.00653691 15.1161 0.000523683 14.7557C-0.00548954 14.3954 0.131884 14.0522 0.382424 13.8017L11.3273 2.85684L3.07879 2.72111C2.718 2.71509 2.3696 2.566 2.11023 2.30663C1.85086 2.04726 1.70177 1.69885 1.69574 1.33807C1.68972 0.977284 1.82727 0.633667 2.07813 0.382811C2.32898 0.131954 2.6726 -0.00559275 3.03339 0.000428067L14.5617 0.192814C14.7404 0.19557 14.918 0.233557 15.0843 0.304596C15.2506 0.375636 15.4023 0.478334 15.5308 0.606807C15.6592 0.73528 15.7619 0.887004 15.833 1.05329C15.904 1.21958 15.942 1.39716 15.9448 1.57586L16.1371 13.1042C16.1432 13.465 16.0056 13.8086 15.7548 14.0594C15.5039 14.3103 15.1603 14.4478 14.7995 14.4418C14.4387 14.4358 14.0903 14.2867 13.8309 14.0273C13.5716 13.768 13.4225 13.4196 13.4165 13.0588L13.2807 4.8103L2.33588 15.7551C2.08534 16.0057 1.74215 16.1431 1.38182 16.137C1.02149 16.131 0.673532 15.9821 0.414488 15.7231Z"
                    fill="white"
                  />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex w-[760px] max-xl:w-[600px] max-lg:w-full">
          <img
            src="src/assets/images/you-know-imgg.png"
            alt="growth_img"
            className="h-auto w-full object-contain"
          />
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
