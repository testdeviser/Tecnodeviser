import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import {  tickIcon } from "../data/caseStudies.data";
import { caseBanner } from "../assets/images/caseStudies.images";

const PPCExecutive = () => {
  return (
    <>
      <Header />
        {/************ Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
					<div className="abt_lft-section w-[calc(100%-764px)] pt-[84px] pb-[126px] flex flex-col gap-5 max-xl:w-[calc(100%-630px)] max-xl:pb-[90px] max-lg:w-[calc(50%-10px)] max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px]">
						<div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
							<span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
								Paid Ads & Growth
							</span>
						</div>
						
						<div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5">
							<h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">PPC Executive </h1>
                <div className="flex flex-wrap items-center gap-3 text-[15px] max-sm:gap-[5px]">
                <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#217EB9]/15 bg-[#217EB9]/[4%] px-5 py-3 max-xl:p-[5px_10px] max-xl:rounded-[5px]">
                  <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Location:</span>
                  <span className="text-[18px] leading-[29px] text-[#111111] font-semibold max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    Mohali, Punjab
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#217EB9]/15 bg-[#217EB9]/[4%] px-5 py-3  max-xl:p-[5px_10px] max-xl:rounded-[5px]">
                  <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">Job Type:</span>
                  <span className="text-[18px] leading-[29px] text-[#111111] font-semibold max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">Full-Time</span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#217EB9]/15 bg-[#217EB9]/[4%] px-5 py-3  max-xl:p-[5px_10px] max-xl:rounded-[5px]">
                  <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">Experience:</span>
                  <span className="text-[18px] leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] font-semibold">1-3 Years</span>
                </div>
              </div>
							<p className="font-['DM_Sans'] font-normal text-[20px] leading-[160%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">Techno Deviser is looking for a creative and result-driven PPC Executive to manage and optimize paid campaigns across Google AdWords, Meta (Facebook & Instagram), LinkedIn, and other Social Media Platforms. You will play a key role in driving targeted traffic, generating quality leads, and achieving advertising goals through strategic campaign management.

</p>
						</div>
					</div>

					<div className="abt_ryt-section relative z-[1] w-[690px] rounded-full flex items-center justify-center pt-[30px] px-[108px] max-xl:w-[600px] max-lg:w-[calc(50%-10px)] max-md:hidden"> 
						<div className="absolute top-0 left-1/2 w-[690px] h-[690px] max-xl:w-[600px] max-xl:h-[600px] max-lg:w-[470px] max-lg:h-[470px] bg-gradient-to-b from-[#0080BE] to-[rgba(0,128,190,0)] z-0 opacity-10 rounded-[500px] -translate-x-1/2"></div>
						 <img src={caseBanner} alt="About TechnoDeviser" className="w-full h-full object-cover align-top aspect-[474/510]" />
					</div>
				</div>
			</div>
		</section>
      {/************* Hero Banner end *************/}

      <section
        className="relative w-full  py-[120px] text-[#111111] max-xl:py-[80px] max-lg:py-[70px] max-md:py-[50px] max-sm:py-[50px] bg-[#fff] z-[1]"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[60px] lg:flex-row lg:justify-between max-xl:gap-[40px] max-lg:gap-[20px] max-sm:gap-[15px]">
            {/* LEFT CONTENT */}
            <div className="w-full lg:w-[calc(100%-520px)] space-y-8 max-xl:lg:w-[calc(100%-470px)] max-sm:space-y-6">
              {/* Back to Careers */}
          
            
              {/* Main Content */}
              <div className="space-y-6 text-[16px] leading-[26px] text-black max-sm:text-[15px] max-sm:leading-[24px]">
           
               

                {/* Responsibilities */}
                <div className="space-y-3">
                  <h2 className="font-['Instrument_Sans'] text-[40px] font-semibold leading-[120%] text-[#111] max-xl:text-[34px] max-lg:text-[30px] max-md:text-[26px] max-sm:text-[22px] mb-[20px] max-sm:[15px]">
                    Responsibilities:
                  </h2>

                  <ul className="m-0 list-none space-y-2.5 p-0">
                    {[
                      <>
                        Plan, execute, and optimize paid advertising campaigns
                        across{" "}
                        <strong className="font-semibold">
                          Google Ads (AdWords), Meta Ads (Facebook & Instagram),
                          LinkedIn Ads,
                        </strong>{" "}
                        and other relevant platforms.
                      </>,
                      <>
                        Monitor daily performance, manage budgets, track
                        conversions, and ensure campaigns meet set KPIs.
                      </>,
                      <>
                        Perform keyword research, audience targeting, and
                        remarketing setup.
                      </>,
                      <>
                        Coordinate with the design team to develop compelling ad
                        creatives.
                      </>,
                      <>
                        Conduct A/B testing on ad creatives, copy and landing
                        pages to improve campaign performance.
                      </>,
                      <>
                        Analyze data and prepare detailed performance reports
                        with insights and optimization suggestions.
                      </>,
                      <>
                        Stay updated with platform changes and implement best
                        practices to improve campaign outcomes.
                      </>,
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3 ">
                        <span><img src={tickIcon} alt="tick" className="w-6 h-6 max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px] mt-[3px]" /></span>
                        <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] w-[calc(100%-36px)]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div className="space-y-3">
                  <h2 className="font-['Instrument_Sans'] text-[40px] font-semibold leading-[120%] text-[#111] max-xl:text-[34px] max-lg:text-[30px] max-md:text-[26px] max-sm:text-[22px] mb-[20px] max-sm:mb-[15px]">
                    Requirements:
                  </h2>

                  <ul className="m-0 list-none space-y-2.5 p-0">
                    {[
                      <>
                        Proven hands-on experience with{" "}
                        <strong className="font-semibold">
                          Google AdWords and Meta Ads platforms.
                        </strong>
                      </>,
                      <>
                        Strong ability to manage end-to-end paid ad campaigns
                        independently.
                      </>,
                      <>
                        Proficiency in keyword strategy, audience segmentation,
                        and retargeting techniques.
                      </>,
                      <>
                        Skilled in{" "}
                        <strong className="font-semibold">
                          Google Analytics, conversion tracking,
                        </strong>{" "}
                        and performance monitoring.
                      </>,
                      <>
                        Advanced Excel skills and experience with data analysis.
                      </>,
                      <>
                        Strong analytical thinking and problem-solving
                        abilities.
                      </>,
                      <>Excellent written and verbal communication skills.</>,
                      <>
                        Creative mindset with a keen eye for detail and
                        performance-driven approach.
                      </>,
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span><img src={tickIcon} alt="tick" className="w-6 h-6 max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px] mt-[3px]" /></span>
                        <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] w-[calc(100%-36px)]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Preferred Qualifications */}
                <div className="space-y-3">
                  <h2 className="font-['Instrument_Sans'] text-[40px] font-semibold leading-[120%] text-[#111] max-xl:text-[34px] max-lg:text-[30px] max-md:text-[26px] max-sm:text-[22px] mb-[20px] max-sm:mb-[15px]">
                    Preferred Qualifications (Optional):
                  </h2>

                  <ul className="m-0 list-none space-y-2.5 p-0">
                    <li className="flex items-start gap-3">
                      <span><img src={tickIcon} alt="tick" className="w-6 h-6 max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px] mt-[3px]" /></span>
                      <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] w-[calc(100%-36px)]">
                        Experience with tools like SEMrush, Ahrefs, or HubSpot.
                      </span>
                    </li>

                    <li className="flex items-start gap-3">
                      <span> <img src={tickIcon} alt="tick" className="w-6 h-6 max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px] mt-[3px]"  /></span>
                      <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] w-[calc(100%-36px)]">
                        Previous work on e-commerce or lead generation
                        campaigns.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Note */}
                <div className="space-y-2 rounded-[10px] border border-[#217EB9]/20 bg-[#217EB9]/[4%] p-[20px] max-lg:p-5 max-sm:rounded-[10px] max-sm:p-[15px]">
                  <h3 className="text-[32px] leading-[45px] font-semibold text-[#111111] max-lg:text-[26px] max-lg:leading-[34px] max-md:text-[22px] max-md:leading-[30px] max-sm:text-[22px] max-md:leading-[30px]">
                    Note:
                  </h3>

                  <p className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    All interested and qualified candidates are encouraged to
                    send their CVs to{" "}
                    <a
                      href="mailto:hr@technodeviser.com"
                      className="font-medium text-[#217EB9] underline transition-colors duration-300 hover:text-[#047AF9]"
                    >
                      hr@technodeviser.com
                    </a>{" "}
                    with the position title in the subject line. We appreciate
                    all applications; however, only shortlisted candidates will
                    be contacted for an interview.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT APPLICATION FORM */}
            <div className="w-full shrink-0 lg:w-[460px] max-xl:lg:w-[420px] ">
              <div className="sticky top-[100px] rounded-2xl border border-[#217EB9]/20 bg-gradient-to-b from-[#f8fbff] to-white p-[30px] shadow-[0_12px_35px_rgba(17,17,17,0.06)] max-xl:p-[30px] max-lg:p-[24px] max-sm:rounded-[10px] max-sm:p-[15px]">
                {/* Form Heading */}
                <div className="mb-4 flex items-start gap-4 max-sm:mb-[15px]">


                  <h2 className="m-0 font-['Clash_Display',sans-serif] text-[24px] font-medium leading-[32px] capitalize max-lg:text-[20px] max-lg:leading-[30px] max-md:text-[18px] max-md:leading-[28px] max-sm:text-[16px] max-sm:leading-[26px]">
                    Interested? <br/> Apply
                  
                    for this position:
                  </h2>
                </div>

                {/* Application Form */}
                <form
                  action=""
                  method="post"
                  encType="multipart/form-data"
                  id="cv"
                  onSubmit={(event) => {
                    const form = event.currentTarget;
                    const nameInput = form.elements.namedItem("name") as HTMLInputElement | null;
                    if (nameInput) nameInput.value = nameInput.value.replace(/\s+/g, " ").trim();
                  }}
                  className="space-y-5"
                >
                  <input type="hidden" name="position" value="PPC Executive" />

                  <input type="hidden" name="career" value="PPC Executive" />

                  {/* Name */}
                  <div className="space-y-1.5 max-sm:mb-[15px]">
                    <label
                      htmlFor="name"
                      className="block text-base font-normal text-[#111111]"
                    >
                      Your Name:
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="John"
                      required
                      className="h-[46px] w-full rounded-lg border-[0.5px] border-[#217EB9]/[24%] bg-white/40 px-4 text-base font-normal text-[#111111] outline-none backdrop-blur-2xl transition-colors duration-300 placeholder:text-black/70 focus:border-[#217EB9] max-sm:h-11 max-sm:text-[15px]"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5 max-sm:mb-[15px]">
                    <label
                      htmlFor="email"
                      className="block text-base font-normal text-[#111111]"
                    >
                      Your E-Mail:
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="jdoe@sample.com"
                      required
                      className="h-[46px] w-full rounded-lg border-[0.5px] border-[#217EB9]/[24%] bg-white/40 px-4 text-base font-normal text-[#111111] outline-none backdrop-blur-2xl transition-colors duration-300 placeholder:text-black/70 focus:border-[#217EB9] max-sm:h-11 max-sm:text-[15px]"
                    />
                  </div>

                  {/* Portfolio */}
                  <div className="space-y-1.5 max-sm:mb-[15px]">
                    <label
                      htmlFor="portfolio"
                      className="block text-base font-normal text-[#111111]"
                    >
                      Linkedin or Portfolio Link:
                    </label>

                    <input
                      type="text"
                      id="portfolio"
                      name="portfolio"
                      placeholder="https://"
                      required
                      className="h-[46px] w-full rounded-lg border-[0.5px] border-[#217EB9]/[24%] bg-white/40 px-4 text-base font-normal text-[#111111] outline-none backdrop-blur-2xl transition-colors duration-300 placeholder:text-black/70 focus:border-[#217EB9] max-sm:h-11 max-sm:text-[15px]"
                    />
                  </div>

                  {/* CV Upload */}
                  <div className="space-y-1.5 max-sm:mb-[15px]">
                    <label
                      htmlFor="cvFile"
                      className="block text-base font-normal text-[#111111]"
                    >
                      Attach CV:
                    </label>

                    <input
                      id="cvFile"
                      type="file"
                      name="cvFile"
                      accept=".doc,.docx,application/pdf"
                      required
                      className="cursor-pointer block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-[#217EB9]/10 file:px-4 file:py-2.5 file:text-xs file:font-semibold file:text-[#016bd2] hover:file:bg-[#217EB9]/20"
                    />
                  </div>

                  {/* Submit */}
                  <div className="pt-3 max-sm:pt-[0]">
                    <button
                      type="submit"
                      className="flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-3 text-[18px] font-medium leading-normal text-white transition-all duration-300 hover:from-[#217EB9] hover:to-[#00BFD0] max-lg:py-[9px] max-lg:text-[16px] max-lg:leading-[24px]"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PPCExecutive;
