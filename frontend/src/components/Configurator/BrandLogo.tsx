// Product Configurator logo with a small "Powered by Technodeviser" line underneath.
// `tone="light"` turns the black part of the mark white for dark backgrounds (footer).

const ORANGE = "#D9631E";

type Props = { tone?: "dark" | "light"; className?: string };

export default function BrandLogo({ tone = "dark", className = "" }: Props) {
  const ink = tone === "light" ? "#FFFFFF" : "#000000";
  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      <svg viewBox="0 0 235 66" className="h-[38px] w-auto" role="img" aria-label="Product Configurator">
        <path
          d="M0 65.72L12.84 48.79L64.74 48.71C67.81 48.71 69.49 46.37 69.47 43.98C69.45 41.16 67.42 39.4 64.25 39.39L23.57 39.26C18.82 39.25 14.36 37.87 10.4 35.69C1.84 30.96 0.19 19.58 4.15 11.3C6.03 7.38002 9.41 4.57002 13.44 2.95002C17.8 1.20002 22.36 0.0700195 27.29 0.0700195L92.27 0.0200195L78.73 17.2L26.59 17.22C23.71 17.66 21.96 18.84 21.86 21.53C21.77 23.72 23.3 26.06 26.18 26.07L67.21 26.26C71.66 26.29 75.65 27.36 79.86 28.89V61.91C74.84 64.55 69.73 65.38 64.14 65.74L0 65.72Z"
          fill={ORANGE}
        />
        <path
          d="M234.729 48.8L221.639 65.75L185.289 65.73C176.849 65.06 168.899 62.65 162.209 57.69C151.099 49.66 146.829 36.4 150.159 23.35C150.089 19.78 146.049 17.76 142.759 17.26L83.8789 17.18L97.2889 0.0400391H141.639C146.969 0.510039 151.859 1.27004 156.579 3.49004C161.709 5.67004 165.849 9.25004 168.399 14.16C171.429 20 171.199 26.19 169.759 32.47C168.679 37.17 171.669 42.07 175.329 44.81C178.989 47.55 182.999 48.48 187.529 48.79H234.729V48.8Z"
          fill={ink}
        />
        <path d="M104.189 65.72L83.8594 65.76V32.12L140.409 32.11L145.049 31.54C144.989 37.27 146.109 42.59 148.789 48.08L139.229 48.98H104.159L104.189 65.72Z" fill={ORANGE} />
        <path
          d="M188.508 17.21C183.278 17.23 178.728 18.63 174.718 21.81C173.998 15.11 171.188 9.62 166.328 5.01C172.488 1.79 178.558 0.69 185.178 0.03L234.768 0L221.648 17.19L188.508 17.21Z"
          fill={ORANGE}
        />
      </svg>
      <span
        className={`mt-[5px] font-['Golos_Text'] text-[11px] font-medium uppercase leading-none tracking-[0.14em] ${
          tone === "light" ? "text-white/60" : "text-[#3A4253]/70 "
        }`}
      >
        Powered by <span className={tone === "light" ? "font-bold text-[#217EB9]" : "font-bold text-[#217EB9]"}>Technodeviser</span>
      </span>
    </span>
  );
}
