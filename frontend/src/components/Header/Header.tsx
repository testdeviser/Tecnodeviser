import logo from "../../assets/images/Logo.svg";
import tocloseImg from "../../assets/images/close.svg";
import openImg from "../../assets/images/open.svg";
import shopifyLogo from "../../assets/images/shopify.svg";
import shopifyLogos from "../../assets/images/shopifys.svg";

import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { technologies } from "../../data/technologies.data";
import { serviceTabs } from "../../data/services.data";

// ============================================
// SUBMENU IMAGE CONFIGURATION
// ============================================

// Service images - change paths as required
const serviceImages: Record<string, string> = {
  "Website Design & Development": "/images/web-development.svg",
  "UI/UX & Graphics Design": "/images/ui-ux-design.svg",
  "SEO & Digital Growth": "/images/seo.svg",
"AI Social Media Marketing": "/images/social-media-marketing.svg",  
  "Web Hosting & Maintenance": "/images/web-hosting.svg",
  "Social Media Management": "/images/social-media-management.svg",
  "Data Analysis & Business Consulting": "/images/data-analysis.svg",
  "Pay-Per-Click (PPC) Advertising": "/images/ppc.svg",
  "Mobile App Development": "/images/mobile-app-development.svg",
};
// Services dropdown ka order (left → right, phir next row)
const serviceMenuOrder: string[] = [
  "Website Design & Development",
  "Mobile App Development",
  "UI/UX & Graphics Design",
  "SEO & Digital Growth",
  "Pay-Per-Click (PPC) Advertising",
  "Social Media Management",
  "AI Social Media Marketing",
  "Data Analysis & Business Consulting",
  "Web Hosting & Maintenance",
];
// Technology images
// Add your technology name and image path here.
const technologyImages: Record<string, string> = {
  Shopify: "/images/shopify.svg",
  WordPress: "/images/wordpress.svg",
  React: "/images/react.svg",
  PHP: "/images/php.svg",
  Python: "/images/python.svg",
  "Node.js": "/images/nodejs.svg",
  "Next.js": "/images/nextjs.svg",
  Laravel: "/images/laravel.svg",
  JavaScript: "/images/javascript.svg",
};

// Default image if a submenu has no assigned image
const defaultSubmenuImage = "/images/default.svg";

// ============================================
// TYPES
// ============================================

type SubmenuItem = {
  label: string;
  to: string;
  description?: string;
  image?: string;
};

type MenuItem = {
  label: string;
  to: string;
  reloadDocument?: boolean;
  children?: SubmenuItem[];
};

// ============================================
// HEADER COMPONENT
// ============================================

const Header = () => {
  const desktopNavRef = useRef<HTMLElement>(null);

  const { pathname } = useLocation();

  const [openDesktopSubmenu, setOpenDesktopSubmenu] = useState<string | null>(
    null,
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(
    null,
  );

  const [scrolled, setScrolled] = useState(false);

  // ============================================
  // MENU ITEMS
  // ============================================

  const menuItems: MenuItem[] = [
    {
      label: "About Us",
      to: "/about-us",
    },
    {
      label: "Case Studies",
      to: "/case-studies",
    },
    {
      label: "Services",
      to: "/our-services",

      children: [...serviceTabs]
        .sort((a, b) => {
          const indexA = serviceMenuOrder.indexOf(a.label);
          const indexB = serviceMenuOrder.indexOf(b.label);
          return (
            (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB)
          );
        })
        .map((service) => ({
          label: service.label,
          to: `/services/${service.slug}`,
          image: serviceImages[service.label] || defaultSubmenuImage,
        })),
    },
    {
      label: "Technologies",
      to: "/technologies",

      children: technologies.map((technology) => ({
        label: technology.name,
        to: `/${technology.slug}`,

        // Individual technology image
        image: technologyImages[technology.name] || defaultSubmenuImage,
      })),
    },
    {
      label: "Techno School",
      to: "/techno-school",
    },
    {
      label: "Blog",
      to: "/blog/",
      reloadDocument: true,
    },
  ];

  // ============================================
  // MOBILE MENU FUNCTIONS
  // ============================================

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileSubmenu(null);
  };

  const toggleMobileSubmenu = (label: string) => {
    setOpenMobileSubmenu((current) => (current === label ? null : label));
  };

  // ============================================
  // CLOSE DESKTOP MENU ON OUTSIDE CLICK
  // ============================================

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !desktopNavRef.current?.contains(event.target)
      ) {
        setOpenDesktopSubmenu(null);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, []);

  // ============================================
  // CLOSE SUBMENU ON ROUTE CHANGE
  // ============================================

  useEffect(() => {
    setOpenDesktopSubmenu(null);
    setIsMobileMenuOpen(false);
    setOpenMobileSubmenu(null);
  }, [pathname]);

  // ============================================
  // BODY CLASS ON MOBILE MENU
  // ============================================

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

  // ============================================
  // HEADER SCROLL
  // ============================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ============================================
  // RENDER
  // ============================================

  return (
    <header
      className={`relative z-[99] py-6 max-xl:py-[15px] max-sm:py-[10px] ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="mx-auto max-w-[1720px] px-5 max-sm:px-[15px]">
        <div className="relative flex items-center justify-between gap-5">
          {/* ================================== */}
          {/* LOGO */}
          {/* ================================== */}

          <div className="flex w-[183px] max-xl:w-[150px] max-sm:w-[120px]">
            <Link to="/">
              <img src={logo} alt="logo" />
            </Link>
          </div>

          {/* ================================== */}
          {/* DESKTOP NAVIGATION */}
          {/* ================================== */}

          <nav
            ref={desktopNavRef}
            className="rounded-[100px] bg-white max-lg:hidden"
          >
            <ul className="flex list-none items-center gap-[5px] p-3 max-xl:p-[6px]">
              {menuItems.map((item) => {
                const hasSubmenu = Boolean(item.children?.length);

                const isSubmenuOpen = openDesktopSubmenu === item.label;

                const isActive =
                  item.to !== "#" &&
                  (pathname === item.to || pathname.startsWith(`${item.to}/`));

                const menuItemClass =
                  {
                    "About Us": "menu-about",
                    "Case Studies": "menu-case-studies",
                    Services: "menu-services",
                    Technologies: "menu-technologies",
                    "Techno School": "menu-techno-school",
                  }[item.label] || "menu-item";

                const triggerClassName = [
                  "rounded-full px-6 py-2 text-[20px] font-normal leading-[160%]",
                  "transition-all duration-300",
                  "max-xxl:px-[12px] max-xxl:py-[10px]",
                  "max-xxl:text-[18px] max-xxl:leading-[120%]",
                  "max-xl:text-[15px]",
                  hasSubmenu ? "cursor-pointer border-0 pr-8 max-xxl:pr-8" : "",
                  isActive || isSubmenuOpen
                    ? "active bg-[#eef6fb] text-[#111111]"
                    : "bg-transparent text-[#111111]/80 hover:bg-[#eef6fb] hover:text-[#111111]",
                ].join(" ");

                return (
                  <li
                    key={item.label}
                    className={`flex items-center ${menuItemClass} ${
                      hasSubmenu ? "has-submenu" : ""
                    }`}
                    onMouseEnter={() =>
                      setOpenDesktopSubmenu(hasSubmenu ? item.label : null)
                    }
                    onMouseLeave={() =>
                      setOpenDesktopSubmenu((current) =>
                        current === item.label ? null : current,
                      )
                    }
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setOpenDesktopSubmenu((current) =>
                          current === item.label ? null : current,
                        );
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        setOpenDesktopSubmenu(null);

                        event.currentTarget
                          .querySelector<HTMLElement>("button, a")
                          ?.focus();
                      }
                    }}
                  >
                    {/* Main menu link */}

                    <NavLink
                      to={item.to}
                      reloadDocument={item.reloadDocument}
                      end={item.to === "/"}
                      className={triggerClassName}
                      onClick={() => setOpenDesktopSubmenu(null)}
                    >
                      {item.label}
                    </NavLink>

                    {/* Dropdown arrow */}

                    {hasSubmenu && (
                      <>
                        <div className="relative flex items-center">
                          <button
                            type="button"
                            aria-label={`${
                              isSubmenuOpen ? "Close" : "Open"
                            } ${item.label} submenu`}
                            aria-expanded={isSubmenuOpen}
                            onClick={() =>
                              setOpenDesktopSubmenu((current) =>
                                current === item.label ? null : item.label,
                              )
                            }
                            className={`absolute right-3 flex cursor-pointer border-0 bg-transparent p-0 text-[#111111]/70 transition-transform duration-300 max-xxl:right-2 ${
                              isSubmenuOpen ? "rotate-180" : ""
                            }`}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="mt-[4px]"
                              aria-hidden="true"
                            >
                              <path
                                d="M3 5L7 9L11 5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        </div>

                        {/* ====================== */}
                        {/* DESKTOP SUBMENU */}
                        {/* ====================== */}

                        <div
                          aria-hidden={!isSubmenuOpen}
                          className={`submenu submenu-${item.label
                            .toLowerCase()
                            .replace(
                              /\s+/g,
                              "-",
                            )} absolute left-0 top-[86%] z-[100] w-full pt-3 transition-all duration-200 ${
                            isSubmenuOpen
                              ? "visible translate-y-0 opacity-100"
                              : "invisible translate-y-2 opacity-0"
                          }`}
                        >
                          <div className="menu_innr-itm m-[0_auto] max-w-[1080px] overflow-hidden rounded-xl border border-[#217EB9]/15 bg-[#e4f1f8] p-[25px] pt-[10px] shadow-[0_12px_35px_rgba(17,17,17,0.12)]">
                            <ul className="hder_main-listing flex list-none flex-wrap gap-[0_40px] p-0">
                              {item.children?.map((child) => (
                                <li
                                  key={child.to}
                                  className="relative w-[calc(33.33%-26.66px)] border-b border-[#ddd] p-[15px_0]"
                                >
                                  <NavLink
                                    to={child.to}
                                    tabIndex={isSubmenuOpen ? 0 : -1}
                                    onClick={() => setOpenDesktopSubmenu(null)}
                                    className={({ isActive }) =>
                                      [
                                        "group relative flex items-center gap-[15px] rounded-lg font-medium",
                                        "text-[16px] leading-[22px]",
                                        "transition-all duration-200",
                                        isActive
                                          ? "text-[#217EB9]"
                                          : "text-[#111111] hover:text-[#217EB9]",
                                      ].join(" ")
                                    }
                                  >
                                    {/* =================== */}
                                    {/* CUSTOM SUBMENU IMAGE */}
                                    {/* =================== */}

                                    {child.image && (
                                      <img
                                        src={child.image}
                                        alt=""
                                        aria-hidden="true"
                                        className="h-[35px] w-[35px] shrink-0 object-contain transition-transform duration-300 group-hover:translate-x-[4px]"
                                      />
                                    )}

                                    {/* Submenu label */}

                                    <span>{child.label}</span>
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

          {/* ================================== */}
          {/* RIGHT SECTION */}
          {/* ================================== */}

          <div className="flex items-center gap-[72px] max-xl:gap-[20px] max-sm:gap-[25px]">
            {/* Mobile open button */}
            <div className="flex hidden max-lg:flex">
              <Link
                to="/shopify"
                className="flex w-[40px] h-[40px]"
              >
                <img
                  src={shopifyLogos}
                  alt="Shopify"
                  className="h-auto w-full"
                />
              </Link>

            </div>
            <button
              type="button"
              aria-label="Open mobile menu"
              className="hidden cursor-pointer border-0 bg-transparent p-0 max-lg:block"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <img src={tocloseImg} alt="" />
            </button>

            {/* Desktop Shopify + Contact */}

            <div className="flex items-center gap-8 max-xl:gap-[15px] max-lg:hidden">
              <Link
                to="/shopify"
                className="inline-block w-[145px] max-xl:w-[120px]"
              >
                <img
                  src={shopifyLogo}
                  alt="Shopify"
                  className="h-auto w-full"
                />
              </Link>

              <div className="flex">
                <Link
                  to="/contact-us"
                  className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-3 text-[18px] font-medium text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:px-[15px]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================== */}
      {/* MOBILE MENU BACKDROP */}
      {/* ================================== */}

      <div
        className={`fixed inset-0 z-[9998] bg-black/40 transition-all duration-[400ms] lg:hidden ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* ================================== */}
      {/* MOBILE MENU */}
      {/* ================================== */}

      <div
        className={`fixed left-0 top-0 z-[9999] h-screen w-full max-w-[400px] overflow-y-auto bg-white p-5 transition-transform duration-[400ms] ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-[30px]">
          {/* Mobile Logo + Close */}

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

          {/* ================================== */}
          {/* MOBILE NAVIGATION */}
          {/* ================================== */}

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
                        reloadDocument={item.reloadDocument}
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
                          aria-label={`${
                            isSubmenuOpen ? "Close" : "Open"
                          } ${item.label} submenu`}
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

                    {/* ====================== */}
                    {/* MOBILE SUBMENU */}
                    {/* ====================== */}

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
                                  tabIndex={isSubmenuOpen ? 0 : -1}
                                  onClick={closeMobileMenu}
                                  className={({ isActive }) =>
                                    [
                                      "group flex items-center gap-[12px] rounded-lg px-3 py-2 transition-all duration-300",
                                      isActive
                                        ? "bg-[#eef6fb] text-[#217EB9]"
                                        : "text-[#111111]/75 hover:bg-[#eef6fb] hover:text-[#217EB9]",
                                    ].join(" ")
                                  }
                                >
                                  {/* =================== */}
                                  {/* MOBILE CUSTOM IMAGE */}
                                  {/* =================== */}

                                  {child.image && (
                                    <img
                                      src={child.image}
                                      alt=""
                                      aria-hidden="true"
                                      className="h-[35px] w-[35px] shrink-0 object-contain"
                                    />
                                  )}

                                  <span className="flex flex-col gap-0.5">
                                    <span className="text-[16px] font-medium leading-[22px]">
                                      {child.label}
                                    </span>

                                    {child.description && (
                                      <span className="text-[13px] font-normal leading-[18px] text-[#111111]/55">
                                        {child.description}
                                      </span>
                                    )}
                                  </span>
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

          {/* ================================== */}
          {/* MOBILE SHOPIFY + CONTACT */}
          {/* ================================== */}

          <div className="flex flex-wrap items-center gap-8 max-xl:gap-[15px]">
            <Link
              to="/shopify"
              onClick={closeMobileMenu}
              className="inline-block w-[145px] max-xl:w-[120px]"
            >
              <img src={shopifyLogo} alt="Shopify" className="h-auto w-full" />
            </Link>

            <div className="flex">
              <Link
                to="/contact-us"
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
