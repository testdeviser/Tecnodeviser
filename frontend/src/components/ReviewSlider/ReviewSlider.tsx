import { useEffect } from "react";
import { Link } from "react-router-dom";
import { clientImg, clientProfile, star, secGoalBg } from "../../assets/images";

// ─────────────────────────────────────────────────────────────
// Mobile helper: on screens ≤480px merge both slider columns
// into one so only a single scrolling column is shown.
// ─────────────────────────────────────────────────────────────
function mergeReviewMarquee() {
  const wrapper = document
    .querySelector(".review-slider-column")
    ?.closest(".grid");

  if (!wrapper) return;

  const columns = wrapper.querySelectorAll(".review-slider-column");

  if (window.innerWidth <= 480 && columns.length === 2) {
    const firstTrack = columns[0].querySelector(".review-slider-track");
    const secondTrack = columns[1].querySelector(".review-slider-track");

    if (!firstTrack || !secondTrack) return;

    while (secondTrack.firstElementChild) {
      firstTrack.appendChild(secondTrack.firstElementChild);
    }

    columns[1].classList.add("hidden");
    wrapper.classList.remove("grid-cols-2");
    wrapper.classList.add("grid-cols-1");
  }
}

// ─────────────────────────────────────────────────────────────
// Reviews data
// ─────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────
// Module-level render helper (not a nested component) to avoid
// the "component created during render" React warning.
// ─────────────────────────────────────────────────────────────
function renderReviewCards(groupName: string) {
  return (
    <div className="review-slider-group flex flex-col gap-10 pb-10 max-xl:pb-[30px] max-lg:pb-[20px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:pb-[15px]">
      {reviews.map((item, index) => (
        <div
          key={`${groupName}-${item.name}-${index}`}
          className="p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3 max-lg:p-[15px] max-sm:rounded-[10px]"
        >
          <div className="flex items-center gap-4">
            <img
              src={clientProfile}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-full max-sm:w-12 max-sm:h-12"
            />
            <div className="flex flex-col gap-1">
              <h6 className="font-instrument font-semibold text-[20px] leading-7 text-[#111] max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                {item.name}
              </h6>
              <span className="font-dm text-[18px] leading-[25px] text-[#111]/80 max-lg:text-[16px] max-lg:leading-[24px] max-sm:text-[14px] max-sm:leading-[20px]">
                {item.role}
              </span>
            </div>
          </div>
          <p className="font-dm text-[18px] leading-[29px] text-[#111]/70 max-sm:text-[16px] max-sm:leading-[24px]">
            {item.text}
          </p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((starItem) => (
              <img
                key={starItem}
                src={star}
                alt="Rating star"
                className="w-6 max-lg:w-[18px]"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ReviewSlider component
// ─────────────────────────────────────────────────────────────
const ReviewSlider = () => {
  useEffect(() => {
    mergeReviewMarquee();
    window.addEventListener("resize", mergeReviewMarquee);
    return () => {
      window.removeEventListener("resize", mergeReviewMarquee);
    };
  }, []);

  return (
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
                <Link to="/testimonial" className="font-instrument font-medium text-[20px] leading-[30px] text-[#217EB9] px-8 py-3 bg-white rounded-full w-fit max-sm:text-[16px] max-sm:leading-[24px] max-lg:text-[18px] max-lg:leading-[27px] max-lg:py-[8px] max-lg:px-[20px] max-xl:py-[10.5px]">
                  View All
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT – review slider */}
          <div className="relative w-full flex-1 min-w-0 h-[1052px] overflow-hidden grid grid-cols-2 gap-10 max-xl:h-[600px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:h-[500px] max-sm:gap-[15px] max-xs:grid-cols-1">
            <div
              className="pointer-events-none absolute inset-0 z-10 bg-no-repeat bg-cover bg-center"
              style={{ backgroundImage: `url(${secGoalBg})` }}
              aria-hidden="true"
            />
            {/* COLUMN 1: TOP TO BOTTOM */}
            <div className="review-slider-column">
              <div className="review-slider-track review-slider-down">
                {renderReviewCards("left-first")}
                {renderReviewCards("left-second")}
              </div>
            </div>
            {/* COLUMN 2: BOTTOM TO TOP */}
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
  );
};

export default ReviewSlider;
