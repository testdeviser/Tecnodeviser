import { useState, type ChangeEvent, type FormEvent } from "react";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import Counter from "../components/Counter/Counter.tsx";

// Images
import aboutBanner from "../assets/images/about-banner.png";
import clientImg from "../assets/images/Img_all-clint.png";
import clientProfile from "../assets/images/cl_img-rev.png";
import star from "../assets/images/rv_str.svg";
import secGoalBg from "../assets/images/ef_mar-secGoal.png";
import readyLeftImg from "../assets/images/fmr_lft-img.png";
import readyBg from "../assets/images/form_sect-bg.png";
import latestNewsImg1 from "../assets/images/lat_ew-1.png";
import latestNewsImg2 from "../assets/images/lat_ew-2.png";
import latestNewsImg3 from "../assets/images/lat_ew-3.png";
import goalIcon1 from "../assets/images/Icon_goal-1.svg";
import goalIcon2 from "../assets/images/Icon_goal-2.svg";
import goalIcon3 from "../assets/images/Icon_goal-3.svg";
import goalIcon4 from "../assets/images/Icon_goal-4.svg";
import aiImg1 from "../assets/images/ai_img-1.svg";
import aiImg2 from "../assets/images/ai_img-2.svg";
import aiImg3 from "../assets/images/ai_img-3.svg";
import aiImg4 from "../assets/images/ai_img-4.svg";
import aiImg5 from "../assets/images/ai_img-5.svg";
import aiImg6 from "../assets/images/ai_img-6.svg";
import aiImg7 from "../assets/images/ai_img-7.svg";
import aiImg8 from "../assets/images/ai_img-8.svg";
import aiImg9 from "../assets/images/ai_img-9.svg";
import aiImg10 from "../assets/images/ai_img-10.svg";
import buildAiBg from "../assets/images/build_ai-imgbg.png";
import partnerLogo1 from "../assets/images/Logo-1.svg";
import partnerLogo2 from "../assets/images/Logo-2.svg";
import partnerLogo3 from "../assets/images/Logo-3.svg";
import partnerLogo4 from "../assets/images/Logo-4.svg";
import partnerLogo5 from "../assets/images/logo-5.svg";
import partnerLogo6 from "../assets/images/logo-6.svg";
import statImage1 from "../assets/images/year-of-experience.svg";
import statImage2 from "../assets/images/global-client.svg";
import statImage3 from "../assets/images/team-members-icon.svg";
import statImage4 from "../assets/images/project-delivered-icon.svg";

// ── Contact form types ──────────────────────────────────────────────────────
interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}
type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;
const initialContactFormData: ContactFormData = { name: "", email: "", phone: "", message: "" };

// ── Review render helper (module-level, not a component) ────────────────────
const reviews = [
  {
    name: "Priya Menon",
    role: "VP Product · Helix Health",
    text: "TechnoDeviser completely transformed our digital presence. Our social media following grew by over 300% in six months, and lead quality improved significantly thanks to their AI-targeted campaigns.",
  },
  {
    name: "James Hartley",
    role: "CEO · BrightPath Solutions",
    text: "From the first meeting to launch day, the team was transparent, focused, and delivered above expectations. Our new platform has reduced support tickets by 40%.",
  },
  {
    name: "Sarah Lee",
    role: "Head of Marketing · Luminary Co.",
    text: "The AI-powered SEO strategy they built for us doubled our organic traffic within three months. Incredible team with deep technical and creative expertise.",
  },
];

function renderReviewCards(groupName: string) {
  return (
    <div className="review-slider-group flex flex-col gap-10 pb-10 max-xl:pb-[30px] max-lg:pb-[20px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:pb-[15px]">
      {reviews.map((item, index) => (
        <div
          key={`${groupName}-${item.name}-${index}`}
          className="p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3 max-lg:p-[15px] max-sm:rounded-[10px]"
        >
          <div className="flex items-center gap-4">
            <img src={clientProfile} alt={item.name} className="w-16 h-16 object-cover rounded-full max-sm:w-12 max-sm:h-12" />
            <div className="flex flex-col gap-1">
              <h6 className="font-instrument font-semibold text-[20px] leading-7 text-[#111] max-lg:text-[18px] max-sm:text-[16px]">{item.name}</h6>
              <span className="font-dm text-[18px] leading-[25px] text-[#111]/80 max-lg:text-[16px] max-sm:text-[14px]">{item.role}</span>
            </div>
          </div>
          <p className="font-dm text-[18px] leading-[29px] text-[#111]/70 max-sm:text-[16px] max-sm:leading-[24px]">{item.text}</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <img key={s} src={star} alt="star" className="w-6 max-lg:w-[18px]" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const About = () => {

  // ── Contact form state ────────────────────────────────────────────────────
  const [formData, setFormData] = useState<ContactFormData>(initialContactFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [submitSucceeded, setSubmitSucceeded] = useState(false);

  const validateForm = (): ContactFormErrors => {
    const newErrors: ContactFormErrors = {};
    const nameRegex = /^[a-zA-Z\s.'-]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    else if (formData.name.trim().length < 2) newErrors.name = "Name must contain at least 2 characters.";
    else if (!nameRegex.test(formData.name.trim())) newErrors.name = "Please enter a valid name.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!emailRegex.test(formData.email.trim())) newErrors.email = "Please enter a valid email address.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!phoneRegex.test(formData.phone.trim())) newErrors.phone = "Please enter a valid phone number.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    else if (formData.message.trim().length < 10) newErrors.message = "Message must contain at least 10 characters.";
    return newErrors;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as keyof ContactFormData;
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    setStatusMessage("");
    setSubmitSucceeded(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setErrors({});
    setIsSubmitting(true);
    setStatusMessage("");
    setSubmitSucceeded(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = (await response.json().catch(() => null)) as { message?: string } | null;
      if (!response.ok) throw new Error(result?.message || "Unable to submit the form.");
      setSubmitSucceeded(true);
      setStatusMessage(result?.message || "Your message has been submitted successfully.");
      setFormData(initialContactFormData);
    } catch (error) {
      setSubmitSucceeded(false);
      setStatusMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName = (field: keyof ContactFormData) =>
    `w-full rounded-lg border px-5 py-4 outline-none transition ${
      errors[field] ? "border-red-500 focus:border-red-500" : "border-[#ddd] focus:border-[#3578F1]"
    }`;

  // ── Data ──────────────────────────────────────────────────────────────────
  const stats = [
    { icon: statImage1,   end: 8,   suffix: "+", label: "Years Of Experience" },
    { icon: statImage2,  end: 150, suffix: "+", label: "Global Clients" },
    { icon: statImage3,   end: 50,  suffix: "+", label: "Team Members" },
    { icon: statImage4,  end: 200, suffix: "+", label: "Projects Delivered" },
  ];

  const whyChooseUs = [
    { icon: goalIcon1, title: "AI-Powered Innovation",       text: "We integrate artificial intelligence across strategy, design, development, testing, and optimization to deliver faster, smarter, and more efficient digital solutions." },
    { icon: goalIcon2, title: "Business-Driven Strategy",    text: "Every solution is built around your business goals, customer needs, and long-term growth, ensuring technology creates real value." },
    { icon: goalIcon3, title: "Human-Centered Experiences",  text: "We craft intuitive, accessible, and engaging digital products that combine exceptional user experiences with measurable business results." },
    { icon: goalIcon4, title: "Future-Ready Technology",     text: "Using modern frameworks, scalable architectures, and industry best practices, we build secure, high-performance solutions that are ready for tomorrow." },
    { icon: goalIcon1, title: "Trusted Long-Term Partnership", text: "From planning to post-launch support, we work as an extension of your team, providing continuous improvements, transparent communication, and strategic guidance." },
  ];

  const values = [
    { icon: goalIcon1, title: "Innovation & Growth",       text: "We leverage emerging technologies and AI to build smarter solutions that keep businesses ahead." },
    { icon: goalIcon2, title: "Quality Excellence",        text: "Every project is crafted with attention to design, performance, and security for reliable results." },
    { icon: goalIcon3, title: "Integrity & Transparency",  text: "We build lasting relationships through honest communication and transparent processes." },
    { icon: goalIcon4, title: "Collaborative Partnership", text: "Great products are built together. We collaborate closely with clients to create meaningful digital experiences." },
  ];

  const partnerLogos = [partnerLogo1, partnerLogo2, partnerLogo3, partnerLogo4, partnerLogo5, partnerLogo6];

  const aiSolutions = [
    { img: aiImg1, title: "Healthcare" },  { img: aiImg2, title: "Education" },
    { img: aiImg3, title: "Real Estate" }, { img: aiImg4, title: "Fintech" },
    { img: aiImg5, title: "Travel" },      { img: aiImg6, title: "Retail" },
    { img: aiImg7, title: "Manufacturing"},{ img: aiImg8, title: "Logistics" },
    { img: aiImg9, title: "Automotive" },  { img: aiImg10, title: "Hospitality" },
  ];

  const aiDeliverables = [
    "Faster Research & Discovery",
    "Intelligent UX & Design Workflows",
    "Accelerated Development",
    "Data-Driven Decision Making",
    "Automated Testing & Quality Assurance",
    "Smarter Customer Experiences",
    "Continuous Performance Optimization",
  ];

  const latestNews = [
    { image: latestNewsImg1, category: "Business",    title: "Latest technology trends" },
    { image: latestNewsImg2, category: "Technology",  title: "Digital solutions for modern business" },
    { image: latestNewsImg3, category: "Marketing",   title: "Grow your business with smart ideas" },
  ];

  return (
    <div>
      <Header />

   
	  
	  {/************* Hero Banner *************/}
		<section className="abt-main-scn overflow-hidden relative bg-white">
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
		<section className="we_build-sec-abt relative bg-no-repeat bg-cover bg-center py-[120px] bg-[url('/src/assets/images/we-build-bg.jpg')] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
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
							<img src=" /src/assets/images/we_build-ryt-img.jpg" alt="we_build-ryt-img" className="align-top w-full rounded-[16px] object-cover h-full" />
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
			
					<div className="wc_img-ct-dv flex flex-wrap items-center gap-10 max-xl:gap-7.5 max-lg:gap-5 max-sm:gap-[15px]">
						<div className="wc_img-dv-lt flex gap-10 w-[calc(50%-20px)] max-xl:w-[calc(50%-15px)] max-xl:gap-7.5 max-lg:gap-5 max-md:w-full max-sm:gap-[15px]">
							<img className="wc_first-img w-[calc(100%-342px)] rounded-[16px] align-top object-cover max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:aspect-[1/1.2] max-sm:w-[calc(50%-7.5px)] max-sm:rounded-[10px]" src="/src/assets/images/why_choose-img1.jpg" alt="why_choose-img1"/>
							<img className="wc_sec-img w-[302px] rounded-[16px] align-top object-cover max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:aspect-[1/1.2] max-sm:w-[calc(50%-7.5px)] max-sm:rounded-[10px]" src="/src/assets/images/why_choose-img2.jpg" alt="why_choose-img2" />
						</div>
						
						<div className="wc_ct-dv-rt w-[calc(50%-20px)] max-xl:w-[calc(50%-15px)] max-md:w-full">
							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/src/assets/images/line-img.png')] after:bg-no-repeat after:bg-contain first:before:content-[''] first:before:absolute first:before:top-0 first:before:left-0 first:before:w-full first:before:h-[1px] first:before:bg-[url('/src/assets/images/line-img.png')] first:before:bg-no-repeat first:before:bg-contain">	
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">AI-Powered Innovation</h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">We integrate artificial intelligence across strategy, design, development, testing, and optimization to deliver faster, smarter, and more efficient digital solutions.</p>
								</div>
							</div>

							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/src/assets/images/line-img.png')] after:bg-no-repeat after:bg-contain">
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Business-Driven Strategy</h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Every solution is built around your business goals, customer needs, and long-term growth, ensuring technology creates real value.</p>
								</div>
							</div>
							
							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/src/assets/images/line-img.png')] after:bg-no-repeat after:bg-contain">
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Human-Centered Experiences </h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">We craft intuitive, accessible, and engaging digital products that combine exceptional user experiences with measurable business results.</p>
								</div>
							</div>

							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/src/assets/images/line-img.png')] after:bg-no-repeat after:bg-contain">
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Future-Ready Technology</h6>
								<div className="global_white-desc-dv flex flex-col gap-3">
									<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Using modern frameworks, scalable architectures, and industry best practices, we build secure, high-performance solutions that are ready for tomorrow.</p>
								</div>
							</div>

							<div className="ai_power-ct relative flex flex-col gap-2 py-[20px] pr-[42px] pl-[20px] max-xl:pr-5 max-lg:pr-0 max-lg:pl-0 max-lg:py-2.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[url('/src/assets/images/line-img.png')] after:bg-no-repeat after:bg-contain">
								<h6 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111111] m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Trusted Long-Term Partnership</h6>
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
		<section className="abt_our-success-sec relative bg-no-repeat bg-cover bg-top-center py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[url('/src/assets/images/our_success-bg.jpg')] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px]">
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
						<div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/src/assets/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
							<img className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]" src="/src/assets/images/innovation-growth-icon.svg" alt="innovation-growth-icon" />
							<div className="imgBox-title-desc flex flex-col gap-2">
								<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Innovation & Growth</h6>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">We leverage emerging technologies and AI to build smarter solutions that keep businesses ahead.</p>
							</div>
						</div>
						
						<div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px]  after:bg-[url('/src/assets/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-md:[&:nth-child(2)]:after:hidden max-xs:w-full">
							<img className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]" src="/src/assets/images/quality-excellence-icon.svg" alt="quality-excellence-icon" />
							<div className="imgBox-title-desc flex flex-col gap-2">
								<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Quality Excellence</h6>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Every project is crafted with attention to design, performance, and security for reliable results.</p>
							</div>
						</div>
						
						<div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative after:content-[''] after:absolute after:top-0 after:right-[-38.5px] after:bg-[url('/src/assets/images/center-horizontal-line.svg')] after:bg-no-repeat after:bg-contain after:w-[1px] after:h-full max-xl:py-0 max-xl:gap-[15px] max-xl:after:right-[-25px] max-xl:w-[calc(25%-37.5px)] max-lg:after:right-[-15px] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none">
							<img className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]" src="/src/assets/images/integrity-icon.svg" alt="integrity-icon" />
							<div className="imgBox-title-desc flex flex-col gap-2">
								<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Integrity & Transparency</h6>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">We build lasting relationships through honest communication and transparent processes.</p>
							</div>
						</div>
						
						<div className="growth_imgBox-dv w-[calc(25%-58.5px)] text-center flex flex-col gap-[23px] py-[25px] relative last:after:content-[unset] max-xl:py-0 max-xl:gap-[15px] max-xl:w-[calc(25%-37.5px)] max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full">
							<img className="w-[64px] h-[64px] object-contain mx-auto max-md:w-[50px] max-md:h-[50px]" src="/src/assets/images/partnership-icon.svg" alt="partnership-icon" />
							<div className="imgBox-title-desc flex flex-col gap-2">
								<h6 className="font-['Instrument_Sans'] not-italic font-semibold text-[24px] leading-[29px] text-center text-white m-0 max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">Collaborative Partnership</h6>
								<p className="font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-center text-white opacity-80 m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">Great products are built together. We collaborate closely with clients to create meaningful digital experiences.</p>
							</div>
						</div>
					</div>

					<div className="trusted_by-growing flex flex-col gap-8 mt-8 max-xl:mt-2">
						<div className="bordered-title-wrapper flex items-center justify-center gap-5 max-lg:gap-2.5">
							<div className="line flex-1 h-[1px] bg-white opacity-[0.12]"></div>
							<h2 className="font-['Instrument_Sans'] font-bold text-[36px] leading-[44px] text-center text-white m-0 max-lg:text-[32px] max-lg:leading-[40px] max-md:text-[28px] max-md:leading-[36px]  max-sm:text-[24px] max-sm:leading-[32px]">Trusted by Growing Enterprises</h2>
							<div className="line flex-1 h-[1px] bg-white opacity-[0.12]"></div>
						</div>
					</div>
				</div>
			</div>
		</section>
		{/************* That Drive Our Success section End here *************/}
		
		{/******** latest ai start here ************/}
      <section className="latest_ai-section relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        {" "}
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          {" "}
          <div className="inner_ai-sec flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* Heading */}
            <div className="tp_ai-div">
              <h2 className="glb_sc-hd text-center font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111]  max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px] ">
                {" "}
                AI Solutions for Every Industry{" "}
              </h2>
            </div>
            {/* Boxes */}
            <div className="btm_ai-div flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
              {aiSolutions.map((item, index) => (
                <div
                  key={index}
                  className="ai-box-col w-[calc(20%_-_32px)] flex flex-col items-center px-[63.4px] pt-6 pb-4 gap-4 bg-[rgba(33,126,185,0.04)] rounded-xl max-xl:w-[calc(20%_-_24px)] max-xl:p-[30px] max-lg:p-[20px] max-lg:w-[calc(20%_-_16px)] max-lg:gap-[15px] max-md:w-[calc(33.33%_-_13.33px)] max-sm:w-[calc(50%_-_7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px]"
                >
                  <img
                    src={item.img}
                    alt="ai-icon"
                    className="w-[64px] h-[64px] object-cover max-lg:w-[40px] max-lg:h-[40px] max-sm:w-[35px] max-sm:h-[35px]"
                  />
                  <p className=" font-instrument font-medium text-[24px] leading-[34px] text-center text-[#111111] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    {item.title}{" "}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/******** latest ai  End here ************/}

	{/************* Why AI Matters Section Start *************/}
	<section className="why_ai-matters-sec relative bg-cover bg-center bg-no-repeat bg-[url('/src/assets/images/ai-bg-img.jpg')] before:content-[''] before:absolute before:top-0 before:right-0 before:h-full before:w-[calc(50%+70px)] before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[22px] before:z-[1] max-xxl:before:w-[calc(100%-650px)] max-xl:before:w-[calc(50%+20px)] max-lg:before:w-full max-lg:py-17.5 max-sm:py-12.5">
		<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
			<div className="why_matters-wrpper relative flex flex-wrap">
				<div className="matters_lt-col w-[770px] pt-10 flex max-xxl:w-[650px] max-xl:w-[50%] max-lg:hidden items-end">
					<img src="/src/assets/images/robot_img-lt.png" alt="robot_img-lt" className="w-full align-top object-contain" />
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
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src="/src/assets/images/tick-list-icon.svg" alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Faster Research & Discovery</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src="/src/assets/images/tick-list-icon.svg" alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Intelligent UX & Design Workflows</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src="/src/assets/images/tick-list-icon.svg" alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Accelerated Development</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src="/src/assets/images/tick-list-icon.svg" alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Intelligent UX & Design Workflows</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src="/src/assets/images/tick-list-icon.svg" alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Data-Driven Decision Making</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src="/src/assets/images/tick-list-icon.svg" alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Automated Testing & Quality Assurance</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src="/src/assets/images/tick-list-icon.svg" alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Smarter Customer Experiences</span></li>
							<li className="list-none flex gap-3 w-[calc(50%-6px)] items-start max-sm:gap-2 max-sm:w-full"><img className="w-[24px] h-[24px] object-contain relative top-[2px] max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" src="/src/assets/images/tick-list-icon.svg" alt="tick-list-icon" /><span className="w-[calc(100%-36px)] font-['DM_Sans'] not-italic font-normal text-[18px] leading-[29px] text-white m-0 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-sm:w-[calc(100%-26px)]">Continuous Performance Optimization</span></li>
						</ul>
					</div>
					
					<div class="btn_lat-nes flex w-full justify-start">
						<a href="#" class="glb_btn-bl font-['Instrument_Sans'] not-italic font-medium text-[20px] leading-[30px] text-white text-center py-[12px] px-[32px] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] rounded-full transition-all duration-[400ms] ease-in-out hover:bg-gradient-to-l hover:from-[#3578F1] hover:to-[#00BFD0] focus:bg-gradient-to-l focus:from-[#3578F1] focus:to-[#00BFD0] active:bg-gradient-to-l active:from-[#3578F1] active:to-[#00BFD0] max-lg:py-2 max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:leading-[24px]">Explore Our AI Process</a>
					</div>
				</div>
			</div>
		</div>
	</section>
	{/************* Why AI Matters Section Start *************/}

      {/************* Businesses We've Helped Grow *************/}
      <section className="buss_gr-sec relative bg-white max-md:pt-[70px] max-sm:pt-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap items-center gap-[60px] max-xl:gap-[30px]">

            {/* LEFT */}
            <div className="w-[510px] max-xl:w-[400px] flex flex-col gap-[44px] py-[50px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:w-[300px] max-md:w-full max-md:py-[0] max-sm:gap-[15px]">
              <div className="flex flex-col gap-3">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Businesses We've Helped Grow
                </h2>
                <p className="font-dm text-[18px] leading-[29px] text-[#111] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  Our clients worldwide have witnessed tremendous growth in their online presence and business performance. Here's what they say about working with us.
                </p>
              </div>

              <div className="p-6 max-w-[372px] bg-[#217EB9] border border-[#217EB9]/30 rounded-xl flex flex-col gap-[44px] max-xl:gap-[30px] max-lg:gap-[20px] max-md:max-w-full max-lg:p-[20px] max-md:gap-[10px] max-sm:p-[15px] max-sm:rounded-[10px]">
                <div className="flex flex-col gap-4">
                  <img src={clientImg} alt="Our clients" className="w-[236px] max-lg:w-[180px]" />
                  <p className="font-dm text-[18px] leading-[29px] text-white max-lg:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Over 15,000+ Attendees Connected Worldwide
                  </p>
                </div>
                <div className="flex flex-col gap-5 max-md:gap-[15px]">
                  <h4 className="font-instrument font-medium text-[20px] leading-[30px] text-white max-sm:text-[18px] max-sm:leading-[26px]">
                    Client Experience Speak For Themselves
                  </h4>
                  <a href="#" className="font-instrument font-medium text-[20px] leading-[30px] text-[#217EB9] px-8 py-3 bg-white rounded-full w-fit max-sm:text-[16px] max-lg:text-[18px] max-lg:py-[7.5px] max-lg:px-[20px]">
                    View All
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT – review slider */}
            <div className="relative w-full flex-1 min-w-0 h-[1052px] overflow-hidden grid grid-cols-2 gap-10 max-xl:h-[600px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:h-[500px] max-sm:gap-[15px] max-xs:grid-cols-1">
              <div className="pointer-events-none absolute inset-0 z-10 bg-no-repeat bg-cover bg-center" style={{ backgroundImage: `url(${secGoalBg})` }} aria-hidden="true" />
              <div className="review-slider-column">
                <div className="review-slider-track review-slider-down">
                  {renderReviewCards("left-first")}
                  {renderReviewCards("left-second")}
                </div>
              </div>
              <div className="review-slider-column">
                <div className="review-slider-track review-slider-up">
                  {renderReviewCards("right-first")}
                  {renderReviewCards("right-second")}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/************* Businesses We've Helped Grow end *************/}

      {/************* Contact Form *************/}
      <section
        className="our_ready-section relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[12px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${readyBg})` }}
      >
        <div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
          <div className="inner_ready-sec relative flex flex-wrap gap-[52px] max-xl:gap-[30px] max-md:gap-[20px]">

            {/* Left */}
            <div className="lf_ready-div w-[722px] flex flex-col gap-11 max-xl:gap-[30px] max-xl:w-[calc(50%-15px)] max-lg:gap-[20px] max-md:w-full max-sm:gap-[15px]">
              <div className="title_glb-div flex flex-col gap-4">
                <h2 className="glb_sc-hd font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Ready to Build Something For Grow Your Business?
                </h2>
                <p className="font-dm font-normal text-[18px] leading-[29px] text-white max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  Whether you have a clear brief or just an idea we'd love to hear from you. Tell us what you're working on and we'll come back with a plan, a timeline, and a straight answer.
                </p>
              </div>
				<div className="img_lf-rd">
					<img src={readyLeftImg} alt="Ready to build" className="rounded-2xl max-sm:rounded-[10px]" />
				</div>
            </div>

            {/* Right – form */}
            <div className="rt_ready-div w-[calc(100%_-_774px)] p-10 bg-white rounded-2xl flex flex-col gap-6 max-xl:w-[calc(50%-15px)] max-lg:p-[20px] max-lg:gap-[15px] max-md:w-full max-sm:rounded-[10px] max-sm:p-[15px]">
              <div className="hd_frm-div flex items-center gap-2">
                <h3 className="font-instrument font-semibold text-[24px] leading-[29px] text-[#111111] max-lg:text-[22px] max-sm:text-[20px]">
                  You are interested in
                </h3>
				<span><img src="/src/assets/images/frm_hd-ig.png" alt="frm_hd-ig" /></span>
              </div>

              <div className="int_box-row flex flex-wrap gap-4">
                <div className="intr_bx-col w-[calc(20%_-_12.8px)] border border-[rgba(33,126,185,0.08)] rounded-lg bg-[rgba(33,126,185,0.08)] flex flex-col gap-1 justify-center items-center p-[11px]">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="4" y="5" width="24" height="22" rx="3" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 11H28M10 8H10.01M14 8H14.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <p>Websites</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="ready_build-form flex flex-col gap-5">
                  <div className="ready_field-div">
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" autoComplete="name" className={inputClassName("name")} aria-invalid={Boolean(errors.name)} />
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>
                  <div className="ready_field-div">
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" autoComplete="email" className={inputClassName("email")} aria-invalid={Boolean(errors.email)} />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>
                 <div className="ready_field-div">
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Ph No." autoComplete="tel" className={inputClassName("phone")} aria-invalid={Boolean(errors.phone)} />
                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                  </div>
                  <div className="ready_field-div">
                    <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write a message" className={`${inputClassName("message")} h-[120px] resize-none`} aria-invalid={Boolean(errors.message)} />
                    {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                  </div>
				  <div className="ready_field-submit">
					  <button type="submit" disabled={isSubmitting} className="w-fit rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] px-8 py-3 font-medium text-white transition hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] disabled:cursor-not-allowed disabled:opacity-60 max-lg:px-[20px] max-lg:py-[10px] max-sm:py-[8px] cursor-pointer">
						{isSubmitting ? "Submitting..." : "Submit"}
					  </button>
					  {statusMessage && (
						<p className={`text-sm ${submitSucceeded ? "text-green-600" : "text-red-500"}`}>{statusMessage}</p>
					  )}
				  </div>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>
      {/************* Contact Form end *************/}

      {/************* Latest News *************/}
      <section className="relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">

            {/* Top */}
            <div className="flex flex-wrap items-center gap-[282px] max-xxl:gap-[60px] max-lg:gap-[30px] max-sm:gap-[15px]">
              <div className="w-[calc(100%_-_1022px)] max-xxl:w-[calc(100%_-_710px)] max-lg:w-[calc(50%-15px)] max-sm:w-full">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Check out latest news update & articles
                </h2>
              </div>
              <div className="w-[740px] flex flex-col gap-5 max-xxl:w-[650px] max-lg:w-[calc(50%-15px)] max-sm:w-full">
                <p className="font-dm font-normal text-[18px] leading-[29px] text-[#111111] pl-[14px] border-l-2 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  Stay ahead of the curve with expert insights on technology, digital innovation, and industry trends — curated to help you make smarter decisions and grow your business.
                </p>
              </div>
            </div>

            {/* Cards */}
            <div className="flex flex-wrap gap-[39px] max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
              {latestNews.map((item, index) => (
                <div key={`${item.title}-${index}`} className="w-[calc(33.33%_-_26px)] max-xl:w-[calc(33.33%_-_20px)] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:w-full">
                  <a href="#" className="block relative group transition-all duration-500">
                    <div className="overflow-hidden rounded-xl max-sm:rounded-[10px]">
                      <img src={item.image} alt={item.title} className="w-full aspect-[534/450] object-cover transition-all duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-6 bg-white/80 backdrop-blur-[8px] rounded-lg w-[calc(100%_-_48px)] mx-auto -mt-[73px] relative flex flex-col gap-2 max-lg:p-[15px]">
                      <span className="font-instrument font-medium text-[16px] leading-[22px] uppercase text-[#111111]/70 max-lg:text-[14px]">
                        {item.category}
                      </span>
                      <h4 className="font-instrument font-medium text-[24px] leading-[34px] capitalize text-[#111111] transition-all duration-500 group-hover:text-[#217EB9] max-xl:text-[22px] max-xl:leading-[30px] max-lg:text-[20px] max-lg:leading-[28px] max-md:text-[18px] max-md:leading-[26px]">
                        {item.title}
                      </h4>
                    </div>
                  </a>
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="flex justify-center w-full">
              <a href="#" className="max-lg:py-2 max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] font-instrument font-medium text-[20px] leading-[30px] text-white text-center px-8 py-3 rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-sm:leading-[24px]">
                Explore More Blogs
              </a>
            </div>

          </div>
        </div>
      </section>
      {/************* Latest News end *************/}

      <Footer />
    </div>
  );
};

export default About;
