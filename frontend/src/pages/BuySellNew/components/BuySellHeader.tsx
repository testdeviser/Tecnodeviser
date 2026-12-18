import { useEffect, useState, useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router-dom";
import { customerSessionChangedEvent, getCustomerSession } from "../../../api/auth";
import { useCart } from "../../../context/CartContext";
import AccountDropdown from "../../../components/StoreHeader/AccountDropdown";
import { storeLinks } from "../../../components/StoreHeader/storeLinks";

/**
 * The store header in the new design's glass style (design/buysell-redesign, "nav").
 * Same links and behaviour as components/StoreHeader: Products / FAQ / Contact, Main Website,
 * the cart with its live count, Login or the My Account menu, and a menu on phones.
 */
const MENU = [
  { label: "Products", to: storeLinks.products },
  { label: "Installation", to: storeLinks.installation },
  { label: "Support", to: storeLinks.support },
  { label: "Contact Us", to: storeLinks.contact },
];

// Same read-only session check as StoreHeader (logged out on the server, the real value in the browser)
const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener(customerSessionChangedEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(customerSessionChangedEvent, onChange);
  };
};
const useLoggedIn = () => useSyncExternalStore(subscribe, () => Boolean(getCustomerSession()), () => false);

const ExternalArrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M4 10L10 4M5 4H10V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BuySellHeader = () => {
  const loggedIn = useLoggedIn();
  const { summary } = useCart();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = summary.item_count;
  const close = () => setMenuOpen(false);

  // close the phone menu on navigation and with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={`nav bsp-nav ${menuOpen ? "is-open" : ""}`}>
      <div className="wrap">
        <Link to={storeLinks.products} className="nav-logo">
          <img src="/buysell/img/td-logo.svg" alt="Techno Deviser" width="150" height="44" />
        </Link>
        <nav className="nav-links nav-pill" aria-label="Store">
          {MENU.map((item) => {
            // every store page lives under /products, so Products is current only when no other section matches
            const inOtherSection = MENU.some((other) => other.to !== storeLinks.products && pathname.startsWith(other.to));
            const active = item.to === storeLinks.products ? pathname.startsWith(storeLinks.products) && !inOtherSection : pathname.startsWith(item.to);
            return (
              <Link key={item.to} to={item.to} className={active ? "active" : undefined} aria-current={active ? "page" : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="nav-right">
          <Link to={storeLinks.mainWebsite} className="nav-main">
            Main Website
            <ExternalArrow />
          </Link>
          <Link to={storeLinks.cart} className="nav-cart" aria-label={`Checkout with ${count} items`}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            {count > 0 && <span className="cart-n">{count > 99 ? "99+" : count}</span>}
          </Link>
          {/* phones and small tablets: an account icon next to the cart (Login, or My Account when signed in) */}
          <Link
            to={loggedIn ? storeLinks.account : storeLinks.login}
            className="nav-cart nav-user"
            aria-label={loggedIn ? "My account" : "Login"}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
          </Link>
          {loggedIn ? (
            <div className="bsp-site nav-account">
              <AccountDropdown />
            </div>
          ) : (
            <Link to={storeLinks.login} className="btn btn-dark nav-login">
              Login
            </Link>
          )}
          <button type="button" className="nav-burger" aria-expanded={menuOpen} aria-controls="bspNavMenu" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* phones and small tablets */}
      <div className="nav-menu glass" id="bspNavMenu" hidden={!menuOpen}>
        {MENU.map((item) => (
          <Link key={item.to} to={item.to} onClick={close}>
            {item.label}
          </Link>
        ))}
        <Link to={storeLinks.mainWebsite} onClick={close} className="nav-menu-main">
          Visit Main Website
          <ExternalArrow />
        </Link>
        {loggedIn ? (
          <div className="bsp-site">
            <AccountDropdown mobile onNavigate={close} />
          </div>
        ) : (
          <Link to={storeLinks.login} onClick={close} className="btn btn-dark">
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default BuySellHeader;
