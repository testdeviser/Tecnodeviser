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

  return (
    <div>
      <Header />
      {/**** Businesses Grow start here  *************/}

      <section className="py-[120px]">
        <div className="max-w-[1720px] mx-auto px-5">
          <div className="flex flex-wrap items-center gap-[60px]">
            {/* LEFT */}
            <div className=" w-full lg:w-[510px] flex flex-col gap-[44px] py-[50px] " >
              <div className="flex flex-col gap-3">
                <h2 className=" font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111] " > Businesses We've Helped Grow </h2>
                <p className=" font-dm text-[18px] leading-[29px] text-[#111] " >
                  Our clients worldwide have witnessed tremendous growth in
                  their online presence and business performance. Here's what
                  they say about working with us.
                </p>
              </div>
              <div className=" p-6 max-w-[372px] bg-[#217EB9] border border-[#217EB9]/30 rounded-xl flex flex-col gap-[44px] " >
                <div className="flex flex-col gap-4">
                  <img src={clientImg} className="w-[236px]" />
                  <p className=" font-dm text-[18px] leading-[29px] text-white " >
                    Over 15,000+ Attendees Connected Worldwide
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  <h4 className=" font-instrument font-medium text-[20px] leading-[30px] text-white " >
                    Client Experience Speak For Themselves
                  </h4>
                  <a href="#" className=" font-instrument font-medium text-[20px] leading-[30px] text-[#217EB9] px-8 py-3 bg-white rounded-full w-fit " >
                    View All
                  </a>
                </div>
              </div>
            </div>
            {/* RIGHT SLIDER */}
<div className=" relative w-full lg:w-[calc(100%-570px)] h-[1052px] overflow-hidden flex gap-10 before:content-[''] before:absolute before:inset-0 before:bg-no-repeat before:z-[1] before:bg-[image:var(--before-bg)] " style={{ ["--before-bg" as string]: `url(${secGoalBg})`, }} >
              {/* COLUMN 1 */}
              <div className=" w-1/2 overflow-hidden " >
                <div className="flex flex-col gap-10 animate-marqueeBottom">
                {[...reviews, ...reviews].map((item, index) => (
                  <div key={index} className=" p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3 " >
                    <div className=" flex items-center gap-4 " >
                      <img src={clientProfile} className=" w-16 h-16 object-cover " />
                      <div className="flex flex-col gap-1">
                        <h6 className=" font-instrument font-semibold text-[20px] leading-7 text-[#111] " >
                          {item.name}
                        </h6>
                        <span className=" font-dm text-[18px] leading-[25px] text-[#111]/80 " >
                          {item.role}
                        </span>
                      </div>
                    </div>
                    <p className=" font-dm text-[18px] leading-[29px] text-[#111]/70 " >
                      {item.text}
                    </p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((starItem) => (
                        <img key={starItem} src={star} className="w-6" />
                      ))}
                    </div>
                  </div>
                ))}
                </div>
              </div>
              {/* COLUMN 2 */}
              <div className=" w-1/2 overflow-hidden " >
                <div className="flex flex-col gap-10 animate-marqueeTop">
                {[...reviews, ...reviews].map((item, index) => (
                  <div key={index} className=" p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3 " >
                    <div className="flex items-center gap-4">
                      <img
                        src={clientProfile}
                        className="w-16 h-16 object-cover"
                      />
                      <div>
                        <h6 className="font-semibold text-[20px]">
                          {item.name}
                        </h6>
                        <span className="text-[#111]/80">{item.role}</span>
                      </div>
                    </div>
                    <p className="text-[#111]/70 text-[18px] leading-[29px]">
                      {item.text}
                    </p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <img key={i} src={star} className="w-6" />
                      ))}
                    </div>
                  </div>
                ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*************  Businesses Grow start here  *************/}
      <section className=" relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[12px] " style={{ backgroundImage: `url(${readyBg})`, }} >
        <div className="max-w-[1720px] mx-auto px-5 relative">
          <div className=" relative flex flex-wrap gap-[52px] " >
            {/* Left Section */}
            <div className=" w-full lg:w-[722px] flex flex-col gap-11 " >
              <div className=" flex flex-col gap-4 " >
                <h2 className=" font-instrument font-bold text-[52px] leading-[62px] capitalize text-white " >
                  Ready to Build Something For Grow Your Business?
                </h2>
                <p className=" font-dm font-normal text-[18px] leading-[29px] text-white " >
                  Whether you have a clear brief or just an idea we'd love to
                  hear from you. Tell us what you're working on and we'll come
                  back with a plan, a timeline, and a straight answer.
                </p>
              </div>
              <div>
                <img src={readyLeftImg} alt="readyLeftImg" className=" rounded-2xl " />
              </div>
            </div>
            {/* Right Form Section */}
            <div className=" w-full lg:w-[calc(100%-774px)] p-10 bg-white rounded-2xl flex flex-col gap-6 " >
              {/* Heading */}
              <div className=" flex items-center gap-2 " >
                <h3 className=" font-instrument font-semibold text-[24px] leading-[29px] text-[#111111] " > You are interested in </h3>
                <span className="inline-flex">
                  <img src="" alt="" className=" w-full h-px object-contain " />
                </span>
              </div>
              {/* Interest Box */}
              <div className=" flex flex-wrap gap-4 " >
                <div className=" w-[calc(20%-12.8px)] border border-[rgba(33,126,185,0.08)] rounded-lg bg-[rgba(33,126,185,0.08)] flex flex-col gap-1 justify-center items-center p-[11px] " >
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" > <path d="M0.4125 1.99375..." fill="black" /> </svg>
                  <p>Websites</p>
                </div>
              </div>
              {/* Form */}
              <form>
                <div className=" flex flex-col gap-5 " >
                  <input type="text" placeholder="Name" className=" w-full border border-[#ddd] rounded-lg px-5 py-4 outline-none " />
                  <input type="email" placeholder="Email" className=" w-full border border-[#ddd] rounded-lg px-5 py-4 outline-none " />
                  <input type="tel" placeholder="Ph No." className=" w-full border border-[#ddd] rounded-lg px-5 py-4 outline-none " />
                  <textarea placeholder="Write a message" className=" w-full h-[120px] border border-[#ddd] rounded-lg px-5 py-4 outline-none " />
                  <button className=" w-fit px-8 py-3 rounded-full text-white font-medium bg-gradient-to-r from-[#3578F1] to-[#00BFD0] " > Submit </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/**** ready-to-section start here ******/}

      {/**** latest section start from here ******/}
      <section className="relative py-[120px]">
        <div className="max-w-[1720px] mx-auto px-5">
          <div className="flex flex-col gap-[52px]">
            {/* Top Section */}
            <div className="flex flex-wrap items-center gap-[282px]">
              <div className="w-[calc(100%-1022px)]">
                <h2 className=" font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111] " > Latest News </h2>
              </div>
              <div className=" w-[740px] flex flex-col gap-5 " >
                <p className=" font-dm font-normal text-[18px] leading-[29px] text-[#111111] pl-[14px] border-l-2 border-[#217EB9] " > Stay updated with our latest insights, trends, and business solutions. Explore our articles and discover new ideas. </p>
              </div>
            </div>
            {/* Cards */}
            <div className=" flex flex-wrap gap-[39px] " >
              {latestNews.map((item, index) => (
                <div key={index} className=" w-full lg:w-[calc(33.33%-26px)] " >
                  <a href="#" className=" block relative group transition-all duration-500 " >
                    {/* Image */}
                    <div className=" overflow-hidden rounded-xl " >
                      <img src={item.image} alt={item.title} className=" w-full aspect-[534/450] object-cover transition-all duration-500 group-hover:scale-110 " />
                    </div>
                    {/* Content */}
                    <div className=" p-6 bg-white/80 backdrop-blur-[8px] rounded-lg w-[calc(100%-48px)] mx-auto -mt-[73px] relative flex flex-col gap-2 " >
                      <span className=" font-instrument font-medium text-[16px] leading-[22px] uppercase text-[#111111]/70 " > {item.category} </span>
                      <h4 className=" font-instrument font-medium text-[24px] leading-[34px] capitalize text-[#111111] transition-all duration-500 group-hover:text-[#217EB9] " > {item.title} </h4>
                    </div>
                  </a>
                </div>
              ))}
            </div>
            {/* Button */}
            <div className=" flex justify-center w-full " >
              <a href="#" className=" font-instrument font-medium text-[20px] leading-[30px] text-white text-center px-8 py-3 rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] " > View All News </a>
            </div>
          </div>
        </div>
      </section>
      {/*****  latest section end here ********/}
      <Footer />
    </div>
  );
};

export default Home;
