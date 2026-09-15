import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import React, { useState } from "react";
import LatestNews from "../components/LatestNews/LatestNews.tsx";

import {
  ChevronDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Award,
  Users,
  TrendingUp,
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
  Sparkles,
  BookCheck,
  CheckCircle,
  FileText,
  Layers,
  ShieldCheck,
  Briefcase,
  HelpCircle,
  Mail,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";

import {
  COURSE_DETAILS,
  COURSE_FACTS,
  WHAT_YOU_GET,
  PREREQUISITES,
  SYLLABUS_MODULES,
  LECTURER_INFO,
  WHY_CHOOSE_ITEMS,
  FAQ_ITEMS,
  INTEREST_OPTIONS,
} from "../data/courseData";

import type { RegistrationFormData } from "../data/types";

const CompleteSEO: React.FC = () => {
  // Syllabus Accordion State
  const [expandedModules, setExpandedModules] = useState<number[]>([1, 2]);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Registration Form State
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: "",
    email: "",
    phone: "",
    interests: ["Complete SEO Course"],
    otherInterest: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof RegistrationFormData, string>>
  >({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Keep all your helper functions here

  // Smooth scroll helpers
  const scrollToRegister = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const el = document.getElementById("register");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSyllabus = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const el = document.getElementById("syllabus");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Syllabus toggles
  const toggleModule = (id: number) => {
    setExpandedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
    );
  };

  const handleExpandAllModules = () => {
    setExpandedModules(SYLLABUS_MODULES.map((m) => m.id));
  };

  const handleCollapseAllModules = () => {
    setExpandedModules([]);
  };

  // FAQ toggle
  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  // Registration Interest Toggle
  const toggleInterest = (interest: string) => {
    setFormData((prev) => {
      const exists = prev.interests.includes(interest);
      const updated = exists
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests: updated };
    });
    if (formErrors.interests) {
      setFormErrors((prev) => ({ ...prev, interests: undefined }));
    }
  };

  // Registration Form Validation & Submit
  const validateForm = () => {
    const errs: Partial<Record<keyof RegistrationFormData, string>> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      errs.fullName = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(formData.phone.trim())) {
      errs.phone = "Please enter a valid phone number";
    }

    if (formData.interests.length === 0) {
      errs.interests = "Please select at least one interest";
    }

    return errs;
  };

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  // Do not declare CompleteSEO again here
  return (
    <>
      <Header />

      {/* Rest of your JSX */}

      <div className="min-h-screen  text-[#111111] flex flex-col  selection:text-white">
        {/* Main Page Content */}
        <main className="flex-1">
          {/* ========================================================================= */}
          {/* 2. HERO SECTION                                                           */}
          {/* ========================================================================= */}
          <section
            id="hero"
            className="abt-main-scn relative overflow-hidden pt-4 pb-16 max-md:pb-10"
          >
            {/* Subtle Background Glows matching tecno-new */}
            {/* <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[450px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#01BDD0]/10 via-[#047AF9]/10 to-transparent blur-[80px]"
            /> */}

            <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              {/* Top Centered Header Content */}
              <div className="flex flex-col items-center gap-6 pt-6 pb-12 max-lg:pb-8 max-md:gap-4 max-md:pb-6 text-center">
                {/* Badge Pill */}
                <div className="tech-text_outer flex w-fit items-center gap-2 rounded-full border border-[#01BDD0] px-[31px] py-[13px] max-xl:px-6 max-xl:py-2.5 max-md:px-4 max-md:py-2 max-sm:px-[15px] max-sm:py-[5px] bg-white/70 backdrop-blur-sm shadow-sm">
                  <span className="bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text font-['Instrument_Sans'] text-[18px] font-semibold uppercase tracking-wider text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[13px] max-sm:text-[11px]">
                    {COURSE_DETAILS.badgeText}
                  </span>
                </div>

                {/* Main Display Heading */}
                <div className="max-w-[1240px]">
                  <h1 className="m-0 font-['Instrument_Sans'] text-[68px] font-bold leading-[115%] text-[#111111] max-xl:text-[54px] max-xl:leading-[62px] max-lg:text-[44px] max-lg:leading-[52px] max-md:text-[36px] max-md:leading-[42px] max-sm:text-[32px] max-sm:leading-[38px]">
                    Complete SEO Course
                  </h1>
                  <p className="mt-4 font-['DM_Sans'] text-[22px] font-normal leading-[140%] text-[#217EB9] max-lg:text-[19px] max-sm:text-[16px] max-w-[860px] mx-auto">
                    {COURSE_DETAILS.tagline}
                  </p>
                </div>

                {/* Action CTAs */}
                {/* <div className="mt-2 flex flex-wrap items-center justify-center gap-4 max-sm:w-full">
                      <a
                        href="#register"
                        onClick={scrollToRegister}
                        className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-9 py-3.5 font-['Instrument_Sans'] text-[18px] font-semibold text-white shadow-md transition-all duration-300 hover:shadow-[0_10px_25px_rgba(4,122,249,0.3)] hover:scale-[1.02] active:scale-[0.98] max-sm:w-full max-sm:py-3 max-sm:text-[16px]"
                      >
                        <span>Join Now</span>
                        <ArrowRight className="h-5 w-5" />
                      </a>

                      <a
                        href="#syllabus"
                        onClick={scrollToSyllabus}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#01BDD0] bg-white/80 px-8 py-3.5 font-['Instrument_Sans'] text-[18px] font-medium text-[#217EB9] transition-all duration-300 hover:border-[#217EB9] hover:bg-[#217EB9] hover:text-white max-sm:w-full max-sm:py-3 max-sm:text-[16px]"
                      >
                        <BookOpen className="h-5 w-5" />
                        <span>Explore 8 Modules</span>
                      </a>
                    </div> */}
              </div>

              {/* Detailed Hero Story Split Grid */}
              <div className="mt-4 grid grid-cols-12 items-center gap-10 max-xl:gap-8 max-lg:gap-10">
                {/* Left Column: Full Original Content Texts */}
                <div className="col-span-7 flex flex-col gap-5 max-lg:col-span-12">
                  <div className="rounded-[24px] border border-[#217EB9]/15 bg-white p-8 max-xl:p-6 max-sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E6F5FF] px-4 py-1.5 text-sm font-semibold text-[#217EB9]">
                      <TrendingUp className="h-4 w-4" />
                      <span>Search Engine Optimization Mastery</span>
                    </div>

                    {/* 3 verbatim paragraphs from original course data */}
                    <div className="space-y-4 font-['DM_Sans'] text-[18px] font-normal leading-[170%] text-[#2c313a] max-md:text-[16px] max-md:leading-[160%]">
                      <p className="m-0 pl-[14px] border-l-[3px] border-[#217EB9]">
                        {COURSE_DETAILS.descriptions[0]}
                      </p>
                      <p className="m-0 text-[#444a54]">
                        {COURSE_DETAILS.descriptions[1]}
                      </p>
                      <p className="m-0 text-[#444a54]">
                        {COURSE_DETAILS.descriptions[2]}
                      </p>
                    </div>

                    {/* Quick Pillars Row */}
                    <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-3 gap-4 max-sm:grid-cols-1">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#217EB9]/10 text-[#217EB9]">
                          <CheckCircle2 className="h-5 w-5" />
                        </div>
                        <div>
                          <h5 className="font-['Instrument_Sans'] text-[15px] font-bold text-gray-900 m-0">
                            Practical Labs
                          </h5>
                          <p className="text-xs text-gray-500 m-0">
                            Live Website Audits
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#217EB9]/10 text-[#217EB9]">
                          <Users className="h-5 w-5" />
                        </div>
                        <div>
                          <h5 className="font-['Instrument_Sans'] text-[15px] font-bold text-gray-900 m-0">
                            Max 15 Students
                          </h5>
                          <p className="text-xs text-gray-500 m-0">
                            Focused Mentorship
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#217EB9]/10 text-[#217EB9]">
                          <Award className="h-5 w-5" />
                        </div>
                        <div>
                          <h5 className="font-['Instrument_Sans'] text-[15px] font-bold text-gray-900 m-0">
                            Certified Skills
                          </h5>
                          <p className="text-xs text-gray-500 m-0">
                            Internship Options
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Visual Trainer Banner Card */}
                <div className="col-span-5 max-lg:col-span-12">
                  <div className="relative rounded-[28px] bg-gradient-to-b from-[#217EB9]/10 via-[#217EB9]/5 to-white p-4 max-sm:p-3 border border-[#217EB9]/20 shadow-[0_20px_50px_rgba(33,126,185,0.08)]">
                    <div className="relative overflow-hidden rounded-[20px] bg-[#111625] text-white">
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
                        style={{
                          backgroundImage: `url('/tecno-new/images/Services-bg.png')`,
                        }}
                      />

                      <div className="relative z-10 flex flex-col items-center pt-8 px-6 pb-6 text-center">
                        <div className="relative mb-6">
                          <div className="relative h-[280px] w-[260px] max-sm:h-[220px] max-sm:w-[200px] overflow-hidden rounded-[20px] border-2 border-[#01BDD0]/40 shadow-xl bg-[#1a233a]">
                            <img
                              src="public/images/Trainer.png"
                              alt="SEO Course Lead Trainer"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg">
                            Industry Practitioner
                          </div>
                        </div>

                        <h3 className="font-['Instrument_Sans'] text-2xl font-bold text-white m-0">
                          Senior SEO Specialist
                        </h3>
                        <p className="mt-1 font-['DM_Sans'] text-sm text-[#00C3D3] font-medium m-0">
                          Techno School Lead Instructor
                        </p>

                        <div className="mt-6 grid grid-cols-2 gap-3 w-full border-t border-white/10 pt-4 text-left">
                          <div className="rounded-xl bg-white/5 p-3 backdrop-blur-sm border border-white/10">
                            <span className="text-[12px] text-gray-300 block">
                              Course Fee
                            </span>
                            <strong className="text-xl font-bold text-[#00C3D3]">
                              ₹20,000
                            </strong>
                          </div>
                          <div className="rounded-xl bg-white/5 p-3 backdrop-blur-sm border border-white/10">
                            <span className="text-[12px] text-gray-300 block">
                              Duration
                            </span>
                            <strong className="text-xl font-bold text-white">
                              3 Months
                            </strong>
                          </div>
                        </div>

                        <a
                          href="#register"
                          onClick={scrollToRegister}
                          className="mt-5 w-full rounded-full bg-[#217EB9] py-3 text-center font-['Instrument_Sans'] text-base font-semibold text-white transition-all hover:bg-[#1a6697]"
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

          {/* ========================================================================= */}
          {/* 3. KEY COURSE FACTS BAR                                                   */}
          {/* ========================================================================= */}
          <section className="relative overflow-hidden bg-[#0d1527] py-16 text-white max-lg:py-12">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
              style={{
                backgroundImage: `url('/tecno-new/images/our_success-bg.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1527] via-[#0d1527]/90 to-[#0d1527]" />

            <div className="container relative z-10 mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8 max-md:mb-6 max-md:pb-6">
                <div>
                  <span className="font-['DM_Sans'] text-sm font-semibold uppercase tracking-widest text-[#00C3D3]">
                    Program Overview
                  </span>
                  <h2 className="mt-2 font-['Instrument_Sans'] text-3xl font-bold text-white max-md:text-2xl m-0">
                    Key Course Information
                  </h2>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-300 font-['DM_Sans'] bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                  <MapPin className="h-4 w-4 text-[#00C3D3]" />
                  <span>{COURSE_DETAILS.location}</span>
                </div>
              </div>

              {/* 5-Column Facts Grid */}
              <div className="grid grid-cols-5 gap-6 max-xl:grid-cols-3 max-md:grid-cols-2 max-xs:grid-cols-1">
                {COURSE_FACTS.map((fact) => (
                  <div
                    key={fact.id}
                    className="relative flex flex-col justify-between rounded-2xl border border-[rgba(33,126,185,0.3)] bg-[rgba(33,126,185,0.15)] p-6 backdrop-blur-md transition-all duration-300 hover:border-[#00C3D3]/50 hover:bg-[rgba(33,126,185,0.25)] hover:translate-y-[-2px] shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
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

                    <div className="mt-5">
                      <div className="font-['Instrument_Sans'] text-2xl font-bold text-white tracking-tight">
                        {fact.value}
                      </div>
                      {fact.subtext && (
                        <p className="mt-1 text-xs font-normal text-gray-300 leading-relaxed m-0">
                          {fact.subtext}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 4. WHAT WILL YOU GET? (5 OUTCOMES)                                        */}
          {/* ========================================================================= */}
          <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
            <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="flex flex-col gap-[52px] max-xl:gap-8 max-md:gap-6">
                {/* Section Title Header */}
                <div className="flex flex-wrap items-center gap-[94px] max-xl:gap-8 max-lg:gap-5 max-md:gap-4">
                  <div className="w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                    <div className="mb-3 inline-block rounded-full bg-[#E6F5FF] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#217EB9]">
                      Course Outcomes
                    </div>
                    <h2 className="m-0 font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[28px] max-sm:leading-[36px]">
                      What Will You Get?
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

                {/* 5 Cards Grid */}
                <div className="grid grid-cols-3 gap-8 max-xl:gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
                  {WHAT_YOU_GET.map((benefit, index) => (
                    <div
                      key={benefit.id}
                      className={`flex flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] transition-all duration-300 hover:shadow-lg max-lg:p-[20px] max-sm:p-[16px] max-sm:rounded-[14px] ${
                        index === 4 ? "lg:col-span-2" : ""
                      }`}
                    >
                      <div className="flex h-full flex-col justify-between items-start gap-[24px] rounded-[16px] bg-white p-[26px] max-lg:p-[20px] max-sm:p-[16px] max-sm:rounded-[12px] shadow-sm">
                        <div className="flex w-full flex-col gap-4">
                          <div className="flex items-center justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef6fb] border border-[#217EB9]/20">
                              {benefit.id === "basics" && (
                                <Search className="h-6 w-6 text-[#217EB9]" />
                              )}
                              {benefit.id === "monitoring" && (
                                <LineChart className="h-6 w-6 text-[#217EB9]" />
                              )}
                              {benefit.id === "local-seo" && (
                                <MapPin className="h-6 w-6 text-[#217EB9]" />
                              )}
                              {benefit.id === "case-studies" && (
                                <Target className="h-6 w-6 text-[#217EB9]" />
                              )}
                              {benefit.id === "summary" && (
                                <CheckCheck className="h-6 w-6 text-[#217EB9]" />
                              )}
                            </div>
                            <span className="rounded-full bg-[#E6F5FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#217EB9]">
                              {benefit.tag}
                            </span>
                          </div>

                          <div>
                            <h4 className="m-0 font-['Instrument_Sans'] text-[26px] font-bold leading-[34px] text-[#111111] max-lg:text-[22px] max-lg:leading-[28px] max-sm:text-[20px]">
                              {benefit.title}
                            </h4>
                            <p className="mt-3 font-['DM_Sans'] text-[17px] font-normal leading-[28px] text-[#484f59] max-md:leading-[25px] max-sm:text-[15px] m-0">
                              {benefit.description}
                            </p>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-gray-100 w-full flex items-center justify-between text-xs font-medium text-gray-500">
                          <span>Outcome 0{index + 1}</span>
                          <span className="text-[#217EB9]">
                            Techno School Certified
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 5. AUDIENCE / PREREQUISITES SECTION                                      */}
          {/* ========================================================================= */}
          <section
            className="abt_our-success-sec relative overflow-hidden bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.85)] before:content-[''] before:backdrop-blur-[12px]"
            style={{
              backgroundImage: `url('/tecno-new/images/our_success-bg.jpg')`,
            }}
          >
            <div className="container relative z-10 mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="grid grid-cols-12 items-center gap-12 max-xl:gap-8 max-lg:grid-cols-1">
                {/* Left Column: Heading and Motivation */}
                <div className="col-span-5 flex flex-col gap-6 text-white max-lg:col-span-12">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#01BDD0]/60 bg-[#01BDD0]/10 px-4 py-1.5 backdrop-blur-md">
                    <Sparkles className="h-4 w-4 text-[#00C3D3]" />
                    <span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-wider text-[#00C3D3]">
                      Ideal Candidate Profile
                    </span>
                  </div>

                  <h2 className="glb_sc-hd m-0 font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[28px]">
                    This Course Is For You If You Have:
                  </h2>

                  <p className="font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-white/90 border-l-[3px] border-[#00C3D3] pl-4 max-md:text-[16px] max-md:leading-[26px]">
                    Whether you are an aspiring digital marketer, a freelance
                    content creator, an entrepreneur launching an e-commerce
                    brand, or a developer wanting to rank sites, this structured
                    roadmap takes you from initial curiosity to professional
                    mastery.
                  </p>

                  <div className="pt-2">
                    <a
                      href="#register"
                      onClick={scrollToRegister}
                      className="rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] px-8 py-3 text-center font-instrument text-[20px] font-medium leading-[30px] text-white transition-all duration-300 hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:py-[10.5px] max-lg:py-[8.5px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:px-5 max-sm:py-2 max-sm:text-[16px] max-sm:leading-[24px]"
                    >
                      <span>Apply Now</span>
                   
                    </a>
                  </div>
                </div>

                {/* Right Column: 3 Prerequisites Cards */}
                <div className="col-span-7 flex flex-col gap-5 max-lg:col-span-12">
                  {PREREQUISITES.map((prereq, index) => (
                    <div
                      key={prereq.id}
                      className="group relative flex items-start gap-6 rounded-[20px] border border-[rgba(0,128,190,0.3)] bg-[rgba(0,128,190,0.22)] p-7 backdrop-blur-[18px] transition-all duration-300 hover:border-[#00C3D3]/70 hover:bg-[rgba(0,128,190,0.32)] max-sm:p-5 max-sm:gap-4"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#047AF9] to-[#00C3D3] text-white shadow-md max-sm:h-12 max-sm:w-12">
                        <BookCheck className="h-7 w-7 max-sm:h-6 max-sm:w-6" />
                      </div>

                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#00C3D3]">
                            Prerequisite 0{index + 1}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-white/40" />
                          <span className="text-xs text-white/60">
                            Ready to Learn
                          </span>
                        </div>

                        <h3 className="m-0 font-['Instrument_Sans'] text-[24px] font-bold text-white max-md:text-[20px]">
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

          {/* ========================================================================= */}
          {/* 6. COMPLETE 8-MODULE SYLLABUS SECTION                                     */}
          {/* ========================================================================= */}
          <section
            id="syllabus"
            className="relative bg-[#fafbfc] py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
          >
            <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="flex flex-col gap-10 max-md:gap-6">
                <div className="flex flex-wrap items-end justify-between gap-6 border-b border-gray-200 pb-8 max-md:pb-6">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E6F5FF] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#217EB9]">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Curriculum Roadmap</span>
                    </div>
                    <h2 className="m-0 font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[28px]">
                      Course Syllabus
                    </h2>
                    <p className="mt-2 max-w-[650px] font-['DM_Sans'] text-[18px] text-[#555e6c] max-md:text-[16px] m-0">
                      A carefully sequenced, 8-module practical syllabus taking
                      you from search fundamentals to advanced technical audits
                      and executive reporting.
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleExpandAllModules}
                      className="cursor-pointer rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-700 hover:border-[#217EB9] hover:text-[#217EB9] transition-colors"
                    >
                      Expand All
                    </button>
                    <button
                      type="button"
                      onClick={handleCollapseAllModules}
                      className="cursor-pointer rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-700 hover:border-[#217EB9] hover:text-[#217EB9] transition-colors"
                    >
                      Collapse All
                    </button>
                  </div>
                </div>

                {/* Syllabus Modules Grid / Accordions */}
                <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-1">
                  {SYLLABUS_MODULES.map((mod) => {
                    const isOpen = expandedModules.includes(mod.id);
                    return (
                      <div
                        key={mod.id}
                        className={`flex flex-col rounded-[20px] border transition-all duration-300 ${
                          isOpen
                            ? "border-[#217EB9]/40 bg-white shadow-[0_12px_35px_rgba(33,126,185,0.06)]"
                            : "border-gray-200/80 bg-white/70 hover:border-[#217EB9]/30 hover:bg-white"
                        }`}
                      >
                        {/* Accordion Header */}
                        <div
                          onClick={() => toggleModule(mod.id)}
                          className="flex cursor-pointer items-center justify-between p-6 max-sm:p-4 select-none"
                        >
                          <div className="flex items-center gap-4">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F5FF] font-['Instrument_Sans'] text-sm font-bold text-[#217EB9]">
                              0{mod.id}
                            </span>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wider text-[#217EB9]">
                                  {mod.moduleNumber}
                                </span>
                                {mod.duration && (
                                  <>
                                    <span className="text-gray-300">•</span>
                                    <span className="text-xs text-gray-500 font-medium">
                                      {mod.duration}
                                    </span>
                                  </>
                                )}
                              </div>
                              <h3 className="m-0 font-['Instrument_Sans'] text-[22px] font-bold text-[#111111] max-md:text-[19px]">
                                {mod.title}
                              </h3>
                            </div>
                          </div>

                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 transition-transform duration-300 ${
                              isOpen
                                ? "rotate-180 bg-[#217EB9] border-[#217EB9] text-white"
                                : "bg-gray-50 text-gray-600"
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </div>
                        </div>

                        {/* Accordion Body */}
                        {isOpen && (
                          <div className="border-t border-gray-100 p-6 pt-4 max-sm:p-4 max-sm:pt-3 flex flex-col gap-4">
                            <div>
                              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2.5">
                                Topics Covered:
                              </span>
                              <ul className="grid grid-cols-1 gap-2.5 list-none p-0 m-0">
                                {mod.topics.map((topic, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2.5 font-['DM_Sans'] text-[16px] text-[#333a45]"
                                  >
                                    <CheckCircle className="h-4 w-4 shrink-0 text-[#01BDD0] mt-1" />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {mod.testAssignment && (
                              <div className="mt-2 rounded-xl bg-[#E6F5FF]/60 border border-[#217EB9]/20 p-3.5 flex items-start gap-3">
                                <FileText className="h-5 w-5 shrink-0 text-[#217EB9] mt-0.5" />
                                <div>
                                  <span className="text-xs font-bold uppercase tracking-wider text-[#217EB9] block">
                                    Hands-On Practical Assignment:
                                  </span>
                                  <p className="m-0 text-sm font-medium text-[#111111] mt-0.5">
                                    {mod.testAssignment}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}

          {/* 8. WHY CHOOSE TECHNO SCHOOL? (6 PILLARS)                                 */}
          {/* ========================================================================= */}
          <section className="abt_why-choose-sec relative bg-white py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
            <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
              <div className="flex flex-col gap-[52px] max-xl:gap-8 max-md:gap-6">
                {/* Section Title Header */}
                <div className="flex flex-wrap items-center gap-[94px] max-xl:gap-8 max-lg:gap-5 max-md:gap-4">
                  <div className="w-[766px] max-xl:w-[650px] max-lg:w-[calc(50%-10px)] max-md:w-full">
                    <div className="mb-3 inline-block rounded-full bg-[#E6F5FF] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#217EB9]">
                      The Techno School Advantage
                    </div>
                    <h2 className="glb_sc-hd m-0 font-['Instrument_Sans'] text-[52px] font-bold leading-[62px] capitalize text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[28px]">
                      Why Choose Techno School?
                    </h2>
                  </div>

                  <div className="w-[calc(100%-860px)] max-xl:w-[calc(100%-680px)] max-lg:w-[calc(50%-10px)] max-md:w-full">
                    <p className="m-0 border-l-[3px] border-[#217EB9] pl-[14px] font-['DM_Sans'] text-[18px] font-normal leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      We equip our students with industry-ready skills, genuine
                      project audits, and personalized mentorship to build
                      enduring digital marketing careers.
                    </p>
                  </div>
                </div>

                {/* 6 Grid Cards */}
                <div className="grid grid-cols-3 gap-8 max-xl:gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
                  {WHY_CHOOSE_ITEMS.map((item, index) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-[20px] rounded-[24px] bg-[#217EB91F] p-[24px] transition-all duration-300 hover:shadow-lg max-lg:p-[20px] max-sm:p-[16px] max-sm:rounded-[14px]"
                    >
                      <div className="flex h-full flex-col justify-between items-start gap-[24px] rounded-[16px] bg-white p-[26px] max-lg:p-[20px] max-sm:p-[18px] max-sm:rounded-[12px] shadow-sm">
                        <div className="flex w-full flex-col gap-4">
                          <div className="flex items-center justify-between">
                            <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#217EB929] bg-[#eef6fb] p-3 max-lg:h-[52px] max-lg:w-[52px]">
                              <img
                                src={item.iconSrc}
                                alt={item.title}
                                className="h-full w-full object-contain"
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
                            <p className="mt-3 font-['DM_Sans'] text-[17px] font-normal leading-[28px] text-[#484f59] max-md:leading-[25px] max-sm:text-[15px] m-0">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <div className="w-full pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#217EB9] font-medium">
                          <span>Guaranteed Standard</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00C3D3]" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}

          {/* 10. ADMISSIONS / REGISTRATION CTA FORM SECTION                           */}
          {/**** Latest section start here ****/}
          <LatestNews />
          {/***** Latest section end here ********/}
        </main>
      </div>

      <Footer />
    </>
  );
};

export default CompleteSEO;
