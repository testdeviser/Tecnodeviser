import { useParams, Link } from "react-router-dom";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import { caseStudies, tickIcon } from "../data/caseStudies.data";
import singleCaseImg from "../assets/images/single-case-img.png";
import overviewImg from "../assets/images/p_overview-img.png";
import challengeImg from "../assets/images/the-challenge-img.png";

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
	  
	  {/************* Hero Banner *************/}
		<section className="abt-main-scn overflow-hidden relative ">
			{/* <div className="bnnr_abs-img-ip absolute bottom-0 left-0 right-0 mx-auto w-full h-full z-0">
				<img className="w-full h-full object-cover" src="/src/assets/images/section-ellips-img.png" alt="section-ellips-img" />
			</div> */}
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5 relative">
					<div className="abt_lft-section w-[calc(100%-764px)] pt-[84px] pb-[126px] flex flex-col gap-5 max-xl:w-[calc(100%-630px)] max-xl:pb-[90px] max-lg:w-[calc(50%-10px)] max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px]">
						{/* Breadcrumb */}
						{/* <nav className="flex items-center gap-2 text-[14px] leading-[22px] text-[#111111]/50 font-['DM_Sans']">
							<Link to="/case-studies" className="hover:text-[#217EB9] transition-colors duration-200">Case Studies</Link>
							<span>/</span>
							<span className="text-[#217EB9]">{study.title}</span>
						</nav> */}
						<div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px] hidden">
							<span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
								{study.industry}
							</span>
						</div>
						
						<div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5">
							<h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">{study.title}</h1>
							<h5 className="font-['Instrument_Sans'] font-medium text-[36px] leading-[47px] text-[#111111] m-0 max-xl:text-[30px] max-xl:leading-[40px] max-lg:text-[26px] max-lg:leading-[32px] max-md:text-[22px] max-md:leading-[28px] max-sm:text-[20px] max-sm:leading-[26px] max-xs:text-[18px] max-xs:leading-[24px]">{study.subtitle}</h5>
							<p className="font-['DM_Sans'] font-normal text-[20px] leading-[160%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">We partnered with the brand to create a digital experience reflecting its commitment to plant-based living. We designed a website that strengthens brand identity and delivers a seamless shopping experience.</p>
						</div>
					</div>

					<div className="abt_ryt-section relative z-[1] w-[690px] rounded-full flex items-center justify-center pt-[30px] max-xl:w-[600px] max-lg:w-[calc(50%-10px)] max-md:hidden"> 
						<div className="absolute top-0 left-1/2 w-[690px] h-[690px] max-xl:w-[600px] max-xl:h-[600px] max-lg:w-[470px] max-lg:h-[470px] bg-gradient-to-b from-[#0080BE] to-[rgba(0,128,190,0)] z-0 opacity-10 rounded-[500px] -translate-x-1/2"></div>
						 <img src={singleCaseImg} alt={study.title} className="w-[600px] h-[480px] object-contain align-top max-lg:w-[450px] max-lg:h-[350px]" />
					</div>
				</div>
			</div>
		</section>
	  
		{/************* Hero Banner end *************/}

     

      {/************ Project Overview ************/}
      <section className="single_p-overview-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="single_po-outer flex flex-wrap items-center gap-12.5 max-xl:gap-[30px] max-lg:gap-[20px]">

            {/* Left – screens */}
            <div className="single_po-lt-col w-[calc(50%-25px)] max-xl:w-[calc(50%-15px)] max-lg:w-[calc(45%-10px)] max-md:w-full">
				<img src={overviewImg} alt={`${study.title} screens`} className="w-full object-contain"/>
            </div>

            {/* Right – content */}
            <div className="single_po-rt-col w-[calc(50%-25px)] flex flex-col gap-6 max-xl:w-[calc(50%-15px)] max-lg:w-[calc(55%-10px)] max-xl:gap-[20px] max-md:w-full max-sm:gap-[15px]">
				<h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">Project Overview </h2>
				<div className="global_white-desc-dv flex flex-col gap-3">
					{study.overviewText.map((para, i) => (
						<p
						  key={i}
						  className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111111]/80 m-0 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]"
						>
						  {para}
						</p>
					))}
					{/* Tool icons */}
					<ul className="flex flex-wrap items-center gap-5 max-sm:gap-[10px]">
						{study.tools.map((tool, i) => (
						  <li key={i} className="flex items-center gap-2">
							<img src={tool.icon} alt={tool.label} className="w-6 h-6 max-md:w-[20px] max-md:h-[20px]"/>
							<span className="font-['DM_Sans'] not-italic font-normal text-[16px] leading-[26px] text-[#111111]/80 m-0 max-sm:leading-[24px]">{tool.label}</span>
						  </li>
						))}
					</ul>
				</div>

				{/* CTA */}
				<div className="btn_lat-nes flex w-full justify-start mt-2">
					<a href={study.liveLink} target="_blank" rel="noreferrer" className="glb_btn-bl font-['Instrument_Sans'] not-italic font-medium text-[20px] leading-[30px] text-white text-center py-[12px] px-[32px] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] rounded-full transition-all duration-[400ms] ease-in-out hover:bg-gradient-to-l hover:from-[#3578F1] hover:to-[#00BFD0] focus:bg-gradient-to-l focus:from-[#3578F1] focus:to-[#00BFD0] active:bg-gradient-to-l active:from-[#3578F1] active:to-[#00BFD0] max-lg:py-[8.5px] max-md:py-[8px] max-sm:text-[16px] max-sm:px-[20px] max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:leading-[24px] max-xl:py-[10.5px]">View Live Link</a>
				</div>
            </div>

          </div>
        </div>
      </section>
      {/************ Project Overview End ************/}

      {/************ The Challenge ************/}
      <section className="sc_challenge_sec relative bg-no-repeat bg-cover bg-[position:center_left] bg-[url('/tecno-new/images/the_challenge-bg.jpg')] overflow-hidden bg-[#0d1117] pl-[calc((100%-1680px)/2)] max-md:!pl-0">
			<div className="sc_challenge_outer-dv">
				<div className="sc_inner-cp flex flex-wrap gap-5">
					{/* Left – content */}
					<div className="w-[calc(45%-10px)] flex flex-col gap-8 max-lg:w-[calc(50%-10px)] max-md:w-full justify-center py-[50px] max-md:px-[20px] max-md:pb-0 max-lg:gap-5">
						<div className="title_glb-div flex flex-col gap-5 max-lg:gap-4 max-md:gap-[15px]">
							<h2 className="glb_sc-hd font-['Instrument_Sans'] not-italic font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">The Challenge</h2>
						<div className="global_white-desc-dv flex flex-col gap-3">
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white/80 m-0 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">{study.challengeSubtitle}</p>
							</div>
						</div>

						{/* Challenge card */}
						<div className=" challenge_includes-box p-8 bg-[rgba(33,126,185,0.24)] backdrop-blur-[24px] rounded-[16px] flex flex-col gap-6 max-xl:p-6 max-sm:p-[15px] max-lg:gap-5  max-md:gap-[15px] max-sm:rounded-[10px]">
							<h4 className="text-[32px] leading-[38px] font-semibold text-[#ffffff] max-lg:text-[26px] max-lg:leading-[34px] max-md:text-[22px] max-md:leading-[30px] max-sm:text-[22px] max-md:leading-[30px] font-['Instrument_Sans']">The primary challenges included:</h4>
							<ul className="flex flex-col gap-4 max-lg:gap-3 max-md:gap-2.5">
								{study.challenges.map((item, i) => (
									<li key={i} className="flex items-start gap-3 max-lg:gap-2">
									  <img
										src={tickIcon}
										alt=""
										className="w-6 h-6 mt-[2px] max-sm:w-[20px] max-sm:h-[20px]"
									  />
									  <span className="w-[calc(100%-36px)] font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-white max-sm:text-[16px] max-sm:leading-[24px] m-0 max-lg:w-[calc(100%-32px)] max-sm:w-[calc(100%-28px)]">
										{item}
									  </span>
									</li>
								))}
							</ul>
						</div>
					</div>

					{/* Right – mockup */}
					<div className="w-[calc(55%-10px)] max-lg:w-[calc(50%-10px)] max-md:w-full justify-center flex">
						<img src={challengeImg} alt={`${study.title} challenge`} className="w-full object-cover h-full"/>
					</div>
				</div>
			</div>
		</section>
      {/************ The Challenge End ************/}

		{/************ Our Solution ************/}
		<section className="our-solutions-sec_p relative bg-white pt-[120px] pb-[60px] max-xl:pt-[100px] max-xl:pb-[30px] max-lg:pt-[90px] max-md:pt-[70px] max-sm:pt-[50px] max-sm:pb-[30px]">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="solution_outer-dv-p flex flex-col gap-13 max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
					{/* Heading */}
					<div className="sol_title-col flex flex-col gap-5 items-center text-center max-md:gap-[15px]">
						<h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] w-full">Our Solution</h2>
						<div className="global_white-desc-dv flex flex-col gap-3">
							<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111]/80 max-w-[878px] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
							  {study.solutionSubtitle}
							</p>
						</div>
					</div>
	
					{/* Cards */}
					<div className="sol_growth-dv p-10 bg-[rgba(33,126,185,0.08)] rounded-[24px] flex flex-wrap gap-y-[30px] gap-x-[78px] max-xl:p-5 max-xl:gap-x-[50px] max-lg:gap-x-[30px] max-lg:rounded-[16px] max-sm:rounded-[10px]">
						{study.solutions.map((sol, i) => (
							<div key={i} className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/tecno-new/images/brand_line-hz.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
								<div className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]">
									<img src={sol.icon} alt={sol.title} className="w-full h-full object-contain"/>
								</div>
								<div className="imgBox-title-desc flex flex-col gap-2">
									<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">{sol.title}</h6>
									<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-[#111111]/80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">{sol.description}</p>
								</div>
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
