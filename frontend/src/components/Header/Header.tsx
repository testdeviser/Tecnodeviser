import logo from "../../assets/images/Logo.svg";
import linkedin from "../../assets/images/link.svg";
import instagram from "../../assets/images/insta.svg";
import facebook from "../../assets/images/fb.svg";
import tocloseImg from "../../assets/images/close.svg";
import openImg from "../../assets/images/open.svg";

import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems: { label: string; to: string }[] = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Case Studies", to: "/case-studies" },
    { label: "Technologies", to: "#" },
    { label: "Techno School", to: "/techno-school" },
    { label: "Services", to: "/services" },
  ];

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="relative z-[99] py-6 max-xl:py-[20px] max-sm:py-[15px]">
      <div className="mx-auto max-w-[1680px] px-5 max-sm:px-[15px]">
        <div className="flex items-center justify-between gap-5">
          {/* Logo */}
          <div className="flex w-[183px] max-xl:w-[150px]">
            <Link to="/">
              <img src={logo} alt="logo" />
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-[72px] max-xl:gap-[20px]">
            {/* Desktop Menu */}
            <nav className="rounded-[100px] bg-white max-lg:hidden">
              <ul className="flex list-none items-center gap-[5px] p-3">
                {menuItems.map((item) => (
                  <li key={item.to} className="flex">
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        [
                          "rounded-full px-6 py-2 text-[20px] font-normal leading-[160%]",
                          "transition-all duration-300",
                          "max-xxl:px-[12px] max-xxl:py-[6px]",
                          "max-xxl:text-[18px] max-xxl:leading-[120%]",
                          "max-xl:text-[16px]",
                          isActive && item.to !== "#"
                            ? "active bg-[#eef6fb] text-[#111111]"
                            : "text-[#111111]/80 hover:bg-[#eef6fb] hover:text-[#111111]",
                        ].join(" ")
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Mobile Menu Open Button */}
            <button
              type="button"
              aria-label="Open mobile menu"
              className="hidden cursor-pointer border-0 bg-transparent p-0 max-lg:block"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <img src={tocloseImg} alt="" />
            </button>

            {/* Desktop Social Icons and Contact Button */}
            <div className="flex items-center gap-8 max-xl:gap-[10px] max-lg:hidden">
              <ul className="flex items-center gap-3 max-xl:gap-[5px]">
                <li>
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                  >
                    <img
                      src={linkedin}
                      alt="LinkedIn"
                      className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                  >
                    <img
                      src={instagram}
                      alt="Instagram"
                      className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                  >
                    <img
                      src={facebook}
                      alt="Facebook"
                      className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  </a>
                </li>
              </ul>

              {/* Contact Button */}
              <div className="flex">
                <Link
                  to="/contact"
                  className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-3 text-[18px] font-medium text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:px-[15px]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      <div
        className={`fixed inset-0 z-[9998] bg-black/40 transition-all duration-[400ms] lg:hidden ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu */}
      <div
        className={`fixed left-0 top-0 z-[9999] h-screen w-full max-w-[400px] overflow-y-auto bg-white p-5 transition-transform duration-[400ms] ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-[30px]">
          {/* Logo and Close Icon */}
          <div className="flex items-center justify-between">
            <div className="w-[150px]">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                <img src={logo} alt="logo" />
              </Link>
            </div>

            <button
              type="button"
              aria-label="Close mobile menu"
              className="hidden cursor-pointer border-0 bg-transparent p-0 max-lg:block"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <img src={openImg} alt="" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="block lg:hidden">
            <ul className="flex list-none flex-col items-start gap-[15px] p-0">
              {menuItems.map((item) => (
                <li key={item.to} className="flex">
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      [
                        "bg-transparent p-0",
                        "text-[18px] font-normal leading-[26px]",
                        "transition-all duration-300",
                        isActive
                          ? "active text-[#217EB9]"
                          : "text-[#111111]/80 hover:text-[#217EB9]",
                      ].join(" ")
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Social Icons and Contact Button */}
          <div className="flex flex-wrap items-center gap-8 max-xl:gap-[10px]">
            <ul className="flex items-center gap-3 max-xl:gap-[5px]">
              <li>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                >
                  <img
                    src={linkedin}
                    alt="LinkedIn"
                    className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </a>
              </li>

              <li>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                >
                  <img
                    src={instagram}
                    alt="Instagram"
                    className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </a>
              </li>

              <li>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                >
                  <img
                    src={facebook}
                    alt="Facebook"
                    className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </a>
              </li>
            </ul>

            {/* Contact Button */}
            <div className="flex">
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-3 text-[18px] font-medium text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:px-[15px] max-lg:py-[9px] max-lg:text-[16px] max-lg:leading-[24px]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
