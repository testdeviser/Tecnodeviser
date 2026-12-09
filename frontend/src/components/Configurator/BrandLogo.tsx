import spcLogo from "../../assets/images/spc-logo.svg";
import spcLogoLight from "../../assets/images/spc-logo-light.svg";

// Deviser Smart Product Configurator logo with a small "Powered by Technodeviser" line underneath.
// `tone="light"` uses the white-ink version of the logo for dark backgrounds (footer).
// Size the logo with `imgClassName` (default height 40px).

type Props = { tone?: "dark" | "light"; className?: string; imgClassName?: string };

export default function BrandLogo({ tone = "dark", className = "", imgClassName = "h-[40px]" }: Props) {
  const light = tone === "light";
  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      <img
        src={light ? spcLogoLight : spcLogo}
        alt="Deviser Smart Product Configurator"
        width={2410}
        height={535}
        className={`block w-auto ${imgClassName}`}
      />
      <span
        className={`mt-[5px] font-['Golos_Text'] text-[11px] font-medium uppercase leading-none tracking-[0.14em] ${
          light ? "text-white/60" : "text-[#3A4253]/70"
        }`}
      >
        Powered by <span className="font-bold text-[#217EB9]">Technodeviser</span>
      </span>
    </span>
  );
}
