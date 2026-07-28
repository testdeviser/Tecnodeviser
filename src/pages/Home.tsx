import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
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
import goalBg from "../assets/images/goal_bg-sec.jpg";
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
import PortfolioOption from "../assets/images/Portfolio-Option.png";
import projectImg1 from "../assets/images/img-1.png";
import projectImg2 from "../assets/images/img-2.png";
import projectImg3 from "../assets/images/img-3.png";
import projectImg4 from "../assets/images/img-4.png";
import ellipseBs from "../assets/images/Ellipse_sec-1.png";
import stepLine from "../assets/images/step_line-img.png";
import servicesBg from "../assets/images/Services.png";
import image1 from "../assets/images/image-1.png";
import image2 from "../assets/images/image-2.png";
import image3 from "../assets/images/image-3.png";
import image4 from "../assets/images/image-4.png";
import image5 from "../assets/images/image-5.png";
import image6 from "../assets/images/image-6.png";
import image7 from "../assets/images/image-7.png";
import image8 from "../assets/images/image-8.png";
import arrow from "../assets/images/arrow.svg";
import imgMask1 from "../assets/images/Img.png";
import imgMask2 from "../assets/images/Img-2.png";
import imgMask3 from "../assets/images/Img-3.png";
import imgMask4 from "../assets/images/Img-4.png";
import imgMask5 from "../assets/images/Img-5.png";
import imgMask6 from "../assets/images/Img-6.png";
import imgMask7 from "../assets/images/Img-7.png";
import imgMask8 from "../assets/images/Img-8.png";
import robImg from "../assets/images/rob-img-new.png";
import quoteImg from "../assets/images/q-img.svg";
import groupImg from "../assets/images/group.png";
import partnerLogo1 from "../assets/images/Logo-1.svg";
import partnerLogo2 from "../assets/images/Logo-2.svg";
import partnerLogo3 from "../assets/images/Logo-3.svg";
import partnerLogo4 from "../assets/images/Logo-4.svg";
import partnerLogo5 from "../assets/images/Logo-5.svg";
import partnerLogo6 from "../assets/images/Logo-6.svg";
import robotImg from "../assets/images/rob.png";
import userImg from "../assets/images/user.png";
import futureBg from "../assets/images/Future Powered.png";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const initialContactFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  padStart?: number;
  className?: string;
}
const Counter = ({
  end,
  duration = 2000,
  suffix = "",
  padStart = 0,
  className = "",
  
}: CounterProps) => {

  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasStarted = useRef(false);


  useEffect(() => {

    let animationFrame: number | undefined;


    // ============================
    // Review Marquee Function
    // ============================

    function mergeReviewMarquee() {

      const wrapper = document
        .querySelector('.review-slider-column')
        ?.closest('.grid');


      if (!wrapper) return;


      const columns = wrapper.querySelectorAll(
        '.review-slider-column'
      );


      if (
        window.innerWidth <= 480 &&
        columns.length === 2
      ) {


        const firstTrack =
          columns[0].querySelector(
            '.review-slider-track'
          );


        const secondTrack =
          columns[1].querySelector(
            '.review-slider-track'
          );


        if (!firstTrack || !secondTrack) return;



        while (secondTrack.firstElementChild) {
          firstTrack.appendChild(
            secondTrack.firstElementChild
          );
        }


        // React DOM ko remove mat karo
        columns[1].classList.add("hidden");


        wrapper.classList.remove(
          "grid-cols-2"
        );

        wrapper.classList.add(
          "grid-cols-1"
        );

      }

    }



    mergeReviewMarquee();


    window.addEventListener(
      "resize",
      mergeReviewMarquee
    );




    // ============================
    // Counter Function
    // ============================


    const counterElement = counterRef.current;


    if (counterElement) {


      const observer = new IntersectionObserver(
        ([entry]) => {


          if (
            entry.isIntersecting &&
            !hasStarted.current
          ) {


            hasStarted.current = true;


            const startTime =
              performance.now();



            const animateCounter = (
              currentTime:number
            ) => {


              const elapsedTime =
                currentTime - startTime;


              const progress =
                Math.min(
                  elapsedTime / duration,
                  1
                );


              const easedProgress =
                1 - Math.pow(
                  1 - progress,
                  3
                );



              const currentCount =
                Math.floor(
                  easedProgress * end
                );


              setCount(currentCount);



              if(progress < 1){

                animationFrame =
                  requestAnimationFrame(
                    animateCounter
                  );

              }else{

                setCount(end);

              }


            };


            animationFrame =
              requestAnimationFrame(
                animateCounter
              );


            observer.disconnect();

          }


        },
        {
          threshold:0.35
        }
      );



      observer.observe(
        counterElement
      );


      // Cleanup observer
      return () => {

        window.removeEventListener(
          "resize",
          mergeReviewMarquee
        );


        observer.disconnect();


        if(animationFrame){
          cancelAnimationFrame(
            animationFrame
          );
        }

      };


    }



    // Cleanup if counter element not available
    return () => {

      window.removeEventListener(
        "resize",
        mergeReviewMarquee
      );


      if(animationFrame){
        cancelAnimationFrame(
          animationFrame
        );
      }

    };


  }, [end, duration]);



  const formattedCount =
    String(count).padStart(
      padStart,
      "0"
    );


  return (
    <span 
      ref={counterRef}
      className={className}
    >
      {formattedCount}
      {suffix}
    </span>
  );

};



const Home = () => {

  const [formData, setFormData] = useState<ContactFormData>(
    initialContactFormData
  );
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [submitSucceeded, setSubmitSucceeded] = useState(false);

  const validateForm = (): ContactFormErrors => {
    const newErrors: ContactFormErrors = {};

    const nameRegex = /^[a-zA-Z\s.'-]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\-\s()]{7,15}$/;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    } else if (!nameRegex.test(formData.name.trim())) {
      newErrors.name = "Please enter a valid name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    return newErrors;
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const field = event.target.name as keyof ContactFormData;
    const { value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [field]: undefined,
      }));
    }

    setStatusMessage("");
    setSubmitSucceeded(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage("");
      setSubmitSucceeded(false);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setStatusMessage("");
    setSubmitSucceeded(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (!response.ok) {
        throw new Error(result?.message || "Unable to submit the form.");
      }

      setSubmitSucceeded(true);
      setStatusMessage(
        result?.message || "Your message has been submitted successfully."
      );
      setFormData(initialContactFormData);
    } catch (error) {
      setSubmitSucceeded(false);
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName = (field: keyof ContactFormData) =>
    `w-full rounded-lg border px-5 py-4 outline-none transition ${
      errors[field]
        ? "border-red-500 focus:border-red-500"
        : "border-[#ddd] focus:border-[#3578F1]"
    }`;




  
  const logoupdate = [
    partnerLogo1,
    partnerLogo2,
    partnerLogo3,
    partnerLogo4,
    partnerLogo5,
    partnerLogo6,
  ];

  const services = [
    {
      img: image1,
      title: "Future-Ready Website Design & Development",
      mask: imgMask1,
    },
    {
      img: image2,
      title: "UI/UX & Graphics",
      mask: imgMask2,
    },
    {
      img: image3,
      title: "SEO & Digital Growth",
      mask: imgMask3,
    },
    {
      img: image4,
      title: "AI Social Media Marketing",
      mask: imgMask4,
    },
    {
      img: image5,
      title: "Pay-Per-Click (PPC) Advertising",
      mask: imgMask5,
    },
    {
      img: image6,
      title: "Web Hosting & Maintenance",
      mask: imgMask6,
    },
    {
      img: image7,
      title: "Social Media Management",
      mask: imgMask7,
    },
    {
      img: image8,
      title: "Data Analysis & Business Consulting",
      mask: imgMask8,
    },
  ];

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

  const goals = [
    {
      icon: goalIcon1,
      title: "Smarter Design Decisions",
      text: "We use AI heatmaps and behavioural data to validate UX choices before a single line of code is written, reducing costly rework. This ensures every design decision is backed by real user insight from day one.",
    },
    {
      icon: goalIcon2,
      title: "Continuous Optimisation",
      text: "Machine learning models monitor your campaigns and digital properties around the clock, flagging opportunities and risks before you do. This ensures smarter decisions and continuous growth.",
    },
    {
      icon: goalIcon3,
      title: "Rapid Campaign Starts",
      text: "AI-assisted content creation, scheduling automation, and audience targeting reduce time-to-live on campaigns from weeks to days. This means faster iteration cycles and more responsive marketing that adapts.",
    },
    {
      icon: goalIcon4,
      title: "Performance Insights",
      text: "AI dashboards show what's effective across social, search, and web, enabling data-driven actions. Real-time reporting surfaces trends and anomalies instantly, so your team can pivot with confidence.",
    },
  ];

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
    <div className="review-slider-group flex flex-col gap-10 pb-10 max-xl:pb-[30px] max-lg:pb-[20px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] max-sm:pb-[15px]">
      {reviews.map((item, index) => (
        <div
          key={`${groupName}-${item.name}-${index}`}
          className="p-8 bg-[#217EB9]/5 rounded-xl flex flex-col gap-3 max-lg:p-[15px] max-sm:rounded-[10px]" 
        >
          <div className="flex items-center gap-4">
            <img
              src={clientProfile}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-full max-sm:w-12 max-sm:h-12"
            />

            <div className="flex flex-col gap-1">
              <h6 className="font-instrument font-semibold text-[20px] leading-7 text-[#111] max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">
                {item.name}
              </h6>

              <span className="font-dm text-[18px] leading-[25px] text-[#111]/80 max-lg:text-[16px] max-lg:leading-[24px]  max-sm:text-[14px] max-sm:leading-[20px]">
                {item.role}
              </span>
            </div>
          </div>

          <p className="font-dm text-[18px] leading-[29px] text-[#111]/70 max-sm:text-[16px] max-sm:leading-[24px]">
            {item.text}
          </p>

          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((starItem) => (
              <img
                key={starItem}
                src={star}
                alt="Rating star"
                className="w-6 max-lg:w-[18px]"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const projectCategories = [
    { label: "All Projects", value: "all" },
    { label: "E-commerce Platform", value: "ecommerce" },
    { label: "Patient Care App", value: "patient-care" },
    { label: "Learning Platform", value: "learning" },
    { label: "Real Estate App", value: "real-estate" },
    { label: "Operations Hub", value: "operations" },
    { label: "UI/UX & Graphics", value: "uiux" },
  ];

  const projects = [
    {
      id: "pinnacle-retail",
      title: "Pinnacle Retail",
      sub: "E-commerce Platform",
      category: "ecommerce",
      img: projectImg1,
      description:
        "Discover our innovative digital solutions for measurable results and lasting business impact.",
      tags: ["UI/UX Design", "Content Creations", "Branding"],
      link: "#",
    },
    {
      id: "care-connect",
      title: "CareConnect",
      sub: "Patient Care App",
      category: "patient-care",
      img: projectImg2,
      description:
        "A modern patient care application designed to improve communication, appointments and healthcare management.",
      tags: ["Mobile App", "Healthcare", "UI/UX Design"],
      link: "#",
    },
    {
      id: "learn-sphere",
      title: "LearnSphere",
      sub: "Learning Platform",
      category: "learning",
      img: projectImg3,
      description:
        "An interactive learning platform that delivers courses, progress tracking and engaging educational experiences.",
      tags: ["Development", "Education", "Dashboard"],
      link: "#",
    },
    {
      id: "estate-flow",
      title: "EstateFlow",
      sub: "Real Estate App",
      category: "real-estate",
      img: projectImg4,
      description:
        "A real estate solution that helps customers discover properties and connect with trusted property professionals.",
      tags: ["Real Estate", "Mobile App", "Branding"],
      link: "#",
    },
    {
      id: "operations-hub",
      title: "Operations Hub",
      sub: "Business Dashboard",
      category: "operations",
      img: projectImg2,
      description:
        "A centralized operations dashboard built to simplify workflows, reporting and everyday business management.",
      tags: ["Dashboard", "Automation", "Development"],
      link: "#",
    },
    {
      id: "brand-nova",
      title: "BrandNova",
      sub: "UI/UX & Graphics",
      category: "uiux",
      img: projectImg3,
      description:
        "A complete UI/UX and visual branding project designed to create a consistent and memorable digital identity.",
      tags: ["UI/UX Design", "Graphics", "Branding"],
      link: "#",
    },
  ];

  const [activeCategory, setActiveCategory] = useState("all");

  const [activeProjectId, setActiveProjectId] = useState(projects[0].id);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const activeProject =
    filteredProjects.find((project) => project.id === activeProjectId) ||
    filteredProjects[0] ||
    projects[0];

  const handleCategoryChange = (category: string) => {
    const nextProjects =
      category === "all"
        ? projects
        : projects.filter((project) => project.category === category);

    setActiveCategory(category);

    if (nextProjects.length > 0) {
      setActiveProjectId(nextProjects[0].id);
    }
  };

  const handleProjectChange = (projectId: string) => {
    setActiveProjectId(projectId);
  };

  return (
    <div>
      <Header />
      {/************* Banner  Section start from here  ************/}
      <section className=" relative pt-[52px] pb-[100px] overflow-hidden  max-xl:pb-[90px] max-lg:pb-[70px] max-sm:pb-[50px]  max-sm:pt-[50px] ">
        {/* Glow Background */}
        <div className=" absolute top-[-130px] left-1/2 -translate-x-1/2 w-full h-[980px] bg-[#217EB9]/10 blur-[150px] z-0 " />
        {/* Robot Image */}
        <div className=" w-[620px] h-[600px] max-xxl:w-[550px] max-xxl:h-[530px] max-xl:w-[500px] max-xl:h-[480px] absolute left-1/2 bottom-0 -translate-x-1/2 p-[24px_24px_0_24px] bg-[#217EB9]/10 rounded-t-full z-0 max-xl:opacity-20 max-md:w-[450px] max-md:h-[430px]">
          <img
            src={robotImg}
            alt="robot"
            className=" w-full h-full object-cover "
          />
        </div>
        <div className=" max-w-[1720px] mx-auto px-5  max-sm:px-[15px] ">
          <div className=" flex flex-col gap-[33px] relative z-10 max-lg:gap-[30px] max-md:gap-[20px] max-sm:gap-[15px]">
            {/* TOP SECTION */}{" "}
            <div className=" flex items-center gap-[30px] flex-wrap max-sm:gap-[15px]" >
              {/* LEFT */}{" "}
              <div className=" w-[calc(100%-652px)] max-lg:w-[calc(50%-15px)] max-sm:w-full">
                <h1 className=" max-w-[815px] font-instrument font-bold text-[72px] leading-[120%] text-[#111111] max-xxl:text-[60px] max-xl:text-[48px] max-lg:text-[40px] max-md:text-[36px] max-sm:text-[32px] ">
                  {" "}
                  Building the Future with AI-Powered Digital Solutions{" "}
                </h1>
              </div>
              {/* RIGHT */}
              <div className=" w-[622px] py-[51px] pl-[44px] relative max-lg:w-[calc(50%-15px)] max-lg:py-[30px] max-lg:pl-[30px] max-md:pl-[20px] max-sm:w-full max-sm:p-0">
                {/* Future Powered Background */}
                <div
                  className=" absolute top-1/2 left-0 w-full h-full -translate-y-1/2 bg-contain bg-no-repeat bg-center z-0 "
                  style={{ backgroundImage: `url(${futureBg})` }}
                ></div>
                <div className=" relative z-10 flex flex-col gap-[12px] bg-white/50 p-4 rounded-lg backdrop-blur-[8px] ">
                  <Counter
                    end={8}
                    padStart={2}
                    suffix="+"
                    duration={2000}
                    className="font-instrument font-semibold text-[48px] leading-[110%] text-[#217EB9] max-xl:text-[40px] max-lg:text-[34px] max-md:text-[28px]"
                  />
                  <h6 className=" font-dm font-normal text-[22px] leading-[110%] text-[#111111] max-lg:text-[20px] max-md:text-[18px] max-sm:text-[16px]">
                    {" "}
                    Years Of Experience{" "}
                  </h6>
                  <p className=" font-dm text-[16px] leading-[160%] text-[#111]/80 max-w-[406px] ">
                    {" "}
                    Trusted by businesses worldwide to deliver innovative,
                    scalable solutions that drive lasting value.{" "}
                  </p>
                </div>
              </div>
            </div>
            {/* BOTTOM SECTION */}
            <div className=" flex items-end justify-between gap-[30px] flex-wrap max-md:gap-[20px] max-sm:gap-[15px]">
              {/* LEFT */}
              <div className=" flex flex-col gap-[42px] max-xl:gap-[30px] max-md:w-[calc(50%_-_10px)] max-md:gap-[20px] max-sm:w-full max-sm:gap-[15px]">
                {/* Satisfaction */}
                <div className="flex-wrap p-[32px] bg-[#217EB9]/5 flex items-center gap-[20px] justify-between rounded-xl max-lg:p-[20px] max-lg:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
                  <div className=" w-[195px] max-md:w-[140px]">
                    <img src={userImg} alt="user" className=" w-full h-full " />
                  </div>
                  <div className=" flex flex-col gap-[4px] items-end max-md:w-[calc(100%_-_155px)] ">
                    <Counter
                      end={98}
                      suffix="%"
                      duration={2000}
                      className="font-instrument font-medium text-[44px] leading-[110%] text-right text-[#217EB9] max-xl:text-[40px] max-lg:text-[34px] max-md:text-[28px]"
                    />
                    <h6 className=" font-dm font-normal text-[22px] leading-[110%] text-[#111111] max-lg:text-[20px] max-md:text-[18px] max-sm:text-[16px]">
                      {" "}
                      Client Satisfaction{" "}
                    </h6>
                  </div>
                </div>
                {/* Projects */}
                <div className=" p-[36px] rounded-lg bg-white/50 flex flex-col gap-[12px]  max-lg:p-[20px]  max-sm:rounded-[10px] max-sm:p-[15px] max-sm:gap-[10px]">
                  <Counter end={200} suffix="+" duration={2500} className="font-instrument font-semibold text-[48px] leading-[110%] text-[#217EB9] max-xl:text-[40px] max-lg:text-[34px] max-md:text-[28px]" />
                  <h6 className=" font-dm font-normal text-[22px] leading-[110%] text-[#111111] max-lg:text-[20px] max-md:text-[18px] max-sm:text-[16px] ">
                    {" "}
                    Projects Delivered{" "}
                  </h6>
                  <p className=" font-dm text-[16px] leading-[160%] text-[#111]/80 max-w-[430px]  max-sm:max-w-full">
                    {" "}
                    Delivering innovative digital solutions that drive growth,
                    efficiency, and measurable results.{" "}
                  </p>
                </div>
              </div>
              {/* RIGHT */}
              <div className=" w-[410px] flex flex-col gap-[36px] items-end max-lg:gap[30px] max-md:w-[calc(50%_-_10px)] max-md:gap-[20px] max-sm:gap-[15px] max-sm:w-full max-sm:items-start">
                <p className=" font-dm text-[20px] leading-[160%] text-right text-[#111]/80 max-lg:text-[18px] max-sm:text-[16px] max-sm:text-left">
                  {" "}
                  TechnoDeviser builds AI-enhanced websites, mobile apps,
                  enterprise portals, and social media strategies turning your
                  goals into measurable digital growth.{" "}
                </p>
                <a
                  href="#"
                  className=" px-6 py-3 rounded-full bg-[#217EB9] text-white font-dm text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:px-5 max-lg:py-2  max-sm:text-[16px]" >
                  {" "}
                  Start Your Project{" "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Banner  Section end here  ************/}

      {/************* MRQ Logo Section start from here ************/}
<section className="logo-marquee-section relative bg-white py-[64px] overflow-hidden max-xxl:py-[40px] max-xl:py-[30px] max-md:py-[20px]">

  <div className="logo-marquee-track">

    {/* First logo group */}
    <div className="logo-marquee-group max-xxl:gap-[30px]">
      {logoupdate.map((logo, index) => (
        <div
          key={`logo-first-${index}`}
          className="w-[254px] h-[108px] flex-shrink-0 max-md:w-[180px] max-md:h-[80px]" 
        >
          <img
            src={logo}
            alt={`Client logo ${index + 1}`}
            className="w-full h-full object-contain grayscale transition-all duration-300 cursor-pointer hover:grayscale-0"
          />
        </div>
      ))}
    </div>

    {/* Duplicate logo group for infinite scrolling */}
    <div
      className="logo-marquee-group  max-xxl:gap-[30px]"
      aria-hidden="true"
    >
      {logoupdate.map((logo, index) => (
        <div
          key={`logo-second-${index}`}
          className="w-[254px] h-[108px] flex-shrink-0 max-md:w-[180px] max-md:h-[80px]"
        >
          <img
            src={logo}
            alt=""
            className="w-full h-full object-contain grayscale transition-all duration-300 cursor-pointer hover:grayscale-0"
          />
        </div>
      ))}
    </div>

  </div>

</section>
{/************* MRQ Logo Section end here ************/}

      {/*************  Partnering section start from here ************/}
      <section className=" relative py-[120px] overflow-hidden  max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        {/* Left Blur */}{" "}
        <div className=" absolute w-[1179px] h-[1179px] top-[-287px] left-[-650px] bg-[#0080BE] opacity-10 blur-[300px] " />
        {/* Right Blur */}
        <div className=" absolute w-[998px] h-[998px] bottom-[-499px] right-[-499px] bg-[#0080BE] opacity-10 blur-[300px] " />
        <div className=" max-w-[1720px] mx-auto px-5 max-sm:px-[15px] ">
          <div className=" relative flex flex-wrap gap-[50px] items-center max-xl:gap-[30px] max-md:gap-[30px] max-sm:gap-[20px]">
            {/* LEFT SECTION */}
            <div className=" w-[calc(50%_-_25px)] pl-[260px] relative  max-xl:pl-[150px] max-xl:w-[calc(50%_-_15px)] max-md:w-full max-md:gap-[20px] max-md:flex max-md:flex-wrap max-md: flex-col max-md:pl-[0px] max-sm:gap-[15px]">
              {/* Floating Quote */}
              <div className=" absolute left-0 top-[92px] max-w-[530px] max-xl:max-w-[460px] max-md:relative max-md:top-[0px] max-md:max-w-full max-sm:rounded-[10px]">
                <div className=" w-[260px] h-[248px] max-xl:w-[150px] max-xl:h-full max-md:hidden">
                  <img src={robImg} alt="img" className=" w-full h-full " />
                </div>
                <div className=" bg-[#0080BE]/80 backdrop-blur-lg rounded-2xl p-6 flex flex-col gap-4 max-lg:p-[20px] max-sm:p-[15px] max-sm:rounded-[10px] ">
                  <img
                    src={quoteImg}
                    alt="quote"
                    className=" w-[44px] h-[44px] max-sm:rounded-[10px] max-sm:w-[35px] max-sm:w-[35px]"
                  />
                  <p className=" font-dm italic text-[18px] leading-[29px] text-white/80  max-sm:leading-[26px]">
                    {" "}
                    "TechnoDeviser enhanced our digital presence. Social media
                    grew by 300% in six months, and lead quality improved with
                    AI campaigns."{" "}
                  </p>
                  <div className=" flex flex-col gap-1 ">
                    <span className=" font-dm font-semibold text-[18px] leading-[23px] text-white ">
                      {" "}
                      Ahmed Al-Farsi{" "}
                    </span>
                    <p className=" font-dm font-light text-[16px] leading-[25px] text-white  max-sm:leading-[24px]">
                      {" "}
                      Operations Manager, Al Farsi Logistics{" "}
                    </p>
                  </div>
                </div>
              </div>
              {/* Main Image */}
              <div>
                {" "}
                <img src={groupImg} alt="group" className=" rounded-2xl  max-sm:rounded-[10px]" />
              </div>
            </div>
            {/* RIGHT SECTION */}
            <div className=" w-[calc(50%_-_25px)] max-xl:w-[calc(50%_-_15px)] max-md:w-full">
              <h2 className=" font-instrument font-bold text-[52px] leading-[62px] text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                {" "}
                Partnering in Your Success, Every Step of the Way.{" "}
              </h2>
              <div className=" my-5 mb-[30px] max-xl:mb-[20px] max-md:mb-[15px]">
                <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80  max-sm:text-[16px] max-sm:leading-[24px]">
                  {" "}
                  <strong>
                    {" "}
                    Founded in 2016, TechnoDeviser is an AI-powered digital
                    agency with a simple belief:{" "}
                  </strong>{" "}
                  your success is our success. We combine deep technical
                  expertise with genuine business understanding — always working
                  as a partner, never just a vendor.{" "}
                </p>
                {/* Counter Box */}
                <div className=" flex items-center gap-4 my-6 p-4 max-w-[493px] rounded-tl-lg rounded-bl-lg border-l border-[#217EB9] bg-gradient-to-r from-[#0080BE]/10 to-transparent  max-lg:my-[20px] max-md:max-w-full max-md:my-[15px]">
                  <div>
                    <span className=" font-instrument font-bold text-[42px] leading-[50px] text-[#111] max-xl:text-[40px] max-xl:leading-[48px]  max-lg:text-[34px] max-lg:leading-[42px] max-md:text-[28px] max-md:leading-[34px]">
                      {" "}
                      50+{" "}
                    </span>
                  </div>
                  <h6 className=" font-dm font-normal text-[20px] leading-[30px] text-[#111] max-lg:text-[18px] max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    specialists in design, development, marketing & AI{" "}
                  </h6>
                  
                </div>
                <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-sm:text-[16px] max-sm:leading-[24px] ">
                  {" "}
                  For over 8 years, we've helped businesses in various sectors
                  build digital products that people love. Our team works in
                  integrated squads, ensuring every project has the right expert
                  at the right stage.{" "}
                </p>
              </div>
              <a
                href="#"
                className=" inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px]"
              >
                {" "}
                More About Us{" "}
              </a>
            </div>
          </div>
        </div>
      </section>
      {/*************  Partnering section end here ************/}

      {/*************  AI-Driven section start from here  ************/}
      <section
        className=" relative py-[120px] bg-cover bg-center bg-no-repeat max-xl:py-[100px] max-lg:py-[90px]  max-md:py-[70px] max-md:py-[70px] max-sm:py-[50px] max-sm::py-[50px]"
        style={{ backgroundImage: `url(${servicesBg})` }}
      >
        <div className=" absolute inset-0 bg-black/40 " />
        <div className=" relative max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className=" flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP */}
            <div className=" flex items-center gap-[30px] max-sm:gap-[15px] flex-wrap">
              <div className=" w-[calc(100%_-_584px)] max-lg:w-[calc(50%_-_15px)] max-sm:w-full ">
                <h2 className=" max-w-[734px] font-instrument font-bold text-[52px] leading-[62px] text-white  max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  {" "}
                  AI-Driven Services Built Around Your Business{" "}
                </h2>
              </div>
              <div className=" w-[554px] pl-4 border-l-2 border-[#217EB9] max-lg:w-[calc(50%_-_15px)] max-sm:w-full ">
                <p className=" font-dm text-[18px] leading-[29px] text-white  max-sm:text-[16px] max-sm:leading-[24px] max-md:leading-[26px]">
                  {" "}
                  Every service we offer is enhanced with AI-powered tools — so
                  you get faster delivery, smarter campaigns, and outcomes that
                  scale with your growth.{" "}
                </p>
              </div>
            </div>
            {/* BOXES */}
            <div className=" flex flex-wrap gap-x-[40px] items-center max-xl:gap-x-[30px] max-lg:gap-x-[20px] max-sm:gap-[15px] justify-center">
              {services.map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className=" relative w-[calc(25%_-_30px)] rounded-xl overflow-hidden group max-xl:w-[calc(25%_-_22.5px)] max-lg:w-[calc(33.33%_-_13.33px)] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full max-sm:rounded-[10px]"
                  style={{ WebkitMaskImage: window.innerWidth <= 767 ? "none" : `url(${item.mask})`, maskImage: window.innerWidth <= 767 ? "none" : `url(${item.mask})`, WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskSize: "100% 100%", maskSize: "100% 100%", }}
                >
                  <img
                    src={item.img}
                    className=" w-full aspect-[390/485] object-cover transition-all duration-500 group-hover:scale-110 "
                  />
                  {/* Overlay */}
                  <div className=" absolute inset-0 bg-gradient-to-b from-transparent via-black/70 to-[#111] transition-all duration-500 group-hover:bg-gradient-to-b group-hover:from-transparent group-hover:via-[#0080be]/70 group-hover:to-[#111]" />
                  <div className=" absolute bottom-[44px] left-1/2 -translate-x-1/2 w-[calc(100%_-_48px)] z-10 flex flex-col gap-5  max-xl:gap-[20px]  max-lg:w-[calc(100%_-_48px)] max-sm:gap-[15px] max-sm:w-[calc(100%_-_30px)]">
                    <div className=" w-[52px] h-[52px] rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-transparent transition-all duration-300 group-hover:bg-[#217EB9] group-hover:border-white max-xl:w-[40px] max-xl:h-[40px] max-sm:w-[30px] max-sm:h-[30px]">
                      <img src={arrow} className="w-5 h-5 max-xl:w-4 max-xl:w-4 max-sm:w-3 max-sm:w-3"/>
                    </div>
                    <div className=" flex flex-col gap-1 ">
                      <h3 className=" font-instrument font-semibold text-[28px] leading-[36px] text-white  max-xl:text-[22px] max-xl:leading-[30px] max-lg:text-[18px] max-lg:leading-[26px]">
                        {" "}
                        {item.title}{" "}
                      </h3>
                      <p className=" font-dm text-[18px] leading-[29px] text-white opacity-0 hidden transition-all duration-300 group-hover:block group-hover:opacity-100  max-xl:text-[16px] max-xl:leading-[24px]">
                        {" "}
                        We simplify journeys into intuitive experiences using AI
                        and usability testing for effortless interfaces.{" "}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/************* AI-Driven section End here  ************/}

      {/*************  Innovative AI start here   ************/}
      <section
        className=" overflow-hidden relative py-[120px] bg-cover bg-no-repeat bg-center bg-[url('/images/Ellipse_sec-1.png')] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] "
        style={{ backgroundImage: `url(${ellipseBs})` }}
      >
        <div className=" max-w-[1720px] mx-auto px-5  max-sm:px-[15px]">
          <div className=" flex flex-col gap-[44px]  max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP TITLE */}
            <div className=" max-w-[656px] mx-auto w-full ">
              <h2 className=" text-center font-instrument font-bold text-[52px] leading-[62px] text-[#111111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                {" "}
                How We Build Innovative AI Solutions{" "}
              </h2>
            </div>
            {/* STEPS */}
          <div className="relative  flex flex-wrap gap-[91px] max-xl:gap-[30px] max-sm:gap-y-[20px] before:content-['']  max-md:before:content-none max-md:after:content-none before:absolute before:top-[22.5px] before:right-full before:w-screen before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat before:bg-[length:100%_100%] before:bg-center before:z-[1] after:content-[''] after:absolute after:top-[22.5px] after:left-full after:w-screen after:h-[1px] after:bg-[image:var(--line-bg)] after:bg-no-repeat after:bg-[length:100%_100%] after:bg-center after:z-[1] max-sm:gap-[15px]" style={ { "--line-bg": `url(${stepLine})`, } as React.CSSProperties } >
              {/* STEP 1 */}
              <div className=" relative w-[calc(25%-68.25px)] max-xs:w-full max-md:w-[calc(50%-15px)] max-sm:w-[calc(50%-7.5px)] max-xl:w-[calc(25%-22.5px)] flex flex-col items-center gap-6 max-xl:gap-[20px] max-md:before:content-none before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] max-xl:before:w-[calc(100%+30px)]; before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat max-sm:gap-[15px]">
                <div className=" inline-flex relative z-[2] ">
                  <span className=" font-instrument font-medium text-[22px] leading-[26px] text-center capitalize text-[#217EB9] max-sm:text-[16px] max-sm:leading-[20px] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px] max-sm:px-[20px] max-sm:py-[5px]">
                    {" "}
                    Step-01{" "}
                  </span>
                </div>
                <div className=" flex flex-col items-center gap-2 ">
                  <h6 className=" font-instrument font-semibold text-[24px] leading-[31px] text-center text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                    {" "}
                    Discover & Define{" "}
                  </h6>
                  <p className=" font-dm font-normal text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px] ">
                    {" "}
                    We deep-dive into your goals, audience, and competitive
                    landscape, and market trends. AI analysis surfaces hidden
                    opportunities others miss.{" "}
                  </p>
                </div>
              </div>
              {/* STEP 2 */}
              <div className=" relative w-[calc(25%-68.25px)] max-xs:w-full max-xl:w-[calc(25%-22.5px)] max-sm:w-[calc(50%-7.5px)] max-sm:gap-[15px] max-md:w-[calc(50%-15px)] max-xl:before:w-[calc(100%+30px)] max-md:before:content-none flex flex-col items-center gap-6 max-xl:gap-[20px]  before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat ">
                <div className="inline-flex relative z-[2]">
                  <span className=" font-instrument font-medium text-[22px] max-sm:px-[20px] max-sm:py-[5px] leading-[26px]  max-sm:text-[16px] max-sm:leading-[20px] text-center text-[#217EB9] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px]">
                    {" "}
                    Step-02{" "}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <h6 className=" font-instrument font-semibold text-[24px] leading-[31px] max-sm:text-[18px] max-sm:leading-[26px] text-center text-[#111111]  max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px]">
                    {" "}
                    Strategy & Design{" "}
                  </h6>
                  <p className=" font-dm text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px] ">
                    {" "}
                    Our team crafts the architecture, UX wireframes, and content
                    strategy — with AI-assisted prototyping to validate before
                    full build.{" "}
                  </p>
                </div>
              </div>
              {/* STEP 3 */}
              <div className=" relative w-[calc(25%-68.25px)] max-xs:w-full max-xl:before:w-[calc(100%+30px)] max-sm:w-[calc(50%-7.5px)] max-sm:gap-[15px]  max-md:w-[calc(50%-15px)] max-xl:w-[calc(25%-22.5px)] flex flex-col items-center gap-6 max-xl:gap-[20px] max-md:before:content-none before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat ">
                <div className="inline-flex relative z-[2]">
                  <span className=" font-instrument font-medium text-[22px] max-sm:px-[20px] max-sm:py-[5px]  max-sm:text-[16px] max-sm:leading-[20px] leading-[26px] text-[#217EB9] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px]">
                    {" "}
                    Step-03{" "}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <h6 className=" font-instrument font-semibold text-[24px] leading-[31px] max-sm:text-[18px] max-sm:leading-[26px] text-center text-[#111111]  max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px]">
                    {" "}
                    Build & Integrate{" "}
                  </h6>
                  <p className=" font-dm text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px] ">
                    {" "}
                    We ship in focused sprints with demos at every milestone.
                    AI-powered workflows ensure nothing slips—quality stays
                    high, deadlines stay real.{" "}
                  </p>
                </div>
              </div>
              {/* STEP 4 */}
              <div className=" relative w-[calc(25%-68.25px)] max-xs:w-full max-xl:w-[calc(25%-22.5px)] max-sm:gap-[15px] max-sm:w-[calc(50%-7.5px)] max-md:w-[calc(50%-15px)] flex flex-col items-center gap-6 max-xl:gap-[20px] max-md:before:content-none  before:content-[''] before:absolute before:top-[22.5px] before:right-0 before:w-[calc(100%+91px)] before:h-[1px] before:bg-[image:var(--line-bg)] before:bg-no-repeat">
                <div className="inline-flex relative z-[2]">
                  <span className=" font-instrument font-medium text-[22px] max-sm:px-[20px] max-sm:py-[5px] leading-[26px] text-[#217EB9] bg-[#E6F5FF] rounded-full px-[28px] py-[10px] max-xl:text-[20px] max-xl:leading-[24px] max-md:text-[18px] max-md:leading-[22px] max-sm:text-[16px] max-sm:leading-[20px]">
                    {" "}
                    Step-04{" "}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <h6 className=" font-instrument font-semibold text-[24px] max-sm:text-[18px] max-sm:leading-[26px] leading-[31px] text-center text-[#111111]  max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px]">
                    {" "}
                    Launch & Scale{" "}
                  </h6>
                  <p className=" font-dm text-[18px] leading-[27px] text-center text-[#111111] max-sm:text-[16px] max-sm:leading-[24px] ">
                    {" "}
                    Go live with confidence. Post-launch, we monitor, optimise,
                    and iterate using real data to keep your digital presence
                    growing.{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*************  Innovative AI end here   ************/}
      {/******** Building AI-Powered section start from here ************/}
      <section className="relative py-[120px] bg-cover bg-center bg-no-repeat max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]" style={{ backgroundImage: `url(${PortfolioOption})`, }} >
        <div className="relative max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP SECTION */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-[30px] max-sm:gap-[15px]">
              <div className="w-[calc(100%-584px)] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <h2 className="max-w-[766px] font-instrument font-bold text-[52px] leading-[62px] text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px]">
                  Building AI-Powered Solutions That Drive Innovation
                </h2>
              </div>

              <div className="w-[554px] pl-4 relative border-l-2 border-[#217EB9] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <p className="font-dm text-[18px] leading-[29px] text-white max-lg:leading-[26px] max-sm:text-[16px]  max-sm:leading-[24px]">
                  Explore our portfolio of innovative digital solutions crafted
                  to deliver measurable results and lasting business impact.
                </p>
              </div>
            </div>

            {/* PROJECT GRID */}
            <div className="grid grid-cols-1 grid-cols-[310px_minmax(0,1fr)_390px] gap-[40px] items-start max-xl:gap-[30px] max-xl:grid-cols-[250px_minmax(0,1fr)_300px] max-lg:grid-cols-[220px_minmax(0,1fr)_270px] max-lg:gap-[20px] max-md:grid-cols-1">
              {/* LEFT CATEGORY TABS */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-[#217EB9]/20 backdrop-blur-[16px] flex flex-col gap-6 max-xl:gap-[15px]  max-lg:gap-[10px] max-sm:p-[15px] max-sm:rounded-[10px]">
                {projectCategories.map((category) => {
                  const isActive = activeCategory === category.value;

                  return (
                    <button type="button" key={category.value} onClick={() => handleCategoryChange(category.value)} className={` w-full px-5 py-2 max-xl:px-4 text-left rounded border-l-2 font-dm text-[20px] leading-[32px] text-white transition-all duration-300 max-xl:text-[18px] max-xl:leading-[26px] max-lg:text-[16px] max-lg:leading-[24px] ${ isActive ? "bg-[#217EB9]/50 border-[#217EB9]" : "border-transparent hover:bg-[#217EB9]/50 hover:border-[#217EB9]" } `} >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* MAIN PROJECT CARD */}
              <article
                key={activeProject.id}
                className="overflow-hidden bg-white/[0.04] border border-[#217EB9]/20 rounded-2xl backdrop-blur-[16px] max-sm:rounded-[10px]"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden bg-black">
                  <img
                    src={activeProject.img}
                    alt={activeProject.title}
                    className="w-full aspect-[892/534] object-cover transition-all duration-500 hover:scale-105"
                  />

                  <a
                    href={activeProject.link}
                    className="absolute right-[40px] bottom-[40px] max-xl:right-[20px] max-xl:bottom-[20px] max-sm:right-[15px] max-sm:bottom-[15px]  w-[118px] h-[118px] max-xl:w-[90px] max-xl:h-[90px] max-lg:w-[70px] max-lg:h-[70px] flex items-center justify-center rounded-full border border-white bg-[#217EB9] text-white font-instrument font-medium text-[32px] hover:bg-black transition-all duration-300 max-xl:text-[22px] max-lg:text-[18px]"
                  >
                    View
                  </a>
                </div>

                {/* CONTENT */}
                <div className="flex flex-wrap lg:flex-nowrap justify-between gap-6 p-[32px_30px_24px] max-xl:p-[20px] max-lg:gap-[15px]">
                  <div className="max-w-[320px] flex flex-col gap-2 max-md:max-w-full">
                    <h2 className="font-instrument font-semibold text-[32px] leading-[45px] text-white max-xl:text-[26px] max-xl:leading-[34px] max-lg:text-[22px] max-lg:leading-[30px] max-sm:text-[20px] max-sm:leading-[28px]">
                      {activeProject.title}
                    </h2>

                    <p className="font-dm text-[18px] leading-[29px] text-white/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-start lg:justify-end items-center gap-4 max-xl:gap-[5px]">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1 rounded-full bg-white/10 text-white font-dm text-[16px] max-xl:text-[14px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              {/* RIGHT PROJECT TABS */}
              <div className="flex flex-col gap-4">
                {filteredProjects.slice(0, 4).map((project) => {
                  const isActive = activeProject.id === project.id;

                  return (
                    <button
                      type="button"
                      key={project.id}
                      onClick={() => handleProjectChange(project.id)}
                      className={`
                  grid
                  grid-cols-[151px_1fr]
                  gap-4
                  items-center
                  p-3
                  rounded-lg
                  bg-white/[0.08]
                  border
                  transition-all
                  duration-300
                  text-left
                  max-xl:grid-cols-[100px_1fr]
                  max-lg:grid-cols-[80px_1fr]
                  ${
                    isActive
                      ? "border-[#217EB9] bg-[#217EB9]/20"
                      : "border-white/10 hover:border-[#217EB9]"
                  }
                `}
                    >
                      <img
                        src={project.img}
                        alt={project.title}
                        className="w-[151px] h-[117px] object-cover rounded max-xl:w-[100px] max-xl:h-[80px] max-lg:w-[80px] max-lg:h-[60px]"
                      />

                      <span className="flex flex-col gap-2 max-lg:gap-[2px]">
                        <span className="font-instrument font-semibold text-[24px] leading-[29px] text-white  max-xl:text-[22px] max-lg:text-[20px] max-lg:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                          {project.title}
                        </span>

                        <span className="font-dm text-[16px] text-white max-lg:text-[14px]">
                          {project.sub}
                        </span>
                      </span>
                    </button>
                  );
                })}

                {filteredProjects.length === 0 && (
                  <p className="text-white font-dm">
                    No projects found in this category.
                  </p>
                )}

                <a
                  href="#"
                  className="w-fit mt-4 px-5 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] max-lg:py-2 max-sm:text-[16px] max-lg:mt-[10px]"
                >
                  View All Projects
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/******** Building AI-Powered section end here ************/}
      {/******** latest ai start here ************/}
      <section className="relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        {" "}
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          {" "}
          <div className=" flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* Heading */}
            <div className="">
              <h2 className=" text-center font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111111]  max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px] ">
                {" "}
                AI Solutions for Every Industry{" "}
              </h2>
            </div>
            {/* Boxes */}
            <div className=" flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
              {aiSolutions.map((item, index) => (
                <div
                  key={index}
                  className=" w-[calc(20%_-_32px)] flex flex-col items-center px-[63.4px] pt-6 pb-4 gap-4 bg-[rgba(33,126,185,0.04)] rounded-xl max-xl:w-[calc(20%_-_24px)] max-xl:p-[30px] max-lg:p-[20px] max-lg:w-[calc(20%_-_16px)] max-lg:gap-[15px] max-md:w-[calc(33.33%_-_13.33px)] max-sm:w-[calc(50%_-_7.5px)] max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[10px]"
                >
                  <img
                    src={item.img}
                    alt="ai-icon"
                    className=" w-[64px] h-[64px] object-cover max-lg:w-[40px] max-lg:h-[40px] max-sm:w-[35px] max-sm:h-[35px]"
                  />
                  <p className=" font-instrument font-medium text-[24px] leading-[34px] text-center text-[#111111] max-xl:text-[20px] max-xl:leading-[28px] max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                    {" "}
                    {item.title}{" "}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/******** latest ai  End here ************/}

      {/******** our_goal-section start here  ************/}
      <section
        className=" relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:backdrop-blur-[12px] before:bg-[rgba(17,17,17,0.4)] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${goalBg})` }}
      >
        <div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
          <div className=" relative flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* TOP CONTENT */}
            <div className=" flex flex-wrap items-center gap-[282px] max-xxl:gap-[60px] max-xl:gap-[30px] max-sm:gap-[15px]">
              <div className=" w-[calc(100%_-_1022px)] max-xxl:w-[calc(100%_-_710px)] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <h2 className=" font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  {" "}
                  Your Goal is Our Interest. AI is Our Advantage.{" "}
                </h2>
              </div>
              <div className=" w-[740px] flex flex-col gap-5 max-xxl:w-[650px] max-xl:w-[calc(50%-15px)] max-sm:w-full">
                <p className=" font-dm font-normal text-[18px] leading-[29px] text-white pl-[14px] border-l-2 border-[#217EB9] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  {" "}
                  We embed AI into the way we work — not as a buzzword, but as a
                  real accelerator for faster timelines, sharper insights, and
                  better outcomes for your business.{" "}
                </p>
              </div>
            </div>
            {/* BOXES */}{" "}
            <div className=" flex flex-wrap gap-10 max-xl:gap-[30px] max-lg:gap-[20px] justify-center max-sm:gap-[15px]">
              {" "}
              {goals.map((item, index) => (
                <div
                  key={index}
                  className="w-[calc(25%_-_30px)] p-8 bg-[rgba(33,126,185,0.5)] backdrop-blur-[16px] rounded-2xl flex flex-col gap-5 max-xl:w-[calc(25%_-_22.5px)]  max-xl:p-[20px] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:p-[15px] max-sm:gap-[15px] max-sm:rounded-[10px] max-sm:w-[calc(50%_-_7.5px)] max-xs:w-full"
                >
                  <div className="inline-flex">
                    {" "}
                    <img
                      src={item.icon}
                      alt="icon"
                      className=" w-[72px] h-[72px] max-xl:w-[60px] max-xl:h-[60px] max-md:w-[50px] max-md:h-[50px] max-sm:w-[40px] max-sm:h-[40px]" 
                    />{" "}
                  </div>
                  <div className=" flex flex-col gap-2 ">
                    <h4 className=" font-instrument font-semibold text-[24px] leading-[34px] text-white max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
                      {" "}
                      {item.title}{" "}
                    </h4>
                    <p className=" font-dm font-normal text-[18px] leading-[27px] text-white opacity-70 max-sm:text-[16px] max-sm:leading-[24px]">
                      {" "}
                      {item.text}{" "}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/******** Our_goal-section end here ************/}

      {/**** ai_tech-section start here ************/}
      <section
        className="relative bg-cover bg-no-repeat pb-[60px] max-sm:pb-[50px]"
        style={{ backgroundImage: `url(${ellipseBg})` }}
      >
        <div className="max-w-[1480px] mx-auto relative pt-[365px] pb-[304px] px-5 max-xl:pt-[220px] max-xl:pb-[220px] max-lg:pt-[160px] max-lg:pb-[160px] max-md:pt-[120px] max-md:pb-[120px] max-sm:pt-[50px] max-sm:pb-[50px] max-sm:px-[15px]">
          <img
            src={logoAll}
            alt=""
            className="absolute inset-0 w-full h-full object-contain pointer-events-none max-sm:hidden"
          />
          <div className="relative z-[2] max-w-[637px] mx-auto flex flex-col items-center gap-3 max-xl:max-w-[500px] max-lg:max-w-[400px] max-md:max-w-[350px] max-sm:max-w-full">
            <h2 className="text-center font-instrument font-bold text-[52px] leading-[62px] capitalize text-[#111] max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[32px]">
              {" "}
              AI-Powered Technologies We Use{" "}
            </h2>
            <p className="text-center font-dm font-normal text-[18px] leading-[29px] text-[#111]/70 max-md:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
              {" "}
              We use top frameworks, cloud platforms, and AI tools to create
              scalable, high-performance digital products for your
              business.{" "}
            </p>
          </div>
        </div>

        {/* Logo marquee */}
        <div className="logo-marquee relative overflow-hidden ">
          {/* Left fade */}
          <div
            className="absolute left-0 top-0 w-[419px] max-w-[25%] h-full bg-no-repeat bg-cover bg-left z-[10] pointer-events-none max-lg:w-[100px] max-sm:hidden"
            style={{ backgroundImage: `url(${leftFade})` }}
          />
          {/* Right fade */}
          <div
            className="absolute right-0 top-0 w-[419px] max-w-[25%] h-full bg-no-repeat bg-cover bg-right z-[10] pointer-events-none max-lg:w-[100px] max-sm:hidden"
            style={{ backgroundImage: `url(${rightFade})` }}
          />
          <div className="logo-marquee-track">
            {/* First logo group */}
            <div className="logo-marquee-group">
              {logos.map((item, index) => (
                <div
                  key={`first-${item.name}-${index}`}
                  className="flex items-center gap-3 shrink-0 whitespace-nowrap max-md:gap-[5px]"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-full max-md:w-[40px] max-md:h-[40px]"
                  />
                  <span className="font-dm font-normal text-[18px] leading-[29px] text-[#111] max-md:text-[16px] max-md:leading-[24px]">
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
                  className="flex items-center gap-3 shrink-0 whitespace-nowrap  max-md:gap-[5px]"
                >
                  <img
                    src={item.img}
                    alt=""
                    className="w-16 h-16 object-cover rounded-full max-md:w-[40px] max-md:h-[40px]"
                  />
                  <span className="font-dm font-normal text-[18px] leading-[29px] text-[#111] max-md:text-[16px] max-md:leading-[24px]">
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
                  Our clients worldwide have witnessed tremendous growth in
                  their online presence and business performance. Here's what
                  they say about working with us.
                </p>
              </div>

              <div className="p-6 max-w-[372px] bg-[#217EB9] border border-[#217EB9]/30 rounded-xl flex flex-col gap-[44px] max-xl:gap-[30px] max-lg:gap-[20px] max-md:max-w-full max-lg:p-[20px] max-md:gap-[10px] max-sm:p-[15px] max-sm:rounded-[10px]">
                <div className="flex flex-col gap-4">
                  <img
                    src={clientImg}
                    alt="Our clients"
                    className="w-[236px] max-lg:w-[180px]"
                  />

                  <p className="font-dm text-[18px] leading-[29px] text-white max-lg:leading-[26px] max-sm:leading-[24px] max-sm:text-[16px]">
                    Over 15,000+ Attendees Connected Worldwide
                  </p>
                </div>

                <div className="flex flex-col gap-5 max-md:gap-[15px]">
                  <h4 className="font-instrument font-medium text-[20px] leading-[30px] text-white max-sm:text-[18px] max-sm:leading-[26px] " >
                    Client Experience Speak For Themselves
                  </h4>

                  <a
                    href="#"
                    className="font-instrument font-medium text-[20px] leading-[30px] text-[#217EB9] px-8 py-3 bg-white rounded-full w-fit max-sm:text-[16px] max-sm:leading-[24px] max-lg:text-[18px] max-lg:leading-[28px] max-lg:py-[7.5px] max-lg:px-[20px]"
                  >
                    View All
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT SLIDER */}
            <div className="relative w-full flex-wrap flex-1 min-w-0 h-[1052px] overflow-hidden max-md:w-full grid grid-cols-2 gap-4 gap-10 max-xl:h-[600px] max-xl:gap-[30px] max-lg:gap-[20px] max-lg:h-[500px] max-sm:gap-[15px] max-xs:grid-cols-1">
              {/* Decorative overlay */}
              <div
                className="pointer-events-none absolute inset-0 z-10 bg-no-repeat bg-cover bg-center"
                style={{ backgroundImage: `url(${secGoalBg})` }}
                aria-hidden="true"
              />

              {/* COLUMN 1: TOP TO BOTTOM */}
              <div className="review-slider-column ">
                <div className="review-slider-track review-slider-down">
                  {renderReviewCards("left-first")}
                  {renderReviewCards("left-second")}
                </div>
              </div>

              {/* COLUMN 2: BOTTOM TO TOP */}
              <div className="review-slider-column ">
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
        className="relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[12px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
        style={{ backgroundImage: `url(${readyBg})` }}
      >
        <div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
          <div className="relative flex flex-wrap gap-[52px] max-xl:gap-[30px] max-md:gap-[20px]">
            {/* Left Section */}
            <div className="w-[722px] flex flex-col gap-11 max-xl:gap-[30px] max-xl:w-[calc(50%-15px)] max-lg:gap-[20px] max-md:w-full max-sm:gap-[15px]">
              <div className="flex flex-col gap-4 max-ms:gap-[12px]">
                <h2 className="font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                  Ready to Build Something For Grow Your Business?
                </h2>

                <p className="font-dm font-normal text-[18px] leading-[29px] text-white max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                  Whether you have a clear brief or just an idea we'd love to
                  hear from you. Tell us what you're working on and we'll come
                  back with a plan, a timeline, and a straight answer.
                </p>
              </div>

              <div>
                <img
                  src={readyLeftImg}
                  alt="Ready to build"
                  className="rounded-2xl max-sm:rounded-[10px]"
                />
              </div>
            </div>

            {/* Right Form Section */}
            <div className="w-[calc(100%_-_774px)] p-10 bg-white rounded-2xl flex flex-col gap-6 max-xl:w-[calc(50%-15px)] max-lg:p-[20px] max-lg:gap-[15px] max-md:w-full max-sm:rounded-[10px] max-sm:p-[15px]">
              {/* Heading */}
              <div className="flex items-center gap-2">
                <h3 className="font-instrument font-semibold text-[24px] leading-[29px] text-[#111111] max-lg:leading-[30px] max-lg:text-[22px] max-sm:leading-[28px] max-sm:text-[20px]">
                  You are interested in
                </h3>
              </div>

              {/* Interest Box */}
              <div className="flex flex-wrap gap-4">
                <div className="w-[calc(20%_-_12.8px)] border border-[rgba(33,126,185,0.08)] rounded-lg bg-[rgba(33,126,185,0.08)] flex flex-col gap-1 justify-center items-center p-[11px]">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    {" "}
                    <rect
                      x="4"
                      y="5"
                      width="24"
                      height="22"
                      rx="3"
                      stroke="currentColor"
                      strokeWidth="2"
                    />{" "}
                    <path
                      d="M4 11H28M10 8H10.01M14 8H14.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />{" "}
                  </svg>

                  <p>Websites</p>
                </div>
              </div>

              {/* Form */}
             <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-5">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Name"
                      autoComplete="name"
                      className={inputClassName("name")}
                      aria-invalid={Boolean(errors.name)}
                    />

                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email"
                      autoComplete="email"
                      className={inputClassName("email")}
                      aria-invalid={Boolean(errors.email)}
                    />

                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Ph No."
                      autoComplete="tel"
                      className={inputClassName("phone")}
                      aria-invalid={Boolean(errors.phone)}
                    />

                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write a message"
                      className={`${inputClassName(
                        "message"
                      )} h-[120px] resize-none`}
                      aria-invalid={Boolean(errors.message)}
                    />

                    {errors.message && (
                      <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-fit rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] px-8 py-3 font-medium text-white transition hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] disabled:cursor-not-allowed disabled:opacity-60 max-lg:px-[20px] max-lg:py-[10px] max-sm:py-[8px]"
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>

                  {statusMessage && (
                    <p
                      className={`text-sm ${
                        submitSucceeded ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {statusMessage}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/**** Ready section end here ****/}

      {/**** Latest section start here ****/}
      <section className="relative py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[52px] max-xl:gap-[30px] max-sm:gap-[20px]">
            {/* Top Section */}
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
                <div
                  key={`${item.title}-${index}`}
                  className="w-[calc(33.33%_-_26px)] max-xl:w-[calc(33.33%_-_20px)] max-lg:w-[calc(33.33%_-_13.33px)] max-md:w-[calc(50%_-_10px)] max-sm:w-full"
                >
                  <a
                    href="#"
                    className="block relative group transition-all duration-500 "
                  >
                    {/* Image */}
                    <div className="overflow-hidden rounded-xl max-sm:rounded-[10px]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full aspect-[534/450] object-cover transition-all duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 bg-white/80 backdrop-blur-[8px] rounded-lg w-[calc(100%_-_48px)] mx-auto -mt-[73px] relative flex flex-col gap-2 max-lg:p-[15px]">
                      <span className="font-instrument font-medium text-[16px] leading-[22px] uppercase text-[#111111]/70 max-lg:text-[14px] max-lg:leading-[20px]">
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
              <a
                href="#"
                className=" max-lg:py-2 max-sm:text-[16px] max-lg:text-[18px] max-lg:leading-[26px] font-instrument font-medium text-[20px] leading-[30px] text-white text-center px-8 py-3 rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-sm:leading-[24px] "
              >
                Explore More Blogs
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
