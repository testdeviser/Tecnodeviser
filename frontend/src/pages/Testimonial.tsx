
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

import star from "../assets/images/star.svg";

const reviews = [
  {
    name: "James Hartley",
    role: "CEO · BrightPath Solutions",
    text: "From the first meeting to launch day, the team was transparent, focused, and delivered above expectations. Our new platform has reduced support tickets by 40%.",
  },
  {
    name: "Priya Menon",
    role: "VP Product · Helix Health",
    text: "TechnoDeviser completely transformed our digital presence. Our social media following grew by over 300% in six months, and lead quality improved significantly thanks to their AI-targeted campaigns.",
  },
  {
    name: "Sarah Lee",
    role: "Head of Marketing · Luminary Co.",
    text: "The AI-powered SEO strategy they built for us doubled our organic traffic within three months. Incredible team with deep technical and creative expertise.",
  },
  {
    name: "Michael Anderson",
    role: "Founder · NovaTech",
    text: "The team was professional, creative, and extremely responsive throughout the entire project. We saw a noticeable improvement in both traffic and conversions.",
  },
  {
    name: "Daniel Roberts",
    role: "COO · Vertex Digital",
    text: "TechnoDeviser helped us streamline our digital strategy and achieve measurable growth. Their attention to detail, communication, and commitment to results made the entire process seamless.",
  },
  {
    name: "Emily Carter",
    role: "Marketing Director · Elevate Brands",
    text: "We were impressed by their strategic approach and technical expertise. The team understood our goals quickly and delivered solutions that improved our online visibility and overall business performance.",
  },

  // Additional sample reviews
  {
    name: "Olivia Bennett",
    role: "Managing Director · Horizon Tech",
    text: "Working with TechnoDeviser was a great experience. Their team understood our business needs and developed a modern, user-friendly website that reflects our brand perfectly. The entire process was smooth and professionally managed.",
  },
  {
    name: "William Parker",
    role: "Head of Operations · NextGen Solutions",
    text: "TechnoDeviser provided outstanding technical support and development services. Their attention to detail and ability to deliver solutions on time made a real difference to our project. We truly appreciate their dedication and expertise.",
  },
  {
    name: "Sophia Mitchell",
    role: "Digital Marketing Manager · GrowthPoint Media",
    text: "The team brought fresh ideas and a clear strategy to our digital marketing efforts. Their creative approach, consistent communication, and strong technical knowledge helped us improve our online presence and connect with our target audience.",
  },
];

const Testimonial = () => {
  return (
    <>
      <Header />

      {/* Hero Banner */}
      <section className="abt-main-scn overflow-hidden relative">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end gap-[74px] max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">

              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px]">
                  What Our Clients Say
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  Testimonial
                </h1>

                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  Hear what our clients have to say about their experience
                  working with us. From strategy to execution, we're committed
                  to delivering quality solutions, building lasting
                  relationships, and helping businesses achieve meaningful
                  results.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="abt_why-choose-sec relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[#217EB9]/5">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">

          <div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">

            <div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">

              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[524px]">
                  What Our Clients Say
                </h2>
              </div>

              <div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[2px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">
                  Genuine feedback and experiences from businesses scaling with
                  our team. Discover how our strategic approach, creative
                  solutions, and dedicated support have helped businesses
                  achieve their goals, improve performance, and build a stronger
                  digital presence.
                </p>
              </div>

            </div>

            <div className="testimain-cnt">
              <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-2 max-sm:grid-cols-1 max-lg:gap-[20px] max-sm:gap-[15px]">

                {reviews.map((review, index) => (
                  <div
                    key={`${review.name}-${index}`}
                    className="p-8 bg-white rounded-xl flex flex-col gap-3 max-lg:p-[15px] max-sm:rounded-[10px]"
                  >

                    <div className="flex items-center gap-4">

                      {/* First-letter avatar instead of profile image */}
                      <div
                        className="w-16 h-16 rounded-full shrink-0 max-sm:w-12 max-sm:h-12 bg-[#217EB9] flex items-center justify-center"
                        role="img"
                        aria-label={`${review.name} profile`}
                      >
                        <span className="font-instrument font-semibold text-[28px] leading-none text-white max-sm:text-[22px]">
                          {review.name.trim().charAt(0).toUpperCase()}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <h6 className="font-instrument font-semibold text-[20px] leading-7 text-[#111] max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                          {review.name}
                        </h6>

                        <span className="font-dm text-[18px] leading-[25px] text-[#111]/80 max-lg:text-[16px] max-lg:leading-[24px] max-sm:text-[14px] max-sm:leading-[20px]">
                          {review.role}
                        </span>
                      </div>
                    </div>

                    <p className="font-dm text-[18px] leading-[29px] text-[#111]/70 max-sm:text-[16px] max-sm:leading-[24px]">
                      {review.text}
                    </p>

                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((starItem) => (
                        <img
                          key={starItem}
                          src={star}
                          alt=""
                          aria-hidden="true"
                          className="w-6 max-lg:w-[18px]"
                        />
                      ))}
                    </div>

                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Testimonial;
