import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { serviceTabs } from "../../data/services.data";
import { storeLinks } from "../StoreHeader/storeLinks";
import footerBg from "../../assets/images/Footer_bg-img.jpg";
import footerText from "../../assets/images/ft_bg-im.png";
import emailIcon from "../../assets/images/icn_ft-tp-2.svg";
import phoneIcon from "../../assets/images/icn_ft-tp-1.svg";
import addressIcon from "../../assets/images/icn_ft-tp-3.svg";
import fbIcon from "../../assets/images/fb-new.svg";
import linkedinIcon from "../../assets/images/linkedin.svg";
import beIcon from "../../assets/images/be.svg";
import instagramIcon from "../../assets/images/Vector.svg";
import ball from "../../assets/images/ball.svg";

// store = true swaps only the two menu columns for the store section
// (used by StoreFooter). The main website footer is unchanged.
const Footer = ({ store = false }: { store?: boolean }) => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [newsletterSucceeded, setNewsletterSucceeded] = useState(false);
  const newsletterRequestPending = useRef(false);

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (newsletterRequestPending.current) return;

    newsletterRequestPending.current = true;
    setNewsletterSubmitting(true);
    setNewsletterMessage("");
    setNewsletterSucceeded(false);

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/newsletter.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });
      const result = await response.json().catch(() => null) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "Unable to subscribe right now. Please try again later.");
      }

      setNewsletterSucceeded(true);
      setNewsletterMessage(result.message || "Thank you for subscribing to our newsletter!");
      setNewsletterEmail("");
    } catch (error) {
      setNewsletterMessage(error instanceof Error ? error.message : "Unable to subscribe. Please try again.");
    } finally {
      newsletterRequestPending.current = false;
      setNewsletterSubmitting(false);
    }
  };

  const companyLinks = [
    { name: "About Us", href: "/about-us" },
    { name: "Careers", href: "/careers" },
    { name: "Client Stories", href: "/testimonial" },
     { name: "Contact Us", href: "/contact-us" },
    { name: "Techno School", href: "/techno-school" },
    { name: "Blog", href: "/blog/" },

  ];

  const serviceLinks = serviceTabs.slice(0, 4).map((service) => ({
    name: service.label,
    href: `/services/${service.slug}`,
  }));

  const storeMenuLinks = [
    { name: "Products", href: storeLinks.products },
    { name: "Pricing", href: storeLinks.pricing },
    { name: "FAQ", href: storeLinks.faq },
    { name: "Contact Us", href: storeLinks.contact },
    { name: "Main\u00a0Website\u00a0↗", href: storeLinks.mainWebsite },
  ];

  const storePolicyLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Refund Policy", href: "/refund-policy" },
    { name: "License Terms", href: storeLinks.licenseTerms },
    { name: "Terms and Conditions", href: "/terms-and-conditions" },
  ];

  const storeAccountLinks = [
    { name: "Login", href: storeLinks.login },
    { name: "My Account", href: storeLinks.account },
  ];

  const firstColumn = store
    ? { title: "Store", links: storeMenuLinks }
    : { title: "Company", links: companyLinks };
  const secondColumn = store
    ? { title: "Account", links: storeAccountLinks }
    : { title: "Services", links: serviceLinks };

  return (
    <footer
      className="relative bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[12px]"></div>
      <div className="relative max-w-[1720px] mx-auto px-5 max-sm:px-[15px]">
        <div className={`${
          store
            ? "pt-[50px] max-xl:pt-[45px] max-lg:pt-[40px] max-md:pt-[30px] max-sm:pt-[20px]"
            : "pt-[120px] max-xl:pt-[100px] max-lg:pt-[90px] max-md:pt-[70px] max-sm:pt-[50px]"
        } pb-[198px] flex flex-col gap-9 relative max-xl:pb-[150px] max-lg:pb-[120px] max-md:pb-[100px] max-md:gap-[30px] max-sm:pb-[80px] max-xs:pb-[60px]`}>
          <img
            src={footerText}
            alt="footer"
            className="absolute bottom-0 left-0 w-full"
          />
          {/* Top Contact: main website only, hidden in the store footer */}
          {!store && (
            <div className="flex justify-between items-center flex-wrap gap-5 relative max-sm:gap-[15px]">
              <a
                href="mailto:info@technodeviser.com"
                className="flex items-center gap-4 w-[calc(33.33%-13.33px)] max-sm:w-[calc(50%-7.5px)] max-xs:w-full max-lg:w-[calc(30%-13.33px)] max-md:gap-[10px] max-md:w-[calc(34%-13.33px)] "
              >
                <img
                  src={emailIcon}
                  alt="email"
                  className="w-11 h-11 max-xl:w-[30px] max-xl:h-[30px] max-md:w-[25px] max-md:h-[25px]"
                />
                <div>
                  <h6 className="text-white text-xl font-medium max-xl:text-[18px] max-xl:leading-[26px]">
                    Email
                  </h6>
                  <p className="text-white text-lg hover:text-[#217EB9] max-xl:text-[16px] max-xl:leading-[24px]">
                    info@technodeviser.com
                  </p>
                </div>
              </a>
              <a
                href="tel:+918699449777"
                className=" relative flex items-center max-xs:w-full max-xs:justify-start justify-center max-sm:w-[calc(50%-7.5px)] gap-4 w-[calc(33.33%-13.33px)] max-lg:w-[calc(30%-13.33px)] max-md:gap-[10px] max-md:w-[calc(30%-13.33px)] "
              >
                <span className="block absolute left-0 h-[84px] w-px bg-white/30 max-sm:hidden"></span>
                <img
                  src={phoneIcon}
                  alt="phone"
                  className="w-11 h-11 max-xl:w-[30px] max-xl:h-[30px] max-md:w-[25px] max-md:h-[25px]"
                />
                <div>
                  <h6 className="text-white text-xl font-medium max-xl:text-[18px] max-xl:leading-[26px]">
                    Call
                  </h6>
                  <p className="text-white text-lg max-xl:text-[16px] max-xl:leading-[24px] hover:text-[#217EB9]">
                    +918699449777
                  </p>
                </div>
                <span className="block absolute right-0 h-[84px] w-px bg-white/30 max-sm:hidden"></span>
              </a>
              <a
                href="https://maps.app.goo.gl/xPmWM2C6MWoyrRk78"
                target="_blank"
                rel="noreferrer"
                className=" flex max-sm:w-full items-center max-sm:justify-start justify-end gap-4 w-[calc(33.33%-13.33px)] max-lg:w-[calc(40%-13.33px)]  max-md:w-[calc(36%-13.33px)] max-md:gap-[10px]"
              >
                <img
                  src={addressIcon}
                  alt="address"
                  className="w-11 h-11 max-xl:w-[30px] max-xl:h-[30px] max-md:w-[25px] max-md:h-[25px]"
                />
                <div>
                  <h6 className="text-white text-xl font-medium max-xl:text-[18px] max-xl:leading-[26px]">
                    Address
                  </h6>
                  <p className="text-white text-lg leading-7 max-xl:text-[16px] max-xl:leading-[24px] hover:text-[#217EB9]">
                    Sector 75, Industrial Area Phase 8-A,
                    <br className="hidden md:block" />
                    Sahibzada Ajit Singh Nagar, Punjab 140307
                  </p>
                </div>
              </a>
            </div>
          )}
          {/* Footer Main */}
          <div className={` relative flex flex-wrap py-9  max-sm:py-[30px] gap-[172px] max-xxl:gap-[60px] max-xs:gap-[30px] before:content-[''] before:absolute before:left-0 before:top-0 before:w-full before:h-[1px] before:bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)] max-md:gap-y-[30px] max-sm:gap-y-[20px] ${store ? "before:hidden" : ""}`}>
            {/* About */}
            <div className=" relative w-[calc(38%-129px)] max-xxl:w-[calc(38%-45px)] max-lg:w-[calc(34%-45px)] max-sm:gap-[10px] max-md:w-full flex flex-col gap-4 after:content-[''] after:absolute after:right-[-86px] max-xxl:after:right-[-22px] after:top-0 after:w-px after:h-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)] max-md:after:hidden ">
              <h2 className=" text-white font-bold text-[40px] leading-[48px] capitalize max-xl:text-[34px] max-xl:leading-[42px] max-lg:text-[28px] max-lg:leading-[36px] max-md:text-[24px] max-md:leading-[32px] ">
                {store
                  ? "Launch faster with ready-made products."
                  : "Your goal is our interest."}
              </h2>
              <p className="text-white text-lg leading-7 max-sm:text-[16px] max-sm:leading-[24px] max-md:leading-[26px]">
                {store
                  ? "Ready-to-launch apps, websites and admin panels by Techno Deviser, with full source code and installation support to get you live quickly."
                  : "Share your project details, and we'll create a solution that fits your goals and budget. Our expert team uses AI tools to deliver quality results fast."}
              </p>
              <ul className="relative flex gap-3 mt-4 after:absolute max-md:mt-[0px] max-sm:gap-[8px]">
                <li>
                  <a
                    href="https://www.facebook.com/technodeviser/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 max-lg:w-[35px] max-lg:h-[35px] rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
                  >
                    {" "}
                    <img
                      src={fbIcon}
                      alt="Facebook"
                      className="w-7 h-7 max-lg:w-[20px] max-lg:h-[20px]"
                    />{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/technodeviser/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 max-lg:w-[35px] max-lg:h-[35px] rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
                  >
                    {" "}
                    <img
                      src={linkedinIcon}
                      alt="LinkedIn"
                      className="w-6 h-6 max-lg:w-[20px] max-lg:h-[20px]"
                    />{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.behance.net/techno-deviser/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 max-lg:w-[35px] max-lg:h-[35px] rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
                  >
                    {" "}
                    <img
                      src={beIcon}
                      alt="Behance"
                      className="w-6 h-6 max-lg:w-[20px] max-lg:h-[20px]"
                    />{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/technodeviser/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 max-lg:w-[35px] max-lg:h-[35px] rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
                  >
                    {" "}
                    <img
                      src={instagramIcon}
                      alt="Instagram"
                      className="w-6 h-6 max-lg:w-[20px] max-lg:h-[20px]"
                    />{" "}
                  </a>
                </li>
                <li>
                  <a
                    href="https://dribbble.com/TechnoDeviser/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 max-lg:w-[35px] max-lg:h-[35px] rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
                  >
                    {" "}
                    <img
                      src={ball}
                      alt="YouTube"
                      className="w-6 h-6 max-lg:w-[20px] max-lg:h-[20px]"
                    />{" "}
                  </a>
                </li>
              </ul>
            </div>
            {/* Company */}
            <div className="relative w-[calc(15%-129px)] max-xxl:w-[calc(14%-45px)] max-xs:w-[calc(40%-15px)] max-lg:w-[calc(17%-45px)]  max-sm:w-[calc(50%-30px)] max-md:w-[calc(33.33%-40px)] flex flex-col gap-3 after:absolute after:right-[-86px] after:top-0 after:w-px after:h-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)] max-xxl:after:right-[-22px] max-xs:after:right-[-10px]">
              <h6 className="text-white text-xl font-medium max-md:text-[18px] max-md:leading-[26px]">
                {firstColumn.title}
              </h6>
              <ul className="flex flex-col gap-2">
                {firstColumn.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      reloadDocument={item.href === "/blog/"}
                      className="text-white text-lg hover:text-[#217EB9] max-xl:text-[16px] max-xl:leading-[24px]"
                    >
                      {" "}
                      {item.name}{" "}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* Services */}
            <div className=" w-[calc(20%-129px)] max-sm:before:hidden max-xs:w-[calc(60%-15px)] max-xxl:w-[calc(21%-45px)] max-sm:w-[calc(50%-30px)] max-lg:w-[calc(22%-45px)] max-md:w-[calc(33.33%-40px)]  relative flex flex-col gap-3 after:absolute after:right-[-86px] after:top-0 after:w-px after:h-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)] max-xxl:after:right-[-22px] max-sm:after:hidden ">
              <h6 className="text-white text-xl font-medium max-md:text-[18px] max-md:leading-[26px]">
                {secondColumn.title}
              </h6>
              <ul className="flex flex-col gap-2">
                {secondColumn.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-white text-lg hover:text-[#217EB9] max-xl:text-[16px] max-xl:leading-[24px]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {store ? (
              /* Terms & Policies: store footer only (replaces newsletter) */
              <div className="flex flex-col gap-3 w-[calc(27%-129px)] max-xxl:w-[calc(27%-45px)] max-lg:w-[calc(27%-45px)] max-md:w-[calc(33.33%-40px)] max-sm:w-full">
                <h6 className="text-white text-xl font-medium max-md:text-[18px] max-md:leading-[26px]">
                  Terms &amp; Policies
                </h6>
                <ul className="flex flex-col gap-2">
                  {storePolicyLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className="text-white text-lg hover:text-[#217EB9] max-xl:text-[16px] max-xl:leading-[24px]"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              /* Newsletter: main website footer */
              <div className="flex flex-col gap-5 w-[calc(27%-129px)] max-xxl:w-[calc(27%-45px)] max-lg:w-[calc(27%-45px)]  max-md:w-[calc(33.33%-40px)] max-sm:gap-[10px] max-sm:w-full">
                <h4 className="text-white text-2xl font-bold  max-xl:text-[20px] max-xl:leading-[28px] max-lg:text-[18px] max-lg:leading-[26px]">
                  Subscribe Our Newsletter
                </h4>
                <form onSubmit={handleNewsletterSubmit} aria-busy={newsletterSubmitting} className="flex flex-col gap-5 max-lg:gap-[10px] items-start max-sm:flex-row">
                  <input
                    type="email"
                    name="email"
                    aria-label="Newsletter email address"
                    autoComplete="email"
                    required
                    maxLength={255}
                    value={newsletterEmail}
                    onChange={(event) => {
                      setNewsletterEmail(event.target.value);
                      setNewsletterMessage("");
                    }}
                    disabled={newsletterSubmitting}
                    placeholder="Your Email Here..."
                    className=" px-5 py-4 rounded-lg bg-white/5 border border-white/30 text-white max-lg:py-[8px] max-lg:px-[15px] w-full"
                  />
                  <button type="submit" disabled={newsletterSubmitting} className="  inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px] max-sm:px-[20px] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                    {newsletterSubmitting ? "Submitting..." : "Submit"}
                  </button>
                  {newsletterMessage && (
                    <p role={newsletterSucceeded ? "status" : "alert"} className={`text-sm ${newsletterSucceeded ? "text-green-300" : "text-red-300"}`}>
                      {newsletterMessage}
                    </p>
                  )}
                </form>
              </div>
            )}
          </div>
          {/* Copyright */}
          <div className={`flex flex-wrap gap-5 max-md:gap-[10px] ${store ? "justify-center" : "justify-between max-sm:justify-center"}`}>
            <p className={`text-white text-lg max-md:text-[16px] max-md:leading-[24px] ${store ? "text-center" : "max-sm:text-center"}`}>
              © 2026
              <Link to="/" className="hover:text-[#217EB9]">
                {" "}
                Techno Deviser
              </Link>
              . All Rights Reserved.
            </p>
            {/* Legal links: main website only, hidden in the store footer */}
            {!store && (
              <ul className="flex flex-wrap max-sm:justify-center">
                <li className=" relative pr-6 mr-6 max-md:pr-[8px] max-md:mr-[8px] after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-px after:h-full after:bg-white/30 last:pr-0 last:mr-0 last:after:hidden ">
                  <Link
                    to="/terms-and-conditions"
                    className="max-md:text-[16px] max-md:leading-[24px] font-dm font-normal text-[18px] leading-[29px] text-white transition-all duration-300 hover:text-[#217EB9] "
                  >
                    {" "}
                    Terms & Conditions{" "}
                  </Link>
                </li>
                <li className=" relative pr-6 mr-6 max-md:pr-[8px] max-md:mr-[8px] after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-px after:h-full after:bg-white/30 last:pr-0 last:mr-0 last:after:hidden ">
                  <Link
                    to="/refund-policy"
                    className="max-md:text-[16px] max-md:leading-[24px] font-dm font-normal text-[18px] leading-[29px] text-white transition-all duration-300 hover:text-[#217EB9] "
                  >
                    {" "}
                    Refund Policy{" "}
                  </Link>
                </li>
                <li className=" relative pr-6 mr-6 max-md:pr-[8px] max-md:mr-[8px] last:pr-0 last:mr-0 last:after:hidden ">
                  <Link
                    to="/privacy-policy"
                    className="max-md:text-[16px] max-md:leading-[24px] font-dm font-normal text-[18px] leading-[29px] text-white transition-all duration-300 hover:text-[#217EB9] "
                  >
                    {" "}
                    Privacy Policies{" "}
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
