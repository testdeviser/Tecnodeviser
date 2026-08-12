import { useParams, Link } from "react-router-dom";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import { caseStudies, tickIcon } from "../data/caseStudies.data";

const SingleCaseStudy = () => {
  const { id } = useParams<{ id: string }>();
  const study = caseStudies.find((s) => s.id === id);

  // 404-style fallback
  if (!study) {
    return (
      <div>
        <Header />
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-5">
          <h1 className="font-['Instrument_Sans'] font-bold text-[48px] leading-[58px] text-[#111111] text-center max-sm:text-[32px] max-sm:leading-[40px]">
            Case Study Not Found
          </h1>
          <p className="font-['DM_Sans'] text-[18px] leading-[29px] text-[#111111]/70 text-center max-sm:text-[16px]">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/case-studies"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 hover:opacity-90"
          >
            Back to Case Studies
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />

      {/************ Hero Section ************/}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap items-center gap-10 py-[84px] max-xl:py-[70px] max-xl:gap-[30px] max-lg:py-[50px] max-lg:gap-[20px] max-md:py-[40px] max-sm:py-[30px]">

            {/* Left – text */}
            <div className="w-[calc(100%-690px)] flex flex-col gap-5 max-xl:w-[calc(50%-15px)] max-xl:gap-[15px] max-lg:w-full max-md:gap-[10px]">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 text-[14px] leading-[22px] text-[#111111]/50 font-['DM_Sans']">
                <Link to="/case-studies" className="hover:text-[#217EB9] transition-colors duration-200">
                  Case Studies
                </Link>
                <span>/</span>
                <span className="text-[#217EB9]">{study.title}</span>
              </nav>

              {/* Industry badge */}
              <span className="w-max px-4 py-1 text-[14px] leading-[22px] font-normal text-[#217EB9] border border-[#217EB9] rounded-full">
                {study.industry}
              </span>

              <h1 className="font-['Instrument_Sans'] font-bold text-[56px] leading-[120%] text-[#111111] max-xl:text-[46px] max-xl:leading-[56px] max-lg:text-[40px] max-lg:leading-[50px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                {study.title}
              </h1>
              <h2 className="font-['Instrument_Sans'] font-semibold text-[26px] leading-[120%] text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-lg:text-[20px] max-lg:leading-[28px] max-md:text-[18px] max-md:leading-[26px]">
                {study.subtitle}
              </h2>
              <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111]/80 max-lg:text-[16px] max-lg:leading-[26px] max-sm:leading-[24px]">
                {study.description}
              </p>
            </div>

            {/* Right – hero image */}
            <div className="w-[650px] max-xl:w-[calc(50%-15px)] max-lg:w-[70%] max-lg:mx-auto max-md:w-full relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-gradient-to-b from-[#0080BE] to-transparent opacity-10 rounded-full z-0 max-xl:w-[420px] max-xl:h-[420px] max-lg:w-[350px] max-lg:h-[350px]" />
              <img
                src={study.heroImage}
                alt={study.title}
                className="relative z-[1] w-full object-contain"
              />
            </div>

          </div>
        </div>
      </section>
      {/************ Hero Section End ************/}

      {/************ Project Overview ************/}
      <section className="relative bg-white py-[80px] max-xl:py-[60px] max-lg:py-[50px] max-md:py-[40px] max-sm:py-[30px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap items-center gap-10 max-xl:gap-[30px] max-lg:gap-[20px]">

            {/* Left – screens */}
            <div className="w-[calc(50%-20px)] max-xl:w-[calc(50%-15px)] max-lg:w-full max-lg:max-w-[500px] max-lg:mx-auto">
              <img
                src={study.overviewImage}
                alt={`${study.title} screens`}
                className="w-full object-contain"
              />
            </div>

            {/* Right – content */}
            <div className="w-[calc(50%-20px)] flex flex-col gap-6 max-xl:w-[calc(50%-15px)] max-xl:gap-[20px] max-lg:w-full">
              <h2 className="font-['Instrument_Sans'] font-bold text-[44px] leading-[54px] text-[#111111] max-xl:text-[38px] max-xl:leading-[46px] max-lg:text-[32px] max-lg:leading-[40px] max-md:text-[26px] max-md:leading-[34px]">
                Project Overview
              </h2>

              {study.overviewText.map((para, i) => (
                <p
                  key={i}
                  className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]"
                >
                  {para}
                </p>
              ))}

              {/* Tool icons */}
              <ul className="flex flex-wrap items-center gap-5 max-sm:gap-[10px]">
                {study.tools.map((tool, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <img
                      src={tool.icon}
                      alt={tool.label}
                      className="w-6 h-6 max-md:w-[20px] max-md:h-[20px]"
                    />
                    <span className="font-['DM_Sans'] text-[16px] leading-[24px] text-[#111111]/80">
                      {tool.label}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="pt-2 max-sm:pt-0">
                <a
                  href={study.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] hover:opacity-90 font-['DM_Sans'] font-medium text-[18px] text-white transition-all duration-300 max-md:text-[16px] max-md:py-[9.5px] max-sm:py-[8px] max-sm:px-[20px]"
                >
                  View Live Link
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/************ Project Overview End ************/}

      {/************ The Challenge ************/}
      <section className="relative py-[100px] max-xl:py-[80px] max-lg:py-[60px] max-md:py-[50px] max-sm:py-[40px] overflow-hidden bg-[#0d1117]">
        {/* Dashed border decorations */}
        <div className="absolute inset-x-0 top-0 border-t border-dashed border-[#217EB9]/40" />
        <div className="absolute inset-x-0 bottom-0 border-b border-dashed border-[#217EB9]/40" />

        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap items-center gap-10 max-xl:gap-[30px] max-lg:gap-[20px]">

            {/* Left – content */}
            <div className="w-[calc(50%-20px)] flex flex-col gap-6 max-xl:w-[calc(50%-15px)] max-xl:gap-[20px] max-lg:w-full">
              <div className="flex flex-col gap-4 max-sm:gap-[10px]">
                <h2 className="font-['Instrument_Sans'] font-bold text-[44px] leading-[54px] text-white max-xl:text-[38px] max-xl:leading-[46px] max-lg:text-[32px] max-lg:leading-[40px] max-md:text-[26px] max-md:leading-[34px]">
                  The Challenge
                </h2>
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-white/70 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  {study.challengeSubtitle}
                </p>
              </div>

              {/* Challenge card */}
              <div className="p-8 bg-[rgba(33,126,185,0.15)] border border-[rgba(33,126,185,0.3)] backdrop-blur-[8px] rounded-2xl flex flex-col gap-5 max-xl:p-6 max-sm:p-[15px] max-sm:rounded-[10px]">
                <h4 className="font-['Instrument_Sans'] font-semibold text-[20px] leading-[28px] text-white max-sm:text-[18px]">
                  The primary challenges included:
                </h4>
                <ul className="flex flex-col gap-3 max-sm:gap-[10px]">
                  {study.challenges.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 max-sm:gap-[10px]">
                      <img
                        src={tickIcon}
                        alt=""
                        className="w-5 h-5 mt-[3px] flex-shrink-0 brightness-0 invert max-sm:w-[16px] max-sm:h-[16px]"
                      />
                      <span className="font-['DM_Sans'] font-normal text-[16px] leading-[26px] text-white/80 max-sm:text-[15px] max-sm:leading-[24px]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right – mockup */}
            <div className="w-[calc(50%-20px)] max-xl:w-[calc(50%-15px)] max-lg:w-full max-lg:max-w-[500px] max-lg:mx-auto">
              <img
                src={study.challengeImage}
                alt={`${study.title} challenge`}
                className="w-full object-contain drop-shadow-2xl"
              />
            </div>

          </div>
        </div>
      </section>
      {/************ The Challenge End ************/}

      {/************ Our Solution ************/}
      <section className="relative bg-white py-[100px] max-xl:py-[80px] max-lg:py-[60px] max-md:py-[50px] max-sm:py-[40px]">
        <div className="absolute inset-x-0 bottom-0 border-b border-dashed border-[#217EB9]/30" />

        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">

          {/* Heading */}
          <div className="flex flex-col gap-4 items-center text-center mb-[52px] max-xl:mb-[40px] max-sm:mb-[30px]">
            <h2 className="font-['Instrument_Sans'] font-bold text-[44px] leading-[54px] text-[#111111] max-xl:text-[38px] max-xl:leading-[46px] max-lg:text-[32px] max-lg:leading-[40px] max-md:text-[26px] max-md:leading-[34px]">
              Our Solution
            </h2>
            <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111]/70 max-w-[780px] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
              {study.solutionSubtitle}
            </p>
          </div>

          {/* Cards */}
          <div className="p-8 bg-[#F4F9FD] border border-[rgba(33,126,185,0.15)] rounded-2xl max-sm:rounded-[10px] max-xl:p-6 max-sm:p-[15px]">
            <div className="flex flex-wrap gap-6 max-xl:gap-[20px] max-sm:gap-[15px]">
              {study.solutions.map((sol, i) => (
                <div
                  key={i}
                  className="w-[calc(25%-18px)] flex flex-col gap-4 items-center text-center p-6 max-xl:w-[calc(25%-15px)] max-xl:p-[20px] max-lg:w-[calc(50%-10px)] max-sm:w-full max-sm:gap-[10px] max-sm:p-[15px]"
                >
                  <div className="w-16 h-16 flex items-center justify-center max-xl:w-[50px] max-xl:h-[50px]">
                    <img
                      src={sol.icon}
                      alt={sol.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h4 className="font-['Instrument_Sans'] font-semibold text-[20px] leading-[28px] text-[#111111] max-xl:text-[18px] max-xl:leading-[26px]">
                    {sol.title}
                  </h4>
                  <p className="font-['DM_Sans'] font-normal text-[16px] leading-[26px] text-[#111111]/70 max-sm:text-[15px] max-sm:leading-[24px]">
                    {sol.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
      {/************ Our Solution End ************/}

      {/************ Latest News — reused ************/}
      <LatestNews />
      {/************ Latest News End ************/}

      <Footer />
    </div>
  );
};

export default SingleCaseStudy;
