import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const BlogDetails = () => {
  return (
    <>
      <Header />
  
      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative bg-[#217EB9]/[3%]">
        <div className="container w-full max-w-[900px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end  gap-[74px] max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[135px] pb-[135px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">            
                <ul className="br_cr-blg flex items-center gap-[11px]">
                  <li><a href="#"><span className="font-['Instrument_Sans'] font-normal text-[18px] leading-[22px] text-[#111111] opacity-70">Home</span></a> </li>
                  <li><a href="#" className=" flex items-center gap-[11px]"><img src="src/assets/images/blg_icn-clIcn-2.svg" alt="icon" /> <span className="font-['Instrument_Sans'] font-normal text-[18px] leading-[22px] text-[#111111] opacity-70">Blog</span></a> </li>
                  <li className=" flex items-center gap-[11px] "><img src="src/assets/images/blg_icn-clIcn.svg" alt="icon" /><span className="font-['Instrument_Sans'] font-normal text-[18px] leading-[22px] bg-[linear-gradient(90deg,#3578F1_0%,#00BFD0_100%)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]">Blog Details</span></li>
                </ul>
              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center"> How AI Search Is Changing Real Estate Lead Generation in Chandigarh </h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}
      <section className="blog_single-sec relative">
            <div className="container mx-auto max-w-[1720px] px-5 py-[120px]">
                <div className="main_div-blogSg flex flex-wrap gap-9">
                    <div className="lf_div-sgBlog flex w-[calc(100%_-_426px)] flex-col gap-9">
                        <div className="img_cl-detl flex flex-col">
                            <img src="/src/assets/images/blog_feature-img.png" alt="feature-img" className="aspect-[1254/634] w-full rounded-3xl object-cover" />
                            <ul className="det_al-lis flex flex-wrap items-center gap-6 border-b border-[rgba(33,126,185,0.12)] py-8">
                                <li className="flex items-center gap-2"><img src="/src/assets/images/cl_dt-1.svg" alt="icon" className="h-7 w-7"/><span className="font-['Instrument_Sans'] text-xl leading-6 font-medium not-italic text-[#111111]">Jul 20, 2026</span></li>
                                <li className="flex items-center gap-2"><img src="/src/assets/images/cl_dt-2.svg" alt="icon" className="h-7 w-7"/><span className="font-['Instrument_Sans'] text-xl leading-6 font-medium not-italic text-[#111111]">John Doe</span></li>
                                <li className="flex items-center gap-2"><img src="/src/assets/images/cl_dt-3.svg" alt="icon" className="h-7 w-7"/><span className="font-['Instrument_Sans'] text-xl leading-6 font-medium not-italic text-[#111111]">6 min</span></li>
                            </ul>
                        </div>
                        <div className="cnt_pr-bl">
                            <p className="max-w-[1208px] font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">AI Search and Real Estate Leads in Chandigarh are transforming how buyers discover
                                properties online. AI search is changing real estate lead generation in Chandigarh by
                                helping users get faster property recommendations, direct answers, location-based
                                comparisons, and personalized results. Real estate businesses now need AI-ready
                                websites, strong local SEO, helpful property content, structured data, fast landing
                                pages, and smart lead capture systems to stay visible in AI-powered search results and
                                generate more qualified real estate leads in Chandigarh.</p>
                        </div>
                        <div className="ai-srch-mt flex flex-col gap-4 rounded-2xl border-l-2 border-[#217EB9] bg-[rgba(33,126,185,0.04)] p-8">
                            <h2 className="font-['Instrument_Sans'] text-4xl leading-[54px] font-bold not-italic text-[#111111]">Why AI Search Matters for Real Estate in Chandigarh</h2>
                            <div className="pr_glb-bg flex flex-col gap-2">
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">The real estate market in Chandigarh is highly competitive. Buyers, investors,
                                    tenants and NRIs often compare multiple locations before contacting a property
                                    dealer, builder or real estate consultant. They may search for flats in Chandigarh,
                                    plots near Chandigarh, commercial property in Mohali, luxury apartments in Panchkula
                                    or investment property in the Tricity region.</p>
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">Earlier, most users searched on Google, opened a few websites and contacted the
                                    business that looked most trustworthy. However, search behavior is now changing
                                    because of AI-powered search experiences. Users can ask detailed questions and get
                                    summarized answers, comparisons and suggestions faster.</p>
                            </div>
                            <div className="fr_exp-li flex flex-col gap-3">
                                <h5 className="font-['DM_Sans'] text-2xl leading-[34px] font-semibold not-italic text-[#217EB9]">For example, a user may ask:</h5>
                                <ul className="exp_li-div flex flex-col gap-2">
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Which area is best for property
                                            investment near Chandigarh?</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Should I buy a flat in Mohali or
                                            Panchkula?</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">What is the best location for
                                            commercial property in Chandigarh?</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Which real estate company can
                                            help me find ready-to-move flats?</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Is Zirakpur a good location for
                                            rental income?</span></li>
                                </ul>
                            </div>
                            <div className="pr_glb-bg flex flex-col gap-2">
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">AI search tries to understand these questions and provide useful answers. This means
                                    real estate businesses need more than basic property listings. They need clear,
                                    helpful and trustworthy content that search engines and AI tools can understand.</p>
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">A company like <a href="#" className="font-semibold text-[#217EB9] underline transition-all duration-[400ms] ease-in-out hover:text-black">Techno Deviser</a> can help real estate businesses prepare
                                    for this shift through website development, SEO, PPC, landing pages, content
                                    strategy and digital growth support.</p>
                            </div>
                        </div>
                        <div className="hw_rl-mt flex max-w-[1083px] flex-col gap-4">
                            <h2 className="font-['Instrument_Sans'] text-4xl leading-[54px] font-bold not-italic text-[#111111]">How Real Estate Buyers Search Today</h2>
                            <div className="pr_glb-bg flex flex-col gap-2">
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">Real estate buyers do not follow a simple path. They research, compare, ask
                                    questions, check locations, review prices, look at nearby facilities and then
                                    contact a business.</p>
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">A buyer may start with a broad search, such as “best property in Chandigarh”, and
                                    later search for specific terms such as “3 BHK flats near Chandigarh IT Park” or
                                    “commercial showroom for sale in Mohali.” Some users may search through Google.
                                    Others may use AI search, social media, YouTube, maps or property portals.</p>
                            </div>
                            <div className="fr_exp-li flex flex-col gap-3">
                                <h5 className="font-['DM_Sans'] text-2xl leading-[34px] font-semibold not-italic text-[#217EB9]">Modern buyers usually want answers to questions like:</h5>
                                <div className="tw_li-exp">
                                    <ul className="exp_li-div flex flex-col gap-2 flex-row flex-wrap gap-x-10 gap-y-2 max-w-[770px]">
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Which location is better for
                                                investment?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Is the location good for
                                                families?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">What is the price
                                                range?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Is the project
                                                approved?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Is the property ready to
                                                move?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">What is the expected rental
                                                return?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Is the builder
                                                reliable?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">How far is it from
                                                Chandigarh?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">What facilities are
                                                nearby?</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">How far is it from
                                                Chandigarh?</span></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="pr_glb-bg flex flex-col gap-2">
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">If a real estate website does not answer these questions clearly, buyers may move to another business that provides better information.</p>
                            </div>
                        </div>
                        <div className="inr_imgs-div">
                            <img src="/src/assets/images/inr_blog-sv-1.png" alt="image" className="w-full rounded-[20px]" />
                        </div>
                        <div className="ai-srch-mt flex flex-col gap-4 rounded-2xl border-l-2 border-[#217EB9] bg-[rgba(33,126,185,0.04)] p-8">
                            <h2 className="font-['Instrument_Sans'] text-4xl leading-[54px] font-bold not-italic text-[#111111]">What AI Search Changes for Property Businesses</h2>
                            <div className="pr_glb-bg flex flex-col gap-2">
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">AI search changes how users discover information. Instead of only showing a list of links, AI-powered search can summarize answers, compare options and guide users toward decisions.</p>
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">For real estate businesses, this means visibility depends on more than ranking for one keyword. A business needs helpful content, location-specific information, a strong website structure and trust signals.</p>
                            </div>
                            <div className="fr_exp-li flex flex-col gap-3">
                                <h5 className="font-['DM_Sans'] text-2xl leading-[34px] font-semibold not-italic text-[#217EB9]">AI search can change real estate lead generation in these ways:</h5>
                                <ul className="exp_li-div flex flex-col gap-2">
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Users may get answers before clicking on a website</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Location-based content becomes more important</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">FAQs can influence discovery</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Property comparison content can attract buyers</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">AI tools may prefer clear and structured information</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Brand authority becomes more important</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Local SEO and Google Business Profile matter more</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Fast and mobile-friendly websites have become necessary</span></li>
                                    <li className="flex items-center gap-2"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Lead forms and WhatsApp CTAs need better placement</span></li>
                                </ul>
                            </div>
                            <div className="pr_glb-bg flex flex-col gap-2">
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">In simple words, AI search rewards businesses that explain things clearly. Real estate websites should not only list properties. They should guide buyers.</p>
                            </div>
                        </div>
                        <div className="hw_rl-mt sc_hw-rl flex max-w-[1083px] flex-col gap-4">
                            <h2 className="font-['Instrument_Sans'] text-4xl leading-[54px] font-bold not-italic text-[#111111]">Why Traditional SEO Alone Is Not Enough</h2>
                            <div className="pr_glb-bg flex flex-col gap-2">
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">Traditional SEO is still important, but real estate businesses now need AI-ready SEO. Earlier, many real estate websites focused mainly on keywords like “property dealer Chandigarh” or “real estate company Chandigarh.” These keywords still matter, but they are not enough.</p>
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">AI search understands full questions and user intent. Therefore, websites should answer complete buyer queries.</p>
                            </div>
                            <div className="fr_exp-li flex flex-col gap-3">
                                <h5 className="font-['DM_Sans'] text-2xl leading-[34px] font-semibold not-italic text-[#217EB9]">For example, instead of only creating a page titled “Flats in Chandigarh,” a real estate business should also create helpful content around:</h5>
                                <div className="tw_li-exp">
                                    <ul className="exp_li-div flex flex-col gap-2 flex-row flex-wrap gap-x-10 gap-y-2 max-w-[1035px]">
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Best areas to buy flats near Chandigarh</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Things to check before buying a property in Chandigarh</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Flats vs plots near Chandigarh</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Commercial property opportunities in Tricity</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Ready-to-move flats in Tricity</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Real estate documentation checklist</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Investment comparison between Mohali and Panchkula</span></li>
                                        <li className="flex items-center gap-2 w-[calc(50%_-_20px)]"><img src="/src/assets/images/ep_lis-icn.svg" alt="" className="h-4 w-4" /> <span className="w-[calc(100%_-_24px)] font-['DM_Sans'] text-lg leading-[29px] font-medium not-italic text-[#111111]">Home loan support for property buyers</span></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="pr_glb-bg flex flex-col gap-2">
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">This type of content helps both users and AI search systems understand the business better.</p>
                                <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[#111111]/80">A proper SEO strategy from Techno Deviser SEO services can help real estate businesses build topic clusters, local landing pages, service pages and blogs that support long-term visibility.</p>
                            </div>
                        </div>
                        <div className="btm_bnr-bg flex gap-5 rounded-2xl bg-[url('/src/assets/images/Quote.png')] bg-center bg-no-repeat p-8" id="expert_blg">
                            <div className="icn_lf-blg w-[52px]">
                                <img src="/src/assets/images/icn_lw-bnr.svg" alt="icon" />
                            </div>
                            <div className="cnt_lf-blg w-[calc(100%_-_72px)]">
                                <h3 className="font-['Instrument_Sans'] text-[28px] leading-[42px] font-medium italic text-white">“AI search is changing real estate marketing from keyword-based visibility to answer-based trust. Real estate companies that provide clear location insights, helpful buyer guidance and strong digital experiences will have a better chance of generating qualified leads.”</h3>
                            </div>
                        </div>
                        <div className="blog_faq-div flex flex-col gap-5" id="faq_blg">
                            <h4 className="font-['Instrument_Sans'] text-[28px] leading-[42px] font-semibold not-italic text-[#111111]">FAQs</h4>
                            <div className="accordion flex flex-col gap-4">
                                <div className="accordion-item group w-full rounded-xl border border-[rgba(33,126,185,0.16)] bg-[rgba(33,126,185,0.04)] p-5 backdrop-blur-[12px]">
                                  <button id="accordion-button-1" aria-expanded="false" className="peer flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent text-left">
                                    <span className="accordion-title font-['DM_Sans'] text-xl leading-8 font-normal not-italic text-[#111111]">How is AI search changing real estate lead generation?</span>
                                    <span className="icon h-2 w-4 bg-[url('../images/faq_ac-icn.svg')] bg-center bg-no-repeat bg-[length:16px_8px] transition-all duration-[400ms] ease-in-out group-[.active]:rotate-180" aria-hidden="true"></span>
                                  </button>
                                  <div className="accordion-content max-h-0 overflow-hidden opacity-0 transition-all duration-200 ease-linear peer-aria-expanded:max-h-[9em] peer-aria-expanded:opacity-100 group-[.active]:pt-2.5">
                                    <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[rgba(17,17,17,0.7)]">
                                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                      incididunt ut labore et dolore magna aliqua. Elementum sagittis vitae et leo duis ut.
                                      Ut tortor pretium viverra suspendisse potenti.
                                    </p>
                                  </div>
                                </div>
                                <div className="accordion-item group w-full rounded-xl border border-[rgba(33,126,185,0.16)] bg-[rgba(33,126,185,0.04)] p-5 backdrop-blur-[12px]">
                                  <button id="accordion-button-2" aria-expanded="false" className="peer flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent text-left">
                                    <span className="accordion-title font-['DM_Sans'] text-xl leading-8 font-normal not-italic text-[#111111]">Why is AI search important for Chandigarh real estate?</span>
                                    <span className="icon h-2 w-4 bg-[url('../images/faq_ac-icn.svg')] bg-center bg-no-repeat bg-[length:16px_8px] transition-all duration-[400ms] ease-in-out group-[.active]:rotate-180" aria-hidden="true"></span>
                                  </button>
                                  <div className="accordion-content max-h-0 overflow-hidden opacity-0 transition-all duration-200 ease-linear peer-aria-expanded:max-h-[9em] peer-aria-expanded:opacity-100 group-[.active]:pt-2.5">
                                    <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[rgba(17,17,17,0.7)]">
                                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                      incididunt ut labore et dolore magna aliqua. Elementum sagittis vitae et leo duis ut.
                                      Ut tortor pretium viverra suspendisse potenti.
                                    </p>
                                  </div>
                                </div>
                                <div className="accordion-item group w-full rounded-xl border border-[rgba(33,126,185,0.16)] bg-[rgba(33,126,185,0.04)] p-5 backdrop-blur-[12px]">
                                  <button id="accordion-button-2" aria-expanded="false" className="peer flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent text-left">
                                    <span className="accordion-title font-['DM_Sans'] text-xl leading-8 font-normal not-italic text-[#111111]">Can AI search help real estate companies get better leads?</span>
                                    <span className="icon h-2 w-4 bg-[url('../images/faq_ac-icn.svg')] bg-center bg-no-repeat bg-[length:16px_8px] transition-all duration-[400ms] ease-in-out group-[.active]:rotate-180" aria-hidden="true"></span>
                                  </button>
                                  <div className="accordion-content max-h-0 overflow-hidden opacity-0 transition-all duration-200 ease-linear peer-aria-expanded:max-h-[9em] peer-aria-expanded:opacity-100 group-[.active]:pt-2.5">
                                    <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[rgba(17,17,17,0.7)]">
                                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                      incididunt ut labore et dolore magna aliqua. Elementum sagittis vitae et leo duis ut.
                                      Ut tortor pretium viverra suspendisse potenti.
                                    </p>
                                  </div>
                                </div>
                                <div className="accordion-item group w-full rounded-xl border border-[rgba(33,126,185,0.16)] bg-[rgba(33,126,185,0.04)] p-5 backdrop-blur-[12px]">
                                  <button id="accordion-button-2" aria-expanded="false" className="peer flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent text-left">
                                    <span className="accordion-title font-['DM_Sans'] text-xl leading-8 font-normal not-italic text-[#111111]">What should a real estate website include?</span>
                                    <span className="icon h-2 w-4 bg-[url('../images/faq_ac-icn.svg')] bg-center bg-no-repeat bg-[length:16px_8px] transition-all duration-[400ms] ease-in-out group-[.active]:rotate-180" aria-hidden="true"></span>
                                  </button>
                                  <div className="accordion-content max-h-0 overflow-hidden opacity-0 transition-all duration-200 ease-linear peer-aria-expanded:max-h-[9em] peer-aria-expanded:opacity-100 group-[.active]:pt-2.5">
                                    <p className="font-['DM_Sans'] text-lg leading-[29px] font-normal not-italic text-[rgba(17,17,17,0.7)]">
                                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                      incididunt ut labore et dolore magna aliqua. Elementum sagittis vitae et leo duis ut.
                                      Ut tortor pretium viverra suspendisse potenti.
                                    </p>
                                  </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rt_div-sgBlog w-[390px]">
                        <div className="inner_rt-bgDiv flex flex-col gap-8">
                            <div className="srch_br-bg"></div>
                            <div className="tbl_cnt-div cm_dt-rtBlg flex flex-col gap-5 rounded-2xl bg-[rgba(33,126,185,0.04)] p-6">
                                <h3 className="font-['Instrument_Sans'] text-[28px] leading-[34px] font-semibold not-italic text-[#111111] relative w-max pb-4 before:absolute before:bottom-0 before:left-0 before:h-px before:w-full before:bg-[url('../images/btm_lt-cnttl.png')] before:bg-no-repeat before:content-['']">Table of Content</h3>
                                <ul className="tbl_cnt-an relative flex flex-col gap-3 pl-3 before:absolute before:top-0 before:left-[-5px] before:h-full before:w-[0.5px] before:bg-[rgba(33,126,185,0.32)] before:content-['']">
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">Why AI Search Matters for Real Estate in Chandigarh</a></li>
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">How Real Estate Buyers Search Today</a></li>
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">What AI Search Changes for Property Businesses</a></li>
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">Why Traditional SEO Alone Is Not Enough</a></li>
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">How AI Search Impacts Real Estate Leads</a></li>
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">AI Search Use Cases for Chandigarh Real Estate</a></li>
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">What Real Estate Websites Need in 2026</a></li>
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">Expert Quote</a></li>
                                    <li className="relative block w-full before:content-none"><a href="#" className="inline font-['Instrument_Sans'] text-lg leading-[27px] font-normal not-italic text-[#111111]/70 transition-all duration-[400ms] ease-in-out hover:text-[#217EB9] [[className~='active']_&amp;]:font-medium [[className~='active']_&amp;]:text-[#217EB9] [.active_&amp;]:font-medium [.active_&amp;]:text-[#217EB9]">FAQs</a></li>
                                </ul>
                            </div>
                            <div className="leave_cnt-div cm_dt-rtBlg flex flex-col gap-5 rounded-2xl bg-[rgba(33,126,185,0.04)] p-6">
                                <div className="cnt_hd-lv flex flex-col gap-1">
                                    <h3 className="font-['Instrument_Sans'] text-[28px] leading-[34px] font-semibold not-italic text-[#111111]">Leave a comment</h3>
                                    <p className="font-['Instrument_Sans'] text-base leading-6 font-normal not-italic text-[#111111]/70">Your email address will not be published. Required fields are marked *</p>
                                </div>

                            </div>
                            <div className="soc_icn-div cm_dt-rtBlg flex flex-col gap-5 rounded-2xl bg-[rgba(33,126,185,0.04)] p-6">
                                <h3 className="font-['Instrument_Sans'] text-[28px] leading-[34px] font-semibold not-italic text-[#111111]">Share</h3>
                                <ul className="flex flex-wrap items-center gap-4">
                                    <li className="w-[calc(16.66%_-_13.33px)]"><a href="#" className="flex h-11 items-center justify-center rounded-[100px] bg-[#217EB9] transition-all duration-300 ease-in-out hover:bg-black"><svg width="13" height="24" viewBox="0 0 13 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-auto">
                                        <path d="M8.66667 13.8H11.7619L13 9H8.66667V6.6C8.66667 5.364 8.66667 4.2 11.1429 4.2H13V0.168C12.5964 0.1164 11.0723 0 9.46276 0C6.10133 0 3.71429 1.9884 3.71429 5.64V9H0V13.8H3.71429V24H8.66667V13.8Z" fill="white"></path>
                                        </svg></a>
                                    </li>
                                    <li className="w-[calc(16.66%_-_13.33px)]"><a href="#" className="flex h-11 items-center justify-center rounded-[100px] bg-[#217EB9] transition-all duration-300 ease-in-out hover:bg-black"><svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-auto">
                                        <path d="M3.98741 2.11205C3.98714 2.67192 3.77684 3.20875 3.40276 3.60444C3.02868 4.00013 2.52147 4.22227 1.99271 4.22199C1.46394 4.22171 0.956943 3.99903 0.583238 3.60295C0.209533 3.20686 -0.000264132 2.66981 2.49573e-07 2.10994C0.000264631 1.55007 0.210569 1.01324 0.584648 0.61755C0.958727 0.221859 1.46594 -0.000279671 1.9947 2.64256e-07C2.52346 0.000280199 3.03047 0.222956 3.40417 0.619042C3.77788 1.01513 3.98767 1.55218 3.98741 2.11205ZM4.04722 5.78518H0.0598113V19H4.04722V5.78518ZM10.3473 5.78518H6.37985V19H10.3075V12.0654C10.3075 8.20227 15.0624 7.8434 15.0624 12.0654V19H19V10.6299C19 4.11749 11.9622 4.36026 10.3075 7.55841L10.3473 5.78518Z" fill="white"></path>
                                        </svg>
                                        </a>
                                    </li>
                                    <li className="w-[calc(16.66%_-_13.33px)]"><a href="#" className="flex h-11 items-center justify-center rounded-[100px] bg-[#217EB9] transition-all duration-300 ease-in-out hover:bg-black"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-auto">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M4.31029 0.313667C8.09189 -0.104556 11.9082 -0.104556 15.6898 0.313667C17.7557 0.543918 19.4213 2.16762 19.6639 4.23771C20.112 8.06583 20.112 11.933 19.6639 15.7611C19.4213 17.8312 17.7557 19.4549 15.6909 19.6863C11.9089 20.1046 8.09225 20.1046 4.31029 19.6863C2.24436 19.4549 0.57878 17.8312 0.336177 15.7622C-0.112059 11.9338 -0.112059 8.06619 0.336177 4.23771C0.57878 2.16762 2.24436 0.543918 4.31029 0.313667ZM15.4396 3.48288C15.151 3.48288 14.8743 3.59731 14.6703 3.80099C14.4663 4.00467 14.3516 4.28092 14.3516 4.56897C14.3516 4.85702 14.4663 5.13327 14.6703 5.33695C14.8743 5.54064 15.151 5.65506 15.4396 5.65506C15.7281 5.65506 16.0048 5.54064 16.2088 5.33695C16.4128 5.13327 16.5275 4.85702 16.5275 4.56897C16.5275 4.28092 16.4128 4.00467 16.2088 3.80099C16.0048 3.59731 15.7281 3.48288 15.4396 3.48288ZM4.83249 9.99943C4.83249 8.63119 5.37692 7.319 6.34603 6.35151C7.31513 5.38402 8.62951 4.84049 10 4.84049C11.3706 4.84049 12.6849 5.38402 13.654 6.35151C14.6231 7.319 15.1676 8.63119 15.1676 9.99943C15.1676 11.3677 14.6231 12.6799 13.654 13.6473C12.6849 14.6148 11.3706 15.1584 10 15.1584C8.62951 15.1584 7.31513 14.6148 6.34603 13.6473C5.37692 12.6799 4.83249 11.3677 4.83249 9.99943Z" fill="white"></path>
                                        <path d="M10 6.66667C9.11594 6.66667 8.2681 7.01786 7.64298 7.64298C7.01786 8.2681 6.66667 9.11595 6.66667 10C6.66667 10.8841 7.01786 11.7319 7.64298 12.357C8.2681 12.9821 9.11594 13.3333 10 13.3333C10.8841 13.3333 11.7319 12.9821 12.357 12.357C12.9821 11.7319 13.3333 10.8841 13.3333 10C13.3333 9.11595 12.9821 8.2681 12.357 7.64298C11.7319 7.01786 10.8841 6.66667 10 6.66667Z" fill="white"></path>
                                        </svg></a>
                                    </li>
                                    <li className="w-[calc(16.66%_-_13.33px)]"><a href="#" className="flex h-11 items-center justify-center rounded-[100px] bg-[#217EB9] transition-all duration-300 ease-in-out hover:bg-black"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-auto">
                                        <mask id="mask0_1661_20423">
                                        <path d="M0 0H24V24H0V0Z" fill="white"></path>
                                        </mask>
                                        <g mask="url(#mask0_1661_20423)">
                                        <path d="M18.9 1.125H22.5806L14.5406 10.3376L24 22.8759H16.5943L10.7897 15.273L4.15543 22.8759H0.471429L9.07029 13.0187L0 1.12671H7.59429L12.8331 8.07471L18.9 1.125ZM17.6057 20.6679H19.6457L6.48 3.21814H4.29257L17.6057 20.6679Z" fill="white"></path>
                                        </g>
                                        </svg></a>
                                    </li>
                                    <li className="w-[calc(16.66%_-_13.33px)]"><a href="#" className="flex h-11 items-center justify-center rounded-[100px] bg-[#217EB9] transition-all duration-300 ease-in-out hover:bg-black"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-auto">
                                        <path d="M20.5025 3.49206C19.3967 2.38099 18.0796 1.50002 16.6282 0.900497C15.1767 0.300974 13.6198 -0.00511579 12.0482 6.4674e-05C5.46332 6.4674e-05 0.0964826 5.34005 0.0964826 11.892C0.0964826 13.992 0.651256 16.032 1.68844 17.832L0 24L6.33166 22.344C8.0804 23.292 10.0462 23.796 12.0482 23.796C18.6332 23.796 24 18.456 24 11.904C24 8.72404 22.7578 5.73605 20.5025 3.49206ZM12.0482 21.78C10.2633 21.78 8.51457 21.3 6.98291 20.4L6.6211 20.184L2.85829 21.168L3.8593 17.52L3.61809 17.148C2.62619 15.5725 2.09961 13.7512 2.09849 11.892C2.09849 6.44405 6.5608 2.00406 12.0362 2.00406C14.6894 2.00406 17.1859 3.03606 19.0553 4.90805C19.981 5.82469 20.7147 6.9151 21.2136 8.11604C21.7126 9.31698 21.9669 10.6045 21.9618 11.904C21.9859 17.352 17.5236 21.78 12.0482 21.78ZM17.4995 14.388C17.198 14.244 15.7266 13.524 15.4613 13.416C15.1839 13.32 14.991 13.272 14.7859 13.56C14.5809 13.86 14.0141 14.532 13.8452 14.724C13.6764 14.928 13.4955 14.952 13.194 14.796C12.8925 14.652 11.9276 14.328 10.794 13.32C9.90151 12.528 9.31055 11.556 9.12965 11.256C8.9608 10.956 9.10553 10.8 9.26231 10.644C9.39497 10.512 9.56382 10.296 9.70854 10.128C9.85327 9.96004 9.91357 9.82804 10.01 9.63604C10.1065 9.43204 10.0583 9.26404 9.98593 9.12004C9.91357 8.97604 9.31055 7.51204 9.06935 6.91205C8.82814 6.33605 8.57487 6.40805 8.39397 6.39605H7.81507C7.61005 6.39605 7.29648 6.46805 7.01909 6.76805C6.75377 7.06805 5.98191 7.78804 5.98191 9.25204C5.98191 10.716 7.05528 12.132 7.2 12.324C7.34472 12.528 9.31055 15.528 12.3015 16.812C13.0131 17.124 13.5678 17.304 14.002 17.436C14.7136 17.664 15.3648 17.628 15.8834 17.556C16.4623 17.472 17.6563 16.836 17.8975 16.14C18.1508 15.444 18.1508 14.856 18.0663 14.724C17.9819 14.592 17.801 14.532 17.4995 14.388Z" fill="white"></path>
                                        </svg></a>
                                    </li>
                                    <li className="w-[calc(16.66%_-_13.33px)]"><a href="#" className="flex h-11 items-center justify-center rounded-[100px] bg-[#217EB9] transition-all duration-300 ease-in-out hover:bg-black"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-auto">
                                        <path d="M8.94531 11.9336C9.37476 12.5077 9.92267 12.9827 10.5519 13.3265C11.1811 13.6703 11.8768 13.8747 12.592 13.9259C13.3071 13.9771 14.0249 13.8739 14.6967 13.6233C15.3684 13.3728 15.9784 12.9806 16.4853 12.4736L19.4853 9.47356C20.3961 8.53055 20.9001 7.26754 20.8887 5.95655C20.8773 4.64557 20.3514 3.39151 19.4244 2.46447C18.4974 1.53743 17.2433 1.01158 15.9323 1.00019C14.6213 0.988797 13.3583 1.49277 12.4153 2.40356L10.6953 4.11356" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                        <path d="M12.9436 9.9348C12.5141 9.36067 11.9662 8.88561 11.337 8.54186C10.7078 8.1981 10.0121 7.99368 9.29691 7.94246C8.58177 7.89124 7.86397 7.99443 7.19221 8.24501C6.52045 8.4956 5.91044 8.88773 5.40356 9.3948L2.40356 12.3948C1.49277 13.3378 0.988797 14.6008 1.00019 15.9118C1.01158 17.2228 1.53743 18.4768 2.46447 19.4039C3.39151 20.3309 4.64557 20.8568 5.95655 20.8682C7.26754 20.8796 8.53055 20.3756 9.47356 19.4648L11.1836 17.7548" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                        </svg></a>
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
      <Footer />
    </>
  );
};

export default BlogDetails;
