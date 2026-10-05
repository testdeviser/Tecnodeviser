import type { CSSProperties } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import successBackground from "../assets/images/Why-Us.png";
import centerLine from "../assets/images/center-horizontal-line.svg";
import benefitIcon1 from "../assets/images/icon-new-1.svg";
import benefitIcon2 from "../assets/images/icon-new-2.svg";
import benefitIcon3 from "../assets/images/icon-new-3.svg";
import benefitIcon4 from "../assets/images/icon-new-4.svg";
import ellipseBs from "../assets/images/Ellipse_sec-1.png";
import lifeBanner from "../assets/images/life-banner.png";
import lifeImage from "../assets/images/just-img.png";
import lifeImage1 from "../assets/images/just-Img-1.png";
import learn1 from "../assets/images/learn-1.svg";
import learn2 from "../assets/images/learn-2.svg";
import learn3 from "../assets/images/learn-3.svg";
import learn4 from "../assets/images/learn-4.svg";
import learn5 from "../assets/images/learn-5.svg";
import learn6 from "../assets/images/learn-6.svg";
import learn7 from "../assets/images/learn-7.svg";
import learn8 from "../assets/images/learn-8.svg";
import learn9 from "../assets/images/learn-9.svg";
import learn10 from "../assets/images/learn-10.svg";
import learn11 from "../assets/images/learn-11.svg";
import learn12 from "../assets/images/learn-12.svg";
import learn13 from "../assets/images/learn-13.svg";
import learn14 from "../assets/images/learn-14.svg";
import learn15 from "../assets/images/learn-15.svg";
import learn16 from "../assets/images/learn-16.svg";
import learn17 from "../assets/images/learn-17.svg";
import learn18 from "../assets/images/learn-18.svg";
import learn19 from "../assets/images/learn-19.svg";
import learn20 from "../assets/images/learn-20.svg";
import learn21 from "../assets/images/learn-21.svg";
import learn22 from "../assets/images/learn-22.svg";
import learn23 from "../assets/images/learn-23.svg";
import learn24 from "../assets/images/learn-24.svg";
import learn25 from "../assets/images/learn-25.svg";
import learn26 from "../assets/images/learn-26.svg";
import learn27 from "../assets/images/learn-27.svg";
import learn28 from "../assets/images/learn-28.svg";
import learn29 from "../assets/images/learn-29.svg";
import learn30 from "../assets/images/learn-30.svg";
import learn31 from "../assets/images/learn-31.svg";
import learn32 from "../assets/images/learn-32.svg";
import learn33 from "../assets/images/learn-33.svg";
import learn34 from "../assets/images/learn-34.svg";
import learn35 from "../assets/images/learn-35.svg";
import learn36 from "../assets/images/learn-36.svg";
import learn37 from "../assets/images/learn-37.svg";
import learn38 from "../assets/images/learn-38.svg";
import learn39 from "../assets/images/learn-39.svg";
import learn40 from "../assets/images/learn-40.svg";
import learn41 from "../assets/images/learn-41.svg";
import learn42 from "../assets/images/learn-42.svg";
import learn43 from "../assets/images/learn-43.svg";
import learn44 from "../assets/images/learn-44.svg";
import learn45 from "../assets/images/learn-45.svg";





type ImageVariables = CSSProperties & {
  "--line-bg"?: string;
  "--center-line-bg"?: string;
};




const courses = [
  {
    title: "Complete SEO",
    description:
      "Learn modern SEO strategies to improve search visibility, organic growth, and digital performance—including AI-powered search.",
    icons: [learn1, learn2, learn3, learn4, learn5],
    duration: "3 Months",
    price: "₹20,000",
    link: "/complete-seo",
  },
  {
    title: "Web Development",
    description:
      "Learn modern web development fundamentals to build responsive, functional websites and stay relevant in an AI-powered industry.",
    icons: [learn6, learn7, learn8, learn9, learn10],
    duration: "6 Months",
    price: "₹35,000",
    link: "#",
  },
  {
    title: "Web Designing",
    description:
      "Learn to create engaging, user-friendly websites by combining visual design, usability, responsive layouts, and modern digital experiences.",
    icons: [learn11, learn12, learn13, learn14, learn15],
    duration: "6 Months",
    price: "₹35,000",
    link: "#",
  },
  {
    title: "QA Testing",
    description:
      "Develop practical software testing skills to identify issues, improve quality, and deliver reliable digital products.",
    icons: [learn16, learn17, learn18, learn19, learn20],
    duration: "3 Months",
    price: "₹20,000",
    link: "#",
  },
  {
    title: "Full Stack Development",
    description:
      "Learn to build modern web applications from front end to back end while developing practical full-stack skills.",
    icons: [learn21, learn22, learn23, learn24, learn25],
    duration: "6 Months",
    price: "₹45,000",
    link: "#",
  },
  {
    title: "Mobile App Development",
    description:
      "Learn how to build modern mobile applications and create digital experiences designed for today's connected, mobile-first users.",
    icons: [learn26, learn27, learn28, learn29, learn30],
    duration: "6 Months",
    price: "₹50,000",
    link: "#",
  },
  {
    title: "Complete PPC",
    description:
      "Learn to plan, manage, and optimise paid campaigns while understanding how data, automation, and AI are transforming advertising.",
    icons: [learn31, learn32, learn33, learn34, learn35],
    duration: "3 Months",
    price: "₹20,000",
    link: "#",
  },
  {
    title: "UI/UX & Graphic Design",
    description:
      "Develop creative skills to create compelling digital experiences using modern design principles and industry-standard tools.",
    icons: [learn36, learn37, learn38, learn39, learn40],
    duration: "6 Months",
    price: "₹35,000",
    link: "#",
  },
  {
    title: "AI Tools Course",
    description:
      "Learn leading AI tools to boost productivity, creativity, content creation, research, design, development, and digital workflows.",
    icons: [learn41, learn42, learn43, learn44, learn45],
    duration: "2 Months",
    price: "₹20,000",
    link: "#",
  },
];


const steps = [
  {
    label: "Step-01",
    title: "Learn",
    description:
      "Understand the concepts, tools, technologies, and principles behind the subject.",
  },
  {
    label: "Step-02",
    title: "Practice",
    description:
      "Apply what you've learned through exercises, challenges, and guided activities.",
  },
  {
    label: "Step-03",
    title: "Build",
    description:
      "Work on practical projects that bring multiple skills together.",
  },
  {
    label: "Step-04",
    title: "Review",
    description:
      "Understand what worked, what didn't, and how you can improve.",
  },
  {
    label: "Step-05",
    title: "Apply",
    description:
      "Take your new skills into your career, freelance work, studies, or your next project.",
  },
];

const TechnoSchool = () => {
  return (
    <>
      <Header />

      {/* ================= HERO BANNER ================= */}
      <section className="abt-main-scn relative overflow-hidden">
        <div className="container mx-auto w-full max-w-[785px] px-5 max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end gap-[74px] max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section flex w-full flex-col items-center gap-5 pt-[84px] pb-[126px] max-lg:pt-[50px] max-lg:pb-[50px] max-md:w-full max-md:gap-[10px] max-md:pt-[30px] max-md:pb-[50px]">
              <div className="tech-text_outer flex w-fit rounded-full border border-[#01BDD0] px-[31px] py-[15px] max-xl:px-6 max-xl:py-2.5 max-md:px-4 max-md:py-2 max-sm:px-[15px] max-sm:py-[5px]">
                <span className="bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text font-['Instrument_Sans'] text-[18px] font-normal leading-[120%] text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sm:leading-[14px]">
                  LEARN • BUILD • GROW
                </span>
              </div>

              <div className="visi_on-outer flex max-w-[1130px] flex-col gap-4 max-sm:gap-2.5">
                <h1 className="m-0 text-center font-['Instrument_Sans'] text-[64px] font-bold leading-[120%] text-[#111111] max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px]">
                  Learn Today. Build What’s Next.
                </h1>

                <p className="m-0 text-center font-['DM_Sans'] text-[20px] font-normal leading-[120%] text-[#111111cc] max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  Techno School helps aspiring developers, designers, marketers,
                  and technology enthusiasts build practical skills for a
                  digital-first world—with hands-on learning, real projects,
                  modern tools, and emerging technologies like AI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


       {/***** life at techno section  start from here  *******/}
      <section
        className="abt_our-success-sec relative bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px]"
        style={{ backgroundImage: `url(${lifeBanner})` }}
      >
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="relative flex gap-[60px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] flex-wrap items-center">
            <div className="tech_life-left w-[calc(50%-30px)] max-xl:w-[calc(50%-15px)]  max-lg:w-full max-md:w-full flex flex-wrap gap-[20px] max-sm:gap-[15px]">
              <img
                src={lifeImage}
                alt="life"
                className="rounded-[24px] max-md:rounded-[20px] max-sm:rounded-[10px] w-[calc(100%-353px)] object-cover max-lg:w-[calc(50%-10px)] max-lg:aspect-[1/1] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
              />
              <img
                src={lifeImage1}
                alt="life"
                className="rounded-[24px] max-md:rounded-[20px] max-sm:rounded-[10px] w-[333px] object-cover max-lg:w-[calc(50%-10px)] max-lg:aspect-[1/1] max-sm:w-[calc(50%-7.5px)] max-xs:w-full"
              />
            </div>

            <div className="tech_life-ryt w-[calc(50%-30px)] flex flex-col gap-[16px] max-xl:w-[calc(50%-15px)] max-lg:w-full max-md:w-full max-sm:gap-[10px]">
              <h2 className="max-w-[623px] glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#fff] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Don't Just Learn Technology. Learn How to Build With It.
              </h2>

              <div className="tech_text-outer flex flex-col gap-[8px]">
                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                  Technology is best learned by doing.
                </p>

                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                  At Techno School, we focus on practical knowledge that can be applied beyond the classroom. From developing websites and applications to exploring AI, automation, design, and digital marketing, our learning approach connects concepts with real-world challenges.
                </p>

                <p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                  You'll learn how technology works, understand why it matters, and most importantly—learn how to use it to create something meaningful.
                </p>

                <p className="font-['DM_Sans'] font-bold text-[18px] leading-[29px] text-[#fff] opacity-100 border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] ">
                 Learn. Practice. Build. Repeat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/***** life at techno section  end here  *******/}
      {/************* We Choose Techno section Start here *************/}
		<section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
			<div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
				<div className="abt_why-choose-wrapper flex flex-col gap-[52px] max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
					<div className="title_glb-div flex-title-desc flex flex-wrap items-center gap-[94px] max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
						<div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full"> 
							<h2 className="glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-w-[510px]">What Can You Learn & Build?</h2>
						</div>
						<div className="global_white-desc-dv w-[calc(100%-860px)] flex flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
							<p className="font-['DM_Sans'] font-normal text-[18px] leading-[29px] text-[#111111] opacity-100 pl-[14px] border-l-[3px] border-[#217EB9] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px] max-lg:border-l-2">We use AI innovation and strategic thinking to create digital solutions that help businesses grow. Each project focuses on your goals, ensuring great user experiences and measurable results.</p>
						</div>
					</div>
        <div className="flex flex-wrap gap-[40px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px]">

      {courses.map((course) => (
        <div key={course.title} className=" flex w-[calc(33.33%-26.66px)] flex-col gap-[24px] rounded-[24px] bg-[#217EB91F] p-[24px] max-xl:w-[calc(33.33%-20px)]  max-md:w-full  max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]" >

          {/* TOP BOX */}
          <div className=" flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[24px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]" >

            {/* Content */}
            <div className="flex w-full flex-col gap-[12px]">
              <h5 className=" m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[34px] text-[#111111] max-lg:text-[24px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[26px] " > {course.title} </h5>
              <p className=" m-0 font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] " > {course.description} </p>
              {/* ICONS */}
              <ul className=" mt-[8px] flex gap-[16px] flex-wrap max-lg:gap-[10px] max-sm:mt-[0]" >
                {course.icons.map((icon, index) => (
                  <li key={index}>
                    <span className=" flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#217EB929] max-lg:h-[50px] max-lg:w-[50px] overflow-hidden max-sm:h-[45px] max-sm:w-[45px] " >
                      <img src={icon} alt={`${course.title} icon ${index + 1}`} className=" h-full w-full " />
                    </span>
                  </li>
                ))}
              </ul>

            </div>

            {/* BUTTON */}
            <a  href={course.link} className=" rounded-full border border-[#01BDD0] bg-gradient-to-r from-[#3578F1] to-[#00BFD0] bg-clip-text px-[31px] py-[11px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[150%] text-transparent transition-all duration-300 ease-in-out hover:border-[#217EB9] hover:bg-[#217EB9] hover:bg-clip-border hover:text-white max-lg:px-[20px] max-lg:py-[7px] max-sm:text-[16px] " > Explore Course </a>

          </div>

          {/* BOTTOM */}
          <div className="w-full">

            <ul className=" flex flex-wrap gap-[12px] max-sm:gap-[10px] " >

              {/* Offline */}
              <li className=" w-[calc(33.33%-8px)] rounded-[50px] bg-[#217EB91F] px-[20px] py-[12px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[120%] text-[#111111] max-xl:w-auto max-md:py-[10px] max-md:px-[15px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:py-[5px]" > Offline </li>

              {/* Duration */}
              <li className=" w-[calc(33.33%-8px)] rounded-[50px] bg-[#217EB91F] px-[20px] py-[12px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[120%] text-[#111111] max-xl:w-auto  max-md:py-[10px] max-md:px-[15px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:py-[5px]" > {course.duration} </li>

              {/* Price */}
              <li className=" w-[calc(33.33%-8px)] rounded-[50px] bg-[#217EB91F] px-[20px] py-[12px] text-center font-['Instrument_Sans'] text-[18px] font-medium leading-[120%] text-[#111111] max-xl:w-auto max-md:py-[10px] max-md:px-[15px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:py-[5px]" > {course.price} </li>
            </ul>
          </div>

        </div>
      ))}

    </div>
				</div>
			</div>
		</section>
		{/************* We Choose Techno section End here *************/}

      {/* ================= SUCCESS SECTION ================= */}
      <section
        className="abt_our-success-sec relative overflow-hidden bg-cover bg-top bg-no-repeat py-[120px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={
          {
            backgroundImage: `url(${successBackground})`,
            "--center-line-bg": `url(${centerLine})`,
          } as ImageVariables
        }
      >
        <div className="container relative z-[1] mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="abt_our-success-wrapper flex flex-col gap-13 max-xl:gap-7.5 max-md:gap-5 max-sm:gap-[15px]">
            {/* Title */}
            <div className="title_glb-div flex flex-wrap items-center gap-23.5 max-xl:gap-7.5 max-lg:gap-5 max-md:gap-[15px]">
              <div className="wc_title-lt w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <h2 className="glb_sc-hd m-0 max-w-[550px] font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Why Choose Techno Deviser School?
                </h2>
              </div>

              <div className="global_white-desc-dv flex w-[calc(100%-860px)] flex-col gap-3 max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                <p className="m-0 border-l-[2px] border-[#217EB9] pl-[14px] font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  We equip students with industry-ready skills, hands-on
                  experience, and expert mentorship to help them build
                  successful careers in technology.
                </p>
              </div>
            </div>

            {/* Benefits */}
            <div className="abt_growth-dv flex flex-wrap gap-x-[78px] gap-y-[30px] rounded-[24px] border border-[rgba(33,126,185,0.24)] bg-[rgba(33,126,185,0.24)] p-10 backdrop-blur-[16px] max-xl:gap-x-[50px] max-xl:p-5 max-lg:gap-x-[30px] max-lg:rounded-[16px] max-sm:rounded-[10px]">
              {/* BOX 1 */}
              <div className=" growth_imgBox-dv relative flex w-[calc(25%-58.5px)] flex-col gap-[23px] py-[25px] text-center after:absolute after:right-[-38.5px] after:top-0 after:h-full after:w-[1px] after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-contain after:bg-center after:bg-no-repeat after:content-[''] max-xl:w-[calc(25%-37.5px)] max-xl:gap-[15px] max-xl:py-0 max-xl:after:right-[-25px] max-lg:w-[calc(25%-22.5px)] max-lg:after:right-[-15px] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none " >
                <img
                  className="mx-auto h-[64px] w-[64px] object-contain max-md:h-[50px] max-md:w-[50px]"
                  src={benefitIcon1}
                  alt="innovation-growth-icon"
                />

                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="m-0 text-center font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-white max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Internship Opportunities
                  </h6>

                  <p className="m-0 text-center font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white opacity-80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    Gain real-world experience through internship opportunities
                    available to top-performing students.
                  </p>
                </div>
              </div>

              {/* BOX 2 */}
              <div className=" growth_imgBox-dv relative flex w-[calc(25%-58.5px)] flex-col gap-[23px] py-[25px] text-center after:absolute after:right-[-38.5px] after:top-0 after:h-full after:w-[1px] after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-contain after:bg-center after:bg-no-repeat after:content-[''] max-xl:w-[calc(25%-37.5px)] max-xl:gap-[15px] max-xl:py-0 max-xl:after:right-[-25px] max-lg:w-[calc(25%-22.5px)] max-lg:after:right-[-15px] max-md:w-[calc(50%-15px)] max-md:[&:nth-child(2)]:after:hidden max-xs:w-full " >
                <img
                  className="mx-auto h-[64px] w-[64px] object-contain max-md:h-[50px] max-md:w-[50px]"
                  src={benefitIcon2}
                  alt="quality-excellence-icon"
                />

                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="m-0 text-center font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-white max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Hands-On Learning
                  </h6>

                  <p className="m-0 text-center font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white opacity-80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    Work on practical projects and apply what you learn to
                    real-world digital challenges.
                  </p>
                </div>
              </div>

              {/* BOX 3 */}
              <div className=" growth_imgBox-dv relative flex w-[calc(25%-58.5px)] flex-col gap-[23px] py-[25px] text-center after:absolute after:right-[-38.5px] after:top-0 after:h-full after:w-[1px] after:bg-[url('/tecno-new/images/center-horizontal-line.svg')] after:bg-contain after:bg-center after:bg-no-repeat after:content-[''] max-xl:w-[calc(25%-37.5px)] max-xl:gap-[15px] max-xl:py-0 max-xl:after:right-[-25px] max-lg:w-[calc(25%-22.5px)] max-lg:after:right-[-15px] max-md:w-[calc(50%-15px)] max-xs:w-full max-xs:after:content-none " >
                <img
                  className="mx-auto h-[64px] w-[64px] object-contain max-md:h-[50px] max-md:w-[50px]"
                  src={benefitIcon3}
                  alt="integrity-icon"
                />

                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="m-0 text-center font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-white max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Personalised Learning
                  </h6>

                  <p className="m-0 text-center font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white opacity-80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    Learn in small groups of up to 15 students with focused
                    guidance and individual support.
                  </p>
                </div>
              </div>

              {/* BOX 4 */}
              <div className=" growth_imgBox-dv relative flex w-[calc(25%-58.5px)] flex-col gap-[23px] py-[25px] text-center max-xl:w-[calc(25%-37.5px)] max-xl:gap-[15px] max-xl:py-0 max-lg:w-[calc(25%-22.5px)] max-md:w-[calc(50%-15px)] max-xs:w-full " >
                <img
                  className="mx-auto h-[64px] w-[64px] object-contain max-md:h-[50px] max-md:w-[50px]"
                  src={benefitIcon4}
                  alt="partnership-icon"
                />

                <div className="imgBox-title-desc flex flex-col gap-2">
                  <h6 className="m-0 text-center font-['Instrument_Sans'] text-[24px] font-semibold leading-[29px] text-white max-lg:text-[20px] max-lg:leading-[26px] max-sm:text-[18px] max-sm:leading-[24px]">
                    Experienced Instructors
                  </h6>

                  <p className="m-0 text-center font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white opacity-80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    Learn from experienced professionals with practical
                    knowledge across technology and digital solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STEPS SECTION ================= */}
      <section
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{
          backgroundImage: `url(${ellipseBs})`,
        }}
      >
        <div className="mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[80px] max-xl:gap-[40px] max-lg:gap-[30px] max-sm:gap-[20px]">
            {/* Title */}
            <div className="mx-auto w-full max-w-[656px]">
              <h2 className="m-0 text-center font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                How We Build Innovative AI Solutions
              </h2>
            </div>

            {/* Steps */}
            <div className=" relative grid grid-cols-5 gap-x-[70px] gap-y-[45px] before:absolute before:left-1/2 before:top-[22px] before:h-px before:w-screen before:-translate-x-1/2 before:bg-[url('/tecno-new/images/step_line-img.png')] before:bg-[length:100%_100%] before:bg-center before:bg-no-repeat before:content-[''] max-2xl:gap-x-[40px] max-xl:gap-x-[25px] max-lg:grid-cols-3 max-lg:before:hidden max-md:grid-cols-2 max-md:gap-[20px] max-sm:grid-cols-2 max-sm:gap-[15px] max-xs:grid-cols-1 " style={ { "--line-bg": `url(${centerLine})`, } as ImageVariables } >
              {steps.map((step) => (
                <div
                  key={step.label}
                  className="relative z-[1] flex min-w-0 flex-col items-center gap-6 max-xl:gap-5 max-md:gap-[15px]"
                >
                  {/* Step pill */}
                  <div className="relative z-[2] inline-flex">
                    <span className="whitespace-nowrap rounded-full bg-[#E6F5FF] px-7 py-[10px] text-center font-['Instrument_Sans'] text-[22px] font-medium leading-[26px] capitalize text-[#217EB9] max-xl:px-5 max-xl:text-[20px] max-xl:leading-6 max-md:text-[18px] max-md:leading-[22px] max-sm:px-5 max-sm:py-[7px] max-sm:text-[16px] max-sm:leading-5">
                      {step.label}
                    </span>
                  </div>

                  {/* Step content */}
                  <div className="flex w-full flex-col items-center gap-2 max-md:w-full">
                    <h3 className="m-0 text-center font-['Instrument_Sans'] text-[24px] font-semibold leading-[31px] text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-7 max-sm:text-[18px] max-sm:leading-[26px]">
                      {step.title}
                    </h3>

                    <p className="m-0 max-w-[280px] text-center font-['DM_Sans'] text-[18px] font-normal leading-[27px] text-[#111111] max-xl:text-[17px] max-xl:leading-[25px] max-md:w-full max-md:max-w-full max-sm:text-[16px] max-sm:leading-6">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
        {/* ================= STEPS SECTION ================= */}


      {/**** Ready section start here ****/}
      <ContactForm />
      {/**** Ready section end here ****/}

      {/**** Latest section start here ****/}
      <LatestNews />
      {/***** Latest section end here ********/}
      <Footer />
    </>
  );
};

export default TechnoSchool;
