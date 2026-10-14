import Header from "../components/Header/Header.tsx";
import { useState } from "react";
import type { FormEvent } from "react";
import Footer from "../components/Footer/Footer.tsx";
import callIcon from "../assets/images/call-us.svg";
import mailIcon from "../assets/images/mail.svg";
import locationIcon from "../assets/images/location.svg";
import timeIcon from "../assets/images/time.svg";
import facebookIcon from "../assets/images/facebook.svg";
import linkedinNewIcon from "../assets/images/linkedin-new.svg";
import behanceIcon from "../assets/images/behance.svg";
import instaNewIcon from "../assets/images/insta-new.svg";
import dribbleIcon from "../assets/images/dribble.svg";

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const phone = value("phone");
    const payload = {
      name: `${value("first_name")} ${value("last_name")}`.trim(),
      email: value("email"),
      phone: phone.startsWith("+") ? phone : `${value("country_code")}${phone}`,
      message: value("message"),
      interests: ["General enquiry"],
    };
    setSending(true);
    setStatus("");
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/contact.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!(response.headers.get("content-type") ?? "").includes("application/json")) {
        throw new Error("Contact service is unavailable. Please try again later.");
      }
      const result = await response.json() as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send your message. Please try again later.");
      }
      setStatus(result.message || "Your message has been sent successfully.");
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to send your message. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <Header />
      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
        <div className="container w-full max-w-[1100px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end  gap-[74px] max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px] flex">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sm:leading-[14px]">
                  Contact Us
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  Let's Build Something Extraordinary Together
                </h1>

                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  Whether you're planning a new website, developing an
                  AI-powered application, modernizing your existing platform, or
                  exploring digital transformation, we're here to help. Tell us
                  about your project, and our team will work with you to create
                  intelligent digital solutions that drive measurable business
                  growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/* contact section start from here */}
      <section className="abt_our-success-sec relative bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[url('/tecno-new/images/ContactForm.png')] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px]">
        <div className="container mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="relative flex gap-[40px] max-xl:gap-[30px] max-lg:gap-[20px] max-sm:gap-[15px] flex-wrap">
            {/* Left Section */}
            <div className="flex w-[670px] flex-col gap-[32px] rounded-[24px] bg-white p-[64px] max-xl:p-[30px] max-xl:gap-[20px] max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-lg:rounded-[20px] max-sm:w-full max-sm:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
              <h3 className="font-['Instrument_Sans'] text-[44px] font-semibold leading-[120%] capitalize text-[#111111] max-xl:text-[36px] max-xl:leading-[44px] max-lg:text-[26px] max-lg:leading-[34px] max-sm:text-[22px] max-sm:leading-[30px]">
                Get in Touch
              </h3>

              <div className="flex flex-wrap gap-y-[40px] max-xl:gap-y-[20px] max-sm:gap-[15px]">
                {/* Call Us */}
                <div className="flex w-1/2 gap-[12px] max-lg:w-full max-sm:gap-[10px]">
                  <div className="h-[40px] w-[40px] shrink-0 max-sm:h-[35px] max-sm:w-[35px]">
                    <img
                      src={callIcon}
                      alt="icon"
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex w-[calc(100%-52px)] flex-col gap-[4px] max-sm:w-[calc(100%-45px)] ">
                    <h6 className="font-['Instrument_Sans'] text-[16px] font-semibold leading-[20px] capitalize text-[#111111]">
                      Call us
                    </h6>

                    <a
                      href="tel:+918699449777"
                      className="font-['DM_Sans'] text-[18px] font-normal leading-[150%] text-[#111111] opacity-70 transition-all duration-300 ease-in-out hover:opacity-100 max-md:text-[16px] max-md:leading-[24px]"
                    >
                       +918699449777
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex w-1/2 gap-[12px] max-lg:w-full max-sm:gap-[10px]">
                  <div className="h-[40px] w-[40px] shrink-0 max-sm:h-[35px] max-sm:w-[35px]">
                    <img
                      src={mailIcon}
                      alt="icon"
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex w-[calc(100%-52px)] flex-col gap-[4px] max-sm:w-[calc(100%-45px)] ">
                    <h6 className="font-['Instrument_Sans'] text-[16px] font-semibold leading-[20px] capitalize text-[#111111]">
                      Email
                    </h6>

                    <a
                      href="mailto:info@technodeviser.com"
                      className="font-['DM_Sans'] text-[18px] font-normal leading-[150%] text-[#111111] opacity-70 transition-all duration-300 ease-in-out hover:opacity-100 max-md:text-[16px] max-md:leading-[24px]"
                    >
                      info@technodeviser.com
                    </a>
                  </div>
                </div>

                {/* Office Location */}
                <div className="flex w-full gap-[12px] max-sm:gap-[10px]">
                  <div className="h-[40px] w-[40px] shrink-0 max-sm:h-[35px] max-sm:w-[35px]">
                    <img
                      src={locationIcon}
                      alt="icon"
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex w-[calc(100%-52px)] flex-col gap-[4px] max-sm:w-[calc(100%-45px)] ">
                    <h6 className="font-['Instrument_Sans'] text-[16px] font-semibold leading-[20px] capitalize text-[#111111]">
                      Office Location
                    </h6>

                    <a
                      href="https://maps.app.goo.gl/xPmWM2C6MWoyrRk78"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-['DM_Sans'] text-[18px] font-normal leading-[150%] text-[#111111] opacity-70 transition-all duration-300 ease-in-out hover:opacity-100 max-md:text-[16px] max-md:leading-[24px]"
                    >
                      E-287 4th Floor, Sector 75, Industrial Area Phase 8-A,
                      Sahibzada Ajit Singh Nagar, Punjab 160055, India
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex w-full gap-[12px] max-sm:gap-[10px]">
                  <div className="h-[40px] w-[40px] shrink-0 max-sm:h-[35px] max-sm:w-[35px]">
                    <img
                      src={timeIcon}
                      alt="icon"
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex w-full flex-col gap-[4px]  w-[calc(100%-52px)]  max-sm:w-[calc(100%-45px)] ">
                    <h6 className="font-['Instrument_Sans'] text-[16px] font-semibold leading-[20px] capitalize text-[#111111]">
                      Business Hour
                    </h6>

                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[150%] text-[#111111] opacity-70 max-md:text-[16px] max-md:leading-[24px]">
                      Mon-Sat: 9:00am - 7:00pm <br /> Sun: 10:00am - 5:00pm
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex flex-wrap gap-[12px] max-lg:gap-[10px] max-sm:gap-[8px]">
                <a
                  href="https://www.facebook.com/technodeviser/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[44px] w-[44px] max-lg:h-[40px] max-lg:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                >
                  <img
                    src={facebookIcon}
                    alt="Facebook"
                    className="h-full w-full"
                  />
                </a>

                <a
                  href="https://www.linkedin.com/company/technodeviser/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[44px] w-[44px] max-lg:h-[40px] max-lg:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                >
                  <img
                    src={linkedinNewIcon}
                    alt="LinkedIn"
                    className="h-full w-full"
                  />
                </a>

                <a
                 href="https://www.behance.net/techno-deviser/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[44px] w-[44px] max-lg:h-[40px] max-lg:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                >
                  <img
                    src={behanceIcon}
                    alt="Behance"
                    className="h-full w-full"
                  />
                </a>

                <a
                  href="https://www.instagram.com/technodeviser/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[44px] w-[44px] max-lg:h-[40px] max-lg:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                >
                  <img
                    src={instaNewIcon}
                    alt="Instagram"
                    className="h-full w-full"
                  />
                </a>

                <a
                  href="https://dribbble.com/TechnoDeviser/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[44px] w-[44px] max-lg:h-[40px] max-lg:w-[40px] max-sm:h-[35px] max-sm:w-[35px]"
                >
                  <img
                    src={dribbleIcon}
                    alt="Dribbble"
                    className="h-full w-full"
                  />
                </a>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex w-[calc(100%-710px)] flex-col gap-[32px] rounded-[24px] bg-[#217EB929] p-[44px] max-xl:p-[30px] max-xl:gap-[20px] max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-lg:rounded-[20px] max-sm:w-full max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
              <h3 className="font-['Instrument_Sans'] text-[44px] font-semibold leading-[120%] capitalize text-white  max-xl:text-[36px] max-xl:leading-[44px] max-lg:text-[26px] max-lg:leading-[34px] max-sm:text-[22px] max-sm:leading-[30px]">
                Feel free to write
              </h3>

              <form onSubmit={handleSubmit} className="mx-auto flex w-full flex-wrap justify-center gap-[20px] max-md:gap-[15px]">
                {/* First Name + Last Name */}
                <div className="flex w-full gap-[20px] max-md:gap-[15px] flex-wrap">
                  <input
                    type="text"
                    name="first_name"
                    placeholder="First Name"
                    required
                    className="h-[65px] w-[calc(50%-10px)] rounded-[8px] border border-cyan-900/70 bg-[#0d2633]/80 px-[20px] font-['DM_Sans'] text-[18px] font-normal leading-[140%] text-white outline-none transition placeholder:text-gray-300 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 max-lg:h-[50px] max-md:w-[calc(50%-7.5px)] max-md:text-[16px] max-md:leading-[24px] max-md:px-[15px] max-xs:w-full"
                  />

                  <input
                    type="text"
                    name="last_name"
                    placeholder="Last Name"
                    required
                    className="h-[65px] w-[calc(50%-10px)] rounded-[8px] border border-cyan-900/70 bg-[#0d2633]/80 px-[20px] font-['DM_Sans'] text-[18px] font-normal leading-[140%] text-white outline-none transition placeholder:text-gray-300 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 max-lg:h-[50px] max-md:w-[calc(50%-7.5px)] max-md:text-[16px] max-md:leading-[24px] max-md:px-[15px] max-xs:w-full"
                  />
                </div>

                {/* Email + Phone */}
                <div className="flex w-full gap-[20px] max-md:gap-[15px] flex-wrap">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    className="h-[65px] w-[calc(50%-10px)] rounded-[8px] border border-cyan-900/70 bg-[#0d2633]/80 px-[20px] font-['DM_Sans'] text-[18px] font-normal leading-[140%] text-white outline-none transition placeholder:text-gray-300 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 max-lg:h-[50px] max-md:w-[calc(50%-7.5px)] max-md:text-[16px] max-md:leading-[24px] max-md:pl-[15px] max-xs:w-full"
                  />

                  <div className="flex h-[65px] w-[calc(50%-10px)] overflow-hidden rounded-[8px] border border-cyan-900/70 bg-[#0d2633]/80 transition focus-within:border-cyan-400 focus-within:ring-1 focus-within:ring-cyan-400 max-lg:h-[50px] max-md:w-[calc(50%-7.5px)] max-xs:w-full">
                    <select
                      name="country_code"
                      aria-label="Country code"
                      className="border-none bg-transparent pl-4 pr-1 font-['DM_Sans'] text-[18px] font-normal leading-[140%] text-white outline-none max-md:text-[16px] max-md:leading-[24px]  max-md:px-[15px]"
                    >
                      <option value="+91" className="text-black">
                        🇮🇳
                      </option>
                      <option value="+1" className="text-black">
                        🇺🇸
                      </option>
                      <option value="+44" className="text-black">
                        🇬🇧
                      </option>
                    </select>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Ph No."
                      required
                      className="min-w-0 flex-1 border-none bg-transparent px-2 font-['DM_Sans'] text-[18px] leading-[140%] text-white outline-none placeholder:text-gray-300 max-md:text-[16px] max-md:leading-[24px]"
                    />
                  </div>
                </div>

                {/* Message */}
                <textarea
                  name="message"
                  rows={6}
                  minLength={10}
                  placeholder="Write a message..."
                  required
                  className="w-full resize-none rounded-[8px] border border-cyan-900/70 bg-[#0d2633]/80 px-[20px] py-3 font-['DM_Sans'] text-[18px] font-normal leading-[140%] text-white outline-none transition placeholder:text-gray-300 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 max-lg:h-[150px] max-md:text-[16px] max-md:leading-[24px]  max-md:px-[15px] max-sm:h-[120px]"
                />

                {/* Submit */}
                <div className="w-full pt-[12px] text-center max-sm:pt-[0]">
                  <button
                    type="submit"
                    disabled={sending}
                    className=" inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px] max-sm:px-[20px] cursor-pointer"
                  >
                    {sending ? "Sending…" : "Submit"}
                  </button>
                </div>
                {status && <p role="status" className="w-full text-center font-['DM_Sans'] text-white">{status}</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* contact section end here */}

      {/********** Contact map section start from here  ***********/}
      <section className="contmap-outer py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="w-full h-[850px] rounded-[24px] overflow-hidden max-sm:rounded-[10px] max-md:h-[auto] max-md:aspect-[1/1]">
            <iframe
              src="https://www.google.com/maps?q=Techknow+Deviser+Professional+Pvt.+Ltd.&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Techknow Deviser Professional Pvt. Ltd."
            />
          </div>
        </div>
      </section>

      {/******* Contact map section end here ********/}

      <Footer />
    </div>
  );
};

export default Contact;
