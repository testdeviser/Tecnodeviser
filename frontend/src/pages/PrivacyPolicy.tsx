import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import tick from "../assets/images/tick.svg";
const PrivacyPolicy = () => {
  return (
    <>
      <Header />

      <section className="terms-main-outer p-[70px_0] max-sm:p-[50px_0]">
        <div className=" max-w-[1720px] mx-auto px-5 max-sm:px-[15px] ">
          <h1 className="  font-instrument font-bold text-[72px] leading-[120%] text-[#111111] max-xxl:text-[60px] max-xl:text-[48px] max-lg:text-[40px] max-md:text-[36px] max-sm:text-[32px] mb-[30px] max-sm:mb-[20px]">
            {" "}
            Privacy Policy{" "}
          </h1>
          <div className="gap-[20px] flex flex-col max-sm:gap-[15px]">
            <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
              {" "}
              At Techno Deviser, privacy and confidentiality of information are extremely important to us, thus we do not divulge any of the information we might have received from you to a third party. Our clients also provide us with their data which means they trust us and we will always do our best to protect it. The following Privacy Policy gives you a clear and detailed understanding of how we obtain, process, store, and protect your information when transacting with our website, any services we offer, and any linked sites. We understand how valuable privacy is in today’s world and that is why we do our best to provide you with full control and transparency on how your data is being processed. Hence, we focus on implementing the best practices and security measures and observing nuances of securities and data protection legislation. When you know how we work, you know why it’s important to us that we can demonstrate all the ways you can safely and securely share your data with us privately. Our objective is to make your encounter as straightforward and safeguarded as possible when employing our services so you feel assured that your data is often treated responsibly.{" "}
            </p>
           
            <h5 class="font-['Instrument_Sans'] font-medium text-[36px] leading-[43px] capitalize text-[#111] m-0 mb-[4px] max-xl:text-[28px] max-xl:leading-[36px] max-lg:text-[24px] max-lg:leading-[29px]  max-sm:text-[20px] max-sm:leading-[26px]">
              Information We Collect
            </h5>
            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
              1. Personal Information:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  When placing an order, registering, or otherwise interacting with our representatives, clients provide their name, email, phone number, billing data and additional information if needed to fulfil the order.
                </span>
              </li>

              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  We may also solicit and collect information from our customers in cases of involvement in support interactions to enhance the quality of the services and support offered to meet your needs.
                </span>
              </li>
            </ul>
            
            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
              2. Non-Personal Information:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  To improve the performance of basic website parameters or individual utilization data like browser type, operating system, device type, IP address, geographical location and usage patterns of the end device can be gathered for general purposes.
                </span>
              </li>

              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 There is the prospect of using analytics to first understand users’ behaviours and potentially adapt or even tailor our services or products.
                </span>
              </li>
            </ul>

            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
              3. Cookies and Tracking Technologies:   
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  Using cookies and similar technologies, our website optimizes the administration of functioning processes, controls the traffic on the website, and informs about its visitors’ preferences. You can enable or even disable cookies through your browser and while doing so will affect the functionality of the site.
                </span>
              </li>
            </ul>
             <h5 class="font-['Instrument_Sans'] font-medium text-[36px] leading-[43px] capitalize text-[#111] m-0 mb-[4px] max-xl:text-[28px] max-xl:leading-[36px] max-lg:text-[24px] max-lg:leading-[29px]  max-sm:text-[20px] max-sm:leading-[26px]">
              How We Use Your Information
            </h5>
            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
              1. To Provide Services:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  We consider your information as vital for order fulfilment; account handling as well as bespoke service provision based on your needs.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  We guarantee that the data provided by you is used responsibly and only for the intended purpose.
                </span>
              </li>
            </ul>
            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
              2. To Enhance User Experience:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  Collecting data about users’ visits and their comments, we try to improve the website, services, and content to be more helpful to you.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  These findings are applied to make services more adaptive and to provide plain and easy-to-follow navigation.
                </span>
              </li>
            </ul>
             <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
              3. For Communication and Support:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  You shall also consent to receive communication through your contact details including updates and replies to your queries, and receive promotional offers or notifications based on your account activity, status or transactions.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  There is an option to change the way we communicate and unsubscribe from the promotional e-mails if you want to do that.
                </span>
              </li>
            </ul>
            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
             4. To Maintain Security and Prevent Fraud:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  We carefully track transactions, as well as user activities to prevent unauthorized access, fraud and unauthorized access to accounts.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  I can assure you that your data is protected through proper measures and practices of ethical and legal measures on security.
                </span>
              </li>
            </ul>
              <h5 class="font-['Instrument_Sans'] font-medium text-[36px] leading-[43px] capitalize text-[#111] m-0 mb-[4px] max-xl:text-[28px] max-xl:leading-[36px] max-lg:text-[24px] max-lg:leading-[29px]  max-sm:text-[20px] max-sm:leading-[26px]">
              Information We Collect
            </h5>
            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
             1. Third-Party Service Providers:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 We could share some data or information with our affiliated third parties including payment, hosting services, marketers’ analytics services etc. These entities are bound by legal requirements and have to protect sensitive and follow different protocols for data protection.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  Third parties with whom we share your data may receive your data only to enable them to do their work for us, and they are only allowed to process it in a way that has been authorised by our instructions. We make certain that such partners act in line with the set and applicable privacy laws and regulations.
                </span>
              </li>
            </ul>
            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
             2. Legal and Regulatory Compliance:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 It can be shared to respond effectively to legal obligations or demands, to administer and enforce company rules governing the use of Techno Deviser, and to protect our rights and the welfare of our users and the general public.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  We may also disclose your information if asked to do so by legal authorities, where such disclosure is required by national security or law enforcement policy, if needed and/or appropriate.
                </span>
              </li>
            </ul>
             <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
             3. Business Transfers and Partnerships:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 If there are mergers or acquisitions or if our business undergoes restructuring your information may be transferred to the acquiring organisation but only in accordance with the law and this Data Protection Policy.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  Your information may also be transferred to other entities if Techno Deviser is involved in a business transaction such as a merger or acquisition or if it sells some of or all of its assets. Before we share your information with another entity, we will, where required by law, inform you.
                </span>
              </li>
            </ul>
              <h5 class="font-['Instrument_Sans'] font-medium text-[36px] leading-[43px] capitalize text-[#111] m-0 mb-[4px] max-xl:text-[28px] max-xl:leading-[36px] max-lg:text-[24px] max-lg:leading-[29px]  max-sm:text-[20px] max-sm:leading-[26px]">
             Data Security Measures
            </h5>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 <strong className="text-[#000] opacity-100">Data Minimization:</strong> We only collect personal data that is necessary for our purposes of providing services.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 <strong className="text-[#000] opacity-100">Access Control:</strong> Information relating to users and customers is secure to minimize unauthorized access by persons who have no business with this information.
                </span>
              </li>
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 <strong className="text-[#000] opacity-100">Two-Factor Authentication (2FA): </strong> Users are free to set up multi-factor authentication features in a bid to enhance security while applying for an account.
                </span>
              </li>
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 <strong className="text-[#000] opacity-100">Data Anonymization and Pseudonymization:</strong> Personal data may be further processed with the aim of either anonymizing or pseudonymizing the information to improve the privacy of individuals.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 <strong className="text-[#000] opacity-100">Incident Response Plan: </strong> There is an organized IT security team that has the ability to identify, report and manage security threats or risks.
                </span>
              </li>
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 <strong className="text-[#000] opacity-100">Secure Third-Party Partnerships:</strong> It is also important to us that all third-party vendors meet high-security standards concerning your data.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 <strong className="text-[#000] opacity-100">Secure Data Disposal: </strong> The proper deletion is done on personal data that are no longer required so as to ensure that the information will not fall into the wrong hands.
                </span>
              </li>
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 <strong className="text-[#000] opacity-100">Regular Security Training: </strong>Security measures in our organization consist of staff training, which makes our staff receive consistent security training to consider new and better security practices and protect our organization against new forms of attacks.
                </span>
              </li>
            </ul>
               <h5 class="font-['Instrument_Sans'] font-medium text-[36px] leading-[43px] capitalize text-[#111] m-0 mb-[4px] max-xl:text-[28px] max-xl:leading-[36px] max-lg:text-[24px] max-lg:leading-[29px]  max-sm:text-[20px] max-sm:leading-[26px]">
             Your Rights and Choices
            </h5>
            <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
             1. Access and Update:
            </h6>
            <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                You can view or modify your information anytime since you created an account with our platform.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  In case you are having issues making updates directly, feel free to contact our support team to help you update your information or correct any wrong details.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  The law entitles you to demand your personal information that we keep, and we will give this information without delay.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  It is wise that you update your contact and payment details so that you do not have to be surprised when certain services are withheld or certain communications are severed.
                </span>
              </li>
            </ul>
             <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
             2. Data Portability and Deletion:
            </h6>
             <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                According to the regulation, we are able to forward your data in an accessible structured and machine-readable format to another provider at your request.

                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  ou have a right to erasure of your data at any one time provided there are no legal and contractual restraints. This therefore covers data that is no longer required for the purposes for which the data was originally collected.
                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  Any requests for the deletion of your data shall be affected within the shortest time possible, and you shall be notified of the same upon completion, failure to which you will be informed of the legal/lawful reasons why such data cannot be deleted.

                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  If there is a legal or technical impossibility in deleting the data, then we will provide you with the same reasons along with the measures we are adopting for data protection.

                </span>
              </li>
            </ul>
              <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
             3. Opt-Out and Preferences:
            </h6>
             <ul className="flex flex-col gap-[20px] w-full max-sm:gap-[15px]">
              <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                You can control your communications preference, including opting out of marketing e-mails by replying to any e-mail we have sent to you or by contacting us.

                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                  You can also choose the content of the notifications, updates and offers you wish to receive from us. This shall enable you to filter out the type of communication you want.

                </span>
              </li>
               <li className="gap-3 flex max-sm:gap-[8px]">
                <img src={tick} alt="" className="mt-1 h-5 w-5 shrink-0" />
                <span className="font-['DM_Sans'] text-[18px] font-normal leading-[160%] text-[#111] opacity-80 max-sm:text-[16px] max-sm:leading-[24px]">
                 To stop receiving further marketing communication you may also decline to provide certain data by changing your browser settings.
                </span>
              </li>
            </ul>
              <h5 class="font-['Instrument_Sans'] font-medium text-[36px] leading-[43px] capitalize text-[#111] m-0 mb-[4px] max-xl:text-[28px] max-xl:leading-[36px] max-lg:text-[24px] max-lg:leading-[29px]  max-sm:text-[20px] max-sm:leading-[26px]">
             Children’s Privacy
            </h5>
             <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
              {" "}
             The services provided by Techno Deviser are aimed at computer users above the age of thirteen years. You will appreciate our commitment towards kids’ privacy and as a result, t we will not gather or request personal information from any child under the age of thirteen years. In case, we find that we have processed personal data of a child below the age of 13 years, we immediately erase the data. Parents and caregivers to supervise their Children and adolescents, and should not post anything on the internet without the permission of their parents. To the extent that we have collected personal information from a child under 13, we will delete the information, provided that we can verify the child’s identity. Besides, we make parental recommendations to teach children to be careful with their personal information and always ask for permission from parents before sharing any information with anybody. We are concerned about the safety and security of our users and more so the young persons who may be using our services. For further protection of children’s privacy, additional measures which include the use of age verification systems where necessary may be initiated to discourage those under 13 years from accessing our services. In case, we find that the user is below the age of 13 years and has submitted any of the personal data to us, then such data is deleted from our records as soon as possible. So far as we can, and where required by law, we aim to follow the provisions of the COPPA being in force in the United States and all the other related laws in the regions where this Company is located. To this end, we seek to deliver an environment that is free from risks, while offering an enjoyable experience for all users.

            {" "}
            </p>
              <h5 class="font-['Instrument_Sans'] font-medium text-[36px] leading-[43px] capitalize text-[#111] m-0 mb-[4px] max-xl:text-[28px] max-xl:leading-[36px] max-lg:text-[24px] max-lg:leading-[29px]  max-sm:text-[20px] max-sm:leading-[26px]">
             Policy Updates and Notifications
            </h5>
              <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
              {" "}
              Techno Deviser may change this Privacy Policy from time to time by updating it on this page to reflect the changes in Techno Deviser’s practices and behaviour in collecting, using or disclosing your data. Whenever changes are made to our policies, we inform our users through our website or directly, so that you can be proactively informed of practices in the greatest detail and precision possible. These changes can also include changes to the types of information that we gather from you, how we utilize it, how it’s stored, or how we safeguard that information. We may also change how we notify you of privacy issues or deliver new aspects concerning data control. You should periodically review these updates to be aware of changes in the ways, in which your personal information is processed and changes in our practices. These preferences and choices can change from time to time, so, we suggest reviewing this Privacy Policy occasionally to get the latest version and its implications for your information rights. If they do not agree, they have the option of ceasing further use of our services; however, continued use of any of the company’s services after the commencement of such posted changes means that the user has read, understood, and agreed to the changes. If any of these terms is not acceptable to you, please do not continue to use the services and you are welcome to discuss them with us. We will also disclose to you any changes to our privacy policy and do everything in our power to make sure that you are aware of these changes.


            {" "}
            </p>
             <h6 class="font-instrument font-semibold text-[24px] leading-[31px] text-left text-[#111111] max-xl:text-[22px] max-xl:leading-[30px] max-md:text-[20px] max-md:leading-[28px] max-sm:text-[18px] max-sm:leading-[26px]">
             Contact Us
            </h6>
             <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
              {" "}
              Privacy is very important to us and we want to hear from you should you have any issues or questions. For further information or assistance, please contact us
            {" "}
            </p>
             <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
              {" "}
              <strong className="text-[#111]">Email-Id: </strong><a href="mailto:info@technodeviser.com">info@technodeviser.com</a>
            {" "}
            </p>
              <p className=" font-dm text-[18px] leading-[29px] text-[#111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
              {" "}
              Everyone in our team ensures that the user interfaces are friendly and that users can trust that they are being given the entire truth. Thanks for using our services to design a creative and professional-looking website for your business.
            {" "}
            </p>

           
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
