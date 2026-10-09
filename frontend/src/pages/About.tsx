import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import Counter from "../components/Counter/Counter.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import AiSolutions from "../components/AiSolutions/AiSolutions.tsx";
import ReviewSlider from "../components/ReviewSlider/ReviewSlider.tsx";
import SliderLib from "react-slick";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Slider = (SliderLib as any).default ?? SliderLib;
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Shared images
import {
  partnerLogo1, partnerLogo2, partnerLogo3, partnerLogo4, partnerLogo5, partnerLogo6,
  statImage1, statImage2, statImage3, statImage4,
} from "../assets/images";

// About-specific images
import { aboutBanner } from "../assets/images/about.images";
import weBuildImg from "../assets/images/we_build-ryt-img.jpg";
import whyChooseImg1 from "../assets/images/why_choose-img1.jpg";
import whyChooseImg2 from "../assets/images/why_choose-img2.jpg";
import innovationIcon from "../assets/images/innovation-growth-icon.svg";
import qualityIcon from "../assets/images/quality-excellence-icon.svg";
import integrityIcon from "../assets/images/integrity-icon.svg";
import partnershipIcon from "../assets/images/partnership-icon.svg";

const About = () => {

  // ── Data ──────────────────────────────────────────────────────────────────
  const stats = [
    { icon: statImage1, end: 8,   suffix: "+", label: "Years Of Experience" },
    { icon: statImage2, end: 150, suffix: "+", label: "Global Clients" },
    { icon: statImage3, end: 50,  suffix: "+", label: "Team Members" },
    { icon: statImage4, end: 200, suffix: "+", label: "Projects Delivered" },
  ];

  return (
    <div>
      <Header />

   
	  
	  {/************* Hero Banner *************/}
		<section className="abt-main-scn overflow-hidden relative ">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
					<div className="abt_lft-section w-[calc(100%-764px)] pt-[84px] pb-[126px] flex flex-col gap-5 max-xl:w-[calc(100%-630px)] max-xl:pb-[90px] max-lg:w-[calc(50%-10px)] max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px]">
						<div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
							<span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
								ABOUT TECHNODEVISER
							</span>
						</div>
						
						<div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5">
							<h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">From Vision to AI-Powered Business Growth</h1>
							<p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">From AI-powered platforms to enterprise software, we build intelligent digital solutions that solve real business challenges, accelerate growth, and create lasting value for organizations worldwide.</p>
						</div>
					</div>

					<div className="abt_ryt-section relative z-[1] w-[690px] rounded-full flex items-center justify-center pt-[30px] px-[108px] max-xl:w-[600px] max-lg:w-[calc(50%-10px)] max-md:hidden"> 
						<div className="absolute top-0 left-1/2 w-[690px] h-[690px] max-xl:w-[600px] max-xl:h-[600px] max-lg:w-[470px] max-lg:h-[470px] bg-gradient-to-b from-[#0080BE] to-[rgba(0,128,190,0)] z-0 opacity-10 rounded-[500px] -translate-x-1/2"></div>
						 <img src={aboutBanner} alt="About TechnoDeviser" className="w-full h-full object-cover align-top" />
					</div>
				</div>
			</div>
		</section>
	  
		{/************* Hero Banner end *************/}
	  
		{/************* We Build Digital section Start here *************/}
		<section className="we_build-sec-abt relative bg-no-repeat bg-cover bg-center py-[120px] bg-[url('/tecno-new/images/we-build-bg.jpg')] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="we_build-wrapper relative flex flex-wrap items-center gap-y-[30px] gap-x-[70px] max-xl:gap-x-7.5 max-lg:gap-x-5 max-md:gap-y-5 max-md:gap-y-[15px]">
					<div className="we_build-ct-dv w-[588px] max-xl:w-[500px] max-lg:w-[calc(50%-10px)] max-md:w-full">
						<div className="title_glb-div flex flex-col gap-6 max-lg:gap-4">
							<h2 className="glb_sc-hd font-['Instrument_Sans'] not-italic font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">We Build Digital Experiences That Move Businesses Forward.</h2>
							<div className="global_white-desc-dv flex flex-col gap-3">
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">Technology changes quickly, but great digital experiences are built around people — their needs, behaviors, and the moments that matter most to them.</p>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">TechnoDeviser brings together designers, developers, marketers, and AI specialists who work as one team to solve real business challenges. Every project starts with understanding your goals, your customers, and 	your vision before we write a single line of code.</p>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">Instead of simply delivering websites or applications, we create digital solutions that improve efficiency, strengthen your brand, and generate long-term business value.</p>
							</div>
						</div>
					</div>

					<div className="we_build-img-dv w-[calc(100%-658px)] flex gap-10 max-xl:w-[calc(100%-530px)] max-xl:gap-7.5 max-lg:w-[calc(50%-10px)] max-lg:gap-5 max-md:w-full max-sm:gap-[15px] max-xs:flex-col">
						<div className="we_build-img w-[calc(100%-430px)] max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
							<img src={weBuildImg} alt="we_build-ryt-img" className="align-top w-full rounded-[16px] object-cover h-full" />
						</div>
						<div className="we_build-count-dv w-[390px] flex flex-col gap-6 max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-lg:gap-4 max-sm:gap-2.5 max-sm:w-[calc(50%-7.5px)] max-xs:w-full">
							{stats.map((stat) => (
							  <div key={stat.label} className="stat-box bg-[rgba(33,126,185,0.2)] border border-[rgba(33,126,185,0.16)] backdrop-blur-[8px] rounded-[12px] p-6 flex items-center gap-4 max-xl:p-4 max-xl:gap-2.5">
								<div className="stat-icon w-[72px] max-xl:w-[60px] max-lg:w-[50px] max-sm:w-[40px]">
									<img src={stat.icon} alt="" className="w-full h-full" />
								</div>
								<div className="stat-content w-[calc(100%-88px)] flex flex-col gap-2 max-xl:w-[calc(100%-70px)] max-lg:w-[calc(100%-60px)] max-sm:w-[calc(100%-50px)] max-sm:gap-1">
									<Counter end={stat.end} suffix={stat.suffix} duration={2000} className="font-['Instrument_Sans'] font-semibold text-[40px] leading-[110%] text-white m-0 max-xl:text-[36px] max-xl:leading-[36px] max-sm:text-[28px] max-sm:leading-[28px]" />
									<p className="font-['DM_Sans'] font-normal text-[22px] leading-[29px] text-white m-0 max-xl:text-[18px] max-xl:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">{stat.label}</p>
								</div>
							</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
		{/************* We Build Digital section End here *************/}
		
		{/************* We Choose Techno section Start here *************/}
		<section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
					<div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
						<div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full"> 
							<h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">Why Businesses Choose TechnoDeviser</h2>
						</div>
						<div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
							<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[6px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">We use AI innovation and strategic thinking to create digital solutions that help businesses grow. Each project focuses on your goals, ensuring great user experiences and measurable results.</p>
						</div>
					</div>
			
					<div className="wc_img-ct-dv flex flex-wrap gap-10 max-xl:gap-7.5 max-lg:gap-5 max-sm:gap-[15px]">
						<div className="wc_img-dv-lt flex gap-10 w-[calc(50%-20px)] max-xl:w-[calc(50%-15px)] max-xl:gap-7.5 max-lg:gap-5 max-md:w-full max-sm:gap-[15px]">
							<img className="wc_first-img w-[calc(100%-342px)] rounded-[16px] align-top object-cover max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:aspect-[1/1.2] max-sm:w-[calc(50%-7.5px)] max-sm:rounded-[10px] aspect-[478/635]" src={whyChooseImg1} alt="why_choose-img1"/>
							<img className="wc_sec-img w-[302px] rounded-[16px] align-top object-cover max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:aspect-[1/1.2] max-sm:w-[calc(50%-7.5px)] max-sm:rounded-[10px] aspect-[302/635]" src={whyChooseImg2} alt="why_choose-img2" />
						</div>
						
						<div className="wc_ct-dv-rt w-[calc(50%-20px)] max-xl:w-[calc(50%-15px)] max-md:w-full">
							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/tecno-new/images/line-img.png')] after:bg-no-repeat after:bg-contain pt-[0]">	
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/tecno-new/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">AI-Powered Innovation</h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">We integrate artificial intelligence across strategy, design, development, testing, and optimization to deliver faster, smarter, and more efficient digital solutions.</p>
								</div>
							</div>

							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/tecno-new/images/line-img.png')] after:bg-no-repeat after:bg-contain">
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/tecno-new/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">Business-Driven Strategy</h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Every solution is built around your business goals, customer needs, and long-term growth, ensuring technology creates real value.</p>
								</div>
							</div>
							
							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/tecno-new/images/line-img.png')] after:bg-no-repeat after:bg-contain ">
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/tecno-new/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">Human-Centered Experiences </h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">We craft intuitive, accessible, and engaging digital products that combine exceptional user experiences with measurable business results.</p>
								</div>
							</div>

							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/tecno-new/images/line-img.png')] after:bg-no-repeat after:bg-contain ">
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/tecno-new/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">Future-Ready Technology</h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Using modern frameworks, scalable architectures, and industry best practices, we build secure, high-performance solutions that are ready for tomorrow.</p>
								</div>
							</div>

							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-no-repeat after:bg-contain pb-[0]">
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px] pl-[36px] relative before:content-[''] before:absolute before:top-[3px] before:left-0 before:w-[24px] before:h-[24px] before:bg-[url('/tecno-new/images/tick.svg')] before:bg-[length:24px] before:bg-no-repeat max-md:pl-[30px] max-md:before:w-[20px] max-md:before:h-[20px] max-md:before:bg-[length:20px]">Trusted Long-Term Partnership</h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">From planning to post-launch support, we work as an extension of your team, providing continuous improvements, transparent communication, and strategic guidance. </p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
		{/************* We Choose Techno section End here *************/}
		
		{/************* That Drive Our Success section Start here *************/}
		<section className="abt_our-success-sec relative bg-no-repeat bg-cover bg-top-center py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[url('/tecno-new/images/our_success-bg.jpg')] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px]">
			<div className="container w-full max-w-[1720px] px-5 mx-auto">
				<div className="abt_our-success-wrapper relative flex flex-col gap-13 max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
					<div className="title_glb-div flex flex-wrap items-center gap-23.5  max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
						<div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
							<h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-white m-0 max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">The Values That Drive <br />Our Success</h2>
						</div>
						<div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
							<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-white opacity-100 pl-[14px] border-l-[6px] border-[#217EB9] m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">We believe in integrity, collaboration, and relentless innovation. These principles guide every decision we make and every solution we deliver for our clients.</p>
						</div>
					</div>

					<div className="abt_growth-dv p-10 bg-[rgba(33,126,185,0.24)] border border-[rgba(33,126,185,0.24)] backdrop-blur-[16px] rounded-[24px] flex flex-wrap gap-y-[30px] gap-x-[78px] max-xl:p-5 max-xl:gap-x-[50px] max-lg:gap-x-[30px] max-lg:rounded-[16px] max-sm:rounded-[10px]">
						<div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
							<img className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]" src={innovationIcon} alt="innovation-growth-icon" />
							<div className="imgBox-title-desc flex flex-col gap-2">
								<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Innovation & Growth</h6>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">We leverage emerging technologies and AI to build smarter solutions that keep businesses ahead.</p>
							</div>
						</div>
						
						<div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px]  after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-md:[&:nth-child(2)]:after:hidden max-xs:w-full">
							<img className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]" src={qualityIcon} alt="quality-excellence-icon" />
							<div className="imgBox-title-desc flex flex-col gap-2">
								<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Quality Excellence</h6>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Every project is crafted with attention to design, performance, and security for reliable results.</p>
							</div>
						</div>
						
						<div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
							<img className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]" src={integrityIcon} alt="integrity-icon" />
							<div className="imgBox-title-desc flex flex-col gap-2">
								<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Integrity & Transparency</h6>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">We build lasting relationships through honest communication and transparent processes.</p>
							</div>
						</div>
						
						<div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative last:after:content-[unset] max-xl:py-0 max-xl:gap-[15px] max-xl:w-[calc(25%-37.5px)] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full">
							<img className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]" src={partnershipIcon} alt="partnership-icon" />
							<div className="imgBox-title-desc flex flex-col gap-2">
								<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Collaborative Partnership</h6>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Great products are built together. We collaborate closely with clients to create meaningful digital experiences.</p>
							</div>
						</div>
					</div>

					<div className="trusted_by-growing flex flex-col gap-8 mt-8 max-xl:mt-2 hidden">
						<div className="bordered-title-wrapper flex items-center justify-center gap-5 max-lg:gap-2.5">
							<div className="line flex-1 h-[1px] bg-white opacity-[0.12]"></div>
							<h2 className="font-['Instrument_Sans'] font-bold text-[36px] leading-[44px] text-center text-white m-0 max-lg:text-[32px] max-lg:leading-[40px] max-md:text-[28px] max-md:leading-[36px]  max-sm:text-[24px] max-sm:leading-[32px]">Trusted by Growing Enterprises</h2>
							<div className="line flex-1 h-[1px] bg-white opacity-[0.12]"></div>
						</div>
						<div className="trusted_partners-dv">
							<Slider
								dots={false}
								infinite={true}
								arrows={false}
								speed={300}
								autoplay={true}
								autoplaySpeed={2000}
								slidesToShow={6}
								slidesToScroll={1}
								responsive={[
									{
										breakpoint: 1441,
										settings: { slidesToShow: 5, slidesToScroll: 1, infinite: true, dots: false },
									},
									{
										breakpoint: 1201,
										settings: { slidesToShow: 4, slidesToScroll: 1 },
									},
									{
										breakpoint: 768,
										settings: { slidesToShow: 3, slidesToScroll: 1 },
									},
									{
										breakpoint: 480,
										settings: { slidesToShow: 2, slidesToScroll: 1 },
									}
								]}
							>
								<div className="trusted_slide-item"><div><img src={partnerLogo1} alt="Partner logo 1" /></div></div>
								<div className="trusted_slide-item"><div><img src={partnerLogo2} alt="Partner logo 2" /></div></div>
								<div className="trusted_slide-item"><div><img src={partnerLogo3} alt="Partner logo 3" /></div></div>
								<div className="trusted_slide-item"><div><img src={partnerLogo4} alt="Partner logo 4" /></div></div>
								<div className="trusted_slide-item"><div><img src={partnerLogo5} alt="Partner logo 5" /></div></div>
								<div className="trusted_slide-item"><div><img src={partnerLogo6} alt="Partner logo 6" /></div></div>
							</Slider>
						</div>
					</div>
				</div>
			</div>
		</section>
		{/************* That Drive Our Success section End here *************/}
		
		{/******** latest ai start here ************/}
      <AiSolutions />
      {/******** latest ai  End here ************/}

	{/************* Why AI Matters Section Start *************/}
	<section className="why_ai-matters-sec relative bg-cover bg-center bg-no-repeat bg-[url('/tecno-new/images/ai-bg-img.jpg')] before:content-[''] before:absolute before:top-0 before:right-0 before:h-full before:w-[calc(50%+70px)] before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[22px] before:z-[1] max-xxl:before:w-[calc(100%-650px)] max-xl:before:w-[calc(50%+20px)] max-lg:before:w-full max-lg:py-17.5 max-sm:py-12.5">
		<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
			<div className="why_matters-wrpper relative flex flex-wrap">
				<div className="matters_lt-col w-[770px] pt-10 flex max-xxl:w-[650px] max-xl:w-[50%] max-lg:hidden items-end">
					<img src={`${import.meta.env.BASE_URL}images/robot_img-lt.png`} alt="robot_img-lt" className="w-full align-top object-contain" />
				</div>
				
				<div className="matters_rt-col w-[calc(100%-770px)] py-21 pr-7 pl-21 flex flex-col justify-center gap-10 z-[2] max-xxl:py-13 max-xxl:pl-7 max-xxl:w-[calc(100%-650px)] max-xl:w-[50%] max-xl:pl-0 max-xl:pr-0 max-xl:gap-7.5 max-lg:w-full max-lg:py-0 max-sm:gap-5" >
					<div className="title_glb-div flex flex-col gap-[24px] max-w-[676px] max-xl:gap-5 max-lg:max-w-full max-sm:gap-[10px]">
						<h2 className="glb_sc-hd font-['Instrument_Sans'] not-italic font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px]">Why AI Matters</h2>
						<div className="global_white-desc-dv flex flex-col gap-2">
							<h5 className="font-['Instrument_Sans'] font-medium text-[36px] leading-[43px] capitalize text-white m-0 mb-[4px] max-xl:text-[28px] max-xl:leading-[36px] max-lg:text-[24px] max-lg:leading-[29px]  max-sm:text-[20px] max-sm:leading-[26px]">Smarter Technology. Better Results.</h5>
							<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Artificial Intelligence helps us work faster, make informed decisions, improve user experiences, and reduce unnecessary development time.</p>
							<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Rather than replacing creativity, AI strengthens our team's ability to deliver more efficient, accurate, and scalable digital solutions — allowing our clients to benefit from faster delivery, better insights, and continuous optimization.</p>
						</div>
					</div>
					
					<div className="help_us-deliver p-[25px] bg-[rgba(255,255,255,0.08)] rounded-[16px] flex flex-col gap-5 max-xl:gap-[15px] max-xl:p-5">
						<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] capitalize text-white m-0 max-sm:text-[20px] max-sm:leading-[26px]">What AI Helps Us Deliver</h6>
						<ul className="flex flex-wrap gap-3">
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src={`${import.meta.env.BASE_URL}images/tick-list-icon.svg`} alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Faster Research & Discovery</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src={`${import.meta.env.BASE_URL}images/tick-list-icon.svg`} alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Intelligent UX & Design Workflows</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src={`${import.meta.env.BASE_URL}images/tick-list-icon.svg`} alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Accelerated Development</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src={`${import.meta.env.BASE_URL}images/tick-list-icon.svg`} alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Intelligent UX & Design Workflows</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src={`${import.meta.env.BASE_URL}images/tick-list-icon.svg`} alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Data-Driven Decision Making</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src={`${import.meta.env.BASE_URL}images/tick-list-icon.svg`} alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Automated Testing & Quality Assurance</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src={`${import.meta.env.BASE_URL}images/tick-list-icon.svg`} alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Smarter Customer Experiences</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src={`${import.meta.env.BASE_URL}images/tick-list-icon.svg`} alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Continuous Performance Optimization</span></li>
						</ul>
					</div>
					
					<div className="btn_lat-nes flex w-full justify-start">
						<a href="#" className="glb_btn-bl font-['Instrument_Sans'] not-italic font-medium text-[20px] leading-[30px] text-white text-center py-[12px] px-[32px] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] rounded-full transition-all duration-[400ms] ease-in-out hover:bg-gradient-to-l hover:from-[#3578F1] hover:to-[#00BFD0] focus:bg-gradient-to-l focus:from-[#3578F1] focus:to-[#00BFD0] active:bg-gradient-to-l active:from-[#3578F1] active:to-[#00BFD0] max-lg:py-[8.5px] max-md:py-[8px] max-sm:text-[16px] max-sm:px-[20px] max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:leading-[24px] max-xl:py-[10.5px]">Explore Our AI Process</a>
					</div>
				</div>
			</div>
		</div>
	</section>
	{/************* Why AI Matters Section Start *************/}

      {/************* Businesses We've Helped Grow *************/}
      <ReviewSlider />
      {/************* Businesses We've Helped Grow end *************/}

      {/************* Contact Form *************/}
      <ContactForm />
      {/************* Contact Form end *************/}

      {/************* Latest News *************/}
      <LatestNews />
      {/************* Latest News end *************/}

      <Footer />
    </div>
  );
};

export default About;
