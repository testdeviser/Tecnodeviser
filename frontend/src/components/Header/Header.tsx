import logo from "../../assets/images/Logo.svg";
import linkedin from "../../assets/images/link.svg";
import instagram from "../../assets/images/insta.svg";
import facebook from "../../assets/images/fb.svg";
import tocloseImg from "../../assets/images/close.svg";
import openImg from "../../assets/images/open.svg";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
const Header = () => {
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const menuItems: { label: string; to: string }[] = [
        { label: "Home",         to: "/" },
        { label: "About Us",     to: "/about" },
        { label: "Case Studies", to: "/case-studies" },
        { label: "Technologies", to: "#" },
        { label: "Techno School",to: "/techno-school" },
        { label: "Services",     to: "/services" },
    ];
      useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    // Cleanup
    return () => {
      document.body.classList.remove("menu-open");
    };

  }, [isMobileMenuOpen]);


    return (
<header className="py-6 relative z-[99] max-xl:py-[20px] max-sm:py-[15px]">
    <div className="max-w-[1680px] mx-auto px-5 max-sm:px-[15px]">
        <div className="flex items-center justify-between gap-5">
            {/* Logo */}
            <div className="flex w-[183px] max-xl:w-[150px]">
                <a href="/">
                    <img src={logo} alt="logo" />
                </a>
            </div>
            {/* Right Section */}
            <div className="flex items-center gap-[30px] max-xl:gap-[20px]">
                {/* Menu */}
                <nav className="max-lg:hidden">
                    <ul className="flex items-center list-none p-3 rounded-full gap-[5px]">
                        {menuItems.map((item, index: number) => (
                        <li key={index} className="flex"> <Link to={item.to} className=" font-normal text-[20px] leading-[160%] text-[#111111]/80 px-6 py-2 rounded-full hover:bg-[#eef6fb] hover:text-[#111111] transition-all duration-300 max-xxl:text-[18px] max-xxl:leading-[120%] max-xxl:py-[6px] max-xxl:px-[12px] max-xl:text-[16px]" > {item.label} </Link> </li>
                        ))}
                    </ul>
                </nav>
                <div
                className="hidden cursor-pointer max-lg:block"
                onClick={() => setIsMobileMenuOpen(true)}
                >
                    <img src={tocloseImg} alt="toggle" />
                </div>
                {/* Social + Button */}
                <div className="flex items-center gap-8 max-xl:gap-[10px] max-lg:hidden">
                    <ul className="flex items-center gap-3 max-xl:gap-[5px]">
                        <li> <a href="#" className=" flex items-center justify-center w-10 h-10 border border-[#217EB9] rounded-full transition-all duration-300 hover:bg-[#217EB9] group " > <img src={linkedin} alt="linkedin" className=" transition-all duration-300 group-hover:brightness-0 group-hover:invert " /> </a> </li>
                        <li> <a href="#" className=" flex items-center justify-center w-10 h-10 border border-[#217EB9] rounded-full transition-all duration-300 hover:bg-[#217EB9] group " > <img src={instagram} alt="instagram" className=" transition-all duration-300 group-hover:brightness-0 group-hover:invert " /> </a> </li>
                        <li> <a href="#" className=" flex items-center justify-center w-10 h-10 border border-[#217EB9] rounded-full transition-all duration-300 hover:bg-[#217EB9] group " > <img src={facebook} alt="facebook" className=" transition-all duration-300 group-hover:brightness-0 group-hover:invert " /> </a> </li>
                    </ul>
                    {/* Contact Button */}
                    <div className="flex">
                        <a href="#" className=" px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 max-xl:px-[15px]" >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>

   <div
  className={`fixed top-0 left-0 z-[9999] h-screen w-full max-w-[400px] bg-white p-5 transition-all duration-[400ms] ease-in-out ${
    isMobileMenuOpen ? "translate-x-0 open" : "-translate-x-full"
  }`}
>
  <div className="flex flex-col gap-[30px]">
    
    {/* Logo + Close Icon */}
    <div className="flex items-center justify-between">
      <div className="w-[150px]">
        <a href="#">
          <img src={logo} alt="logo" />
        </a>
      </div>

      <div
  className="hidden cursor-pointer max-lg:block"
  onClick={() => setIsMobileMenuOpen(false)}
>
    <img src={openImg} alt="toggle" />
</div>
    </div>

    {/* Mobile Menu */}
    <nav className="block lg:hidden">
      <ul className="flex flex-col items-start gap-[15px] list-none p-0">
        {menuItems.map((item, index: number) => (
          <li key={index} className="flex">
            <Link
              to={item.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-none bg-transparent p-0 text-[18px] leading-[26px] font-normal text-[#111111]/80 transition-all duration-300 hover:bg-transparent hover:text-[#111111]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>

    {/* Social Icons + Contact Button */}
    <div className="flex items-center gap-8 max-xl:gap-[10px]">
      <ul className="flex items-center gap-3 max-xl:gap-[5px]">
        
        <li>
          <a
            href="#"
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
          >
            <img
              src={linkedin}
              alt="linkedin"
              className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
            />
          </a>
        </li>

        <li>
          <a
            href="#"
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
          >
            <img
              src={instagram}
              alt="instagram"
              className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
            />
          </a>
        </li>

        <li>
          <a
            href="#"
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
          >
            <img
              src={facebook}
              alt="facebook"
              className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
            />
          </a>
        </li>

      </ul>

      {/* Contact Button */}
      <div className="flex">
        <a
          href="#"
          className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-3 text-[18px] font-medium text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:px-[15px] max-lg:py-[9px] max-lg:text-[16px] max-lg:leading-[24px]"
        >
          Contact Us
        </a>
      </div>
    </div>

  </div>
</div>
</header>

);
};


export default Header;