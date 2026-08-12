import { latestNewsImg1, latestNewsImg2, latestNewsImg3 } from "../../assets/images";

const latestNews = [
  { image: latestNewsImg1, category: "Business",   title: "Latest technology trends" },
  { image: latestNewsImg2, category: "Technology", title: "Digital solutions for modern business" },
  { image: latestNewsImg3, category: "Marketing",  title: "Grow your business with smart ideas" },
];

const LatestNews = () => {
  return (
    <section className="relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
		<div className="news_abs-shape absolute bottom-0 left-0 right-0 mx-auto z-0">
			<img className="w-full h-full object-cover" src="/src/assets/images/blog_abs-img.png" alt="blog_abs-img" />
		</div>
      <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
        <div className=" relative flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">

          <div className="flex flex-wrap items-center gap-[282px] max-xxl:gap-[60px] max-lg:gap-[30px] max-sm:gap-[15px]">
            <div className="w-[calc(100%_-_1022px)] max-xxl:w-[calc(100%_-_710px)] max-lg:w-[calc(50%-15px)] max-sm:w-full">
              <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Check out latest news update & articles
              </h2>
            </div>
            <div className="w-[740px] flex flex-col gap-5 max-xxl:w-[650px] max-lg:w-[calc(50%-15px)] max-sm:w-full">
              <p className="font-dm font-normal text-[18px] leading-[29px] text-[#111111] pl-[14px] border-l-2 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                Stay ahead of the curve with expert insights on technology, digital innovation, and industry trends — curated to help you make smarter decisions and grow your business.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-[39px] max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
            {latestNews.map((item, index) => (
              <div key={`${item.title}-${index}`} className="w-[calc(33.33%_-_26px)] max-xl:w-[calc(33.33%_-_20px)] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:w-full">
                <a href="#" className="block relative group transition-all duration-500">
                  <div className="overflow-hidden rounded-xl max-sm:rounded-[10px]">
                    <img src={item.image} alt={item.title} className="w-full aspect-[534/450] object-cover transition-all duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-6 bg-white/80 backdrop-blur-[8px] rounded-lg w-[calc(100%_-_48px)] mx-auto -mt-[73px] relative flex flex-col gap-2 max-lg:p-[15px]">
                    <span className="font-instrument font-medium text-[16px] leading-[22px] uppercase text-[#111111]/70 max-lg:text-[14px]">{item.category}</span>
                    <h4 className="font-instrument font-medium text-[24px] leading-[34px] capitalize text-[#111111] transition-all duration-500 group-hover:text-[#217EB9] max-xl:text-[22px] max-xl:leading-[30px] max-lg:text-[20px] max-lg:leading-[28px] max-md:text-[18px] max-md:leading-[26px]">
                      {item.title}
                    </h4>
                  </div>
                </a>
              </div>
            ))}
          </div>

          <div className="flex justify-center w-full">
            <a href="#" className="py-2 max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] font-instrument font-medium text-[20px] leading-[30px] text-white text-center px-8 py-3 rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-sm:leading-[24px]  max-xl:py-[10.5px] max-lg:py-[8.5px] max-sm:py-[8px] max-sm:px-[20px]">
              Explore More Blogs
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LatestNews;
