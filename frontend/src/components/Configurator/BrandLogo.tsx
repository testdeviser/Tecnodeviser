import { useId } from "react";
import "./brand-logo.css";
import deviserLogo from "../../assets/images/deviser-logo-512.webp";

// BrandLogo shows the final logo image (deviser-logo-512.webp, a small copy of deviser-logo.png); on the dark footer it sits on a white chip.
// SpcMark below is the earlier animated mark, kept but no longer used by BrandLogo.
// Earlier: Deviser Smart Product Configurator logo (version A): the "360 view" mark beside the name.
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
  const footer = size === "footer";
  // The logo has dark "Deviser" text, so on the dark footer (tone="light") it sits on a white chip.
  const img = (
    <img
      src={deviserLogo}
      alt="Deviser Smart Product Configurator"
      width={1858}
      height={480}
      className={`block w-auto flex-none ${footer ? "h-[52px] sm:h-[60px]" : "h-[44px] sm:h-[60px]"} ${tone === "light" ? "" : className}`}
    />
  );
  if (tone !== "light") return img;
  return <span className={`inline-flex rounded-[12px] bg-white px-[14px] py-[10px] ${className}`}>{img}</span>;
}
