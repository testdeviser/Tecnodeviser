import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import latestNewsImg1 from "../assets/images/lat_ew-1.png";
import latestNewsImg2 from "../assets/images/lat_ew-2.png";
import latestNewsImg3 from "../assets/images/lat_ew-3.png";
import readyLeftImg from "../assets/images/fmr_lft-img.png";
import readyBg from "../assets/images/form_sect-bg.png";
import clientImg from "../assets/images/Img_all-clint.png";
import clientProfile from "../assets/images/cl_img-rev.png";
import star from "../assets/images/rv_str.svg";
import secGoalBg from "../assets/images/ef_mar-secGoal.png";
import logo1 from "../assets/images/logo_img-1.png";
import logo2 from "../assets/images/logo_img-2.png";
import logo3 from "../assets/images/logo_img-3.png";
import logo4 from "../assets/images/logo_img-4.png";
import logo5 from "../assets/images/logo_img-5.png";
import logo6 from "../assets/images/logo_img-6.png";
import logo7 from "../assets/images/logo_img-7.png";
import logo8 from "../assets/images/logo_img-8.png";
import logo9 from "../assets/images/logo_img-9.png";
import ellipseBg from "../assets/images/Ellipse_sec-1.png";
import logoAll from "../assets/images/Logos_image-all.png";
import leftFade from "../assets/images/logo_left-fade.png";
import rightFade from "../assets/images/logo_right-fade.png";


const logos = [
  { img: logo1, name: "JavaScript" },
  { img: logo2, name: "PHP" },
  { img: logo3, name: "Zapier" },
  { img: logo4, name: "Webflow" },
  { img: logo5, name: "Photoshop" },
  { img: logo6, name: "MongoDB" },
  { img: logo7, name: "Bootstrap" },
  { img: logo8, name: "Tailwind CSS" },
  { img: logo9, name: "Wix" },
];

const Home = () => {
  const latestNews = [
    {
      image: latestNewsImg1,
      category: "Business",
      title: "Latest technology trends",
    },
    {
      image: latestNewsImg2,
      category: "Technology",
      title: "Digital solutions for modern business",
    },
    {
      image: latestNewsImg3,
      category: "Marketing",
      title: "Grow your business with smart ideas",
    },
  ];

  const reviews = [
    {
      name: "Priya Menon",
      role: "VP Product · Helix Health",
      text: "TechnoDeviser completely transformed our digital presence...",
    },
    {
      name: "John Smith",
      role: "CEO · ABC Company",
      text: "Amazing experience working with the team.",
    },
    {
      name: "Sarah Lee",
      role: "Marketing Head",
      text: "Great results and excellent support.",
    },
  ];

  /*
   * This is a render helper, not a nested React component.
   * Using a helper avoids the "component created during render" warning.
   */
  const renderReviewCards = (groupName: string) => (
    <div className="review-slider-group flex flex-col gap-10 pb-10">
      {reviews.map((item, index) => (
        <div
          key={`${groupName}-${item.name}-${index}`}
          className="p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3"
        >
          <div className="flex items-center gap-4">
            <img
              src={clientProfile}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-full"
            />

            <div className="flex flex-col gap-1">
              <h6 className="font-instrument font-semibold text-[20px] leading-7 text-[#111]">
                {item.name}
              </h6>

              <span className="font-dm text-[18px] leading-[25px] text-[#111]/80">
                {item.role}
              </span>
            </div>
          </div>

          <p className="font-dm text-[18px] leading-[29px] text-[#111]/70">
            {item.text}
          </p>

          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((starItem) => (
              <img
                key={starItem}
                src={star}
                alt="Rating star"
                className="w-6"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      {/* Slider animation styles are included here, so no separate CSS is required. */}
<<<<<<< HEAD

=======
      <style>{`
        .logo-marquee {
  width: 100%;
}
 
.logo-marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: logoMarqueeLeft 28s linear infinite;
}
 
.logo-marquee-group {
  display: flex;
  align-items: center;
  gap: 72px;
  padding-right: 72px;
  flex-shrink: 0;
}
 
@keyframes logoMarqueeLeft {
  from {
    transform: translate3d(0, 0, 0);
  }
 
  to {
    transform: translate3d(-50%, 0, 0);
  }
}
 
/* Pause marquee when hovering */
.logo-marquee:hover .logo-marquee-track {
  animation-play-state: paused;
}
 
/* Mobile adjustments */
@media (max-width: 767px) {
  .logo-marquee-group {
    gap: 35px;
    padding-right: 35px;
  }
 
  .logo-marquee-track {
    animation-duration: 20s;
  }
}
 
/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .logo-marquee-track {
    animation: none;
  }
}


        .review-slider-column {
          position: relative;
          height: 100%;
          min-width: 0;
          overflow: hidden;
        }

        .review-slider-track {
          display: flex;
          flex-direction: column;
          width: 100%;
          will-change: transform;
        }

        /* First column: top to bottom */
        .review-slider-down {
          animation: reviewSliderDown 24s linear infinite;
        }

        /* Second column: bottom to top */
        .review-slider-up {
          animation: reviewSliderUp 24s linear infinite;
        }

        @keyframes reviewSliderUp {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(0, -50%, 0);
          }
        }

        @keyframes reviewSliderDown {
          from {
            transform: translate3d(0, -50%, 0);
          }

          to {
            transform: translate3d(0, 0, 0);
          }
        }
          
            @keyframes scroll-left {

        0% {
            transform: translate3d(0,0,0);
        }

        100% {
            transform: translate3d(-50%,0,0);
        }

    }
        .review-slider-column:hover .review-slider-track {
          animation-play-state: paused;
        }
          

        @media (prefers-reduced-motion: reduce) {
          .review-slider-track {
            animation: none;
          }
        }
          
      `}</style>
>>>>>>> b5bdefe103ec974902e7761e82d121ef48294302

      <Header />
      {/**** ai_tech-section start here ************/}
<section
  className="relative bg-cover bg-no-repeat"
  style={{
    backgroundImage: `url(${ellipseBg})`,
  }}
>
  <div className="max-w-[1480px] mx-auto relative pt-[365px] pb-[304px] px-5">
    <img
      src={logoAll}
      alt=""
      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
    />

    <div className="relative z-[2] max-w-[637px] mx-auto flex flex-col items-center gap-3">
      <h2 className="text-center font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111]">
        AI-Powered Technologies We Use
      </h2>

      <p className="text-center font-dm font-normal text-[18px] leading-[29px] text-[#111]/70">
        We use top frameworks, cloud platforms, and AI tools to create
        scalable, high-performance digital products for your business.
      </p>
    </div>
  </div>

  {/* Logo marquee */}
  <div className="logo-marquee relative overflow-hidden pb-[60px]">
    {/* Left fade */}
    <div
      className="absolute left-0 top-0 w-[419px] max-w-[25%] h-full bg-no-repeat bg-cover bg-left z-[10] pointer-events-none"
      style={{
        backgroundImage: `url(${leftFade})`,
      }}
    />

    {/* Right fade */}
    <div
      className="absolute right-0 top-0 w-[419px] max-w-[25%] h-full bg-no-repeat bg-cover bg-right z-[10] pointer-events-none"
      style={{
        backgroundImage: `url(${rightFade})`,
      }}
    />

    <div className="logo-marquee-track">
      {/* First logo group */}
      <div className="logo-marquee-group">
        {logos.map((item, index) => (
          <div
            key={`first-${item.name}-${index}`}
            className="flex items-center gap-3 shrink-0 whitespace-nowrap"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-full"
            />

            <span className="font-dm font-normal text-[18px] leading-[29px] text-[#111]">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {/* Duplicate group for infinite scrolling */}
      <div className="logo-marquee-group" aria-hidden="true">
        {logos.map((item, index) => (
          <div
            key={`second-${item.name}-${index}`}
            className="flex items-center gap-3 shrink-0 whitespace-nowrap"
          >
            <img
              src={item.img}
              alt=""
              className="w-16 h-16 object-cover rounded-full"
            />

            <span className="font-dm font-normal text-[18px] leading-[29px] text-[#111]">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
{/**** ai_tech-section end here ************/}

      

      {/**** Businesses Grow start here *************/}
      <section className="py-[120px]">
        <div className="max-w-[1720px] mx-auto px-5">
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-[60px]">
            {/* LEFT */}
            <div className="w-full lg:w-[510px] lg:flex-none flex flex-col gap-[44px] py-[50px]">
              <div className="flex flex-col gap-3">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111]">
                  Businesses We've Helped Grow
                </h2>

                <p className="font-dm text-[18px] leading-[29px] text-[#111]">
                  Our clients worldwide have witnessed tremendous growth in
                  their online presence and business performance. Here's what
                  they say about working with us.
                </p>
              </div>

              <div className="p-6 max-w-[372px] bg-[#217EB9] border border-[#217EB9]/30 rounded-xl flex flex-col gap-[44px]">
                <div className="flex flex-col gap-4">
                  <img
                    src={clientImg}
                    alt="Our clients"
                    className="w-[236px]"
                  />

                  <p className="font-dm text-[18px] leading-[29px] text-white">
                    Over 15,000+ Attendees Connected Worldwide
                  </p>
                </div>

                <div className="flex flex-col gap-5">
                  <h4 className="font-instrument font-medium text-[20px] leading-[30px] text-white">
                    Client Experience Speak For Themselves
                  </h4>

                  <a
                    href="#"
                    className="font-instrument font-medium text-[20px] leading-[30px] text-[#217EB9] px-8 py-3 bg-white rounded-full w-fit"
                  >
                    View All
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT SLIDER */}
            <div className="relative w-full lg:flex-1 lg:min-w-0 h-[1052px] overflow-hidden grid grid-cols-2 gap-4 md:gap-10">
              {/* Decorative overlay */}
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
      {/************* Businesses Grow end here *************/}

      <section
        className="relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[12px]"
        style={{ backgroundImage: `url(${readyBg})` }}
      >
        <div className="max-w-[1720px] mx-auto px-5 relative">
          <div className="relative flex flex-wrap gap-[52px]">
            {/* Left Section */}
            <div className="w-full lg:w-[722px] flex flex-col gap-11">
              <div className="flex flex-col gap-4">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-white">
                  Ready to Build Something For Grow Your Business?
                </h2>

                <p className="font-dm font-normal text-[18px] leading-[29px] text-white">
                  Whether you have a clear brief or just an idea we'd love to
                  hear from you. Tell us what you're working on and we'll come
                  back with a plan, a timeline, and a straight answer.
                </p>
              </div>

              <div>
                <img
                  src={readyLeftImg}
                  alt="Ready to build"
                  className="rounded-2xl"
                />
              </div>
            </div>

            {/* Right Form Section */}
            <div className="w-full lg:w-[calc(100%_-_774px)] p-10 bg-white rounded-2xl flex flex-col gap-6">
              {/* Heading */}
              <div className="flex items-center gap-2">
                <h3 className="font-instrument font-semibold text-[24px] leading-[29px] text-[#111111]">
                  You are interested in
                </h3>
              </div>

              {/* Interest Box */}
              <div className="flex flex-wrap gap-4">
                <div className="w-full sm:w-[calc(20%_-_12.8px)] border border-[rgba(33,126,185,0.08)] rounded-lg bg-[rgba(33,126,185,0.08)] flex flex-col gap-1 justify-center items-center p-[11px]">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <rect
                      x="4"
                      y="5"
                      width="24"
                      height="22"
                      rx="3"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M4 11H28M10 8H10.01M14 8H14.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>

                  <p>Websites</p>
                </div>
              </div>

              {/* Form */}
              <form>
                <div className="flex flex-col gap-5">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full border border-[#ddd] rounded-lg px-5 py-4 outline-none"
                  />

                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full border border-[#ddd] rounded-lg px-5 py-4 outline-none"
                  />

                  <input
                    type="tel"
                    placeholder="Ph No."
                    className="w-full border border-[#ddd] rounded-lg px-5 py-4 outline-none"
                  />

                  <textarea
                    placeholder="Write a message"
                    className="w-full h-[120px] border border-[#ddd] rounded-lg px-5 py-4 outline-none"
                  />

                  <button
                    type="submit"
                    className="w-fit px-8 py-3 rounded-full text-white font-medium bg-gradient-to-r from-[#3578F1] to-[#00BFD0]"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/**** Ready section end here ****/}

      {/**** Latest section start here ****/}
      <section className="relative py-[120px]">
        <div className="max-w-[1720px] mx-auto px-5">
          <div className="flex flex-col gap-[52px]">
            {/* Top Section */}
            <div className="flex flex-wrap items-center gap-[40px] lg:gap-[282px]">
              <div className="w-full lg:w-[calc(100%_-_1022px)]">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111]">
                  Latest News
                </h2>
              </div>

              <div className="w-full lg:w-[740px] flex flex-col gap-5">
                <p className="font-dm font-normal text-[18px] leading-[29px] text-[#111111] pl-[14px] border-l-2 border-[#217EB9]">
                  Stay updated with our latest insights, trends, and business
                  solutions. Explore our articles and discover new ideas.
                </p>
              </div>
            </div>

            {/* Cards */}
            <div className="flex flex-wrap gap-[39px]">
              {latestNews.map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  className="w-full lg:w-[calc(33.33%_-_26px)]"
                >
                  <a
                    href="#"
                    className="block relative group transition-all duration-500"
                  >
                    {/* Image */}
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full aspect-[534/450] object-cover transition-all duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 bg-white/80 backdrop-blur-[8px] rounded-lg w-[calc(100%_-_48px)] mx-auto -mt-[73px] relative flex flex-col gap-2">
                      <span className="font-instrument font-medium text-[16px] leading-[22px] uppercase text-[#111111]/70">
                        {item.category}
                      </span>

                      <h4 className="font-instrument font-medium text-[24px] leading-[34px] capitalize text-[#111111] transition-all duration-500 group-hover:text-[#217EB9]">
                        {item.title}
                      </h4>
                    </div>
                  </a>
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="flex justify-center w-full">
              <a
                href="#"
                className="font-instrument font-medium text-[20px] leading-[30px] text-white text-center px-8 py-3 rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0]"
              >
                View All News
              </a>
            </div>
          </div>
        </div>
      </section>
      {/***** Latest section end here ********/}

      <Footer />
    </div>
  );
};

export default Home;
