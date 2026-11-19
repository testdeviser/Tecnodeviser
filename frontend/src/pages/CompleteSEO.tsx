import Header from "../components/Header/Header";
import { useState } from "react";
import CourseEnquiryModal from "../components/CourseEnquiryModal";
import Footer from "../components/Footer/Footer";
import type { SchoolCourse } from "../data/schoolCourses.data";
import { courseCurricula, getCourseBenefits, getCourseModules } from "../data/schoolCourses.data";
import ContactForm from "../components/ContactForm/ContactForm";
import trainerImage from "/images/sch-1.png";
import LatestNews from "../components/LatestNews/LatestNews.tsx";
import tick from "../assets/images/tick.svg";
import {
  CreditCard,
  Clock,
  Calendar,
  Clock3,
  GraduationCap,
  MapPin,
  Search,
  LineChart,
  Target,
  CheckCheck,
  BookCheck,
  FileText,
} from "lucide-react";

import {
  COURSE_DETAILS as SEO_DETAILS,
  COURSE_FACTS as SEO_FACTS,
  WHAT_YOU_GET as SEO_BENEFITS,
  PREREQUISITES as SEO_PREREQUISITES,
  SYLLABUS_MODULES as SEO_MODULES,
  WHY_CHOOSE_ITEMS,
} from "../data/courseData";


const benefitIcons = [Search, LineChart, MapPin, Target, CheckCheck];

const CompleteSEO = ({ course }: { course?: SchoolCourse }) => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const curriculum = course ? courseCurricula[course.slug] : undefined;
  const trainerImageSrc = curriculum?.images?.[0] ?? trainerImage;
  
  const COURSE_DETAILS = course && curriculum ? {
    ...SEO_DETAILS,
    name: curriculum.name ?? `${course.title} Course`,
    tagline: curriculum.tagline,
    descriptions: curriculum.descriptions ?? [
      course.description,
      `Explore ${curriculum.modules.map((module) => module.title.toLowerCase()).join(", ")} through guided exercises and practical projects.`,
      `Develop your ${course.title.toLowerCase()} skills through hands-on practice, feedback, and a project you can use to demonstrate what you have learned.`,
    ],
    fee: curriculum.fee ?? course.price,
    duration: curriculum.duration ?? course.duration,
    hours: curriculum.hours ?? SEO_DETAILS.hours,
    frequency: curriculum.frequency ?? SEO_DETAILS.frequency,
    level: curriculum.level ?? SEO_DETAILS.level,
  } : { ...SEO_DETAILS, name: "Complete SEO Course" };
  const courseFactValues: Record<string, string> = {
    fee: COURSE_DETAILS.fee,
    duration: COURSE_DETAILS.duration,
    frequency: COURSE_DETAILS.frequency,
    hours: curriculum?.hours ?? "10:00 - 14:00",
    level: curriculum?.level ?? "Beginner",
  };
  const COURSE_FACTS = SEO_FACTS.map((fact) => ({
    ...fact,
    value: courseFactValues[fact.id] ?? fact.value,
    subtext: fact.id === "hours" && curriculum?.hours ? "Flexible lesson hours" : course && fact.id === "level" ? "Start with the fundamentals" : fact.subtext,
  }));
  const WHAT_YOU_GET = curriculum ? getCourseBenefits(curriculum) : SEO_BENEFITS;
  const SYLLABUS_MODULES = curriculum ? getCourseModules(curriculum) : SEO_MODULES;
  const PREREQUISITES = curriculum?.prerequisites ?? (course ? [
    { id: 1, title: "Basic computer skills", description: "Comfort using a computer, a browser, and common digital tools." },
    { id: 2, title: "An interest in the subject", description: `Curiosity about ${course.title.toLowerCase()} and a willingness to learn new concepts.` },
    { id: 3, title: "Time to practise", description: "A commitment to complete exercises, explore the tools, and work on practical projects." },
  ] : SEO_PREREQUISITES);

  const openCourseEnquiry = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setEnquiryOpen(true);
  };

  return (
    <>
      <Header />

      <div className="min-h-screen text-[#111111] flex flex-col">
        <main className="flex-1">

          <section
            id="hero"
            className="abt-main-scn relative overflow-hidden pb-16 max-md:pb-10"
          >
            <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="flex flex-col items-center gap-[10px] max-lg:pb-8 max-md:gap-4 max-md:pb-6 text-center pt-[84px] pb-[126px]  max-xl:pt-[50px] max-xl:pb-[50px] max-md:pt-[30px] max-md:pb-[50px]">
                <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
                  <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
                    AUDIENCE • LEARN • GROW{" "}
                  </span>
                </div>
                <div className="max-w-[1240px]">
                  <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">
                    {COURSE_DETAILS.name}
                  </h1>

                  <p className="font-instrument font-semibold text-[24px] leading-[120%] text-center text-[#217EB9] mt-[10px] max-lg:text-[18px] max-md:leading:[26px] max-lg:text-[16px] max-md:leading:[24px]">
                    {COURSE_DETAILS.tagline}
                  </p>
                </div>
              </div>

              <div className=" grid grid-cols-12 gap-10 max-xl:gap-8 max-lg:gap-10 max-xs:flex max-xs:flex-col max-sm:gap-[15px]">

                <div className="col-span-7 flex flex-col gap-5 max-lg:col-span-12 h-full">
                  <div className="rounded-[24px] border border-[#217EB9]/15 bg-white p-8 max-xl:p-6 max-sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.03)] h-full max-lg:p-[20px] max-xl:rounded-[20px] max-sm:rounded-[10px] max-sm:p-[15px]">

                    <div className="space-y-4 font-['DM_Sans'] text-[18px] font-normal leading-[170%] text-[#2c313a] max-md:text-[16px] max-md:leading-[160%] gap-[10px] flex flex-col">
                      {COURSE_DETAILS.descriptions.map((description, index) => (
                        <p
                          key={index}
                          className={index === 0
                            ? "m-0 pl-[14px] border-l-[3px] border-[#217EB9] text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]"
                            : "m-0 text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]"}
                        >
                          {description.split(/(info@technodeviser\.com)/gi).map((text, partIndex) => (
                            text.toLowerCase() === "info@technodeviser.com" ? (
                              <a
                                key={partIndex}
                                href="mailto:info@technodeviser.com"
                                className="underline underline-offset-4 hover:text-[#217EB9]"
                              >
                                {text}
                              </a>
                            ) : text
                          ))}
                        </p>
                      ))}
                    </div>

                  </div>
                </div>

                <div className="col-span-5 max-lg:col-span-12">
                  <div className="relative rounded-[28px] bg-gradient-to-b from-[#217EB9]/10 via-[#217EB9]/5 to-white p-4 max-sm:p-3 border border-[#217EB9]/20 shadow-[0_20px_50px_rgba(33,126,185,0.08)] max-xl:rounded-[20px] max-sm:rounded-[10px]">
                    <div className="relative overflow-hidden rounded-[20px] bg-[#111625] text-white max-sm:rounded-[10px]">
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
                        style={{
                          backgroundImage: `url('/images/Services-bg.png')`,
                        }}
                      />

                      <div className="relative z-10 flex flex-col items-center pt-8 px-6 pb-6 text-center max-lg:p-[20px] max-sm:p-[15px]">
                        <div className="relative mb-6">
                          <div className="relative h-[280px] w-[260px] max-sm:h-[220px] max-sm:w-[200px] overflow-hidden rounded-[20px] border-2 border-[#01BDD0]/40 shadow-xl bg-[#1a233a]">
                             <img
                              src={trainerImageSrc}
                              alt={`${COURSE_DETAILS.name} instructor`}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>

                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg">
                            Industry Practitioner
                          </div>
                        </div>

                        <h3 className="font-['Instrument_Sans'] text-2xl font-bold text-white m-0">
                          {curriculum?.instructor ?? (course ? `${course.title} Instructor` : "Senior SEO Specialist")}
                        </h3>

                        <p className="mt-1 font-['DM_Sans'] text-sm text-[#00C3D3] font-medium m-0">
                          Techno School Lead Instructor
                        </p>

                        <div className="mt-6 grid grid-cols-2 gap-3 w-full border-t border-white/10 pt-4 text-left max-sm:mt-[15px]">
                          <div className="rounded-xl bg-white/5 p-3 backdrop-blur-sm border border-white/10">
                            <span className="text-[12px] text-gray-300 block">
                              Course Fee
                            </span>

                            <strong className="text-xl font-bold text-[#00C3D3]">
                              {COURSE_DETAILS.fee}
                            </strong>
                          </div>

                          <div className="rounded-xl bg-white/5 p-3 backdrop-blur-sm border border-white/10">
                            <span className="text-[12px] text-gray-300 block">
                              Duration
                            </span>

                            <strong className="text-xl font-bold text-white">
                              {COURSE_DETAILS.duration}
                            </strong>
                          </div>
                        </div>

                        <a
                          href="#register"
                          onClick={openCourseEnquiry}
                          aria-haspopup="dialog"
                          className=" px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 max-xl:px-[15px] max-lg:py-[8px] max-md:text-[16px] max-md:leading-[24px] max-md:py-[9.5px] max-sm:py-[8px] w-full mt-[15px]"
                        >
                          Reserve Your Seat Today
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden bg-[#0d1527] py-16 text-white max-lg:py-12">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
              style={{
                backgroundImage: `url('/images/our_success-bg.jpg')`,
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1527] via-[#0d1527]/90 to-[#0d1527]" />

            <div className="container relative z-10 mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8 max-md:mb-6 max-md:pb-6">
                <div>
                  <h2 className=" font-instrument text-[52px] leading-[62px] font-bold capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] ">
                    Key Course Information
                  </h2>
                </div>

              </div>

              <div className="grid grid-cols-5 gap-6 max-xl:gap-[20px] max-xl:grid-cols-3 max-md:grid-cols-2 max-xs:grid-cols-1 max-sm:gap-[15px]">
                {COURSE_FACTS.map((fact) => (
                  <div
                    key={fact.id}
                    className="relative flex flex-col justify-between rounded-2xl border border-[rgba(33,126,185,0.3)] bg-[rgba(33,126,185,0.15)] p-6 backdrop-blur-md transition-all duration-300 hover:border-[#00C3D3]/50 hover:bg-[rgba(33,126,185,0.25)] hover:translate-y-[-2px] shadow-[0_10px_30px_rgba(0,0,0,0.2)] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {fact.label}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                        {fact.iconName === "CreditCard" && (
                          <CreditCard className="h-7 w-7 text-[#00C3D3]" />
                        )}

                        {fact.iconName === "Clock" && (
                          <Clock className="h-7 w-7 text-[#00C3D3]" />
                        )}

                        {fact.iconName === "Calendar" && (
                          <Calendar className="h-7 w-7 text-[#00C3D3]" />
                        )}

                        {fact.iconName === "Clock3" && (
                          <Clock3 className="h-7 w-7 text-[#00C3D3]" />
                        )}

                        {fact.iconName === "GraduationCap" && (
                          <GraduationCap className="h-7 w-7 text-[#00C3D3]" />
                        )}
                      </div>
                    </div>

                    <div className="mt-5 max-xl:mt-[15px] max-sm:mt-[10px]">
                      <div className="font-['Instrument_Sans'] text-2xl font-bold text-white tracking-tight max-sm:text-[18px] max-sm:leading-[26px]">
                        {fact.value}
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
            <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="flex flex-col gap-[52px] max-xl:gap-8 max-md:gap-6">
                <div className="flex flex-wrap items-center gap-[94px] max-xl:gap-[30px] max-lg:gap-5 max-md:gap-4">
                  <div className="w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">

                    <h2 className="m-0 font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[28px] max-sm:leading-[36px]">
                      {curriculum?.benefitsTitle ?? "What Will You Get?"}
                    </h2>
                  </div>

                  <div className="w-[calc(100%-860px)] max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                    <p className="m-0 border-l-[3px] border-[#217EB9] pl-[14px] font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      Our curriculum gives you both deep theoretical grounding
                      and end-to-end practical mastery to execute campaigns that
                      rank, drive organic traffic, and convert visitors.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-8 max-xl:gap-6 max-[992px]:flex max-[992px]:overflow-x-auto max-[992px]:gap-[20px] max-[992px]:pb-3 max-[992px]:scrollbar-hide max-md:w-[calc(100%+20px)] max-md:pr-[20px] max-sm:w-[calc(100%+15px)] max-sm:pr-[15px]">
                  {WHAT_YOU_GET.map((benefit, index) => {
                    const BenefitIcon = benefitIcons[index % benefitIcons.length];
                    return (
                    <div
                      key={benefit.id}
                      className={`flex flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] transition-all duration-300 hover:shadow-lg max-[992px]:min-w-[320px] max-lg:p-[20px] max-sm:p-[16px] max-sm:rounded-[10px] ${index === 4 ? "lg:col-span-2" : ""
                        }`}
                    >
                      <div className="flex h-full flex-col items-start justify-between gap-[24px] rounded-[16px] bg-white p-[26px] shadow-sm max-lg:p-[20px] max-sm:p-[16px] max-sm:rounded-[10px]">
                        <div className="flex w-full flex-col gap-4">
                          <div className="flex items-center justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#217EB9]/20 bg-[#eef6fb] max-sm:rounded-[5px]">
                              <BenefitIcon className="h-6 w-6 text-[#217EB9]" />
                            </div>
                          </div>

                          <div>
                            <h4 className="font-['Instrument_Sans'] text-[26px] font-semibold leading-[32px] text-[#111] max-xl:text-[24px] max-xl:leading-[32px] max-lg:text-[22px] max-lg:leading-[28px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                              {benefit.title}
                            </h4>

                            <p className="mt-3 text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                              {benefit.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section
            className="abt_our-success-sec relative overflow-hidden bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.85)] before:content-[''] before:backdrop-blur-[12px]"
            style={{
              backgroundImage: `url('/images/our_success-bg.jpg')`,
            }}
          >
            <div className="container relative z-10 mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="grid grid-cols-12 items-center gap-12 max-xl:gap-8 max-lg:grid-cols-1 max-sm:gap-[20px]">
                <div className="col-span-5 flex flex-col gap-6 text-white max-lg:col-span-12 max-lg:gap-[15px]">

                  <h2 className="glb_sc-hd m-0 font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[28px]">
                    {curriculum?.prerequisitesTitle ?? "This Course Is For You If You Have:"}
                  </h2>

                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white/90 border-l-[3px] border-[#00C3D3] pl-4 max-md:text-[16px] max-md:leading-[26px]">
                    {curriculum?.audience ?? (course ? `Whether you are a student, a professional exploring new skills, or an entrepreneur, this course helps you put ${course.title.toLowerCase()} into practice.` : "Whether you are an aspiring digital marketer, a freelance content creator, an entrepreneur launching an e-commerce brand, or a developer wanting to rank sites, this structured roadmap takes you from initial curiosity to professional mastery.")}
                  </p>

                  <div className="flex">
                    <a
                      href="#register"
                      onClick={openCourseEnquiry}
                      aria-haspopup="dialog"
                      className="rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] px-8 py-3 text-center font-instrument text-[20px] font-medium leading-[30px] text-white transition-all duration-300 hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:py-[10.5px] max-lg:py-[8.5px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:px-5 max-sm:py-2 max-sm:text-[16px] max-sm:leading-[24px]"
                    >
                      <span>Apply Now</span>
                    </a>
                  </div>
                </div>

                <div className="col-span-7 flex flex-col gap-5 max-lg:col-span-12 max-sm:gap-[15px]">
                  {PREREQUISITES.map((prereq) => (
                    <div
                      key={prereq.id}
                      className="group relative flex items-start gap-6 rounded-[20px] border border-[rgba(0,128,190,0.3)] bg-[rgba(0,128,190,0.22)] p-7 backdrop-blur-[18px] transition-all duration-300 hover:border-[#00C3D3]/70 hover:bg-[rgba(0,128,190,0.32)] max-lg:p-[20px]  max-sm:gap-4 max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px]"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#047AF9] to-[#00C3D3] text-white shadow-md max-sm:h-12 max-sm:w-12 max-sm:rounded-[5px] max-sm:h-[35px] max-sm:w-[35px]">
                        <BookCheck className="h-7 w-7 max-sm:h-6 max-sm:w-6" />
                      </div>

                      <div className="flex flex-col gap-2">

                        <h3 className="m-0 font-['Instrument_Sans'] text-[24px] font-bold text-white max-md:text-[20px] max-sm:text-[18px] max-sm:leading-[26px]">
                          {prereq.title}
                        </h3>

                        <p className="m-0 font-['DM_Sans'] text-[16px] leading-[26px] text-white/80 max-sm:text-[14px]">
                          {prereq.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            id="syllabus"
            className="relative bg-[#fafbfc] py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
          >
            <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="flex flex-col gap-10 max-md:gap-6 max-lg:gap-[20px]">
                <div className="flex flex-wrap items-end justify-between gap-6 border-b border-gray-200 pb-8 max-md:pb-6 max-lg:pb-[20px]">
                  <div>
                    <h2 className="m-0 font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[28px] max-sm:leading-[36px]">
                      Course Syllabus
                    </h2>

                    <p className="mt-2 max-w-[650px] text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      A carefully sequenced, 8-module practical syllabus taking
                      you from search fundamentals to advanced technical audits
                      and executive reporting.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 items-start gap-6 max-lg:grid-cols-1 max-xl:gap-[20px] max-sm:gap-[15px]">
                  {SYLLABUS_MODULES.map((mod) => (
                    <div
                      key={mod.id}
                      className="flex flex-col h-full rounded-[20px] border border-gray-200/80 bg-white transition-all duration-300 hover:border-[#217EB9]/30 hover:bg-white max-sm:rounded-[10px]"
                    >

                      <div className="flex items-center justify-between p-6 max-sm:p-4 max-lg:p-[20px]">
                        <div className="flex items-center gap-4 max-sm:gap-[10px]">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F5FF] font-['Instrument_Sans'] text-sm font-bold text-[#217EB9] max-sm:rounded-[5px]">
                            0{mod.id}
                          </span>

                          <div>
                            <div className="flex items-center gap-2">

                              {mod.duration && (
                                <>

                                </>
                              )}
                            </div>

                            <h3 className="m-0 font-['Instrument_Sans'] text-[22px] font-bold text-[#111111] max-md:text-[18px] max-md:leading-[26px]">
                              {mod.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 border-t border-gray-100 p-6 pt-4 max-lg:p-[20px] max-sm:p-4 max-sm:pt-3">
                        <div>
                          <span className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-gray-400">
                            Topics Covered:
                          </span>

                          <ul className="m-0 grid list-none grid-cols-1 gap-2.5 p-0">
                            {mod.topics.map((topic, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]"
                              >
                                <img
                                  src={tick}
                                  alt=""
                                  className="mt-1 h-5 w-5 shrink-0"
                                />

                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {mod.testAssignment && (
                          <div className="mt-2 hidden items-start gap-3 rounded-xl border border-[#217EB9]/20 bg-[#E6F5FF]/60 p-3.5">
                            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#217EB9]" />

                            <div>
                              <span className="block text-xs font-bold uppercase tracking-wider text-[#217EB9]">
                                Hands-On Practical Assignment:
                              </span>

                              <p className="m-0 mt-0.5 text-sm font-medium text-[#111111]">
                                {mod.testAssignment}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
            <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="flex flex-col gap-[52px] max-xl:gap-8 max-md:gap-6">
                <div className="flex flex-wrap items-center gap-[94px] max-xl:gap-[30px] max-lg:gap-5 max-md:gap-4">
                  <div className="w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                    <h2 className="glb_sc-hd m-0 font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[28px] max-sm:leading-[36px]">
                      Why Choose Techno School?
                    </h2>
                  </div>

                  <div className="w-[calc(100%-860px)] max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                    <p className="m-0 border-l-[3px] border-[#217EB9] pl-[14px] font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      We equip our students with industry-ready skills, genuine
                      project audits, and personalized mentorship to build
                      careers in technology and digital services.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-8 max-xl:gap-6 max-[992px]:flex max-[992px]:overflow-x-auto max-[992px]:gap-[20px] max-[992px]:pb-3 max-[992px]:scrollbar-hide max-md:w-[calc(100%+20px)] max-md:pr-[20px] max-sm:w-[calc(100%+15px)] max-sm:pr-[15px]">
                  {WHY_CHOOSE_ITEMS.map((item, index) => (
                    <div
                      key={item.id}
                      className="flex min-w-0 flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] transition-all duration-300 hover:shadow-lg max-[992px]:min-w-[320px] max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px]"
                    >
                      <div className="flex h-full flex-col items-start justify-between gap-[24px] rounded-[16px] bg-white p-[26px] shadow-sm max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px]">
                        <div className="flex w-full flex-col gap-4">
                          <div className="flex items-center justify-between">
                            <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#217EB929] bg-[#eef6fb] p-3 max-lg:h-[52px] max-lg:w-[52px] max-sm:p-[10px]">
                              <img
                                src={item.iconSrc}
                                alt={item.title}
                                className="h-full w-full rounded-[100px] object-contain"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            </div>

                            <span className="font-['Instrument_Sans'] text-xl font-bold text-[#217EB9]/30">
                              0{index + 1}
                            </span>
                          </div>

                          <div>
                            <h4 className="m-0 font-['Instrument_Sans'] text-[24px] font-bold leading-[32px] text-[#111111] max-lg:text-[20px] max-lg:leading-[26px]">
                              {item.title}
                            </h4>

                            <p className="mt-3 font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div id="register">
            <ContactForm />
          </div>
          <LatestNews />
        </main>
      </div>

      <Footer />
      {enquiryOpen && <CourseEnquiryModal courseName={COURSE_DETAILS.name} onClose={() => setEnquiryOpen(false)} />}
    </>
  );
};

export default CompleteSEO;
