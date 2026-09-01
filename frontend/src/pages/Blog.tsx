import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";


const Blog = () => {
  return (
    <>
      <Header />
      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative bg-[#217EB9]/[3%]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px] flex">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
                  Blog
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  {" "}
                  Insights, Ideas & Innovation That Drive Digital Growth{" "}
                </h1>
                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  Stay ahead with expert insights on AI, website development,
                  mobile applications, UI/UX design, digital marketing, emerging
                  technologies, and business transformation. Our blog is
                  designed to help entrepreneurs, startups, and enterprises make
                  smarter technology decisions and stay competitive in an
                  ever-evolving digital world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}
      {/******* Blog section start from here ***********/}
      <section className="py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="flex flex-wrap gap-[40px] max-xl:gap-[30px] max-lg:gap-[20px]">
            {/* LEFT SECTION */}
            <div className="w-[calc(100%-570px)] max-xl:w-[calc(100%-480px)] max-lg:w-[calc(100%-370px)] max-md:w-[100%] max-md:order-2">
              <div className="flex flex-wrap gap-[40px] max-xl:gap-[20px] max-sm:gap-[15px]">
                {/* POST 1 */}
                <a
                  href="#"
                  className="w-[calc(50%-20px)] transition-all duration-300 ease-in-out group max-xl:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
                >
                  <div className="overflow-hidden rounded-[12px] max-sm:rounded-[10px]">
                    <img
                      src="src/assets/images/pst-1.png"
                      alt="post"
                      className="w-full aspect-[534/430] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                    />
                  </div>

                  <div className="p-[24px] w-[calc(100%-48px)] mx-auto mt-[-73px] rounded-[8px] bg-white/80 backdrop-blur-[8px] flex flex-col gap-[8px] relative z-[1] max-xl:p-[20px] max-lg:w-[calc(100%-30px)] max-sm:p-[15px]">
                    <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[140%] uppercase text-[#111] opacity-70 max-sm:text-[14px] max-sm:leading-[20px]">
                      February 8, 2024
                    </span>

                    <h5 className="font-['Instrument_Sans'] font-medium text-[24px] leading-[140%] capitalize text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text:[18px] max-lg:leading:[26px] max-sm:text-[16px] max-sm:leading-[24px] ">
                      Why Deviser Shield Gives Website Owners Better Control
                    </h5>
                  </div>
                </a>

                {/* POST 2 */}
                <a
                  href="#"
                  className="w-[calc(50%-20px)] transition-all duration-300 ease-in-out group max-xl:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
                >
                  <div className="overflow-hidden rounded-[12px] max-sm:rounded-[10px]">
                    <img
                      src="src/assets/images/pst-2.png"
                      alt="post"
                      className="w-full aspect-[534/430] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                    />
                  </div>

                  <div className="p-[24px] w-[calc(100%-48px)] mx-auto mt-[-73px] rounded-[8px] bg-white/80 backdrop-blur-[8px] flex flex-col gap-[8px] relative z-[1]  max-xl:p-[20px] max-lg:w-[calc(100%-30px)] max-sm:p-[15px]">
                    <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[140%] uppercase text-[#111] opacity-70 max-sm:text-[14px] max-sm:leading-[20px]">
                      February 8, 2024
                    </span>

                    <h5 className="font-['Instrument_Sans'] font-medium text-[24px] leading-[140%] capitalize text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text:[18px] max-lg:leading:[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                      Why Your Business Website Needs More Than Just Free Tools
                    </h5>
                  </div>
                </a>

                {/* POST 3 */}
                <a
                  href="#"
                  className="w-[calc(50%-20px)] transition-all duration-300 ease-in-out group max-xl:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
                >
                  <div className="overflow-hidden rounded-[12px] max-sm:rounded-[10px]">
                    <img
                      src="src/assets/images/pst-3.png"
                      alt="post"
                      className="w-full aspect-[534/430] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                    />
                  </div>

                  <div className="p-[24px] w-[calc(100%-48px)] mx-auto mt-[-73px] rounded-[8px] bg-white/80 backdrop-blur-[8px] flex flex-col gap-[8px] relative z-[1] max-xl:p-[20px] max-lg:w-[calc(100%-30px)] max-sm:p-[15px]">
                    <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[140%] uppercase text-[#111] opacity-70 max-sm:text-[14px] max-sm:leading-[20px]">
                      February 8, 2024
                    </span>

                    <h5 className="font-['Instrument_Sans'] font-medium text-[24px] leading-[140%] capitalize text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text:[18px] max-lg:leading:[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                      How Web Development Helps Businesses Grow Online
                    </h5>
                  </div>
                </a>

                {/* POST 4 */}
                <a
                  href="#"
                  className="w-[calc(50%-20px)] transition-all duration-300 ease-in-out group max-xl:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
                >
                  <div className="overflow-hidden rounded-[12px] max-sm:rounded-[10px]">
                    <img
                      src="src/assets/images/pst-4.png"
                      alt="post"
                      className="w-full aspect-[534/430] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                    />
                  </div>

                  <div className="p-[24px] w-[calc(100%-48px)] mx-auto mt-[-73px] rounded-[8px] bg-white/80 backdrop-blur-[8px] flex flex-col gap-[8px] relative z-[1] max-xl:p-[20px] max-lg:w-[calc(100%-30px)] max-sm:p-[15px]">
                    <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[140%] uppercase text-[#111] opacity-70 max-sm:text-[14px] max-sm:leading-[20px]">
                      February 8, 2024
                    </span>

                    <h5 className="font-['Instrument_Sans'] font-medium text-[24px] leading-[140%] capitalize text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text:[18px] max-lg:leading:[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                      How AI Agents Will Change Business Websites in 2026
                    </h5>
                  </div>
                </a>

                {/* POST 5 */}
                <a
                  href="#"
                  className="w-[calc(50%-20px)] transition-all duration-300 ease-in-out group max-xl:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
                >
                  <div className="overflow-hidden rounded-[12px] max-sm:rounded-[10px]">
                    <img
                      src="src/assets/images/pst-5.png"
                      alt="post"
                      className="w-full aspect-[534/430] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                    />
                  </div>

                  <div className="p-[24px] w-[calc(100%-48px)] mx-auto mt-[-73px] rounded-[8px] bg-white/80 backdrop-blur-[8px] flex flex-col gap-[8px] relative z-[1] max-xl:p-[20px] max-lg:w-[calc(100%-30px)] max-sm:p-[15px]">
                    <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[140%] uppercase text-[#111] opacity-70 max-sm:text-[14px] max-sm:leading-[20px]">
                      February 8, 2024
                    </span>

                    <h5 className="font-['Instrument_Sans'] font-medium text-[24px] leading-[140%] capitalize text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text:[18px] max-lg:leading:[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                      Signs Your Business Needs a Website Redesign in 2026
                    </h5>
                  </div>
                </a>

                {/* POST 6 */}
                <a
                  href="#"
                  className="w-[calc(50%-20px)] transition-all duration-300 ease-in-out group max-xl:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
                >
                  <div className="overflow-hidden rounded-[12px] max-sm:rounded-[10px]">
                    <img
                      src="src/assets/images/pst-6.png"
                      alt="post"
                      className="w-full aspect-[534/430] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                    />
                  </div>

                  <div className="p-[24px] w-[calc(100%-48px)] mx-auto mt-[-73px] rounded-[8px] bg-white/80 backdrop-blur-[8px] flex flex-col gap-[8px] relative z-[1] max-xl:p-[20px] max-lg:w-[calc(100%-30px)] max-sm:p-[15px]">
                    <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[140%] uppercase text-[#111] opacity-70 max-sm:text-[14px] max-sm:leading-[20px]">
                      February 8, 2024
                    </span>

                    <h5 className="font-['Instrument_Sans'] font-medium text-[24px] leading-[140%] capitalize text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text:[18px] max-lg:leading:[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                      Why AI Is Becoming Essential for Businesses
                    </h5>
                  </div>
                </a>

                {/* POST 7 */}
                <a
                  href="#"
                  className="w-[calc(50%-20px)] transition-all duration-300 ease-in-out group max-xl:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
                >
                  <div className="overflow-hidden rounded-[12px] max-sm:rounded-[10px]">
                    <img
                      src="src/assets/images/pst-7.png"
                      alt="post"
                      className="w-full aspect-[534/430] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                    />
                  </div>

                  <div className="p-[24px] w-[calc(100%-48px)] mx-auto mt-[-73px] rounded-[8px] bg-white/80 backdrop-blur-[8px] flex flex-col gap-[8px] relative z-[1] max-xl:p-[20px] max-lg:w-[calc(100%-30px)] max-sm:p-[15px]">
                    <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[140%] uppercase text-[#111] opacity-70 max-sm:text-[14px] max-sm:leading-[20px]">
                      February 8, 2024
                    </span>

                    <h5 className="font-['Instrument_Sans'] font-medium text-[24px] leading-[140%] capitalize text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text:[18px] max-lg:leading:[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                      Why AI Is Becoming Essential for Businesses
                    </h5>
                  </div>
                </a>

                {/* POST 8 */}
                <a
                  href="#"
                  className="w-[calc(50%-20px)] transition-all duration-300 ease-in-out group max-xl:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
                >
                  <div className="overflow-hidden rounded-[12px] max-sm:rounded-[10px]">
                    <img
                      src="src/assets/images/pst-8.png"
                      alt="post"
                      className="w-full aspect-[534/430] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                    />
                  </div>

                  <div className="p-[24px] w-[calc(100%-48px)] mx-auto mt-[-73px] rounded-[8px] bg-white/80 backdrop-blur-[8px] flex flex-col gap-[8px] relative z-[1]  max-xl:p-[20px] max-lg:w-[calc(100%-30px)] max-sm:p-[15px]">
                    <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[140%] uppercase text-[#111] opacity-70 max-sm:text-[14px] max-sm:leading-[20px]">
                      February 8, 2024
                    </span>

                    <h5 className="font-['Instrument_Sans'] font-medium text-[24px] leading-[140%] capitalize text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text:[18px] max-lg:leading:[26px]  max-sm:text-[16px] max-sm:leading-[24px]">
                      Why Deviser Shield Gives Website Owners Better Control
                    </h5>
                  </div>
                </a>
              </div>
               <nav class="pagination-blog mt-12 max-xl:mt-[20px]" aria-label="Blog Pagination" >
                <ul class="flex justify-center gap-3 items-center">
                  <li class="flex"> <a href="#" class="flex h-12 w-12 items-center justify-center rounded-lg border border-transparent px-[10px] py-[13px] text-base font-medium leading-[22px] text-[#ddd]" > Prev </a> </li>
                  <li class="flex"> <a href="#" class="flex h-12 w-12 items-center justify-center rounded-lg border border-[#F1F1F1] bg-[#217EB9] px-[10px] py-[13px] text-base font-medium leading-[22px] !text-white  max-sm:h-[40px] max-sm:w-[40px]" > 1 </a> </li>
                  <li class="flex"> <a href="#" class="flex h-12 w-12 items-center justify-center rounded-lg border border-[#F1F1F1] px-[10px] py-[13px] text-base font-medium leading-[22px] text-[#333333]   max-sm:h-[40px] max-sm:w-[40px]" > 2 </a> </li>
                  <li class="flex"> <a href="#" class="flex h-12 w-12 items-center justify-center rounded-lg border border-transparent px-[10px] py-[13px] text-base font-medium leading-[22px] text-[#333333]" > Next </a> </li>
                 </ul>
              </nav>
            </div>

            {/* RIGHT SECTION */}
            <div className="w-[530px] flex flex-col gap-[24px] max-xl:w-[450px] max-lg:w-[350px] max-lg:gap-[15px] max-md:w-[100%] max-md:order-1">
              {/* SEARCH */}
              <div>
                 <input type="search" name="search" placeholder="Search blogs..." className=" w-full rounded-[16px] border-[0.5px] border-[rgba(33,126,185,0.24)] bg-white bg-[url('src/assets/images/search.svg')] bg-no-repeat bg-[position:center_right_24px] px-6 py-[18px] pr-[70px] font-['Instrument_Sans'] text-[20px] font-normal leading-[150%] text-[#111111] outline-none placeholder:text-[#111111] max-lg:text-[18px] max-lg:py-[12px] max-lg:px-[15px_60px] max-lg:bg-[position:center_right_15px] max-sm:py-[8px] max-sm:rounded-[10px]" />
              </div>

              {/* CATEGORIES */}
              <div className="p-[24px] rounded-[16px] bg-[#217EB914] max-lg:p-[15px] max-sm:rounded-[10px]">
                <h5 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111] pb-[20px] border-b border-[rgb(33_126_185_/_20%)] mb-[12px] max-lg:text-[20px] max-lg:leading-[28px] max-lg:pb-[15px]">
                  Categories
                </h5>

                <div>
                  <ul className="flex flex-col gap-[12px] max-sm:gap-[8px ]">
                    {[
                      ["All", "(200)"],
                      ["Web Development", "(26)"],
                      ["App Development", "(12)"],
                      ["Artificial Intelligence", "(55)"],
                      ["Web Design", "(43)"],
                      ["UI/UX Design", "(36)"],
                      ["Branding", "(08)"],
                      ["PPC", "(21)"],
                      ["SEO", "(05)"],
                      ["Product Design", "(63)"],
                      ["Digital Marketing", "(25)"],
                      ["Cyber Security", "(16)"],
                    ].map(([name, number]) => (
                      <li key={name}>
                        <a
                          href="#"
                          className="pl-[32px] flex items-center justify-between relative font-['Instrument_Sans'] font-normal text-[18px] leading-[150%] text-[#111] opacity-70 transition-all duration-400 ease-in-out hover:text-[#217EB9] hover:opacity-100 hover:font-medium group max-lg:text-[16px] max-lg:leading-[24px] max-sm:pl-[26px]"
                        >
                          <span className="absolute left-0 top-[2px] w-[20px] h-[20px] bg-[url('src/assets/images/arrow-in.svg')] bg-[length:20px] bg-no-repeat transition-all duration-400 ease-in-out group-hover:left-[5px] group-hover:invert-[38%] group-hover:sepia-[70%] group-hover:saturate-[1000%] group-hover:hue-rotate-[165deg] group-hover:brightness-[85%] group-hover:contrast-[90%] max-sm:bg-[length:18px] max-sm:w-[18px] h-[18px]" />

                          <span>{name}</span>
                          <span>{number}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* POPULAR TOPICS */}
              <div className="p-[24px] rounded-[16px] bg-[#217EB914] flex flex-col gap-[20px] max-lg:p-[15px] max-lg:gap-[15px] max-sm:rounded-[10px]">
                <h5 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111] max-lg:text-[20px] max-lg:leading-[28px]">
                  Popular Topics
                </h5>

                <ul className="flex flex-wrap gap-x-[12px] gap-y-[16px] max-lg:gap-[10px]">
                  {[
                    "Mobile Apps",
                    "UI/UX Design",
                    "Cybersecurity",
                    "SEO",
                    "WordPress",
                    "React Development",
                    "Shopify Development",
                    "Performance Optimization",
                    "Business Automation",
                    "Next.js",
                    "Cloud Computing",
                    "Digital Transformation",
                  ].map((topic) => (
                    <li key={topic} className="flex">
                      <a
                        href="#"
                        className="font-['DM_Sans'] font-normal text-[14px] leading-[160%] text-center text-[#111] px-[16px] py-[4px] bg-[#217EB91F] rounded-[100px] transition-all duration-400 ease-in-out hover:bg-[#217EB9] hover:text-white max-lg:p-[4px_10px]"
                      >
                        {topic}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* LATEST BLOGS */}
              <div className="p-[24px] rounded-[16px] bg-[#217EB914] max-lg:p-[15px] max-sm:rounded-[10px]">
                <h5 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111] pb-[16px] border-b border-[rgb(33_126_185_/_20%)] mb-[16px] max-lg:text-[20px] max-lg:leading-[28px] max-lg:pb-[15px] max-lg:mb-[15px]">
                  Latest Blogs
                </h5>

                <div className="flex flex-col gap-[24px] max-lg:gap-[15px]">
                  {[
                    [
                      "pst-9.png",
                      "What Google’s AI Announcements Mean for Businesses",
                    ],
                    ["pst-10.png", "Google Performance Max Campaigns in 2026"],
                    [
                      "pst-11.png",
                      "How Businesses Can Turn Conversations into Conversions",
                    ],
                    [
                      "pst-12.png",
                      "Why Every Business Needs an AI-Ready Website in 2026",
                    ],
                    [
                      "pst-13.png",
                      "AI tools help small businesses save time and gain leads",
                    ],
                  ].map(([image, title]) => (
                    <a
                      href="#"
                      key={title}
                      className="flex gap-[16px] transition-all duration-400 ease-in-out group"
                    >
                      <div className="w-[160px] overflow-hidden rounded-[8px] shrink-0 max-lg:w-[100px]">
                        <img
                          src={`src/assets/images/${image}`}
                          alt="post"
                          className="w-full h-full aspect-[160/116] object-cover transition-all duration-400 ease-in-out group-hover:scale-110"
                        />
                      </div>

                      <div className="w-[calc(100%-176px)] py-[10px] flex flex-col justify-between max-lg:w-[calc(100%-116px)]">
                        <h6 className="font-['Instrument_Sans'] font-medium text-[18px] leading-[150%] text-[#111] transition-all duration-400 ease-in-out group-hover:text-[#217EB9] max:lg-[16px] max-lg:leading-[24px] max-sm:leading-[20px] max-sm:text-[14px]">
                          {title}
                        </h6>

                        <span className="font-['Instrument_Sans'] font-medium text-[16px] leading-[150%] underline text-[#217EB9] transition-all duration-400 ease-in-out group-hover:text-[#111] max-lg:text-[14px] max-lg:leading-[20px]">
                          View Full Blog
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/******* Blog section end here ***********/}
      <Footer />
    </>
  );
};

export default Blog;
