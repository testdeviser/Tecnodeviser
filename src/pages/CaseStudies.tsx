import { useState, type ChangeEvent, type FormEvent } from "react";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";

// Images
import readyBg from "../assets/images/form_sect-bg.png";
import readyLeftImg from "../assets/images/fmr_lft-img.png";
import caseBanner from "../assets/images/case_stu-bnr.png";
import latestNewsImg1 from "../assets/images/lat_ew-1.png";
import latestNewsImg2 from "../assets/images/lat_ew-2.png";
import latestNewsImg3 from "../assets/images/lat_ew-3.png";
import projectImg1 from "../assets/images/site_icn-img-1.png";
import projectImg2 from "../assets/images/site_icn-img-2.png";
import projectImg3 from "../assets/images/site_icn-img-3.png";
import projectImg4 from "../assets/images/site_icn-img-4.png";
import figmaIcon from "../assets/images/log_fig-1.svg";
import wordpressIcon from "../assets/images/log_fig-2.svg";
import webflowIcon from "../assets/images/log_fig-3.svg";
import reactIcon from "../assets/images/log_fig-4.svg";
import photoshopIcon from "../assets/images/log_fig-5.svg";
import shopifyIcon from "../assets/images/log_fig-6.svg";
import tickIcon from "../assets/images/tick_li-img.svg";

// ── Contact form types ───────────────────────────────────────────────────────
interface ContactFormData { name: string; email: string; phone: string; message: string; }
type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;
const initialFormData: ContactFormData = { name: "", email: "", phone: "", message: "" };

// ── Case study data ──────────────────────────────────────────────────────────
interface Tool { icon: string; label: string; }

interface CaseStudy {
  id: string;
  industry: string;
  title: string;
  description: string;
  highlights: string[];
  services: string[];
  tools: Tool[];
  image: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "dairy-block",
    industry: "Hospitality",
    title: "Dairy Block",
    description: "Developed a modern website for Dairy Block, showcasing restaurants, retail, events, and local attractions with a user-friendly interface.",
    highlights: [
      "Modern destination-focused user experience",
      "Immersive visual storytelling",
      "Responsive design across all devices",
    ],
    services: ["UI/UX Design", "Responsive Web Development", "Destination & Experience Platform", "SEO-Friendly Architecture"],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: wordpressIcon, label: "Wordpress" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: reactIcon,     label: "React Js" },
    ],
    image: projectImg1,
  },
  {
    id: "enjoy-plant-foods",
    industry: "Food & Beverage",
    title: "Enjoy! Plant Foods",
    description: "Designed and developed a modern, responsive website for Enjoy! Plant Foods to showcase its plant-based product range, recipes, sustainability initiatives, and brand story.",
    highlights: [
      "Modern, conversion-focused shopping experience",
      "Mobile-first responsive design across all devices",
      "Improved product discovery with intuitive navigation",
    ],
    services: ["Product Showcase", "Brand Storytelling", "UI/UX Design", "SEO-Friendly Structure", "Accessibility Best Practices"],
    tools: [
      { icon: photoshopIcon, label: "Photoshop" },
      { icon: webflowIcon,   label: "Webflow" },
    ],
    image: projectImg2,
  },
  {
    id: "cowboy-ebike",
    industry: "E-Commerce",
    title: "Cowboy E-Bike Platform",
    description: "Designed a premium e-commerce experience for Cowboy, showcasing connected electric bikes through a modern, visually immersive digital platform reflecting the brand's minimalist identity.",
    highlights: [
      "Sustainable, zero-waste shopping experience",
      "Responsive e-commerce interface",
      "Seamless product browsing and category navigation",
    ],
    services: ["UX Research", "User Journey Mapping", "Responsive UI Design", "Shopify Development", "Product Customization"],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg3,
  },
  {
    id: "re-grocery",
    industry: "Retail & eCommerce",
    title: "Re_ Grocery",
    description: "Designed and developed a modern eCommerce experience for a zero-waste grocery brand, making sustainable shopping simple through an intuitive online ordering, pickup, and delivery platform.",
    highlights: [
      "Sustainable, zero-waste shopping experience",
      "Responsive e-commerce interface",
      "Seamless product browsing and category navigation",
    ],
    services: ["UI/UX Design", "eCommerce Experience", "Quality Assurance", "Responsive Web Design", "API Integration"],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg4,
  },
];

const latestNews = [
  { image: latestNewsImg1, category: "Business",   title: "Latest technology trends" },
  { image: latestNewsImg2, category: "Technology", title: "Digital solutions for modern business" },
  { image: latestNewsImg3, category: "Marketing",  title: "Grow your business with smart ideas" },
];

const CaseStudies = () => {

  // ── Contact form state ────────────────────────────────────────────────────
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [submitSucceeded, setSubmitSucceeded] = useState(false);

  const validateForm = (): ContactFormErrors => {
    const e: ContactFormErrors = {};
    const nameRx = /^[a-zA-Z\s.'-]+$/;
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRx = /^[0-9+\-\s()]{7,15}$/;
    if (!formData.name.trim()) e.name = "Name is required.";
    else if (formData.name.trim().length < 2) e.name = "Name must contain at least 2 characters.";
    else if (!nameRx.test(formData.name.trim())) e.name = "Please enter a valid name.";
    if (!formData.email.trim()) e.email = "Email is required.";
    else if (!emailRx.test(formData.email.trim())) e.email = "Please enter a valid email address.";
    if (!formData.phone.trim()) e.phone = "Phone number is required.";
    else if (!phoneRx.test(formData.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (!formData.message.trim()) e.message = "Message is required.";
    else if (formData.message.trim().length < 10) e.message = "Message must contain at least 10 characters.";
    return e;
  };

  const handleChange = (ev: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = ev.target.name as keyof ContactFormData;
    setFormData((p) => ({ ...p, [field]: ev.target.value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
    setStatusMessage("");
    setSubmitSucceeded(false);
  };

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const ve = validateForm();
    if (Object.keys(ve).length > 0) { setErrors(ve); return; }
    setErrors({});
    setIsSubmitting(true);
    setStatusMessage("");
    setSubmitSucceeded(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = (await res.json().catch(() => null)) as { message?: string } | null;
      if (!res.ok) throw new Error(result?.message || "Unable to submit the form.");
      setSubmitSucceeded(true);
      setStatusMessage(result?.message || "Your message has been submitted successfully.");
      setFormData(initialFormData);
    } catch (err) {
      setSubmitSucceeded(false);
      setStatusMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputCls = (field: keyof ContactFormData) =>
    `w-full rounded-lg border px-5 py-4 outline-none transition ${
      errors[field] ? "border-red-500 focus:border-red-500" : "border-[#ddd] focus:border-[#3578F1]"
    }`;

  return (
    <div>
      <Header />

      {/************ Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative bg-white">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
					<div className="abt_lft-section w-[calc(100%-764px)] pt-[84px] pb-[126px] flex flex-col gap-5 max-xl:w-[calc(100%-630px)] max-xl:pb-[90px] max-lg:w-[calc(50%-10px)] max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px]">
						<div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
							<span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
								OUR PORTFOLIO
							</span>
						</div>
						
						<div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5">
							<h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">Digital Solutions That Drive Real Business Growth</h1>
							<p className="font-['DM_Sans'] font-normal text-[20px] leading-[160%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">Every project represents a partnership, a challenge, and an opportunity to create something meaningful. From AI-powered websites and mobile applications to enterprise platforms and digital marketing campaigns, our work is designed to help businesses grow, engage users, and achieve measurable results.</p>
						</div>
					</div>

					<div className="abt_ryt-section relative z-[1] w-[690px] rounded-full flex items-center justify-center pt-[30px] px-[108px] max-xl:w-[600px] max-lg:w-[calc(50%-10px)] max-md:hidden"> 
						<div className="absolute top-0 left-1/2 w-[690px] h-[690px] max-xl:w-[600px] max-xl:h-[600px] max-lg:w-[470px] max-lg:h-[470px] bg-gradient-to-b from-[#0080BE] to-[rgba(0,128,190,0)] z-0 opacity-10 rounded-[500px] -translate-x-1/2"></div>
						 <img src={caseBanner} alt="About TechnoDeviser" className="w-full h-full object-contain align-top aspect-[474/510]" />
					</div>
				</div>
			</div>
		</section>
      {/************* Hero Banner end *************/}

      {/************* Case Studies *************/}
        <section className="py-[50px]">
          <div className=" max-w-[1720px] mx-auto px-5  max-sm:px-[15px] ">
            <div className="flex flex-col gap-16 max-xl:gap-[30px] max-sm:gap-[20px]">
              {caseStudies.map((study, index) => (
                <div key={study.id} className={`flex flex-wrap gap-10 max-xl:gap-[30px]  max-lg:gap-[20px] max-lg:flex-col-reverse max-sm:gap-[15px] ${ index % 2 !== 0 ? "flex-row-reverse" : "" }`} >
                  {/* Left Content */}
                  <div className="w-[calc(100%-717px)] flex flex-col gap-6 p-8 bg-white border border-[rgba(33,126,185,0.24)] rounded-2xl max-sm:rounded-[10px] max-xl:w-[calc(50%-15px)] max-lg:w-full max-lg:gap-[20px] max-lg:p-[20px] max-sm:p-[15px]">
                    <div className="flex flex-col gap-4 max-sm:gap-[15px]" >
                      {/* Industry */}
                      <span className="w-max px-4 py-1 text-[14px] leading-[22px] font-normal text-[#217EB9] border border-[#217EB9] rounded-full"> {study.industry} </span>
                      <div className="flex flex-col gap-[9px]">
                        <h3 className="text-[32px] leading-[45px] font-semibold text-[#111111] max-lg:text-[26px] max-lg:leading-[34px] max-md:text-[22px] max-md:leading-[30px] max-sm:text-[22px] max-md:leading-[30px]"> {study.title} </h3>
                        <p className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]"> {study.description} </p>
                      </div>
                      {/* Highlights */}
                      <ul className="flex flex-col gap-2 max-sm:gap-[5px]">
                        {study.highlights.map((item,index)=>( <li key={index} className="flex items-center gap-3 max-sm:gap-[10px]" >
                            <img src={tickIcon} alt="tick" className="w-6 h-6 max-md:w-[20px] max-md:h-[20px] max-sm:w-[18px] max-sm:h-[18px]" />
                            <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-[25px] max-sm:gap-[15px]">
                      {/* Services */}
                      <ul className="flex flex-wrap gap-3">
                        {study.services.map((service,index)=>(
                          <li key={index} className="px-4 py-1 rounded-full bg-[#217EB91F] text-[14px] leading-[22px]" >
                            {service}
                          </li>
                        ))}
                      </ul>
                      {/* Tools */}
                      <ul className="flex flex-wrap items-center gap-6 max-sm:gap-[12px]">
                        {study.tools.map((tool,index)=>(
                          <li key={index} className="flex items-center gap-2" >
                            <img src={tool.icon} alt={tool.label} className="w-6 h-6 max-md:w-[20px] max-md:h-[20px]" />
                            <span className="text-base leading-[26px]">
                              {tool.label}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Button */}
                    <div className="pt-2 flex max-sm:pt-[0px]">
                      <a href="#" className=" px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 max-xl:px-[15px] max-md:text-[16px] max-md:leading-[24px] max-md:py-[10px] max-sm:py-[8px]" >
                        View Full Project
                      </a>
                    </div>
                  </div>
                  {/* Right Image */}
                  <div className="w-[677px] max-xl:w-[calc(50%-15px)] max-lg:w-full">
                    <img src={study.image} alt={study.title} className="w-full aspect-[677/532] object-cover rounded-2xl max-sm:rounded-[10px] h-full " />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      {/************* Case Studies end *************/}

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
                <span><img src="/src/assets/images/frm_hd-ig.png" alt="" /></span>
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
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" autoComplete="name" className={inputCls("name")} aria-invalid={Boolean(errors.name)} />
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>
                  <div className="ready_field-div">
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" autoComplete="email" className={inputCls("email")} aria-invalid={Boolean(errors.email)} />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>
                  <div className="ready_field-div">
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Ph No." autoComplete="tel" className={inputCls("phone")} aria-invalid={Boolean(errors.phone)} />
                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                  </div>
                  <div className="ready_field-div">
                    <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write a message" className={`${inputCls("message")} h-[120px] resize-none`} aria-invalid={Boolean(errors.message)} />
                    {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                  </div>
                  <div className="ready_field-submit">
                    <button type="submit" disabled={isSubmitting} className="w-fit rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] px-8 py-3 font-medium text-white transition hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] disabled:cursor-not-allowed disabled:opacity-60 max-lg:px-[20px] max-lg:py-[10px] max-sm:py-[8px] cursor-pointer">
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                    {statusMessage && (
                      <p className={`mt-2 text-sm ${submitSucceeded ? "text-green-600" : "text-red-500"}`}>{statusMessage}</p>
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

            <div className="flex flex-wrap gap-[39px] max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
              {latestNews.map((item, index) => (
                <div key={`${item.title}-${index}`} className="w-[calc(33.33%_-_26px)] max-xl:w-[calc(33.33%_-_20px)] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:w-full">
                  <a href="#" className="block relative group transition-all duration-500">
                    <div className="overflow-hidden rounded-xl max-sm:rounded-[10px]">
                      <img src={item.image} alt={item.title} className="w-full aspect-[534/450] object-cover transition-all duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-6 bg-white/80 backdrop-blur-[8px] rounded-lg w-[calc(100%_-_48px)] mx-auto -mt-[73px] relative flex flex-col gap-2 max-lg:p-[15px]">
                      <span className="font-instrument font-medium text-[16px] leading-[22px] uppercase text-[#111111]/70 max-lg:text-[14px]">{item.category}</span>
                      <h4 className="font-instrument font-medium text-[24px] leading-[34px] capitalize text-[#111111] transition-all duration-500 group-hover:text-[#217EB9] max-xl:text-[22px] max-xl:leading-[30px] max-lg:text-[20px] max-lg:leading-[28px] max-md:text-[18px] max-md:leading-[26px]">
                        {item.title}
                      </h4>
                    </div>
                  </a>
                </div>
              ))}
            </div>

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

export default CaseStudies;
