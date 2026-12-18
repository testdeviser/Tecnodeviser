import logo from "../../assets/images/Logo.svg";
import tocloseImg from "../../assets/images/close.svg";
import openImg from "../../assets/images/open.svg";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ShoppingCart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  customerSessionChangedEvent,
  getCustomerSession,
} from "../../api/auth";
import { storeLinks } from "./storeLinks";
import { useCart } from "../../context/CartContext";
import AccountDropdown from "./AccountDropdown";

// ============================================
// STORE HEADER
// Used only on the products / store section.
// The main website keeps components/Header/Header.tsx.
// ============================================

type StoreMenuItem = {
  label: string;
  to: string;
  isActive: (pathname: string) => boolean;
};

// Section pages under /products that are not product slugs
const storeSectionPaths = [storeLinks.pricing, storeLinks.support, storeLinks.installation, storeLinks.contact];

const storeMenuItems: StoreMenuItem[] = [
  {
    label: "Products",
    to: storeLinks.products,
    // Products list, product detail and compare pages
    isActive: (pathname) =>
      (pathname === storeLinks.products ||
        pathname.startsWith(`${storeLinks.products}/`)) &&
      !storeSectionPaths.some((path) => pathname.startsWith(path)),
  },

  {
    label: "Installation",
    to: storeLinks.installation,
    isActive: (pathname) => pathname.startsWith(storeLinks.installation),
  },
  {
    label: "Support",
    to: storeLinks.support,
    isActive: (pathname) => pathname.startsWith(storeLinks.support),
  },
  {
    label: "Contact Us",
    to: storeLinks.contact,
    isActive: (pathname) => pathname.startsWith(storeLinks.contact),
  },
];

// Reads the existing customer session (read-only, nothing is changed).
// The server snapshot is "logged out", so the prerendered HTML hydrates cleanly
// and React then switches to the real value in the browser.
const subscribeToSession = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener(customerSessionChangedEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(customerSessionChangedEvent, onChange);
  };
};
const useIsCustomerLoggedIn = () =>
  useSyncExternalStore(
    subscribeToSession,
    () => Boolean(getCustomerSession()),
    () => false,
  );

const StoreHeader = () => {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const loggedIn = useIsCustomerLoggedIn();
  const { summary } = useCart();

  const accountLink = loggedIn
    ? { label: "My Account", to: storeLinks.account }
    : { label: "Login", to: storeLinks.login };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Body class while mobile menu is open (same as main header)
  useEffect(() => {
    if (isMobileMenuOpen) document.body.classList.add("menu-open");
    else document.body.classList.remove("menu-open");
    return () => document.body.classList.remove("menu-open");
  }, [isMobileMenuOpen]);

  return (
    <header
      className="store-header relative z-[99] py-[18px] max-xl:py-[14px] max-sm:py-[10px]" /* not sticky on store pages */
    >
      <div className="mx-auto max-w-[1720px] px-5 max-sm:px-[15px]">
        <div className="relative flex items-center justify-between gap-5">
          {/* Logo */}
          <div className="flex w-[150px] max-xl:w-[135px] max-sm:w-[115px]">
            <Link to={storeLinks.products}>
              <img src={logo} alt="Techno Deviser" />
            </Link>
          </div>

          {/* Desktop navigation */}
          <nav
            aria-label="Store"
            className="rounded-[100px] bg-white max-md:hidden"
          >
            <ul className="flex list-none items-center gap-[4px] p-[6px]">
              {storeMenuItems.map((item) => {
                const active = item.isActive(normalizedPath);
                return (
                  <li key={item.label} className="flex items-center">
                    <Link
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      className={[
                        "rounded-full px-5 py-[6px] text-[17px] font-normal leading-[150%]",
                        "transition-all duration-300",
                        "max-xl:px-[12px] max-xl:text-[16px]",
                        active
                          ? "active bg-[#eef6fb] text-[#111111]"
                          : "bg-transparent text-[#111111]/80 hover:bg-[#eef6fb] hover:text-[#111111]",
                      ].join(" ")}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-[20px] max-xl:gap-[15px]">
            {/* Link back to the main website */}
            <Link
              to={storeLinks.mainWebsite}
              className="flex items-center gap-[6px] whitespace-nowrap text-[16px] font-medium text-[#111111]/80 underline-offset-4 transition-all duration-300 hover:text-[#217EB9] hover:underline max-xl:text-[15px] max-md:hidden"
            >
              Main Website
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>

            <Link
              to={storeLinks.cart}
              aria-label={`Checkout with ${summary.item_count} items`}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-[#111111]/15 bg-white text-[#111111] transition-colors hover:border-[#217EB9] hover:text-[#217EB9]"
            >
              <ShoppingCart size={19} aria-hidden="true" />
              {summary.item_count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid min-h-5 min-w-5 place-items-center rounded-full bg-[#047AF9] px-1 text-[10px] font-bold leading-none text-white">
                  {summary.item_count > 99 ? "99+" : summary.item_count}
                </span>
              )}
            </Link>

            {loggedIn ? (
              <div className="max-md:hidden"><AccountDropdown /></div>
            ) : (
            <Link
              to={accountLink.to}
              className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-6 py-[9px] text-[16px] font-medium leading-[22px] text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:px-[15px] max-md:hidden"
            >
              {accountLink.label}
            </Link>
            )}

            <button
              type="button"
              aria-label="Open mobile menu"
              className="hidden cursor-pointer border-0 bg-transparent p-0 max-md:block"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <img src={tocloseImg} alt="" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 z-[9998] bg-black/40 transition-all duration-[400ms] md:hidden ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile menu */}
      <div
        className={`fixed left-0 top-0 z-[9999] h-screen w-full max-w-[400px] overflow-y-auto bg-white p-5 transition-transform duration-[400ms] ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-[30px]">
          <div className="flex items-center justify-between">
            <div className="w-[150px]">
              <Link to={storeLinks.products} onClick={closeMobileMenu}>
                <img src={logo} alt="Techno Deviser" />
              </Link>
            </div>
            <button
              type="button"
              aria-label="Close mobile menu"
              className="cursor-pointer border-0 bg-transparent p-0"
              onClick={closeMobileMenu}
            >
              <img src={openImg} alt="" />
            </button>
          </div>

          <nav aria-label="Store">
            <ul className="flex list-none flex-col gap-2 p-0">
              {storeMenuItems.map((item) => {
                const active = item.isActive(normalizedPath);
                return (
                  <li
                    key={item.label}
                    className="w-full border-b border-[#111111]/10 pb-2 last:border-b-0"
                  >
                    <Link
                      to={item.to}
                      onClick={closeMobileMenu}
                      aria-current={active ? "page" : undefined}
                      className={[
                        "block bg-transparent py-2 pr-3",
                        "text-[18px] font-normal leading-[26px]",
                        "transition-all duration-300",
                        active
                          ? "active text-[#217EB9]"
                          : "text-[#111111]/80 hover:text-[#217EB9]",
                      ].join(" ")}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-[20px]">
            <Link
              to={storeLinks.cart}
              onClick={closeMobileMenu}
              className="flex items-center gap-2 text-[17px] font-semibold text-[#111111]/80 transition-colors hover:text-[#217EB9]"
            >
              <ShoppingCart size={19} aria-hidden="true" />
              Checkout ({summary.item_count})
            </Link>
            {loggedIn ? (
              <AccountDropdown mobile onNavigate={closeMobileMenu} />
            ) : (
            <Link
              to={accountLink.to}
              onClick={closeMobileMenu}
              className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-[9px] text-[16px] font-medium leading-[24px] text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3]"
            >
              {accountLink.label}
            </Link>
            )}

            <Link
              to={storeLinks.mainWebsite}
              onClick={closeMobileMenu}
              className="flex items-center gap-[6px] text-[16px] font-medium text-[#111111]/80 transition-all duration-300 hover:text-[#217EB9]"
            >
              Visit Main Website
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default StoreHeader;
