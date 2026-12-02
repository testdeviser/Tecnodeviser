import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Box, Download } from "lucide-react";
import { PRICING_HREF } from "./configurator.data";

// Landing-page header for /2d-3d-product-configurator (desktop layout).
// Links jump to sections of this page; those sections are added in later steps.

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Pricing", href: "#pricing" },
];

export default function ConfiguratorHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-[#0F172A]/[0.06] bg-white/85 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl"
          : "border-transparent bg-[#FBF9F7]/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[80px] w-full max-w-[1680px] items-center justify-between px-[70px]">
        <Link
          to="/2d-3d-product-configurator"
          className="flex items-center gap-3 text-[#0B1220] no-underline"
          aria-label="Product Configurator home"
        >
          <Box className="h-[38px] w-[38px] text-[#D9631E]" strokeWidth={1.6} aria-hidden="true" />
          <span className="font-['Golos_Text'] text-[24px] font-bold tracking-[-0.02em]">Product Configurator</span>
        </Link>

        <nav aria-label="Configurator page sections">
          <ul className="m-0 flex list-none items-center gap-[52px] p-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative font-['Golos_Text'] text-[18px] font-medium text-[#1A2233] no-underline transition-colors duration-200 after:absolute after:-bottom-[6px] after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-[#D9631E] after:transition-transform after:duration-300 hover:text-[#D9631E] hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={PRICING_HREF}
          className="group inline-flex items-center gap-2 rounded-[12px] bg-[#D9631E] px-[22px] py-[12px] font-['Golos_Text'] text-[17px] font-semibold text-white no-underline shadow-[0_10px_24px_rgba(217,99,30,0.28)] transition-all duration-300 hover:bg-[#B94E12] hover:shadow-[0_14px_30px_rgba(217,99,30,0.38)]"
        >
          <Download className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
          Download Plugin
        </a>
      </div>
    </header>
  );
}
