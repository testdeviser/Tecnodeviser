import Header from "../components/Header/Header.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import Footer from "../components/Footer/Footer.tsx";
import StoreHeader from "../components/StoreHeader/StoreHeader.tsx";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import callIcon from "../assets/images/call-us.svg";
import mailIcon from "../assets/images/mail.svg";
import locationIcon from "../assets/images/location.svg";
import timeIcon from "../assets/images/time.svg";
import facebookIcon from "../assets/images/facebook.svg";
import linkedinNewIcon from "../assets/images/linkedin-new.svg";
import behanceIcon from "../assets/images/behance.svg";
import instaNewIcon from "../assets/images/insta-new.svg";
import dribbleIcon from "../assets/images/dribble.svg";

// store = true renders the store version (/products/contact) with the store
// header/footer. The main /contact-us page is unchanged.
const Contact = ({ store = false }: { store?: boolean }) => {
  return (
    <div>
      {store ? <StoreHeader /> : <Header />}
      {/************* Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
        <div className="container w-full max-w-[1100px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end  gap-[74px] max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-full pt-[84px] pb-[126px] flex flex-col gap-5 max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px] items-center">
              <div className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px] flex">
                <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sm:leading-[14px]">
                  {store ? "Contact" : "Contact Us"}
                </span>
              </div>

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5 max-w-[1130px]">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
                  {store
                    ? "Questions About Our Products?"
                    : "Let's Build Something Extraordinary Together"}
                </h1>

                <p className="font-['DM_Sans'] font-normal text-[20px] leading-[120%] text-[#111111cc] m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] text-center">
                  {store
                    ? "Need help choosing a product, a licence, or installation support? Send us a message and our team will get back to you."
                    : "Whether you're planning a new website, developing an AI-powered application, modernizing your existing platform, or exploring digital transformation, we're here to help. Tell us about your project, and our team will work with you to create intelligent digital solutions that drive measurable business growth."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      {/* contact section start from here */}
      <section className="abt_our-success-sec relative bg-cover bg-top bg-no-repeat py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px] bg-[url('/images/ContactForm.png')] before:absolute before:inset-0 before:h-full before:w-full before:bg-[rgba(17,17,17,0.4)] before:content-[''] before:backdrop-blur-[12px]">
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
                      Sector 75, Industrial Area Phase 8-A,<br/>
                      Sahibzada Ajit Singh Nagar, Punjab 140307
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
                      Mon-Fri: 9:30am - 6:30pm 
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
            <div className="flex w-[calc(100%-710px)] flex-col gap-[32px] rounded-[24px] bg-white p-[44px] max-xl:p-[30px] max-xl:gap-[20px] max-xl:w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-lg:p-[20px] max-lg:rounded-[20px] max-sm:w-full max-sm:gap-[15px] max-sm:p-[15px] max-sm:rounded-[10px]">
              <h3 className="font-['Instrument_Sans'] text-[44px] font-semibold leading-[120%] capitalize text-[#111111]  max-xl:text-[36px] max-xl:leading-[44px] max-lg:text-[26px] max-lg:leading-[34px] max-sm:text-[22px] max-sm:leading-[30px]">
                Feel free to write
              </h3>

              <ContactForm formOnly />
            </div>
          </div>
        </div>
      </section>

      {/* contact section end here */}

      {/********** Contact map section start from here  ***********/}
      <section className="contmap-outer py-[120px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]">
        <div className="container w-full max-w-[1080px] px-5 mx-auto max-sm:px-[15px]">
          <div className="w-full max-w-[1140px] h-[500px] rounded-[24px] m-[0_auto] overflow-hidden max-sm:rounded-[10px] max-md:h-[auto] max-md:aspect-[1/1]">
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

      {store ? <StoreFooter /> : <Footer />}
    </div>
  );
};

export default Contact;
