import { useState, type ChangeEvent, type FormEvent } from "react";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import Counter from "../components/Counter/Counter.tsx";

// Images
import aboutBanner from "../assets/images/about-banner.png";
import clientImg from "../assets/images/Img_all-clint.png";
import clientProfile from "../assets/images/cl_img-rev.png";
import star from "../assets/images/rv_str.svg";
import secGoalBg from "../assets/images/ef_mar-secGoal.png";
import readyLeftImg from "../assets/images/fmr_lft-img.png";
import readyBg from "../assets/images/form_sect-bg.png";
import latestNewsImg1 from "../assets/images/lat_ew-1.png";
import latestNewsImg2 from "../assets/images/lat_ew-2.png";
import latestNewsImg3 from "../assets/images/lat_ew-3.png";
import goalIcon1 from "../assets/images/Icon_goal-1.svg";
import goalIcon2 from "../assets/images/Icon_goal-2.svg";
import goalIcon3 from "../assets/images/Icon_goal-3.svg";
import goalIcon4 from "../assets/images/Icon_goal-4.svg";
import aiImg1 from "../assets/images/ai_img-1.svg";
import aiImg2 from "../assets/images/ai_img-2.svg";
import aiImg3 from "../assets/images/ai_img-3.svg";
import aiImg4 from "../assets/images/ai_img-4.svg";
import aiImg5 from "../assets/images/ai_img-5.svg";
import aiImg6 from "../assets/images/ai_img-6.svg";
import aiImg7 from "../assets/images/ai_img-7.svg";
import aiImg8 from "../assets/images/ai_img-8.svg";
import aiImg9 from "../assets/images/ai_img-9.svg";
import aiImg10 from "../assets/images/ai_img-10.svg";
import buildAiBg from "../assets/images/build_ai-imgbg.png";
import partnerLogo1 from "../assets/images/Logo-1.svg";
import partnerLogo2 from "../assets/images/Logo-2.svg";
import partnerLogo3 from "../assets/images/Logo-3.svg";
import partnerLogo4 from "../assets/images/Logo-4.svg";
import partnerLogo5 from "../assets/images/logo-5.svg";
import partnerLogo6 from "../assets/images/logo-6.svg";
import userImg from "../assets/images/user.png";
import groupImg from "../assets/images/group.png";

// ── Contact form types ──────────────────────────────────────────────────────
interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}
type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;
const initialContactFormData: ContactFormData = { name: "", email: "", phone: "", message: "" };

// ── Review render helper (module-level, not a component) ────────────────────
const reviews = [
  {
    name: "Priya Menon",
    role: "VP Product · Helix Health",
    text: "TechnoDeviser completely transformed our digital presence. Our social media following grew by over 300% in six months, and lead quality improved significantly thanks to their AI-targeted campaigns.",
  },
  {
    name: "James Hartley",
    role: "CEO · BrightPath Solutions",
    text: "From the first meeting to launch day, the team was transparent, focused, and delivered above expectations. Our new platform has reduced support tickets by 40%.",
  },
  {
    name: "Sarah Lee",
    role: "Head of Marketing · Luminary Co.",
    text: "The AI-powered SEO strategy they built for us doubled our organic traffic within three months. Incredible team with deep technical and creative expertise.",
  },
];

function renderReviewCards(groupName: string) {
  return (
    <div className="review-slider-group flex flex-col gap-10 pb-10 max-xl:pb-[30px] max-lg:pb-[20px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:pb-[15px]">
      {reviews.map((item, index) => (
        <div
          key={`${groupName}-${item.name}-${index}`}
          className="p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3 max-lg:p-[15px] max-sm:rounded-[10px]"
        >
          <div className="flex items-center gap-4">
            <img src={clientProfile} alt={item.name} className="w-16 h-16 object-cover rounded-full max-sm:w-12 max-sm:h-12" />
            <div className="flex flex-col gap-1">
              <h6 className="font-instrument font-semibold text-[20px] leading-7 text-[#111] max-lg:text-[18px] max-sm:text-[16px]">{item.name}</h6>
              <span className="font-dm text-[18px] leading-[25px] text-[#111]/80 max-lg:text-[16px] max-sm:text-[14px]">{item.role}</span>
            </div>
          </div>
          <p className="font-dm text-[18px] leading-[29px] text-[#111]/70 max-sm:text-[16px] max-sm:leading-[24px]">{item.text}</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <img key={s} src={star} alt="star" className="w-6 max-lg:w-[18px]" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const About = () => {

  // ── Contact form state ────────────────────────────────────────────────────
  const [formData, setFormData] = useState<ContactFormData>(initialContactFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [submitSucceeded, setSubmitSucceeded] = useState(false);

  const validateForm = (): ContactFormErrors => {
    const newErrors: ContactFormErrors = {};
    const nameRegex = /^[a-zA-Z\s.'-]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    else if (formData.name.trim().length < 2) newErrors.name = "Name must contain at least 2 characters.";
    else if (!nameRegex.test(formData.name.trim())) newErrors.name = "Please enter a valid name.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!emailRegex.test(formData.email.trim())) newErrors.email = "Please enter a valid email address.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!phoneRegex.test(formData.phone.trim())) newErrors.phone = "Please enter a valid phone number.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    else if (formData.message.trim().length < 10) newErrors.message = "Message must contain at least 10 characters.";
    return newErrors;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as keyof ContactFormData;
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    setStatusMessage("");
    setSubmitSucceeded(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setErrors({});
    setIsSubmitting(true);
    setStatusMessage("");
    setSubmitSucceeded(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = (await response.json().catch(() => null)) as { message?: string } | null;
      if (!response.ok) throw new Error(result?.message || "Unable to submit the form.");
      setSubmitSucceeded(true);
      setStatusMessage(result?.message || "Your message has been submitted successfully.");
      setFormData(initialContactFormData);
    } catch (error) {
      setSubmitSucceeded(false);
      setStatusMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName = (field: keyof ContactFormData) =>
    `w-full rounded-lg border px-5 py-4 outline-none transition ${
      errors[field] ? "border-red-500 focus:border-red-500" : "border-[#ddd] focus:border-[#3578F1]"
    }`;

  // ── Data ──────────────────────────────────────────────────────────────────
  const stats = [
    { icon: userImg,   end: 8,   suffix: "+", label: "Years Of Experience" },
    { icon: groupImg,  end: 150, suffix: "+", label: "Global Clients" },
    { icon: userImg,   end: 50,  suffix: "+", label: "Team Members" },
    { icon: groupImg,  end: 200, suffix: "+", label: "Projects Delivered" },
  ];

  const whyChooseUs = [
    { icon: goalIcon1, title: "AI-Powered Innovation",       text: "We integrate artificial intelligence across strategy, design, development, testing, and optimization to deliver faster, smarter, and more efficient digital solutions." },
    { icon: goalIcon2, title: "Business-Driven Strategy",    text: "Every solution is built around your business goals, customer needs, and long-term growth, ensuring technology creates real value." },
    { icon: goalIcon3, title: "Human-Centered Experiences",  text: "We craft intuitive, accessible, and engaging digital products that combine exceptional user experiences with measurable business results." },
    { icon: goalIcon4, title: "Future-Ready Technology",     text: "Using modern frameworks, scalable architectures, and industry best practices, we build secure, high-performance solutions that are ready for tomorrow." },
    { icon: goalIcon1, title: "Trusted Long-Term Partnership", text: "From planning to post-launch support, we work as an extension of your team, providing continuous improvements, transparent communication, and strategic guidance." },
  ];

  const values = [
    { icon: goalIcon1, title: "Innovation & Growth",       text: "We leverage emerging technologies and AI to build smarter solutions that keep businesses ahead." },
    { icon: goalIcon2, title: "Quality Excellence",        text: "Every project is crafted with attention to design, performance, and security for reliable results." },
    { icon: goalIcon3, title: "Integrity & Transparency",  text: "We build lasting relationships through honest communication and transparent processes." },
    { icon: goalIcon4, title: "Collaborative Partnership", text: "Great products are built together. We collaborate closely with clients to create meaningful digital experiences." },
  ];

  const partnerLogos = [partnerLogo1, partnerLogo2, partnerLogo3, partnerLogo4, partnerLogo5, partnerLogo6];

  const aiSolutions = [
    { img: aiImg1, title: "Healthcare" },  { img: aiImg2, title: "Education" },
    { img: aiImg3, title: "Real Estate" }, { img: aiImg4, title: "Fintech" },
    { img: aiImg5, title: "Travel" },      { img: aiImg6, title: "Retail" },
    { img: aiImg7, title: "Manufacturing"},{ img: aiImg8, title: "Logistics" },
    { img: aiImg9, title: "Automotive" },  { img: aiImg10, title: "Hospitality" },
  ];

  const aiDeliverables = [
    "Faster Research & Discovery",
    "Intelligent UX & Design Workflows",
    "Accelerated Development",
    "Data-Driven Decision Making",
    "Automated Testing & Quality Assurance",
    "Smarter Customer Experiences",
    "Continuous Performance Optimization",
  ];

  const latestNews = [
    { image: latestNewsImg1, category: "Business",    title: "Latest technology trends" },
    { image: latestNewsImg2, category: "Technology",  title: "Digital solutions for modern business" },
    { image: latestNewsImg3, category: "Marketing",   title: "Grow your business with smart ideas" },
  ];

  return (
    <div>
      <Header />

      {/************* Hero Banner *************/}
      <section className="relative pt-[52px] pb-[100px] overflow-hidden max-xl:pb-[90px] max-lg:pb-[70px] max-sm:pb-[50px] max-sm:pt-[50px]">
        {/* Glow */}
        <div className="absolute top-[-130px] left-1/2 -translate-x-1/2 w-full h-[980px] bg-[#217EB9]/10 blur-[150px] z-0" />
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="relative z-10 flex flex-wrap gap-[30px] items-center max-sm:gap-[20px]">
            {/* Left */}
            <div className="w-[calc(100%-652px)] max-lg:w-[calc(50%-15px)] max-sm:w-full flex flex-col gap-4">
              <span className="inline-block font-dm text-[16px] leading-[24px] text-[#217EB9] uppercase tracking-[2px]">
                About TechnoDeviser
              </span>
              <h1 className="max-w-[815px] font-instrument font-bold text-[72px] leading-[120%] text-[#111111] max-xxl:text-[60px] max-xl:text-[48px] max-lg:text-[40px] max-md:text-[36px] max-sm:text-[32px]">
                From Vision to AI-Powered Business Growth
              </h1>
              <p className="max-w-[600px] font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[26px]">
                From AI-powered platforms to enterprise software, we build intelligent digital solutions that solve real business challenges, accelerate growth, and create lasting value for organizations worldwide.
              </p>
            </div>
            {/* Right – banner image */}
            <div className="w-[622px] max-lg:w-[calc(50%-15px)] max-sm:w-full rounded-2xl overflow-hidden max-sm:rounded-[10px]">
              <img src={aboutBanner} alt="About TechnoDeviser" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/************* Who We Are *************/}
      <section className="relative py-[120px] overflow-hidden max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="absolute w-[1179px] h-[1179px] top-[-287px] left-[-650px] bg-[#0080BE] opacity-10 blur-[300px]" />
        <div className="absolute w-[998px] h-[998px] bottom-[-499px] right-[-499px] bg-[#0080BE] opacity-10 blur-[300px]" />
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap gap-[50px] items-center max-xl:gap-[30px] max-md:gap-[30px] max-sm:gap-[20px]">

            {/* Left – text */}
            <div className="w-[calc(50%-25px)] max-xl:w-[calc(50%-15px)] max-md:w-full flex flex-col gap-5 max-sm:gap-[15px]">
              <h2 className="font-instrument font-bold text-[52px] leading-[62px] text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                We Build Digital Experiences That Move Businesses Forward.
              </h2>
              <p className="font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[26px]">
                Technology changes quickly, but great digital experiences are built around people — their needs, behaviors, and the moments that matter most to them.
              </p>
              <p className="font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[26px]">
                TechnoDeviser brings together designers, developers, marketers, and AI specialists who work as one team to solve real business challenges. Every project starts with understanding your goals, your customers, and your vision before we write a single line of code.
              </p>
              <p className="font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[26px]">
                Instead of simply delivering websites or applications, we create digital solutions that improve efficiency, strengthen your brand, and generate long-term business value.
              </p>
            </div>

            {/* Right – stats */}
            <div className="w-[calc(50%-25px)] max-xl:w-[calc(50%-15px)] max-md:w-full flex flex-col gap-5 max-sm:gap-[15px]">
              <div className="grid grid-cols-2 gap-5 max-sm:gap-[15px]">
                {stats.map((stat) => (
                  <div key={stat.label} className="p-6 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3 max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px]">
                    <img src={stat.icon} alt="" className="w-10 h-10 max-sm:w-8 max-sm:h-8" />
                    <Counter end={stat.end} suffix={stat.suffix} duration={2000} className="font-instrument font-semibold text-[40px] leading-[110%] text-[#217EB9] max-xl:text-[34px] max-lg:text-[28px] max-md:text-[24px]" />
                    <h6 className="font-dm text-[18px] leading-[26px] text-[#111] max-lg:text-[16px] max-sm:text-[14px]">{stat.label}</h6>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
      {/************* Who We Are end *************/}

      {/************* Why Choose Us *************/}
      <section className="relative py-[120px] bg-[#F7FBFF] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">

          {/* Heading */}
          <div className="flex flex-wrap items-end gap-[30px] mb-[52px] max-xl:mb-[30px] max-sm:mb-[20px] max-sm:gap-[15px]">
            <div className="w-[calc(50%-15px)] max-sm:w-full">
              <h2 className="font-instrument font-bold text-[52px] leading-[62px] text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Why Businesses Choose TechnoDeviser
              </h2>
            </div>
            <div className="w-[calc(50%-15px)] max-sm:w-full pl-4 border-l-2 border-[#217EB9]">
              <p className="font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[26px]">
                We use AI innovation and strategic thinking to create digital solutions that help businesses grow. Each project focuses on your goals, ensuring great user experiences and measurable results.
              </p>
            </div>
          </div>

          {/* Cards */}
          <div className="flex flex-wrap gap-[30px] max-xl:gap-[20px] max-sm:gap-[15px]">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="w-[calc(20%-24px)] max-xl:w-[calc(25%-15px)] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:w-full p-6 bg-white rounded-xl border border-[#217EB9]/10 flex flex-col gap-4 hover:shadow-lg hover:border-[#217EB9]/30 transition-all duration-300 max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px]"
              >
                <div className="w-12 h-12 rounded-full bg-[#217EB9]/10 flex items-center justify-center max-sm:w-10 max-sm:h-10">
                  <img src={item.icon} alt="" className="w-6 h-6 max-sm:w-5 max-sm:h-5" />
                </div>
                <h4 className="font-instrument font-semibold text-[20px] leading-[28px] text-[#111] max-lg:text-[18px] max-sm:text-[16px]">
                  {item.title}
                </h4>
                <p className="font-dm text-[16px] leading-[26px] text-[#111]/70 max-sm:text-[14px] max-sm:leading-[22px]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/************* Why Choose Us end *************/}

      {/************* Values *************/}
      <section className="relative py-[120px] overflow-hidden max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">

          {/* Heading */}
          <div className="flex flex-col gap-4 items-center text-center mb-[52px] max-xl:mb-[30px] max-sm:mb-[20px]">
            <h2 className="font-instrument font-bold text-[52px] leading-[62px] text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
              The Values That Drive{" "}
              <span className="text-[#217EB9]">Our Success</span>
            </h2>
            <p className="max-w-[740px] font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[26px]">
              We believe in integrity, collaboration, and relentless innovation. These principles guide every decision we make and every solution we deliver for our clients.
            </p>
          </div>

          {/* Value cards */}
          <div className="flex flex-wrap gap-[30px] max-xl:gap-[20px] max-sm:gap-[15px] mb-[80px] max-xl:mb-[60px] max-sm:mb-[40px]">
            {values.map((item, index) => (
              <div
                key={index}
                className="w-[calc(25%-22.5px)] max-lg:w-[calc(50%-10px)] max-sm:w-full p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-4 hover:bg-[#217EB9]/10 transition-all duration-300 max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px]"
              >
                <div className="w-12 h-12 rounded-full bg-[#217EB9]/15 flex items-center justify-center">
                  <img src={item.icon} alt="" className="w-6 h-6" />
                </div>
                <h4 className="font-instrument font-semibold text-[22px] leading-[30px] text-[#111] max-lg:text-[20px] max-sm:text-[18px]">
                  {item.title}
                </h4>
                <p className="font-dm text-[16px] leading-[26px] text-[#111]/70 max-sm:text-[14px]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Trusted by – partner logos marquee */}
          <div className="flex flex-col gap-6 items-center">
            <p className="font-instrument font-semibold text-[20px] leading-[28px] text-[#111]/60 uppercase tracking-[2px] max-sm:text-[16px]">
              Trusted by Growing Enterprises
            </p>
            <div className="logo-marquee w-full overflow-hidden">
              <div className="logo-marquee-track">
                <div className="logo-marquee-group">
                  {partnerLogos.map((logo, i) => (
                    <div key={`p1-${i}`} className="w-[180px] h-[70px] flex-shrink-0 max-md:w-[130px] max-md:h-[50px]">
                      <img src={logo} alt={`Partner ${i + 1}`} className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all duration-300" />
                    </div>
                  ))}
                </div>
                <div className="logo-marquee-group" aria-hidden="true">
                  {partnerLogos.map((logo, i) => (
                    <div key={`p2-${i}`} className="w-[180px] h-[70px] flex-shrink-0 max-md:w-[130px] max-md:h-[50px]">
                      <img src={logo} alt="" className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all duration-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      {/************* Values end *************/}

      {/************* AI Solutions *************/}
      <section className="relative py-[120px] bg-[#F7FBFF] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <h2 className="font-instrument font-bold text-[52px] leading-[62px] text-[#111] text-center mb-[52px] max-xl:text-[44px] max-xl:leading-[54px] max-xl:mb-[30px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px] max-sm:mb-[20px]">
            AI Solutions for Every Industry
          </h2>
          <div className="flex flex-wrap justify-center gap-[20px] max-sm:gap-[12px]">
            {aiSolutions.map((item) => (
              <div
                key={item.title}
                className="w-[calc(20%-16px)] max-xl:w-[calc(25%-15px)] max-lg:w-[calc(33.33%-13.33px)] max-md:w-[calc(50%-10px)] max-sm:w-[calc(50%-6px)] p-5 bg-white rounded-xl border border-[#217EB9]/10 flex flex-col items-center gap-3 hover:border-[#217EB9] hover:shadow-md transition-all duration-300 max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-2"
              >
                <img src={item.img} alt={item.title} className="w-12 h-12 max-sm:w-10 max-sm:h-10" />
                <h6 className="font-instrument font-medium text-[18px] leading-[26px] text-[#111] text-center max-sm:text-[14px] max-sm:leading-[20px]">
                  {item.title}
                </h6>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/************* AI Solutions end *************/}

      {/************* Why AI Matters *************/}
      <section className="relative py-[120px] overflow-hidden max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap gap-[50px] items-center max-xl:gap-[30px] max-md:gap-[30px] max-sm:gap-[20px]">

            {/* Left – image */}
            <div className="w-[calc(45%-25px)] max-xl:w-[calc(45%-15px)] max-md:w-full rounded-2xl overflow-hidden max-sm:rounded-[10px]">
              <img src={buildAiBg} alt="AI process" className="w-full h-full object-cover" />
            </div>

            {/* Right – content */}
            <div className="w-[calc(55%-25px)] max-xl:w-[calc(55%-15px)] max-md:w-full flex flex-col gap-6 max-sm:gap-[15px]">
              <span className="font-dm text-[16px] leading-[24px] text-[#217EB9] uppercase tracking-[2px]">Why AI Matters</span>
              <h2 className="font-instrument font-bold text-[52px] leading-[62px] text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Smarter Technology.<br />Better Results.
              </h2>
              <p className="font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[26px]">
                Artificial Intelligence helps us work faster, make informed decisions, improve user experiences, and reduce unnecessary development time.
              </p>
              <p className="font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[26px]">
                Rather than replacing creativity, AI strengthens our team's ability to deliver more efficient, accurate, and scalable digital solutions — allowing our clients to benefit from faster delivery, better insights, and continuous optimization.
              </p>

              <div className="flex flex-col gap-3">
                <h5 className="font-instrument font-semibold text-[20px] leading-[28px] text-[#111] max-sm:text-[18px]">
                  What AI Helps Us Deliver
                </h5>
                <ul className="flex flex-col gap-2">
                  {aiDeliverables.map((item) => (
                    <li key={item} className="flex items-center gap-3 font-dm text-[16px] leading-[26px] text-[#111]/80 max-sm:text-[14px]">
                      <span className="w-2 h-2 rounded-full bg-[#217EB9] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#" className="w-fit px-8 py-3 rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] text-white font-dm text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] transition-all duration-300 max-lg:px-6 max-lg:py-2 max-sm:text-[16px]">
                Explore Our AI Process
              </a>
            </div>

          </div>
        </div>
      </section>
      {/************* Why AI Matters end *************/}

      {/************* Businesses We've Helped Grow *************/}
      <section className="py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-wrap items-center gap-[60px] max-xl:gap-[30px]">

            {/* LEFT */}
            <div className="w-[510px] max-xl:w-[400px] flex flex-col gap-[44px] py-[50px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:w-[300px] max-md:w-full max-md:py-[0] max-sm:gap-[15px]">
              <div className="flex flex-col gap-3">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Businesses We've Helped Grow
                </h2>
                <p className="font-dm text-[18px] leading-[29px] text-[#111] max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                  Our clients worldwide have witnessed tremendous growth in their online presence and business performance. Here's what they say about working with us.
                </p>
              </div>

              <div className="p-6 max-w-[372px] bg-[#217EB9] border border-[#217EB9]/30 rounded-xl flex flex-col gap-[44px] max-xl:gap-[30px] max-lg:gap-[20px] max-md:max-w-full max-lg:p-[20px] max-md:gap-[10px] max-sm:p-[15px] max-sm:rounded-[10px]">
                <div className="flex flex-col gap-4">
                  <img src={clientImg} alt="Our clients" className="w-[236px] max-lg:w-[180px]" />
                  <p className="font-dm text-[18px] leading-[29px] text-white max-lg:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Over 15,000+ Attendees Connected Worldwide
                  </p>
                </div>
                <div className="flex flex-col gap-5 max-md:gap-[15px]">
                  <h4 className="font-instrument font-medium text-[20px] leading-[30px] text-white max-sm:text-[18px] max-sm:leading-[26px]">
                    Client Experience Speak For Themselves
                  </h4>
                  <a href="#" className="font-instrument font-medium text-[20px] leading-[30px] text-[#217EB9] px-8 py-3 bg-white rounded-full w-fit max-sm:text-[16px] max-lg:text-[18px] max-lg:py-[7.5px] max-lg:px-[20px]">
                    View All
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT – review slider */}
            <div className="relative w-full flex-1 min-w-0 h-[1052px] overflow-hidden grid grid-cols-2 gap-10 max-xl:h-[600px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:h-[500px] max-sm:gap-[15px] max-xs:grid-cols-1">
              <div className="pointer-events-none absolute inset-0 z-10 bg-no-repeat bg-cover bg-center" style={{ backgroundImage: `url(${secGoalBg})` }} aria-hidden="true" />
              <div className="review-slider-column">
                <div className="review-slider-track review-slider-down">
                  {renderReviewCards("left-first")}
                  {renderReviewCards("left-second")}
                </div>
              </div>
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
      {/************* Businesses We've Helped Grow end *************/}

      {/************* Contact Form *************/}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[12px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${readyBg})` }}
      >
        <div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
          <div className="relative flex flex-wrap gap-[52px] max-xl:gap-[30px] max-md:gap-[20px]">

            {/* Left */}
            <div className="w-[722px] flex flex-col gap-11 max-xl:gap-[30px] max-xl:w-[calc(50%-15px)] max-lg:gap-[20px] max-md:w-full max-sm:gap-[15px]">
              <div className="flex flex-col gap-4">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Ready to Build Something For Grow Your Business?
                </h2>
                <p className="font-dm font-normal text-[18px] leading-[29px] text-white max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  Whether you have a clear brief or just an idea we'd love to hear from you. Tell us what you're working on and we'll come back with a plan, a timeline, and a straight answer.
                </p>
              </div>
              <div>
                <img src={readyLeftImg} alt="Ready to build" className="rounded-2xl max-sm:rounded-[10px]" />
              </div>
            </div>

            {/* Right – form */}
            <div className="w-[calc(100%_-_774px)] p-10 bg-white rounded-2xl flex flex-col gap-6 max-xl:w-[calc(50%-15px)] max-lg:p-[20px] max-lg:gap-[15px] max-md:w-full max-sm:rounded-[10px] max-sm:p-[15px]">
              <div className="flex items-center gap-2">
                <h3 className="font-instrument font-semibold text-[24px] leading-[29px] text-[#111111] max-lg:text-[22px] max-sm:text-[20px]">
                  You are interested in
                </h3>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="w-[calc(20%_-_12.8px)] border border-[rgba(33,126,185,0.08)] rounded-lg bg-[rgba(33,126,185,0.08)] flex flex-col gap-1 justify-center items-center p-[11px]">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="4" y="5" width="24" height="22" rx="3" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 11H28M10 8H10.01M14 8H14.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <p>Websites</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-5">
                  <div>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" autoComplete="name" className={inputClassName("name")} aria-invalid={Boolean(errors.name)} />
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" autoComplete="email" className={inputClassName("email")} aria-invalid={Boolean(errors.email)} />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>
                  <div>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Ph No." autoComplete="tel" className={inputClassName("phone")} aria-invalid={Boolean(errors.phone)} />
                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                  </div>
                  <div>
                    <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write a message" className={`${inputClassName("message")} h-[120px] resize-none`} aria-invalid={Boolean(errors.message)} />
                    {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-fit rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] px-8 py-3 font-medium text-white transition hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] disabled:cursor-not-allowed disabled:opacity-60 max-lg:px-[20px] max-lg:py-[10px] max-sm:py-[8px]">
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                  {statusMessage && (
                    <p className={`text-sm ${submitSucceeded ? "text-green-600" : "text-red-500"}`}>{statusMessage}</p>
                  )}
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>
      {/************* Contact Form end *************/}

      {/************* Latest News *************/}
      <section className="relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">

            {/* Top */}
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

            {/* Cards */}
            <div className="flex flex-wrap gap-[39px] max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
              {latestNews.map((item, index) => (
                <div key={`${item.title}-${index}`} className="w-[calc(33.33%_-_26px)] max-xl:w-[calc(33.33%_-_20px)] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:w-full">
                  <a href="#" className="block relative group transition-all duration-500">
                    <div className="overflow-hidden rounded-xl max-sm:rounded-[10px]">
                      <img src={item.image} alt={item.title} className="w-full aspect-[534/450] object-cover transition-all duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-6 bg-white/80 backdrop-blur-[8px] rounded-lg w-[calc(100%_-_48px)] mx-auto -mt-[73px] relative flex flex-col gap-2 max-lg:p-[15px]">
                      <span className="font-instrument font-medium text-[16px] leading-[22px] uppercase text-[#111111]/70 max-lg:text-[14px]">
                        {item.category}
                      </span>
                      <h4 className="font-instrument font-medium text-[24px] leading-[34px] capitalize text-[#111111] transition-all duration-500 group-hover:text-[#217EB9] max-xl:text-[22px] max-xl:leading-[30px] max-lg:text-[20px] max-lg:leading-[28px] max-md:text-[18px] max-md:leading-[26px]">
                        {item.title}
                      </h4>
                    </div>
                  </a>
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="flex justify-center w-full">
              <a href="#" className="max-lg:py-2 max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] font-instrument font-medium text-[20px] leading-[30px] text-white text-center px-8 py-3 rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-sm:leading-[24px]">
                Explore More Blogs
              </a>
            </div>

          </div>
        </div>
      </section>
      {/************* Latest News end *************/}

      <Footer />
    </div>
  );
};

export default About;
