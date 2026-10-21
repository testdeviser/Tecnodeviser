import { Link } from "react-router-dom";
import {
  latestNewsImg1,
  latestNewsImg2,
  latestNewsImg3,
} from "../../assets/images";

import blogAbsImg from "../../assets/images/blog_abs-img.png";

interface NewsItem {
  image: string;
  category: string;
  title: string;
  link: string;
}

const latestNews: NewsItem[] = [
  {
    image: latestNewsImg1,
    category: "Business",
    title: "Latest technology trends",
    link: "#",
  },
  {
    image: latestNewsImg2,
    category: "Technology",
    title: "Digital solutions for modern business",
    link: "#",
  },
  {
    image: latestNewsImg3,
    category: "Marketing",
    title: "Grow your business with smart ideas",
    link: "#",
  },
];

const LatestNews = () => {
  return (
    <section className="relative overflow-hidden py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] hidden">
      {/* Background shape */}
      <div className="news_abs-shape pointer-events-none absolute inset-x-0 bottom-0 z-0 mx-auto top-[0]">
        <img
          src={blogAbsImg}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="container relative z-10 mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
        <div className="flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
          {/* Heading section */}
          <div className="flex flex-wrap items-center gap-[282px] max-xxl:gap-[60px] max-lg:gap-[30px] max-sm:gap-[15px]">
            <div className="w-[calc(100%_-_1022px)] max-xxl:w-[calc(100%_-_710px)] max-lg:w-[calc(50%-15px)] max-sm:w-full">
              <h2 className="font-instrument text-[52px] font-bold capitalize leading-[62px] text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Check out latest news updates &amp; articles
              </h2>
            </div>

            <div className="flex w-[740px] flex-col gap-5 max-xxl:w-[650px] max-lg:w-[calc(50%-15px)] max-sm:w-full">
              <p className="border-l-2 border-[#217EB9] pl-[14px] font-dm text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                Stay ahead of the curve with expert insights on technology,
                digital innovation, and industry trends, curated to help you
                make smarter decisions and grow your business.
              </p>
            </div>
          </div>

          {/* 
            News cards

            Above 992px:
            - Three-column wrapping layout
            - Cards remain centered

            At 992px and below:
            - Single horizontal row
            - Cards do not wrap
            - Horizontal scrolling enabled
          */}
          <div className=" flex flex-wrap justify-center gap-[39px] max-xl:gap-[30px] max-[992px]:flex-nowrap max-[992px]:justify-start max-[992px]:gap-[20px] max-[992px]:overflow-x-auto max-[992px]:overflow-y-hidden max-[992px]:scroll-smooth max-[992px]:overscroll-x-contain max-[992px]:snap-x max-[992px]:snap-mandatory max-[992px]:pb-[15px] max-sm:gap-[15px] max-md:w-[calc(100%+20px)] max-md:pr-[20px] max-sm:w-[calc(100%+15px)] max-sm:pr-[15px]" >
            {latestNews.map((item, index) => (
              <article
                key={`${item.title}-${index}`}
                className=" w-[calc(33.333%_-_26px)] max-xl:w-[calc(33.333%_-_20px)] max-[992px]:w-[380px] max-[992px]:shrink-0 max-[992px]:snap-start max-md:w-[340px] max-sm:w-[85vw] max-sm:max-w-[300px] " >
                <a
                  href={item.link}
                  className="group relative block h-full transition-all duration-500"
                >
                  {/* Card image */}
                  <div className="overflow-hidden rounded-xl max-sm:rounded-[10px]">
                    <img src={item.image} alt={item.title} loading="lazy" className=" aspect-[534/450] w-full object-cover transition-transform duration-500 group-hover:scale-110 " />
                  </div>

                  {/* Card content */}
                  <div
                    className=" relative mx-auto -mt-[73px] flex min-h-[135px] w-[calc(100%_-_48px)] flex-col gap-2 rounded-lg bg-white/80 p-6 backdrop-blur-[8px] max-lg:min-h-[120px] max-lg:p-[15px] max-sm:w-[calc(100%_-_30px)] " >
                    <span className="font-instrument text-[16px] font-medium uppercase leading-[22px] text-[#111111]/70 max-lg:text-[14px]">
                      {item.category}
                    </span>

                    <h3 className="font-instrument text-[24px] font-medium capitalize leading-[34px] text-[#111111] transition-colors duration-500 group-hover:text-[#217EB9] max-xl:text-[22px] max-xl:leading-[30px] max-lg:text-[20px] max-lg:leading-[28px] max-md:text-[18px] max-md:leading-[26px]">
                      {item.title}
                    </h3>
                  </div>
                </a>
              </article>
            ))}
          </div>

          {/* Explore button */}
          <div className="flex w-full justify-center">
            <Link
              to="/blog/"
              reloadDocument
              className="rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] px-8 py-3 text-center font-instrument text-[20px] font-medium leading-[30px] text-white transition-all duration-300 hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:py-[10.5px] max-lg:py-[8.5px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:px-5 max-sm:py-2 max-sm:text-[16px] max-sm:leading-[24px]"
            >
              Explore More Blogs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
