import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown, Hand, LogOut, ReceiptText, ShoppingBag, ShoppingCart, UserRound } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { customerSessionChangedEvent, getCustomerSession, logoutCustomer } from "../../api/auth";
import { storeLinks } from "./storeLinks";
import "./AccountDropdown.css";

const subscribeToAccount = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener(customerSessionChangedEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(customerSessionChangedEvent, onChange);
  };
};

const getAccountEmail = () => getCustomerSession()?.user.email?.trim() ?? "";

const accountTabs = [
  { id: "purchases", label: "My Purchases", Icon: ShoppingBag },
  { id: "transactions", label: "Transaction History", Icon: ReceiptText },
  { id: "profile", label: "My Profile", Icon: UserRound },
] as const;

export default function AccountDropdown({ onNavigate, mobile = false }: {
  onNavigate?: () => void;
  mobile?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const requestedTab = new URLSearchParams(search).get("tab");
  const activeTab = accountTabs.some((tab) => tab.id === requestedTab) ? requestedTab : "purchases";
  const isAccountPage = pathname.replace(/\/+$/, "") === storeLinks.account;
  const accountEmail = useSyncExternalStore(subscribeToAccount, getAccountEmail, () => "");
  const accountInitial = accountEmail.charAt(0).toUpperCase() || "?";

  useEffect(() => {
    if (!isOpen) return;
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const dismissWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
    };
  }, [isOpen]);

  const followLink = () => {
    setIsOpen(false);
    onNavigate?.();
  };

  const signOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await logoutCustomer();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      followLink();
      navigate(storeLinks.login, { replace: true });
    }
  };

  return (
    <div
      ref={rootRef}
      className={`store-account${mobile ? " store-account-mobile" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="store-account-trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="store-account-avatar" aria-hidden="true">{accountInitial}</span>
        <span>My Account</span>
        <ChevronDown size={15} className="store-account-chevron" aria-hidden="true" />
      </button>
      {isOpen && (
        <nav id={panelId} className="store-account-panel" aria-label="Account navigation">
          <div className="store-account-heading">
            <span className="store-account-avatar store-account-heading-avatar" aria-hidden="true">{accountInitial}</span>
            <div className="store-account-identity">
              <p className="store-account-greeting">Hey! <Hand size={16} aria-hidden="true" /></p>
              <p className="store-account-email">{accountEmail}</p>
            </div>
          </div>
          <div className="store-account-options">
            {accountTabs.map(({ id, label, Icon }) => (
              <Link
                key={id}
                to={`${storeLinks.account}?tab=${id}`}
                className="store-account-option"
                aria-current={isAccountPage && activeTab === id ? "page" : undefined}
                onClick={followLink}
              >
                <span className="store-account-option-icon"><Icon size={16} aria-hidden="true" /></span>
                <span className="store-account-option-copy"><strong>{label}</strong></span>
              </Link>
            ))}
            <Link to={storeLinks.products} className="store-account-option" onClick={followLink}>
              <span className="store-account-option-icon"><ShoppingCart size={16} aria-hidden="true" /></span>
              <span className="store-account-option-copy"><strong>Browse Products</strong></span>
            </Link>
          </div>
          <div className="store-account-signout-row">
            <button
              type="button"
              className="store-account-option store-account-signout"
              disabled={isSigningOut}
              aria-busy={isSigningOut}
              onClick={() => void signOut()}
            >
              <span className="store-account-option-icon"><LogOut size={16} aria-hidden="true" /></span>
              <span className="store-account-option-copy"><strong>{isSigningOut ? "Signing out…" : "Sign Out"}</strong></span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
