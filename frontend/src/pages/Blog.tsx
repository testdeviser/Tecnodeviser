import { useState } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const blogPosts = [
  {
    id: 1,
    image: "src/assets/images/pst-1.png",
    date: "February 8, 2024",
    title: "Why Deviser Shield Gives Website Owners Better Control",
    category: "Web Development",
    tags: ["WordPress", "Security"],
  },
  {
    id: 2,
    image: "src/assets/images/pst-2.png",
    date: "February 8, 2024",
    title: "Why Your Business Website Needs More Than Just Free Tools",
    category: "Web Design",
    tags: ["Website", "Design"],
  },
  {
    id: 3,
    image: "src/assets/images/pst-3.png",
    date: "February 8, 2024",
    title: "How Web Development Helps Businesses Grow Online",
    category: "Web Development",
    tags: ["React Development"],
  },
  {
    id: 4,
    image: "src/assets/images/pst-4.png",
    date: "February 8, 2024",
    title: "How AI Agents Will Change Business Websites in 2026",
    category: "Artificial Intelligence",
    tags: ["AI", "Automation"],
  },
  {
    id: 5,
    image: "src/assets/images/pst-5.png",
    date: "February 8, 2024",
    title: "Signs Your Business Needs a Website Redesign in 2026",
    category: "UI/UX Design",
    tags: ["Design"],
  },
  {
    id: 6,
    image: "src/assets/images/pst-6.png",
    date: "February 8, 2024",
    title: "Why AI Is Becoming Essential for Businesses",
    category: "Artificial Intelligence",
    tags: ["AI"],
  },
  {
    id: 7,
    image: "src/assets/images/pst-7.png",
    date: "February 8, 2024",
    title: "Why AI Is Becoming Essential for Businesses",
    category: "Artificial Intelligence",
    tags: ["AI"],
  },
  {
    id: 8,
    image: "src/assets/images/pst-8.png",
    date: "February 8, 2024",
    title: "Why AI Is Becoming Essential for Businesses",
    category: "Why Deviser Shield Gives Website Owners Better Control",
    tags: ["AI"],
  },
];

const latestBlogs = [
  ["pst-9.png", "What Google’s AI Announcements Mean for Businesses"],
  ["pst-10.png", "Google Performance Max Campaigns in 2026"],
  ["pst-11.png", "How Businesses Can Turn Conversations into Conversions"],
  ["pst-12.png", "Why Every Business Needs an AI-Ready Website in 2026"],
  ["pst-13.png", "AI tools help small businesses save time and gain leads"],
];

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTopic, setActiveTopic] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const blogsPerPage = 6;

  const categories = [
    "All",
    ...new Set(blogPosts.map((item) => item.category)),
  ];

  const topics = [
    ...new Set(blogPosts.flatMap((item) => item.tags)),
  ];

  const filteredBlogs = blogPosts.filter((blog) => {
    const searchMatch = blog.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const categoryMatch =
      activeCategory === "All" ||
      blog.category === activeCategory;

    const topicMatch =
      !activeTopic ||
      blog.tags.includes(activeTopic);

    return searchMatch && categoryMatch && topicMatch;
  });

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

  const currentBlogs = filteredBlogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  return (
    <>
      <Header />

      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative bg-[#217EB9]/[3%]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
                  Blog
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center"> Insights, Ideas & Innovation That Drive Digital Growth </h1>
                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  Stay ahead with expert insights on AI, website development, mobile applications, UI/UX design, digital marketing, emerging technologies, and business transformation. Our blog is designed to help entrepreneurs, startups, and enterprises make smarter technology decisions and stay competitive in an ever-evolving digital world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      <section className="py-[100px]">
        <div className="max-w-[1720px] px-5 mx-auto flex flex-wrap gap-10">

          <div className="w-[calc(100%-570px)]">
            <div className="flex flex-wrap gap-10">

              {currentBlogs.length ? currentBlogs.map((blog) => (
                <a key={blog.id} href="#" className="w-[calc(50%-20px)] group">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full aspect-[534/430] object-cover rounded-xl group-hover:scale-110 transition"
                  />

                  <div className="p-6 bg-white rounded-lg -mt-16 relative mx-5">
                    <span>{blog.date}</span>
                    <h5 className="text-xl mt-2">{blog.title}</h5>
                  </div>
                </a>
              )) : (
                <div className="w-full text-center py-10">
                  No blogs found
                </div>
              )}

            </div>

            <div className="flex justify-center gap-3 mt-12">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={currentPage === page ? "bg-[#217EB9] text-white px-4" : "px-4"}
                >
                  {page}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </div>

          <aside className="w-[530px]">

            <input
              type="search"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border p-5"
            />

            {/*<div className="mt-5 p-6 rounded-xl bg-[#217EB914]">
              <h3 className="text-xl font-semibold mb-5">Categories</h3>

              {categories.map((cat) => (
                <button
                  key={cat}
                  className="block mb-3"
                  onClick={() => {
                    setActiveCategory(cat);
                    setCurrentPage(1);
                  }}
                > 
                  {cat}
                </button>
              ))}
            </div> */}
            {/* CATEGORIES */}
              <div className="p-[24px] rounded-[16px] bg-[#217EB914] max-lg:p-[15px] max-sm:rounded-[10px]">
                <h5 className="font-['Instrument_Sans'] font-semibold text-[24px] leading-[29px] text-[#111] pb-[20px] border-b border-[rgb(33_126_185_/_20%)] mb-[12px] max-lg:text-[20px] max-lg:leading-[28px] max-lg:pb-[15px]">
                  Categories
                </h5>

                <div>
                  <ul className="flex flex-col gap-[12px] max-sm:gap-[8px]">
                    {[
                      ["All", "(200)"],
                      ["Web Development", "(26)"],
                      ["App Development", "(12)"],
                      ["Artificial Intelligence", "(55)"],
                      ["Web Design", "(43)"],
                      ["UI/UX Design", "(36)"],
                      ["Branding", "(08)"],
                      ["PPC", "(21)"],
                      ["SEO", "(05)"],
                      ["Product Design", "(63)"],
                      ["Digital Marketing", "(25)"],
                      ["Cyber Security", "(16)"],
                    ].map(([name, number]) => (
                      <li key={name}>
                        <a
                          href="#"
                          className="pl-[32px] flex items-center justify-between relative font-['Instrument_Sans'] font-normal text-[18px] leading-[150%] text-[#111] opacity-70 transition-all duration-300 ease-in-out hover:text-[#217EB9] hover:opacity-100 hover:font-medium group max-lg:text-[16px] max-lg:leading-[24px] max-sm:pl-[26px]"
                        >
                          <span className="absolute left-0 top-[2px] w-[20px] h-[20px] bg-[url('/src/assets/images/arrow-in.svg')] bg-[length:20px_20px] bg-no-repeat transition-all duration-300 ease-in-out group-hover:left-[5px] group-hover:filter-[invert(38%)_sepia(70%)_saturate(1000%)_hue-rotate(165deg)_brightness(85%)_contrast(90%)] max-sm:w-[18px] max-sm:h-[18px] max-sm:bg-[length:18px_18px]" />

                          <span>{name}</span>
                          <span>{number}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            <div className="mt-5 p-6 rounded-xl bg-[#217EB914]">
              <h3 className="text-xl font-semibold mb-5">Popular Topics</h3>

              {topics.map((topic) => (
                <button
                  key={topic}
                  className="mr-3 mb-3 px-4 py-2 rounded-full bg-white"
                  onClick={() => {
                    setActiveTopic(topic);
                    setCurrentPage(1);
                  }}
                >
                  {topic}
                </button>
              ))}
            </div>

            <div className="mt-5 p-6 rounded-xl bg-[#217EB914]">
              <h3 className="text-xl font-semibold mb-5">Latest Blogs</h3>

              {latestBlogs.map(([image, title]) => (
                <div key={title} className="flex gap-4 mb-5">
                  <img
                    src={`src/assets/images/${image}`}
                    className="w-24 h-20 object-cover rounded"
                  />
                  <h6>{title}</h6>
                </div>
              ))}
            </div>

          </aside>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Blog;
