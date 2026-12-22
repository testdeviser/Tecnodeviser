import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, LifeBuoy, Lock } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { GuaranteeSeal } from "./TrustBadges";
import { useSectionHref } from "./useSectionHref";
import { policyLinks, REFUND_PATH } from "./policies/policyPaths";

// Footer for the configurator landing page (desktop).
// Trust strip (refund guarantee, secure payment, developer support), then brand block,
// quick links, account links, social links and the legal row.

const YEAR = new Date().getFullYear();

const quickLinks = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Documentation", href: "/products/smart-product-configurator/docs" },
];

const accountLinks = [
  { label: "My Account", href: "/account/dashboard?tab=profile" },
  // Purchased plugins are downloaded from the My Purchases tab.
  { label: "Downloads", href: "/account/dashboard?tab=purchases" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/technodeviser/" },
  { label: "Instagram", href: "https://www.instagram.com/technodeviser/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/technodeviser/" },
];

// TODO confirm: the payment methods actually accepted at checkout.
// Vector marks in each brand's colours (sharp at any size); swap for official logo files if preferred.
const SANS = "'Golos Text', Arial, sans-serif";
const paymentMethods: { name: string; logo: ReactNode }[] = [
  {
    name: "PayPal",
    logo: (
      <svg viewBox="0 0 82 22" className="h-[20px] w-auto" aria-hidden="true">
        <path d="M4 2h7.5c3.6 0 5.4 1.9 4.8 5-.7 3.6-3.2 5.3-6.6 5.3H7.6L6.5 19H2.2Z" fill="#003087" />
        <path d="M7.4 5.2h6.3c2.9 0 4.4 1.6 3.9 4.2-.6 3-2.7 4.4-5.5 4.4h-1.7l-.9 5.4H6Z" fill="#009CDE" opacity="0.9" />
        <text x="22" y="16" fontFamily={SANS} fontWeight="800" fontStyle="italic" fontSize="15">
          <tspan fill="#003087">Pay</tspan>
          <tspan fill="#009CDE">Pal</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: "Apple Pay",
    logo: (
      <svg viewBox="0 0 50 22" className="h-[20px] w-auto" aria-hidden="true">
        <path
          d="M10.1 7.2c-1 0-1.9.6-2.6.6-.7 0-1.6-.6-2.6-.6C3.3 7.2 2 8.6 2 11c0 2.9 2 6.6 3.6 6.6.8 0 1.2-.5 2.1-.5s1.2.5 2.1.5c1.6 0 3.3-3.5 3.3-3.5s-1.9-.8-1.9-3c0-1.9 1.5-2.7 1.5-2.7s-.9-1.2-2.6-1.2Z"
          fill="#000"
        />
        <path d="M7.9 6.5c0-1.6 1.2-2.9 2.6-3 .1 1.6-1.2 3-2.6 3Z" fill="#000" />
        <text x="16" y="16.5" fontFamily={SANS} fontWeight="600" fontSize="15" fill="#000">
          Pay
        </text>
      </svg>
    ),
  },
  {
    name: "Google Pay",
    logo: (
      <svg viewBox="0 0 52 22" className="h-[20px] w-auto" aria-hidden="true">
        <g fill="none" strokeWidth="3">
          <path d="M13.6 6.4A6.5 6.5 0 0 0 2.89 8.78" stroke="#EA4335" />
          <path d="M2.89 8.78A6.5 6.5 0 0 0 2.89 13.22" stroke="#FBBC05" />
          <path d="M2.89 13.22A6.5 6.5 0 0 0 13.6 15.6" stroke="#34A853" />
          <path d="M13.6 15.6A6.5 6.5 0 0 0 15.5 11H9.5" stroke="#4285F4" />
        </g>
        <text x="20" y="16.5" fontFamily={SANS} fontWeight="600" fontSize="15" fill="#5F6368">
          Pay
        </text>
      </svg>
    ),
  },
  {
    name: "Visa",
    logo: (
      <svg viewBox="0 0 50 22" className="h-[20px] w-auto" aria-hidden="true">
        <text x="25" y="17" textAnchor="middle" fontFamily={SANS} fontWeight="900" fontStyle="italic" fontSize="17" letterSpacing="0.5" fill="#1A1F71">
          VISA
        </text>
      </svg>
    ),
  },
  {
    name: "Mastercard",
    logo: (
      <svg viewBox="0 0 40 24" className="h-[22px] w-auto" aria-hidden="true">
        <circle cx="14" cy="12" r="10" fill="#EB001B" />
        <circle cx="26" cy="12" r="10" fill="#F79E1B" />
        <path d="M20 4a10 10 0 0 1 0 16a10 10 0 0 1 0-16Z" fill="#FF5F00" />
      </svg>
    ),
  },
  {
    name: "American Express",
    logo: (
      <svg viewBox="0 0 38 24" className="h-[24px] w-auto" aria-hidden="true">
        {/* Amex "blue box": AM over EX, right-aligned on the brand blue */}
        <rect x="0.5" y="0.5" width="37" height="23" rx="3" fill="#016FD0" />
        <g fontFamily="'Arial Black', Arial, sans-serif" fontWeight="900" fontSize="11.5" letterSpacing="-0.6" textAnchor="end" fill="#fff" stroke="#016FD0" strokeWidth="0.45" paintOrder="stroke">
          <text x="35" y="11.2">AM</text>
          <text x="35" y="21.4">EX</text>
        </g>
      </svg>
    ),
  },
];

const linkClass =
  "text-[18px] font-regular text-white no-underline transition-colors duration-300 hover:text-[#F08A4B]";
const headingClass = "m-0 text-[20px] font-medium text-white/50";

function ExternalLink({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-[4px] ${linkClass}`}>
      {label}
      <ArrowUpRight
        className="h-[15px] w-[15px] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100"
        aria-hidden="true"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

// One link column. Below 768px it is an accordion (heading = toggle button);
// from 768px up it is always open and the heading acts as plain text.
function FooterColumn({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <nav aria-label={label} className="border-b border-white/10 sm:border-0">
      <h2 className={headingClass}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full cursor-pointer items-center justify-between border-0 bg-transparent px-0 py-[18px] text-left font-[inherit] text-[18px] font-medium text-white/80 sm:pointer-events-none sm:cursor-default sm:py-0 sm:text-[20px] sm:text-white/50"
        >
          {title}
          <ChevronDown
            className={`h-[20px] w-[20px] transition-transform duration-300 sm:hidden ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </h2>
      <ul
        id={panelId}
        className={`m-0 list-none flex-col gap-[14px] p-0 pb-[20px] sm:mt-[22px] sm:flex sm:gap-[16px] sm:pb-0 ${open ? "flex" : "hidden"}`}
      >
        {children}
      </ul>
    </nav>
  );
}

function TrustIcon({ children }: { children: ReactNode }) {
  return (
    <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[12px] border border-white/10 bg-white/[0.05] text-[#F08A4B]">
      {children}
    </span>
  );
}

export default function ConfiguratorFooter() {
  const sectionHref = useSectionHref();
  return (
    <footer className="relative overflow-hidden bg-[#0E0B09] font-['Golos_Text'] text-white">
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid w-full max-w-[1680px] grid-cols-1 gap-[28px] px-[16px] py-[36px] xs:px-[20px] sm:grid-cols-2 sm:px-[32px] sm:py-[44px] md:grid-cols-3 md:gap-[32px] lg:gap-[48px] lg:px-[48px] xxl:px-[70px]">
          <div className="flex flex-col items-start gap-[14px] sm:flex-row sm:gap-[18px]">
            <GuaranteeSeal className="h-[72px] w-auto shrink-0 drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" />
            <div>
              <h2 className="m-0 text-[18px] font-semibold">30-Day Money-back guarantee</h2>
              <p className="m-0 mt-[4px] text-[15px] leading-[1.5] text-white/65">
                Not the right fit? Get your money back within 30 days.{" "}
                <Link to={REFUND_PATH} className="font-semibold text-white underline-offset-2 hover:text-[#F08A4B] hover:underline">
                  Refund policy
                </Link>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-[14px] border-t border-white/10 pt-[28px] sm:flex-row sm:gap-[16px] sm:border-0 sm:pt-0">
            <TrustIcon>
              <Lock className="h-[20px] w-[20px]" aria-hidden="true" />
            </TrustIcon>
            <div>
              <h2 className="m-0 text-[18px] font-semibold">Secure Payment</h2>
              <p className="m-0 mt-[4px] text-[15px] leading-[1.5] text-white/65">
                Encrypted checkout. Your card details are never stored on this site.
              </p>
              <ul className="m-0 mt-[12px] flex list-none flex-wrap gap-[8px] p-0" aria-label="Accepted payment methods">
                {paymentMethods.map((method) => (
                  <li
                    key={method.name}
                    title={method.name}
                    className="flex h-[36px] items-center rounded-[9px] bg-white px-[12px] shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
                  >
                    {method.logo}
                    <span className="sr-only">{method.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start gap-[14px] border-t border-white/10 pt-[28px] sm:flex-row sm:gap-[16px] sm:border-0 sm:pt-0">
            <TrustIcon>
              <LifeBuoy className="h-[20px] w-[20px]" aria-hidden="true" />
            </TrustIcon>
            <div>
              <h2 className="m-0 text-[18px] font-semibold">Developer Support</h2>
              <p className="m-0 mt-[4px] text-[15px] leading-[1.5] text-white/65">
                Add-on questions are answered by the person who built them.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pb-[48px] pt-[48px] sm:pt-[72px]  max-[767px]:pb-[30px]">
        {/* Brand | quick links | account | social */}
        <div className="grid grid-cols-1 sm:grid-cols-3 sm:gap-x-[24px] sm:gap-y-[36px] md:grid-cols-[1.6fr_1fr_1fr_auto] md:gap-[48px] lg:gap-[64px]">
          <div className="mb-[20px] sm:col-span-3 sm:mb-0 md:col-span-1">
            <Link to="/products/smart-product-configurator" className="inline-flex no-underline" aria-label="Product Configurator home">
              <BrandLogo tone="light" size="footer" />
            </Link>
            <p className="mb-0 mt-[18px] max-w-[380px] text-[16px] sm:text-[17px] leading-[1.55] text-white/80">
              Interactive 2D &amp; 3D product configurators that let your customers personalise, preview and price
              products in real time.
            </p>
          </div>

          <FooterColumn title="Quick Links" label="Quick links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/") ? (
                    <Link to={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  ) : (
                    <a href={sectionHref(link.href)} className={linkClass}>
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
          </FooterColumn>

          <FooterColumn title="Account" label="Account">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
          </FooterColumn>

          <FooterColumn title="Social" label="Social media">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <ExternalLink {...link} />
                </li>
              ))}
          </FooterColumn>
        </div>

        {/* Legal row */}
        <div className="mt-[32px] flex flex-col items-start justify-between gap-[16px] border-white/10 sm:mt-[64px] sm:border-t sm:pt-[28px] md:flex-row md:items-center md:gap-[24px]">
          <p className="m-0 text-[15px] text-white/90 sm:text-[17px]">Copyright &copy; {YEAR} Deviser Smart Product Configurator. All Rights Reserved.</p>
          <ul className="m-0 flex list-none flex-wrap items-center gap-x-[24px] gap-y-[8px] p-0 md:gap-[28px]">
            {policyLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-[15px] text-white/90 no-underline transition-colors sm:text-[17px] duration-300 hover:text-[#F08A4B]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
