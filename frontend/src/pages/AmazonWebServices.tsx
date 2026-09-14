import Header from "../components/Header/Header";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import Footer from "../components/Footer/Footer";


// About-specific images


const AmazonWebServices = () => {
  return (
    <>
      <Header />
	
		{/************* Hero Banner *************/}
		<section className="abt-main-scn overflow-hidden relative ">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
					<div className="abt_lft-section w-[calc(100%-764px)] pt-[84px] pb-[126px] flex flex-col gap-5 max-xl:w-[calc(100%-630px)] max-xl:pb-[90px] max-lg:w-[calc(50%-10px)] max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px]">
						<div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
							<span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
								PHP Development
							</span>
						</div>
						
						<div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5">
							<h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">Build Smarter PHP Applications with AI-Powered Development</h1>
							<p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">Transform your business ideas into secure, scalable, and intelligent web applications with our PHP development expertise combined with AI capabilities. We build high-performance solutions that automate processes, enhance user experiences, and help businesses grow faster.</p>
							<div className="btn_lat-nes flex w-full justify-start mt-[15px]">
								<a href="#" className="glb_btn-bl font-['Instrument_Sans'] not-italic font-medium text-[20px] leading-[30px] text-white text-center py-[12px] px-[32px] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] rounded-full transition-all duration-[400ms] ease-in-out hover:bg-gradient-to-l hover:from-[#3578F1] hover:to-[#00BFD0] focus:bg-gradient-to-l focus:from-[#3578F1] focus:to-[#00BFD0] active:bg-gradient-to-l active:from-[#3578F1] active:to-[#00BFD0] max-lg:py-[8.5px] max-md:py-[8px] max-sm:text-[16px] max-sm:px-[20px] max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:leading-[24px] max-xl:py-[10.5px]">Start Your PHP Project</a>
							</div>
						</div>
					</div>

					<div className="abt_ryt-section relative z-[1] w-[690px] mb-[-100px] h-[690px] rounded-full overflow-hidden flex items-center justify-center pt-[30px] px-[35px] max-xl:w-[600px] max-lg:w-[calc(50%-10px)] max-md:hidden"> 
						<div className="absolute top-0 left-1/2 w-[690px] h-[690px] max-xl:w-[600px] max-xl:h-[600px] max-lg:w-[470px] max-lg:h-[470px] bg-gradient-to-b from-[#0080BE] to-[rgba(0,128,190,0)] z-0 opacity-10 rounded-[500px] -translate-x-1/2"></div>
						 <img src="images/aws-bnnr-image.png" alt="About TechnoDeviser" className="w-full h-full object-cover align-top" />
					</div>
				</div>
			</div>
		</section>
		{/************* Hero Banner end *************/}
		
		{/************* Trust Expertise Start *************/}
		<section className="trust_expertise-sec relative bg-[#ffffff] py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="tes_inner-col flex flex-col gap-[50px]">
					<div className="tp_ai-div flex flex-col gap-5">
						<h2 className="glb_sc-hd text-center font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px]">Trust Highlights</h2>
						<div className="global_white-desc-dv flex flex-col gap-3 items-center">
							<p className="font-['DM_Sans'] text-center font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Combining deep PHP expertise with AI innovation, we deliver intelligent, reliable, and high-performance <br/>solutions built for modern businesses.</p>
						</div>
					</div>
					<div className="tp_success_p flex flex-wrap gap-[30px]">
						<div className="tp-success-box w-[calc(33.33%-20px)] rounded-[20px] border-2 border-[#CFE5FF] p-[30px] text-center flex flex-col gap-[15px]">
							<div className="tp_s-iconBox w-[100px] h-[100px] flex items-center justify-center mx-auto rounded-full border border-[#CFE5FF] shadow-[inset_0_8px_24px_rgba(207,229,255,0.3)]">
								 <img src="images/trust-icon1.png" alt="trust-icon1" className="w-[80px] h-[80px] object-contain" />
							</div>
							<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">20+ Years Experience</h6>
							<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Delivering reliable PHP solutions for businesses worldwide.</p>
						</div>
						<div className="tp-success-box w-[calc(33.33%-20px)] rounded-[20px] border-2 border-[#CFE5FF] p-[30px] text-center flex flex-col gap-[15px]">
							<div className="tp_s-iconBox w-[100px] h-[100px] flex items-center justify-center mx-auto rounded-full border border-[#CFE5FF] shadow-[inset_0_8px_24px_rgba(207,229,255,0.3)]">
								 <img src="images/trust-icon2.png" alt="trust-icon2" className="w-[80px] h-[80px] object-contain" />
							</div>
							<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">1000+ Projects Delivered</h6>
							<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Building custom web applications, platforms, and enterprise solutions.</p>
						</div>
						<div className="tp-success-box w-[calc(33.33%-20px)] rounded-[20px] border-2 border-[#CFE5FF] p-[30px] text-center flex flex-col gap-[15px]">
							<div className="tp_s-iconBox w-[100px] h-[100px] flex items-center justify-center mx-auto rounded-full border border-[#CFE5FF] shadow-[inset_0_8px_24px_rgba(207,229,255,0.3)]">
								 <img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">AI-Ready Development</h6>
							<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Integrating automation, intelligence, and modern technologies into PHP applications.</p>
						</div>
					</div>
				</div>
			</div>
		</section>
		{/************* Trust Expertise End *************/}
		
		{/************* Trust Expertise End *************/}
		<section className="relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:backdrop-blur-[12px] before:bg-[rgba(17,17,17,0.4)] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]" style={{ backgroundImage: "url('./images/goal_bg-sec.jpg')" }}>
			<div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
				<div className="relative flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
					<div className="flex flex-wrap items-center gap-[282px] max-xxl:gap-[60px] max-xl:gap-[30px] max-sm:gap-[15px]">
						<div className="w-[calc(100%_-_1022px)] max-xxl:w-[calc(100%_-_710px)] max-xl:w-[calc(50%-15px)] max-sm:w-full">
							<h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">Our AWS & AI Services</h2>
						</div>
						<div className="w-[740px] flex flex-col gap-5 max-xxl:w-[650px] max-xl:w-[calc(50%-15px)] max-sm:w-full">
							<p className="font-dm font-normal text-[18px] leading-[29px] text-white pl-[14px] border-l-2 border-[#217EB9] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">End-to-end AWS and AI services to help you build, migrate, modernize, and innovate with confidence.</p>
						</div>
					</div>
					<div className="flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full" >
							<div className="inline-flex">
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">AWS Cloud Consulting</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Create a scalable cloud roadmap with expert AWS consulting, architecture planning, security, and cost optimization.</p>
							</div>
						</div>
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
							<div className="inline-flex">
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">AWS App Development</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Develop secure cloud-native applications using AWS technologies for enhanced performance and flexibility.</p>
							</div>
						</div>
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
							<div className="inline-flex">
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">AWS Migration</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Move your applications, databases, and workloads to AWS with a secure and optimized migration strategy.</p>
							</div>
						</div>
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
							<div className="inline-flex">
								
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">AWS Managed Services</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Keep your cloud environment secure and efficient with continuous monitoring, maintenance, backup, and support.</p>
							</div>
						</div>
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
							<div className="inline-flex">
								
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">AWS DevOps</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Accelerate software delivery with CI/CD pipelines, automation, infrastructure management, and DevOps best practices.</p>
							</div>
						</div>
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
							<div className="inline-flex">
								
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">AWS Infrastructure</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Build reliable AWS infrastructure designed for performance, availability, security, and future growth.</p>
							</div>
						</div>
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
							<div className="inline-flex">
								
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">Generative AI Solutions</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Create intelligent AI applications using generative AI, large language models, and retrieval-augmented generation.</p>
							</div>
						</div>
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
							<div className="inline-flex">
								
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">Machine Learning & Analytics</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Transform your business data into actionable insights using machine learning models, analytics, and AI-driven solutions.</p>
							</div>
						</div>
						<div className="w-[calc(33.33%_-_40px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)] max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full">
							<div className="inline-flex">
								
								<img src="images/trust-icon3.png" alt="trust-icon3" className="w-[80px] h-[80px] object-contain" />
							</div>
							<div className="flex flex-col gap-2">
								<h4 className="font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">AI Automation / Intelligent RPA</h4>
								<p className="font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">Streamline business processes with intelligent automation, AI agents, and robotic process automation solutions.</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		{/************* Trust Expertise End *************/}
		
		{/**** Ready section start here ****/}
		<ContactForm />
		{/**** Ready section end here ****/}

		{/**** Latest section start here ****/}
		<LatestNews />
		{/***** Latest section end here ********/}
		
		
      
 
      <Footer />
    </>
  );
};

export default AmazonWebServices;
