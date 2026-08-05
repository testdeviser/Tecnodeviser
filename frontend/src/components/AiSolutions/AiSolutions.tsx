import {
  aiImg1, aiImg2, aiImg3, aiImg4, aiImg5,
  aiImg6, aiImg7, aiImg8, aiImg9, aiImg10
} from "../../assets/images";

const aiSolutions = [
  { img: aiImg1, title: "Healthcare" },
  { img: aiImg2, title: "Education" },
  { img: aiImg3, title: "Real Estate" },
  { img: aiImg4, title: "Fintech" },
  { img: aiImg5, title: "Travel" },
  { img: aiImg6, title: "Retail" },
  { img: aiImg7, title: "Manufacturing" },
  { img: aiImg8, title: "Logistics" },
  { img: aiImg9, title: "Automotive" },
  { img: aiImg10, title: "Hospitality" },
];

const AiSolutions = () => {
  return (
    <section className="latest_ai-section relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
      <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
        <div className="inner_ai-sec flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
          {/* Heading */}
          <div className="tp_ai-div">
            <h2 className="glb_sc-hd text-center font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px]">
              AI Solutions for Every Industry
            </h2>
          </div>
          {/* Boxes */}
          <div className="btm_ai-div flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
            {aiSolutions.map((item, index) => (
              <div
                key={index}
                className="ai-box-col w-[calc(20%_-_32px)] flex flex-col items-center px-[63.4px] pt-6 pb-4 gap-4 bg-[rgba(33,126,185,0.04)] rounded-xl max-xl:w-[calc(20%_-_24px)] max-xl:p-[30px] max-lg:p-[20px] max-lg:w-[calc(20%_-_16px)] max-lg:gap-[15px] max-md:w-[calc(33.33%_-_13.33px)] max-sm:w-[calc(50%_-_7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px]"
              >
                <img
                  src={item.img}
                  alt="ai-icon"
                  className="w-[64px] h-[64px] object-cover max-lg:w-[40px] max-lg:h-[40px] max-sm:w-[35px] max-sm:h-[35px]"
                />
                <p className="font-instrument font-medium text-[24px] leading-[34px] text-center text-[#111111] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiSolutions;
