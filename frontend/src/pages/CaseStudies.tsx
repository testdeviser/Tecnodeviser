import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import lifeBanner from "../assets/images/life-banner.png";
import { caseBanner } from "../assets/images/caseStudies.images";
import { caseStudies, tickIcon } from "../data/caseStudies.data";
import type { TechnologyContent } from "../data/technologies.data";

const faqItems = [
  {
    question: "What types of projects are featured in Techno Deviser case studies?",
    answer:
      "Our portfolio covers business websites, e-commerce stores, digital platforms, healthcare and education websites, brand experiences and projects across technology, hospitality, wellness and retail.",
  },
  {
    question: "Does Techno Deviser work with businesses in different industries?",
    answer:
      "Yes. Our portfolio showcases websites and digital experiences in automotive retail, hearing care, sustainable packaging, overseas education, aviation, lifestyle and other sectors.",
  },
  {
    question: "What services can Techno Deviser provide for a new website?",
    answer:
      "Techno Deviser offers web and e-commerce development, UI/UX design, SEO, PPC, quality assurance and hosting and maintenance services. Project scope depends on your business requirements.",
  },
  {
    question: "Can Techno Deviser help improve an existing website?",
    answer:
      "Yes. Businesses can enquire about redesigns, website performance, mobile usability, conversion journeys, SEO and maintenance improvements based on an assessment of the existing site.",
  },
   {
    question: "Does Techno Deviser develop e-commerce websites?",
    answer:
      "Yes. E-commerce development is among Techno Deviser’s services, alongside web application development and digital marketing.",
  },
  {
    question: "Which technologies does Techno Deviser use?",
    answer:
      "Techno Deviser works with website and e-commerce technologies, including WordPress, Shopify and Magento. The technology used on an individual project depends on its confirmed implementation.",
  },
    {
    question: "Can I request a similar project for my business?",
    answer:
      "Yes. Share your business goals, desired features, existing website if available and estimated timeline through our contact form. Our team can discuss a suitable approach.",
  },
];

  


const ITEMS_PER_PAGE = 4;

const CaseStudies = ({ technology }: { technology?: TechnologyContent }) => {

    const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenAccordion((currentIndex) => (currentIndex === index ? null : index));
  };

  const location = useLocation();
  const navigate = useNavigate();

  const totalPages = Math.ceil(caseStudies.length / ITEMS_PER_PAGE);

  // Page number history state se aata hai, URL mein nahi dikhta
  const pageFromState = Number(
    (location.state as { page?: number } | null)?.page ?? 1
  );
  const currentPage =
    Number.isNaN(pageFromState) || pageFromState < 1
      ? 1
      : Math.min(pageFromState, totalPages);

  const paginatedStudies = caseStudies.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    // Same URL rehta hai, sirf state badalti hai
    navigate(location.pathname, { state: { page } });
  };

  // Scroll to section after page state updates and React re-renders
const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    document.getElementById("exp-main-inn")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [currentPage]);

  // Build page number array with ellipsis: e.g. [1, 2, 3, "...", 10]
  const getPageNumbers = (): (number | "...")[] => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div>
      <Header />

      {/************ Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
					<div className="abt_lft-section w-[calc(100%-764px)] pt-[84px] pb-[126px] flex flex-col gap-5 max-xl:w-[calc(100%-630px)] max-xl:pb-[90px] max-lg:w-[calc(50%-10px)] max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px]">
						<div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
							<span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
								OUR PORTFOLIO
							</span>
						</div>
						
						<div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 items-start">
							<h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">Digital Solutions That Drive Real Business Growth</h1>
							<p className="font-['DM_Sans'] font-normal text-[20px] leading-[160%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">Explore how thoughtful design, website development and digital experiences support businesses across industries. From e-commerce and healthcare to education, hospitality and technology, discover projects shaped around customer journeys, brand needs and practical business goals.</p>
              <a className=" px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 max-xl:px-[15px] max-lg:py-[8px] max-md:text-[16px] max-md:leading-[24px] max-md:py-[9.5px] max-sm:py-[8px]" href="#exp-main-inn" data-discover="true">Explore Our Projects</a>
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

      {/************* Case Studies *************/}
      {/* <section id="case-studies-section" className="py-[50px]"> */}
         <section className="py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[#fff] " id="exp-main-inn">
          <div className=" max-w-[1720px] mx-auto px-5  max-sm:px-[15px] ">
            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px] mb-[52px] max-xl:mb-[30px] max-lg:mb-[20px] max-sm:mb-[15px] ">
						<div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full"> 
							<h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">Explore Our Digital Projects Across Industries</h2>
						</div>
						<div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
							<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[6px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">Every business has a different audience and set of priorities. Browse projects spanning product discovery, service enquiries, technical storytelling, specialist directories and customer-focused online experiences.</p>
						</div>
					</div>
            <div className="flex flex-col gap-8 max-xl:gap-[30px] max-sm:gap-[20px]">
              {paginatedStudies.map((study, index) => (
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
                      <ul className="flex flex-wrap items-center gap-6 max-sm:gap-[10px]">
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
                      <Link to={`/case-studies/${study.id}`} className=" px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 max-xl:px-[15px] max-lg:py-[8px] max-md:text-[16px] max-md:leading-[24px] max-md:py-[9.5px] max-sm:py-[8px]" >
                        View Full Case Study
                      </Link>
                    </div>
                  </div>
                  {/* Right Image */}
                  <div className="w-[677px] max-xl:w-[calc(50%-15px)] max-lg:w-full">
                    <img src={study.image} alt={study.title} className="w-full aspect-[677/532] object-cover rounded-2xl max-sm:rounded-[10px] h-full " />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8 flex-wrap max-sm:mt-[20px] max-sm:gap-[6px]">
                {/* Prev */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="cursor-pointer px-4 py-2 text-[14px] leading-[22px] font-medium text-[#111111] border border-[rgba(33,126,185,0.24)] rounded-lg hover:border-[#217EB9] hover:text-[#217EB9] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 max-sm:px-3 max-sm:py-[6px]"
                >
                  Prev
                </button>

                {/* Page numbers */}
                {getPageNumbers().map((page, i) =>
                  page === "..." ? (
                    <span key={`ellipsis-${i}`} className="px-2 py-2 text-[14px] text-[#111111]/60 select-none cursor-pointer">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={` cursor-pointer w-[38px] h-[38px] flex items-center justify-center text-[14px] leading-[22px] font-medium rounded-lg border transition-all duration-200 max-sm:w-[32px] max-sm:h-[32px] max-sm:text-[13px] ${
                        currentPage === page
                          ? "bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white border-transparent"
                          : "text-[#111111] border-[rgba(33,126,185,0.24)] hover:border-[#217EB9] hover:text-[#217EB9]"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}

                {/* Next */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="cursor-pointer px-4 py-2 text-[14px] leading-[22px] font-medium text-[#111111] border border-[rgba(33,126,185,0.24)] rounded-lg hover:border-[#217EB9] hover:text-[#217EB9] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 max-sm:px-3 max-sm:py-[6px]"
                >
                  Next
                </button>
              </div>
            )}

          </div>
        </section>
      {/************* Case Studies end *************/}

      {/************* Contact Form *************/}
      <ContactForm />
      {/************* Contact Form end *************/}

      {/************* Latest News *************/}
      <LatestNews />
      {/************* Latest News end *************/}
        <section
              className="abt_our-success-sec relative bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px]"
              style={{ backgroundImage: `url(${lifeBanner})` }}
            >
              <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
                <div className="solution_outer-dv-p flex flex-col gap-13 max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px] relative">
                  <div className="sol_title-col flex flex-col gap-5 items-center text-center max-md:gap-[15px]">
                    <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#fff] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] w-full">
                      Frequently asked questions
                    </h2>
                 
                  </div>
                  <div className="accordion flex flex-col gap-4 max-sm:gap-[15px] max-w-[1080px] m-[0_auto]">
                    {(technology?.faqs ?? faqItems).map((faq, index) => {
                      const isOpen = openAccordion === index;
                      const buttonId = `accordion-button-${index}`;
                      const contentId = `accordion-content-${index}`;
      
                      return (
                        <div
                          key={faq.question}
                          className={`accordion-item w-full rounded-xl border bg-[#fff] p-5 backdrop-blur-[12px] transition-colors duration-300 max-sm:rounded-[10px] max-sm:p-[15px] ${isOpen ? "border-[rgba(33,126,185,0.45)]" : "border-[rgba(33,126,185,0.16)]"}`}
                        >
                          <button
                            type="button"
                            id={buttonId}
                            aria-expanded={isOpen}
                            aria-controls={contentId}
                            onClick={() => toggleAccordion(index)}
                            className="flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent text-left"
                          >
                            <span className="accordion-title font-['DM_Sans'] text-[20px] leading-[32px] font-normal not-italic text-[#111111] max-lg:text-[18px] max-lg:leading-[26px]">
                              {faq.question}
                            </span>
                            <span
                              className={`icon h-2 w-4 shrink-0 bg-[url('/images/faq_ac-icn.svg')] bg-center bg-no-repeat bg-[length:16px_8px] transition-transform duration-[400ms] ease-in-out max-lg:h-[7px] max-lg:w-[12px] max-lg:bg-[length:12px_7px] ${isOpen ? "rotate-180" : "rotate-0"}`}
                              aria-hidden="true"
                            />
                          </button>
                          <div
                            id={contentId}
                            role="region"
                            aria-labelledby={buttonId}
                            className={`accordion-content overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px] pt-2.5 opacity-100" : "max-h-0 pt-0 opacity-0"}`}
                          >
                            <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[rgba(17,17,17,0.7)] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
      <Footer />
    </div>
  );
};

export default CaseStudies;
