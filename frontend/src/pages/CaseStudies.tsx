import { useState, useEffect } from "react";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";

// Case Studies-specific images
import {
  caseBanner,
  projectImg1, projectImg2, projectImg3, projectImg4,
  figmaIcon, wordpressIcon, webflowIcon, reactIcon, photoshopIcon, shopifyIcon,
  tickIcon,
} from "../assets/images/caseStudies.images";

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

const ITEMS_PER_PAGE = 2;

const CaseStudies = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(caseStudies.length / ITEMS_PER_PAGE);
  const paginatedStudies = caseStudies.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  // Scroll to section after page state updates and React re-renders
  useEffect(() => {
    document.getElementById("case-studies-section")?.scrollIntoView({ behavior: "smooth" });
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
        <section id="case-studies-section" className="py-[50px]">
          <div className=" max-w-[1720px] mx-auto px-5  max-sm:px-[15px] ">
            <div className="flex flex-col gap-16 max-xl:gap-[30px] max-sm:gap-[20px]">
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
                      <a href="#" className=" px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 max-xl:px-[15px] max-lg:py-[8px] max-md:text-[16px] max-md:leading-[24px] max-md:py-[9.5px] max-sm:py-[8px]" >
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

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12 flex-wrap max-sm:mt-[30px] max-sm:gap-[6px]">
                {/* Prev */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-[14px] leading-[22px] font-medium text-[#111111] border border-[rgba(33,126,185,0.24)] rounded-lg hover:border-[#217EB9] hover:text-[#217EB9] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 max-sm:px-3 max-sm:py-[6px]"
                >
                  Prev
                </button>

                {/* Page numbers */}
                {getPageNumbers().map((page, i) =>
                  page === "..." ? (
                    <span key={`ellipsis-${i}`} className="px-2 py-2 text-[14px] text-[#111111]/60 select-none">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-[38px] h-[38px] flex items-center justify-center text-[14px] leading-[22px] font-medium rounded-lg border transition-all duration-200 max-sm:w-[32px] max-sm:h-[32px] max-sm:text-[13px] ${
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
                  className="px-4 py-2 text-[14px] leading-[22px] font-medium text-[#111111] border border-[rgba(33,126,185,0.24)] rounded-lg hover:border-[#217EB9] hover:text-[#217EB9] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 max-sm:px-3 max-sm:py-[6px]"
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

      <Footer />
    </div>
  );
};

export default CaseStudies;
