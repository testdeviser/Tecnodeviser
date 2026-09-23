import logo from "../../assets/images/Logo.svg";
import linkedin from "../../assets/images/link.svg";
import instagram from "../../assets/images/insta.svg";
import facebook from "../../assets/images/fb.svg";
import tocloseImg from "../../assets/images/close.svg";
import openImg from "../../assets/images/open.svg";

import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

type SubmenuItem = {
  label: string;
  to: string;
  description?: string;
};

type MenuItem = {
  label: string;
  to: string;
  children?: SubmenuItem[];
};

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(
    null,
  );

  /*
   * Add a `children` array to any menu item that needs a submenu.
   * Remove the `children` array when a submenu is not required.
   */
  const menuItems: MenuItem[] = [
    { label: "Case Studies", to: "/case-studies" },
    {
      label: "Services",
      to: "/services",
      children: [
        {
          label: "Website Design Development",
          to: "/services/website-design-development",
        },
        {
          label: "UI/UX & Graphics Design",
          to: "/services/ui-ux-graphics-design",
        },
      ],
    },
    {
      label: "Technologies",
      to: "#",

      children: [
        {
          label: "PHP",
          to: "/php-development-services",
        },
      ],
    },
    { label: "Techno School", to: "/techno-school" },
  ];

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileSubmenu(null);
  };

  const toggleMobileSubmenu = (label: string) => {
    setOpenMobileSubmenu((current) => (current === label ? null : label));
  };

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

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`relative z-[99] py-6 max-xl:py-[15px]  ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="mx-auto max-w-[1720px] px-5 max-sm:px-[15px]">
        <div className="flex items-center justify-between gap-5 relative">
          {/* Logo */}
          <div className="flex w-[183px] max-xl:w-[150px]">
            <Link to="/">
              <img src={logo} alt="logo" />
            </Link>
          </div>
          <nav className="rounded-[100px] bg-white max-lg:hidden">
            <ul className="flex list-none items-center gap-[5px] p-3 max-xl:p-[6px]">
              {menuItems.map((item) => {
                const hasSubmenu = Boolean(item.children?.length);

                return (
                  <li key={item.label} className="group  flex items-center">
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        [
                          "rounded-full px-6 py-2 text-[20px] font-normal leading-[160%]",
                          "transition-all duration-300",
                          "max-xxl:px-[12px] max-xxl:py-[10px]",
                          "max-xxl:text-[18px] max-xxl:leading-[120%]",
                          "max-xl:text-[16px]",
                          hasSubmenu ? "pr-8 max-xxl:pr-8" : "",
                          isActive && item.to !== "#"
                            ? "active bg-[#eef6fb] text-[#111111]"
                            : "text-[#111111]/80 hover:bg-[#eef6fb] hover:text-[#111111]",
                        ].join(" ")
                      }
                    >
                      {item.label}
                    </NavLink>

                    {hasSubmenu && (
                      <>
                        <div className="relative flex items-center">
                          <span
                            className="pointer-events-none absolute right-3 flex text-[#111111]/70 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180 max-xxl:right-2"
                            aria-hidden="true"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="mt-[4px]"
                            >
                              <path
                                d="M3 5L7 9L11 5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>

                        <div className="invisible absolute left-0 top-full z-[100] w-[300px] translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 w-full">
                          <div className="overflow-hidden rounded-xl border border-[#217EB9]/15 bg-white p-[30px] pt-[10px] shadow-[0_12px_35px_rgba(17,17,17,0.12)]">
                            <ul className="flex list-none  gap-[0_40px] p-0 flex-wrap">
                              {item.children?.map((child) => (
                                <li
                                  className="p-[20px_0] w-[calc(33.33%-26.66px)] border-b border-[#ddd] relative"
                                  key={child.to}
                                >
                                  <NavLink
                                    to={child.to}
                                    className={({ isActive }) =>
                                      [
                                        "group relative block rounded-lg pl-[35px] text-[16px] font-normal leading-[22px] transition-all duration-200",

                                     
                                        isActive
                                          ? "text-[#217EB9]"
                                          : "text-[#111111] hover:text-[#217EB9]",

                                        "before:content-['']",
                                        "before:absolute before:left-0 before:top-1/2",
                                        "before:w-[20px] before:h-[20px]",
                                        "before:-translate-y-1/2",
                                        "before:bg-[#111111]",
                                        "before:[mask-image:url('../tecno-new/images/arrow-right-svgrepo-com.svg')]",
                                        "before:[-webkit-mask-image:url('../tecno-new/images/arrow-right-svgrepo-com.svg')]",
                                        "before:[mask-repeat:no-repeat]",
                                        "before:[-webkit-mask-repeat:no-repeat]",
                                        "before:[mask-position:center]",
                                        "before:[-webkit-mask-position:center]",
                                        "before:[mask-size:20px]",
                                        "before:[-webkit-mask-size:20px]",
                                        "before:transition-all before:duration-300 before:ease-in-out",
                                        "hover:before:bg-[#217EB9]",
                                        "hover:before:left-[5px]",
                                        isActive ? "before:bg-[#217EB9]" : "",
                                      ].join(" ")
                                    }
                                  >
                                    {child.label}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          {/* Right Section */}
          <div className="flex items-center gap-[72px] max-xl:gap-[20px]">
            {/* Desktop Menu */}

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
                    href="https://www.linkedin.com/company/technodeviser?originalSubdomain=in"
                    aria-label="LinkedIn"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                    target="_blank"
                    rel="noopener noreferrer"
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
                    href="https://www.instagram.com/technodeviser/"
                    aria-label="Instagram"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                    target="_blank"
                    rel="noopener noreferrer"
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
                    href="https://www.facebook.com/technodeviser/"
                    aria-label="Facebook"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                    target="_blank"
                    rel="noopener noreferrer"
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
        onClick={closeMobileMenu}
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
              <Link to="/" onClick={closeMobileMenu}>
                <img src={logo} alt="logo" />
              </Link>
            </div>

            <button
              type="button"
              aria-label="Close mobile menu"
              className="hidden cursor-pointer border-0 bg-transparent p-0 max-lg:block"
              onClick={closeMobileMenu}
            >
              <img src={openImg} alt="" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="block lg:hidden">
            <ul className="flex list-none flex-col gap-2 p-0">
              {menuItems.map((item) => {
                const hasSubmenu = Boolean(item.children?.length);
                const isSubmenuOpen = openMobileSubmenu === item.label;

                return (
                  <li
                    key={item.label}
                    className="w-full border-b border-[#111111]/10 pb-2 last:border-b-0"
                  >
                    <div className="flex w-full items-center justify-between">
                      <NavLink
                        to={item.to}
                        end={item.to === "/"}
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                          [
                            "flex-1 bg-transparent py-2 pr-3",
                            "text-[18px] font-normal leading-[26px]",
                            "transition-all duration-300",
                            isActive && item.to !== "#"
                              ? "active text-[#217EB9]"
                              : "text-[#111111]/80 hover:text-[#217EB9]",
                          ].join(" ")
                        }
                      >
                        {item.label}
                      </NavLink>

                      {hasSubmenu && (
                        <button
                          type="button"
                          aria-label={`${isSubmenuOpen ? "Close" : "Open"} ${item.label} submenu`}
                          aria-expanded={isSubmenuOpen}
                          onClick={() => toggleMobileSubmenu(item.label)}
                          className={`flex h-[35px] w-[35px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#217EB9]/20 bg-[#eef6fb] text-[#217EB9] transition-transform duration-300 ${
                            isSubmenuOpen ? "rotate-180" : ""
                          }`}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4 7L9 12L14 7"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      )}
                    </div>

                    {hasSubmenu && (
                      <div
                        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ${
                          isSubmenuOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="min-h-0 overflow-hidden pl-3">
                          <ul className="mt-1 flex list-none flex-col gap-1 border-l-2 border-[#217EB9]/25 pl-3">
                            {item.children?.map((child) => (
                              <li key={child.to}>
                                <NavLink
                                  to={child.to}
                                  onClick={closeMobileMenu}
                                  className={({ isActive }) =>
                                    [
                                      "flex flex-col gap-0.5 rounded-lg px-3 py-2 transition-all duration-300",
                                      isActive
                                        ? "bg-[#eef6fb] text-[#217EB9]"
                                        : "text-[#111111]/75 hover:bg-[#eef6fb] hover:text-[#217EB9]",
                                    ].join(" ")
                                  }
                                >
                                  <span className="text-[16px] font-medium leading-[22px]">
                                    {child.label}
                                  </span>

                                  {child.description && (
                                    <span className="text-[13px] font-normal leading-[18px] text-[#111111]/55">
                                      {child.description}
                                    </span>
                                  )}
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile Social Icons and Contact Button */}
          <div className="flex flex-wrap items-center gap-8 max-xl:gap-[10px]">
            <ul className="flex items-center gap-3 max-xl:gap-[5px]">
              <li>
                <a
                  href="https://www.linkedin.com/company/technodeviser?originalSubdomain=in"
                  aria-label="LinkedIn"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                  target="_blank"
                  rel="noopener noreferrer"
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
                  href="https://www.instagram.com/technodeviser/"
                  aria-label="Instagram"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                  target="_blank"
                  rel="noopener noreferrer"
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
                  href="https://www.facebook.com/technodeviser/"
                  aria-label="Facebook"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#217EB9] transition-all duration-300 hover:bg-[#217EB9]"
                  target="_blank"
                  rel="noopener noreferrer"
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
                onClick={closeMobileMenu}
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
