import { useId } from "react";
import "./brand-logo.css";

// Deviser Smart Product Configurator logo (version A): the "360 view" mark beside the name.
// The mark is a cube (one product, three finishes) with an orange arrow turning around it.
// The name is live text in Golos Text (loaded site-wide), so it stays sharp at any size.
// The mark is animated (orbit sweep + finish swap, see brand-logo.css); pass animated={false} for a still one.
// `tone="light"` is for dark backgrounds (footer). `size` picks the header or footer scale.
// The earlier logo files (assets/images/spc-logo.svg, spc-logo-light.svg) are kept, unused.

type Props = { tone?: "dark" | "light"; size?: "header" | "footer"; className?: string };

type MarkProps = { tone?: "dark" | "light"; animated?: boolean; className?: string };

export function SpcMark({ tone = "dark", animated = true, className = "" }: MarkProps) {
  const light = tone === "light";
  const titleId = useId();
  return (
    <svg
      viewBox="0 0 64 64"
      className={`spc-mark${light ? " is-light" : ""}${animated ? " is-animated" : ""} ${className}`}
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>Deviser Smart Product Configurator</title>
      {/* back half of the orbit, behind the cube */}
      <path d="M6 42 A26 8.5 0 0 1 58 42" fill="none" stroke={light ? "#5A6488" : "#C9CFE6"} strokeWidth="3.2" strokeLinecap="round" />
      {animated && (
        <path className="spc-comet spc-comet-back" d="M6 42 A26 8.5 0 0 1 58 42" pathLength={100} fill="none" stroke="#D9631E" strokeWidth="3.4" strokeLinecap="round" />
      )}
      {/* cube */}
      <polygon className="spc-top" points="32,9 49,19 32,29 15,19" fill={light ? "#7F9BFF" : "#4A6CF7"} />
      <polygon points="15,19 32,29 32,49 15,39" fill={light ? "#FFFFFF" : "#0F1530"} />
      <polygon className="spc-right" points="32,29 49,19 49,39 32,49" fill={light ? "#B3A9FF" : "#7B6CF6"} />
      {/* front half of the orbit with the arrow head */}
      <path d="M58 42 A26 8.5 0 0 1 14 49" fill="none" stroke="#D9631E" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M20.5 44.6 L13.5 49.2 L20.8 53.4" fill="none" stroke="#D9631E" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      {animated && (
        <path className="spc-comet spc-comet-front" d="M58 42 A26 8.5 0 0 1 6 42" pathLength={100} fill="none" stroke={light ? "#FFD2B0" : "#FFB27A"} strokeWidth="3.8" strokeLinecap="round" />
      )}
    </svg>
  );
}

export default function BrandLogo({ tone = "dark", size = "header", className = "" }: Props) {
  const light = tone === "light";
  const footer = size === "footer";
  return (
    <span className={`inline-flex items-center ${footer ? "gap-[12px]" : "gap-[9px] sm:gap-[11px]"} ${className}`}>
      <SpcMark
        tone={tone}
        className={`block flex-none ${footer ? "h-[54px] w-[54px] sm:h-[60px] sm:w-[60px]" : "h-[44px] w-[44px] sm:h-[54px] sm:w-[54px]"}`}
      />
      <span className="flex flex-col items-start font-['Golos_Text'] leading-none" aria-hidden="true">
        <span
          className={`font-bold tracking-[-0.02em] ${light ? "text-white" : "text-[#0F1530]"} ${
            footer ? "text-[26px] sm:text-[30px]" : "text-[22px] sm:text-[26px]"
          }`}
        >
          Deviser
        </span>
        <span
          className={`mt-[4px] font-semibold uppercase tracking-[0.13em] ${light ? "text-[#9FB4FF]" : "text-[#217EB9]"} ${
            footer ? "text-[10px] sm:text-[11px]" : "text-[8.5px] sm:text-[10px]"
          }`}
        >
          Smart Product Configurator
        </span>
      </span>
    </span>
  );
}
