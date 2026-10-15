import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import tick from "../assets/images/tick.svg";
const TermsandConditions = () => {
  return (
    <>
      <Header />

      <section className="terms-main-outer p-[70px_0] max-sm:p-[50px_0]">
        <div className=" max-w-[1720px] mx-auto px-5 max-sm:px-[15px] ">
          <h1 className="  font-instrument font-bold text-[72px] leading-[120%] text-[#111111] max-xxl:text-[60px] max-xl:text-[48px] max-lg:text-[40px] max-md:text-[36px] max-sm:text-[32px] mb-[30px] max-sm:mb-[20px]">
            {" "}
            Terms and Conditions{" "}
          </h1>
           <div className="gap-[20px] flex flex-col max-sm:gap-[15px]">
          <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]"> {" "}These Terms and Conditions, along with privacy policy or other terms (“Terms”) constitute a binding agreement by and between TECHNO DEVISER, ( “Website Owner” or “we” or “us” or “our”) and you (“you” or “your”) and relate to your use of our website, goods (as applicable) or services (as applicable) (collectively, “Services”){" "} </p>
           <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]"> {" "}By using our website and availing the Services, you agree that you have read and accepted these Terms (including the Privacy Policy). We reserve the right to modify these Terms at any time and without assigning any reason. It is your responsibility to periodically review these Terms to stay informed of updates.{" "} </p>
           <p className=" font-dm text-[18px] leading-[29px] text-[#111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] font-bold"> {" "}The use of this website or availing of our Services is subject to the following terms of use:{" "} </p>
           <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                     To access and use the Services, you agree to provide true, accurate and complete information to us during and after registration, and you shall be responsible for all acts done through the use of your registered account.
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials offered on this website or through the Services, for any specific purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                      Your use of our Services and the websiteis solely at your own risk and discretion.. You are required to independently assess and ensure that the Services meet your requirements.
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                     The contents of the Website and the Services are proprietary to Us and you will not have any authority to claim any intellectual property rights, title, or interest in its contents.
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                     You acknowledge that unauthorized use of the Website or the Services may lead to action against you as per these Terms or applicable laws.
                    </span>
                  </li>

                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                     You agree to pay us the charges associated with availing the Services.
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                     You agree not to use the website and/ or Services for any purpose that is unlawful, illegal or forbidden by these Terms, or Indian or local laws that might apply to you.
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                     You agree and acknowledge that website and the Services may contain links to other third party websites. On accessing these links, you will be governed by the terms of use, privacy policy and such other policies of such third party websites.
                    </span>
                  </li>
                   <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                     You understand that upon initiating a transaction for availing the Services you are entering into a legally binding and enforceable contract with the us for the Services.
                    </span>
                  </li>
                   <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    You shall be entitled to claim a refund of the payment made by you in case we are not able to provide the Service. The timelines for such return and refund will be according to the specific Service you have availed or within the time period provided in our policies (as applicable). In case you do not raise a refund claim within the stipulated time, than this would make you ineligible for a refund.
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                    Notwithstanding anything contained in these Terms, the parties shall not be liable for any failure to perform an obligation under these Terms if performance is prevented or delayed by a force majeure event.
                    </span>
                  </li>
                   <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                   These Terms and any dispute or claim relating to it, or its enforceability, shall be governed by and construed in accordance with the laws of India.
                    </span>
                  </li>
                  <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                   All disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in Mohali, Punjab
                    </span>
                  </li>
                   <li className="gap-3 flex max-sm:gap-[8px]">
                    <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                    <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                   All concerns or communications relating to these Terms must be communicated to us using the contact information provided on this website.
                    </span>
                  </li>
                </ul>
              <h6 className="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">Contact Us</h6>
              <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] "> {" "}If you have any questions or concerns about these Terms and Conditions, please contact us at:{" "} </p>
              <h6 className="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">Techno Deviser</h6>
                      <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] "> {" "}Mohali <br/><a href="mailto:info@technodeviser.com">info@technodeviser.com</a>{" "} 
                </p>
                <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] "> {" "}By using our website and services, you acknowledge that you have read, understood, and agreed to these Terms and Conditions.{" "} 
                </p>
        </div>
        </div>
       
      </section>

      <Footer />
    </>
  );
};

export default TermsandConditions;
