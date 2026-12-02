import { Link } from "react-router-dom";
import { ArrowUpRight, Box } from "lucide-react";

// Footer for the configurator landing page (desktop).
// Brand block, quick links to this page's sections, social links, legal row,
// and an oversized cropped wordmark along the bottom edge.

const YEAR = new Date().getFullYear();

const quickLinks = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/technodeviser/" },
  { label: "Instagram", href: "https://www.instagram.com/technodeviser/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/technodeviser/" },
  { label: "Behance", href: "https://www.behance.net/techno-deviser/" },
  { label: "Dribbble", href: "https://dribbble.com/TechnoDeviser/" },
];

const legalLinks = [
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
  { label: "Refund Policy", to: "/refund-policy" },
  { label: "Privacy Policy", to: "/privacy-policy" },
];

const linkClass =
  "text-[18px] font-medium text-white no-underline transition-colors duration-300 hover:text-[#F08A4B]";

export default function ConfiguratorFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0E0B09] font-['Golos_Text'] text-white">
      <div className="mx-auto w-full max-w-[1680px] px-[70px] pt-[96px] max-xxl:px-[48px]">
        {/* Top: brand | quick links | social */}
        <div className="grid grid-cols-[1.4fr_1fr_auto] gap-[64px]">
          <div>
            <Link to="/2d-3d-product-configurator" className="inline-flex items-center gap-[12px] text-white no-underline">
              <Box className="h-[40px] w-[40px] text-[#D9631E]" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-[28px] font-bold tracking-[-0.02em]">Product Configurator</span>
            </Link>
            <p className="mb-0 mt-[18px] max-w-[380px] font-['Golos_Text'] text-[17px] leading-[1.55] text-white/80">
              Interactive 2D &amp; 3D product configurators that let your customers personalise, preview and price
              products in real time.
            </p>
            <a
              href="mailto:info@technodeviser.com"
              className="mt-[22px] inline-block text-[20px] font-medium text-white no-underline transition-colors duration-300 hover:text-[#F08A4B]"
            >
              info@technodeviser.com
            </a>
          </div>

          <nav aria-label="Quick links">
            <h2 className="m-0 text-[20px] font-medium text-white/50">Quick Links</h2>
            <ul className="m-0 mt-[22px] flex list-none flex-col gap-[16px] p-0">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Social media">
            <h2 className="m-0 text-[20px] font-medium text-white/50">Social</h2>
            <ul className="m-0 mt-[22px] flex list-none flex-col gap-[16px] p-0">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-[4px] ${linkClass}`}>
                    {link.label}
                    <ArrowUpRight
                      className="h-[15px] w-[15px] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Legal row */}
        <div className="mt-[64px] flex items-center justify-between gap-[24px]">
          <p className="m-0 font-['Golos_Text'] text-[17px] text-white/90">
            Copyright &copy; {YEAR} Techno Deviser. All Rights Reserved.
          </p>
          <ul className="m-0 flex list-none items-center gap-[28px] p-0">
            {legalLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-[17px] text-white/90 no-underline transition-colors duration-300 hover:text-[#F08A4B]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Oversized wordmark, cropped by the bottom edge */}
        <svg viewBox="0 30 1000 112" className="mt-[40px] block h-auto w-full" aria-hidden="true" preserveAspectRatio="xMidYMin slice">
          <defs>
            <linearGradient id="footer-wordmark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="0.7" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#F5B88F" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="160"
            textLength="1000"
            lengthAdjust="spacing"
            fontSize="148"
            fontWeight="800"
            letterSpacing="-1"
            fill="url(#footer-wordmark)"
            fontFamily="'Golos Text', sans-serif"
            style={{ opacity: 0.1, textTransform: "capitalize" }}
          >
            configurator
          </text>
        </svg>
      </div>
    </footer>
  );
}
