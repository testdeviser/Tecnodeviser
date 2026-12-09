import { useEffect, useRef, useState, type AnchorHTMLAttributes } from "react";
import { Link, useLocation } from "react-router-dom";
import { Download, Menu, MousePointerClick, X } from "lucide-react";
import spcLogo from "../../assets/images/spc-logo.svg";
import StoreHeader from "../StoreHeader/StoreHeader";
import { DEMO_PATH, PRICING_HREF } from "./configurator.data";
import { DOCS_PATH } from "./docs/configuratorDocs.data";
import { useSectionHref } from "./useSectionHref";

// Landing-page header for /products/smart-product-configurator.
// Desktop (lg+): inline nav. Below lg: a menu button opens a drop-down panel.

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Pricing", href: "#pricing" },
  { label: "Industries", href: "#industries" },
  { label: "Docs", href: DOCS_PATH },
];

// Section links stay plain anchors (so the browser jumps to the section every click);
// links to other pages, such as Docs, go through the router.
function NavItem({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return href.startsWith("/") ? <Link to={href} {...props} /> : <a href={href} {...props} />;
}

// `bordered`: keep a divider under the header even at the top of the page
// (the demo page has no hero, so the header would otherwise blend into the content).
export default function ConfiguratorHeader({ bordered = false }: { bordered?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionHref = useSectionHref();
  const { pathname } = useLocation();
  const storeHeaderRef = useRef<HTMLDivElement>(null);

  // The main store header sits above and scrolls away; this header then sticks to the top.
  // `scrolled` turns on once it is stuck, which adds the shadow.
  useEffect(() => {
    const onScroll = () => {
      const storeHeight = storeHeaderRef.current?.offsetHeight ?? 0;
      setScrolled(window.scrollY > storeHeight + 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Close the mobile menu on Escape or when the screen grows to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1201px)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  return (
    <>
    {/* Main store header (as on /products), like a parent-brand bar above the product's own header */}
    <div ref={storeHeaderRef} className="border-b border-[#0F172A]/[0.06] bg-white">
      <StoreHeader />
    </div>
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || menuOpen
          ? "border-[#0F172A]/[0.06] bg-white/85 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl"
          : bordered
            ? "border-[#0F172A]/[0.08] bg-white/85 backdrop-blur-md"
            : "border-transparent bg-[#FBF9F7]/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1680px] items-center justify-between gap-4 px-[16px] xs:px-[20px] sm:h-[80px] sm:px-[32px] lg:px-[48px] xxl:px-[70px]">
        <Link
          to="/products/smart-product-configurator"
          className="flex flex-none flex-col items-start no-underline"
          aria-label="Product Configurator home"
        >
          <img
            src={spcLogo}
            alt="Deviser Smart Product Configurator"
            width={2410}
            height={535}
            className="block h-[30px] w-auto xs:h-[34px] sm:h-[40px]"
          />
          {/* "Powered by Technodeviser" line under the logo (text, as on the earlier logo). */}
          <span className="mt-[4px] font-['Golos_Text'] text-[10px] font-medium uppercase leading-none tracking-[0.14em] text-[#3A4253]/70 sm:mt-[5px] sm:text-[11px]">
            Powered by <span className="font-bold text-[#217EB9]">Technodeviser</span>
          </span>
        </Link>

        <nav aria-label="Configurator page sections" className="hidden lg:block">
          <ul className="m-0 flex list-none items-center gap-[22px] p-0 min-[1360px]:gap-[32px] xl:gap-[52px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavItem
                  href={sectionHref(link.href)}
                  className="relative whitespace-nowrap font-['Golos_Text'] text-[16px] font-medium xl:text-[18px] text-[#1A2233] no-underline transition-colors duration-200 after:absolute after:-bottom-[6px] after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-[#D9631E] after:transition-transform after:duration-300 hover:text-[#D9631E] hover:after:scale-x-100"
                >
                  {link.label}
                </NavItem>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-none items-center gap-[10px] xl:gap-3">
        <Link
          to={DEMO_PATH}
          className="group hidden items-center gap-2 whitespace-nowrap rounded-[12px] border border-[#0B1220]/15 bg-white px-[16px] py-[11px] font-['Golos_Text'] text-[16px] font-semibold text-[#0B1220] no-underline transition-colors duration-300 hover:border-[#D9631E]/50 hover:text-[#C2510F] sm:inline-flex xl:px-[20px] xl:text-[17px]"
        >
          <MousePointerClick className="h-[18px] w-[18px] text-[#D9631E]" aria-hidden="true" />
          See Our Demo
        </Link>
        <a
          href={sectionHref(PRICING_HREF)}
          className="group hidden items-center gap-2 whitespace-nowrap rounded-[12px] sm:inline-flex bg-[#D9631E] px-[18px] py-[12px] font-['Golos_Text'] text-[16px] xl:px-[22px] xl:text-[17px] font-semibold text-white no-underline shadow-[0_10px_24px_rgba(217,99,30,0.28)] transition-all duration-300 hover:bg-[#B94E12] hover:shadow-[0_14px_30px_rgba(217,99,30,0.38)]"
        >
          <Download className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
          Download Plugin
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="configurator-mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[12px] border border-[#0F172A]/10 bg-white text-[#0B1220] shadow-[0_4px_14px_rgba(15,23,42,0.06)] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="configurator-mobile-menu"
        aria-hidden={!menuOpen}
        className={`grid bg-white transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
          menuOpen ? "grid-rows-[1fr] border-t border-[#0F172A]/[0.06] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Configurator page sections (menu)" className="px-[16px] pb-[20px] pt-[8px] xs:px-[20px] sm:px-[32px]">
            <ul className="m-0 flex list-none flex-col p-0">
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-[#0F172A]/[0.06]">
                  <NavItem
                    href={sectionHref(link.href)}
                    onClick={() => setMenuOpen(false)}
                    tabIndex={menuOpen ? 0 : -1}
                    className="block py-[14px] font-['Golos_Text'] text-[17px] font-medium text-[#1A2233] no-underline hover:text-[#D9631E]"
                  >
                    {link.label}
                  </NavItem>
                </li>
              ))}
            </ul>
            <Link
              to={DEMO_PATH}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="mt-[18px] flex items-center justify-center gap-2 rounded-[12px] border border-[#0B1220]/15 bg-white px-[22px] py-[12px] font-['Golos_Text'] text-[16px] font-semibold text-[#0B1220] no-underline sm:hidden"
            >
              <MousePointerClick className="h-[18px] w-[18px] text-[#D9631E]" aria-hidden="true" />
              See Our Demo
            </Link>
            <a
              href={sectionHref(PRICING_HREF)}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="mt-[10px] flex items-center justify-center gap-2 rounded-[12px] bg-[#D9631E] px-[22px] py-[13px] font-['Golos_Text'] text-[16px] font-semibold text-white no-underline shadow-[0_10px_24px_rgba(217,99,30,0.28)] sm:hidden"
            >
              <Download className="h-[18px] w-[18px]" aria-hidden="true" />
              Download Plugin
            </a>
          </nav>
        </div>
      </div>
    </header>
    </>
  );
}
