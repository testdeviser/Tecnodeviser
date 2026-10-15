
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  clientImg,
  star,
  secGoalBg,
} from "../../assets/images";

// ─────────────────────────────────────────────────────────────
// Reviews data
// Profile images are replaced with the first letter of the name
// ─────────────────────────────────────────────────────────────
const reviews = [
  {
    id: 1,
    name: "Priya Menon",
    role: "VP Product · Helix Health",
    text: "TechnoDeviser completely transformed our digital presence. Our social media following grew by over 300% in six months, and lead quality improved significantly thanks to their AI-targeted campaigns.",
  },
  {
    id: 2,
    name: "James Hartley",
    role: "CEO · BrightPath Solutions",
    text: "From the first meeting to launch day, the team was transparent, focused, and delivered above expectations. Our new platform has reduced support tickets by 40%.",
  },
  {
    id: 3,
    name: "Sarah Lee",
    role: "Head of Marketing · Luminary Co.",
    text: "The AI-powered SEO strategy they built for us doubled our organic traffic within three months. Incredible team with deep technical and creative expertise.",
  },
  {
    id: 4,
    name: "Michael Anderson",
    role: "Founder · NovaTech Labs",
    text: "TechnoDeviser helped us turn our vision into a powerful digital product. The development process was smooth, and the final platform exceeded our expectations.",
  },
  {
    id: 5,
    name: "Emily Carter",
    role: "Marketing Director · Bloom Retail",
    text: "Their digital marketing strategy gave our brand a completely new direction. We saw a noticeable increase in engagement, website traffic, and customer conversions.",
  },
  {
    id: 6,
    name: "Daniel Foster",
    role: "CTO · CloudBridge Systems",
    text: "The team delivered a scalable and reliable solution that perfectly matched our business requirements. Their technical expertise and communication were outstanding.",
  },
  {
    id: 7,
    name: "Olivia Bennett",
    role: "Founder · PureGlow Beauty",
    text: "Our online store looks incredible and performs better than ever. The improved user experience has helped us increase sales and build stronger customer relationships.",
  },
  {
    id: 8,
    name: "Ryan Mitchell",
    role: "Operations Manager · SwiftLogix",
    text: "TechnoDeviser automated several of our time-consuming workflows. Our team now works more efficiently, and we've significantly reduced manual errors.",
  },
  {
    id: 9,
    name: "Sophia Williams",
    role: "Brand Manager · UrbanNest",
    text: "Their creative team understood our brand identity immediately. The new website and visual design helped us create a much more professional online presence.",
  },
  {
    id: 10,
    name: "David Thompson",
    role: "CEO · Elevate Consulting",
    text: "The website redesign was a game changer for our business. Navigation is easier, performance is faster, and we're receiving more qualified inquiries than before.",
  },
  {
    id: 11,
    name: "Ava Robinson",
    role: "Growth Lead · FinEdge",
    text: "Their data-driven approach helped us understand our audience better. The targeted campaigns delivered stronger engagement and a measurable improvement in conversions.",
  },
  {
    id: 12,
    name: "Christopher Evans",
    role: "Product Manager · MedSync",
    text: "From planning to implementation, everything was handled professionally. The team paid attention to every detail and delivered a product that our users genuinely enjoy.",
  },
  {
    id: 13,
    name: "Isabella Martinez",
    role: "Founder · Creative Avenue",
    text: "We needed a fresh digital identity, and TechnoDeviser delivered exactly that. Their design ideas were modern, thoughtful, and perfectly aligned with our goals.",
  },
  {
    id: 14,
    name: "Matthew Clark",
    role: "IT Director · Vertex Solutions",
    text: "The development team integrated our existing systems seamlessly. Their problem-solving skills and commitment to quality made the entire project stress-free.",
  },
  {
    id: 15,
    name: "Mia Thompson",
    role: "Social Media Manager · TrendHive",
    text: "Our social media presence has become much more consistent and engaging. Their content strategy helped us reach new audiences and strengthen our brand awareness.",
  },
  {
    id: 16,
    name: "Benjamin Scott",
    role: "Co-Founder · LaunchPoint",
    text: "TechnoDeviser helped us launch our startup with a polished website and a clear digital strategy. They were responsive, collaborative, and focused on results.",
  },
  {
    id: 17,
    name: "Charlotte Davis",
    role: "E-commerce Director · StyleDistrict",
    text: "The improvements to our online shopping experience made a real difference. The website is faster, the checkout process is simpler, and customers can find products more easily.",
  },
  {
    id: 18,
    name: "Ethan Wilson",
    role: "Founder · GreenSphere",
    text: "Working with TechnoDeviser was a great experience. They combined creative thinking with solid technical execution and helped us build a stronger digital foundation.",
  },
];

// ─────────────────────────────────────────────────────────────
// Review cards
// Original structure and design are preserved
// Only the profile image is replaced with an initial
// ─────────────────────────────────────────────────────────────
function renderReviewCards(groupName: string) {
  return (
    <div
      key={groupName}
      className="review-slider-group flex flex-col gap-10 pb-10 max-xl:pb-[30px] max-lg:pb-[20px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:pb-[15px]"
    >
      {reviews.map((item) => (
        <div
          key={`${groupName}-${item.id}`}
          className="p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3 max-lg:p-[15px] max-sm:rounded-[10px]"
        >
          <div className="flex items-center gap-4">

            {/* Profile avatar with first letter */}
            <div
              className="w-16 h-16 rounded-full shrink-0 max-sm:w-12 max-sm:h-12 bg-[#217EB9] flex items-center justify-center"
              aria-label={`${item.name} profile`}
              role="img"
            >
              <span className="font-instrument font-semibold text-[28px] leading-none text-white max-sm:text-[22px]">
                {item.name.trim().charAt(0).toUpperCase()}
              </span>
            </div>

            <div className="flex flex-col gap-1 min-w-0">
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
// Original layout and functionality preserved
// ─────────────────────────────────────────────────────────────
const ReviewSlider = () => {
  useEffect(() => {
    const wrapper = document.querySelector(
      ".review-slider-wrapper"
    );

    if (!wrapper) return;

    const columns = wrapper.querySelectorAll(
      ".review-slider-column"
    );

    const updateLayout = () => {
      // Restore original columns before responsive layout
      columns.forEach((column) => {
        column.classList.remove("hidden");
      });

      wrapper.classList.remove("grid-cols-1");

      if (window.innerWidth <= 480) {
        wrapper.classList.remove("grid-cols-2");
        wrapper.classList.add("grid-cols-1");
      } else {
        wrapper.classList.remove("grid-cols-1");
        wrapper.classList.add("grid-cols-2");
      }
    };

    updateLayout();

    window.addEventListener("resize", updateLayout);

    return () => {
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

  return (
    <section className="buss_gr-sec relative bg-white max-md:pt-[70px] max-sm:pt-[50px]">
      <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
        <div className="flex flex-wrap items-center gap-[60px] max-xl:gap-[30px]">

          {/* LEFT CONTENT */}
          <div className="w-[510px] max-xl:w-[400px] flex flex-col gap-[44px] py-[50px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:w-[300px] max-md:w-full max-md:py-0 max-sm:gap-[15px]">
            <div className="flex flex-col gap-3">
              <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Businesses We've Helped Grow
              </h2>

              <p className="font-dm text-[18px] leading-[29px] text-[#111] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                Our clients worldwide have witnessed tremendous
                growth in their online presence and business
                performance. Here's what they say about working
                with us.
              </p>
            </div>

            <div className="p-6 max-w-[372px] bg-[#217EB9] border border-[#217EB9]/30 rounded-xl flex flex-col gap-[44px] max-xl:gap-[30px] max-lg:gap-[20px] max-md:max-w-full max-lg:p-[20px] max-md:gap-[10px] max-sm:p-[15px] max-sm:rounded-[10px]">
              <div className="flex flex-col gap-4">
                <img
                  src={clientImg}
                  alt="Our clients"
                  className="w-[236px] max-lg:w-[180px]"
                />

                <p className="font-dm text-[18px] leading-[29px] text-white max-lg:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  Over 15,000+ Attendees Connected Worldwide
                </p>
              </div>

              <div className="flex flex-col gap-5 max-md:gap-[15px]">
                <h4 className="font-instrument font-medium text-[20px] leading-[30px] text-white max-sm:text-[18px] max-sm:leading-[26px]">
                  Client Experience Speak For Themselves
                </h4>

                <Link
                  to="/testimonial"
                  className="font-instrument font-medium text-[20px] leading-[30px] text-[#217EB9] px-8 py-3 bg-white rounded-full w-fit max-sm:text-[16px] max-sm:leading-[24px] max-lg:text-[18px] max-lg:leading-[27px] max-lg:py-[8px] max-lg:px-[20px] max-xl:py-[10.5px]"
                >
                  View All
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT REVIEW SLIDER */}
          <div className="relative w-full flex-1 min-w-0 h-[1052px] overflow-hidden grid grid-cols-2 gap-10 max-xl:h-[600px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:h-[500px] max-sm:gap-[15px] max-xs:flex max-xs:flex-col max-xs:flex-wrap">

            {/* Background overlay */}
            <div
              className="pointer-events-none absolute inset-0 z-10 bg-no-repeat bg-cover bg-center"
              style={{
                backgroundImage: `url(${secGoalBg})`,
              }}
              aria-hidden="true"
            />

            {/* COLUMN 1 */}
            <div className="review-slider-column min-w-0">
              <div className="review-slider-track review-slider-down">
                {renderReviewCards("left-first")}
                {renderReviewCards("left-second")}
              </div>
            </div>

            {/* COLUMN 2 */}
            <div className="review-slider-column min-w-0">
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
