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

const Footer = () => {

    const companyLinks = [
        "About Us",
        "Our Process",
        "Portfolio",
        "Client Stories",
        "FAQ"
    ];

    const serviceLinks = [
        "Social Media Marketing",
        "Web Design & Dev",
        "Mobile Apps",
        "Enterprise Portals",
        "UX/UI Design",
        "SEO & Growth"
    ];


    return (
<footer
            className="relative bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${footerBg})` }}
        >
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/60 backdrop-blur-[12px]">
    </div>
    <div className="relative max-w-[1720px] mx-auto px-5">
        <div className="py-[120px] pb-[198px] flex flex-col gap-9 relative">
            <img
                        src={footerText}
                        alt="footer"
                        className="absolute bottom-0 left-0 w-full"
                    />
            {/* Top Contact */}
            <div className="flex justify-between items-center flex-wrap gap-5 relative">
                <a
                            href="mailto:info@technodeviser.com"
                            className="flex items-center gap-4 w-full lg:w-[32%]"
                        >
                    <img
                                src={emailIcon}
                                alt="email"
                                className="w-11 h-11"
                            />
                    <div>
                        <h6 className="text-white text-xl font-medium">
                            Email
                        </h6>
                        <p className="text-white text-lg hover:text-[#217EB9]">
                            info@technodeviser.com
                        </p>
                    </div>
                </a>
                <a
                            href="tel:+123-456-7890"
                            className="
                            relative
                            flex
                            items-center
                            justify-center
                            gap-4
                            w-full
                            lg:w-[32%]
                            "
                        >
                    <span className="hidden lg:block absolute left-0 h-[84px] w-px bg-white/30">
                    </span>
                    <img
                                src={phoneIcon}
                                alt="phone"
                                className="w-11 h-11"
                            />
                    <div>
                        <h6 className="text-white text-xl font-medium">
                            Call
                        </h6>
                        <p className="text-white text-lg">
                            +123-456-7890
                        </p>
                    </div>
                    <span className="hidden lg:block absolute right-0 h-[84px] w-px bg-white/30">
                    </span>
                </a>
                <a
                            href="https://maps.app.goo.gl/hUb9KBoHjQDYxLmD9"
                            target="_blank"
                            rel="noreferrer"
                            className="
                            flex
                            items-center
                            justify-end
                            gap-4
                            w-full
                            lg:w-[32%]
                            "
                        >
                    <img
                                src={addressIcon}
                                alt="address"
                                className="w-11 h-11"
                            />
                    <div>
                        <h6 className="text-white text-xl font-medium">
                            Address
                        </h6>
                        <p className="text-white text-lg leading-7">
                            Sector 75, Industrial Area Phase 8-A,
                            <br />
                            Sahibzada Ajit Singh Nagar, Punjab 140307
                        </p>
                    </div>
                </a>
            </div>
            {/* Footer Main */}
            <div
  className="
    relative
    flex
    flex-wrap
    py-9
    gap-[172px]

    before:content-['']
    before:absolute
    before:left-0
    before:top-0
    before:w-full
    before:h-[0.5px]
    before:bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)]

 after:content-['']
after:absolute
after:left-0
after:bottom-0
after:w-full
after:h-px
after:bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)]
  "
>
                {/* About */}
                <div className=" relative w-full lg:w-[29%] flex flex-col gap-4 after:content-['']
after:absolute
after:right-[-86px]
after:top-0
after:w-px
after:h-full
after:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)]" >
                    <h2 className=" text-white font-bold text-[40px] leading-[48px] capitalize " >
                        Your goal is our interest.
                    </h2>
                    <p className="text-white text-lg leading-7">
                        Share your project details, and we'll create a solution
                                that fits your goals and budget. Our expert team uses AI
                                tools to deliver quality results fast.
                    </p>
                    <ul className="relative flex gap-3 mt-4 after:absolute
after:right-[-86px]
after:top-0
after:w-px
after:h-full
after:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)]">
                        <li>
                            <a
            href="#"
            className="w-11 h-11 rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
        >
                                <img src={fbIcon} alt="Facebook" className="w-7 h-7" />
                            </a>
                        </li>
                        <li>
                            <a
            href="#"
            className="w-11 h-11 rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
        >
                                <img src={linkedinIcon} alt="LinkedIn" className="w-6 h-6" />
                            </a>
                        </li>
                        <li>
                            <a
            href="#"
            className="w-11 h-11 rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
        >
                                <img src={beIcon} alt="Behance" className="w-6 h-6" />
                            </a>
                        </li>
                        <li>
                            <a
            href="#"
            className="w-11 h-11 rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
        >
                                <img src={instagramIcon} alt="Instagram" className="w-6 h-6" />
                            </a>
                        </li>
                        <li>
                            <a
            href="#"
            className="w-11 h-11 rounded-full bg-[#217EB9] hover:bg-[#306C88] flex items-center justify-center transition-all"
        >
                                <img src={ball} alt="YouTube" className="w-6 h-6" />
                            </a>
                        </li>
                    </ul>
                </div>
                {/* Company */}
                <div className="relative flex flex-col gap-3 after:absolute after:right-[-86px] after:top-0 after:w-px after:h-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)]">
                    <h6 className="text-white text-xl font-medium">
                        Company
                    </h6>
                    <ul className="flex flex-col gap-2">
                        {
                                    companyLinks.map(item=>(
                        <li key={item}>
                            <a
                                                href="#"
                                                className="text-white text-lg hover:text-[#217EB9]"
                                            >
                                {item}
                            </a>
                        </li>
                        ))
                                }
                    </ul>
                </div>
                {/* Services */}
                <div className="relative flex flex-col gap-3 after:absolute
after:right-[-86px]
after:top-0
after:w-px
after:h-full
after:bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.32)_50%,rgba(255,255,255,0)_100%)]">
                    <h6 className="text-white text-xl font-medium">
                        Services
                    </h6>
                    <ul className="flex flex-col gap-2">
                        {
                                    serviceLinks.map(item=>(
                        <li key={item}>
                            <a
                                                href="#"
                                                className="text-white text-lg hover:text-[#217EB9]"
                                            >
                                {item}
                            </a>
                        </li>
                        ))
                                }
                    </ul>
                </div>
                {/* Newsletter */}
                <div className="ml-auto flex flex-col gap-5 lg:w-[22%] ">
                    <h4 className="text-white text-2xl font-bold">
                        Subscribe Our Newsletter
                    </h4>
                    <form className="flex flex-col gap-5">
                        <input
                                    type="email"
                                    placeholder="Your Email Here..."
                                    className="
                                    px-5
                                    py-4
                                    rounded-lg
                                    bg-white/5
                                    border
                                    border-white/30
                                    text-white
                                    "
                                />
                        <button
                                    className="
                                    w-fit
                                    px-8
                                    py-3
                                    rounded-full
                                    text-white
                                    bg-gradient-to-r
                                    from-[#3578F1]
                                    to-[#00BFD0]
                                    "
                                >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
            {/* Copyright */}
            <div className="flex justify-between flex-wrap gap-5">
                <p className="text-white text-lg">
                    © 2026
                    <a href="#" className="hover:text-[#217EB9]">
                        Techno Deviser
                    </a>
                    . All Rights Reserved.
                </p>
                <ul className="flex flex-wrap">
                    <li
        className="
        relative
        pr-6
        mr-6
        after:content-['']
        after:absolute
        after:right-0
        after:top-1/2
        after:-translate-y-1/2
        after:w-px
        after:h-full
        after:bg-white/30
        last:pr-0
        last:mr-0
        last:after:hidden
        "
    >
                        <a
            href="#"
            className="
            font-dm
            font-normal
            text-[18px]
            leading-[29px]
            text-white
            transition-all
            duration-300
            hover:text-[#217EB9]
            "
        >
                            Terms & Conditions
                        </a>
                    </li>
                    <li
        className="
        relative
        pr-6
        mr-6
        after:content-['']
        after:absolute
        after:right-0
        after:top-1/2
        after:-translate-y-1/2
        after:w-px
        after:h-full
        after:bg-white/30
        last:pr-0
        last:mr-0
        last:after:hidden
        "
    >
                        <a
            href="#"
            className="
            font-dm
            font-normal
            text-[18px]
            leading-[29px]
            text-white
            transition-all
            duration-300
            hover:text-[#217EB9]
            "
        >
                            Refund Policy
                        </a>
                    </li>
                    <li
        className="
        relative
        pr-6
        mr-6
        last:pr-0
        last:mr-0
        last:after:hidden
        "
    >
                        <a
            href="#"
            className="
            font-dm
            font-normal
            text-[18px]
            leading-[29px]
            text-white
            transition-all
            duration-300
            hover:text-[#217EB9]
            "
        >
                            Privacy Policies
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</footer>
);
};


export default Footer;