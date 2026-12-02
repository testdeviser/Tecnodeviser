import { ArrowUpRight, BadgeCheck, Star } from "lucide-react";

// Banner trust strip: WordPress.org rating | 30-day money-back seal.
// Same rating source as the "Built for the platforms you trust" section.

const REVIEWS_URL = "https://wordpress.org/plugins/deviser-smart-product-configurator/#reviews";

/** Points for a serrated (sawtooth) circle. */
function serrated(cx: number, cy: number, outer: number, inner: number, teeth = 30) {
  return Array.from({ length: teeth * 2 }, (_, i) => {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / teeth - Math.PI / 2;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

function star(cx: number, cy: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

/** Gold serrated seal with a brand-orange "MONEY BACK" ribbon across it. */
function GuaranteeSeal({ className = "" }: { className?: string }) {
  const font = "'Golos Text', sans-serif";
  return (
    <svg viewBox="0 0 170 140" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="mb-gold" cx="38%" cy="30%" r="85%">
          <stop offset="0" stopColor="#FFF0B0" />
          <stop offset="0.35" stopColor="#F2C94C" />
          <stop offset="0.75" stopColor="#D49A28" />
          <stop offset="1" stopColor="#A9741A" />
        </radialGradient>
        <linearGradient id="mb-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE9A0" />
          <stop offset="0.5" stopColor="#B8831F" />
          <stop offset="1" stopColor="#FFE08A" />
        </linearGradient>
        <linearGradient id="mb-ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0782E" />
          <stop offset="1" stopColor="#B94E12" />
        </linearGradient>
        {/* GUARANTEE on top (reads left→right over the top) and bottom (upright along the bottom). */}
        <path id="mb-top" d="M 41 70 A 44 44 0 0 1 129 70" />
        <path id="mb-bottom" d="M 33 70 A 52 52 0 0 0 137 70" />
      </defs>

      {/* Seal */}
      <polygon points={serrated(85, 70, 66, 59)} fill="url(#mb-gold)" />
      <circle cx="85" cy="70" r="56" fill="none" stroke="url(#mb-rim)" strokeWidth="2.5" />
      <circle cx="85" cy="70" r="53" fill="none" stroke="#A9741A" strokeOpacity="0.5" strokeWidth="0.8" />

      <text fontSize="12.5" fontWeight="900" fill="#4A2F08" letterSpacing="2.4" fontFamily={font}>
        <textPath href="#mb-top" startOffset="50%" textAnchor="middle">
          GUARANTEE
        </textPath>
      </text>
      <text fontSize="12.5" fontWeight="900" fill="#4A2F08" letterSpacing="2.4" fontFamily={font}>
        <textPath href="#mb-bottom" startOffset="50%" textAnchor="middle">
          GUARANTEE
        </textPath>
      </text>

      {/* Star rows above and below the ribbon */}
      {[
        [69, 48, 3],
        [77, 45, 3.6],
        [85, 42, 5],
        [93, 45, 3.6],
        [101, 48, 3],
        [69, 93, 3],
        [77, 96, 3.6],
        [85, 99, 5],
        [93, 96, 3.6],
        [101, 93, 3],
      ].map(([cx, cy, r]) => (
        <polygon key={`${cx}-${cy}`} points={star(cx, cy, r)} fill="#4A2F08" />
      ))}

      {/* Ribbon, tilted, with folded tails */}
      <g transform="rotate(-11 85 70)">
        <polygon points="4,62 22,62 22,86 4,86 12,74" fill="#8E3A0C" />
        <polygon points="166,62 148,62 148,86 166,86 158,74" fill="#8E3A0C" />
        <polygon points="22,86 30,80 30,86" fill="#5E2507" />
        <polygon points="148,86 140,80 140,86" fill="#5E2507" />
        <rect x="16" y="56" width="138" height="26" rx="1.5" fill="url(#mb-ribbon)" />
        <rect x="16" y="56" width="138" height="5" fill="#fff" opacity="0.18" />
        <text x="85" y="75.5" textAnchor="middle" fontSize="17.5" fontWeight="900" fill="#fff" letterSpacing="0.4" fontFamily={font}>
          MONEY BACK
        </text>
      </g>

      {/* Gloss */}
      <ellipse cx="62" cy="34" rx="34" ry="15" fill="#fff" opacity="0.18" transform="rotate(-28 62 34)" />
    </svg>
  );
}

export function TrustStrip() {
  return (
    <div className="flex items-center">
      {/* Rating */}
      <div className="flex flex-col gap-[10px] pr-[22px]">
        <span className="flex gap-[3px]" role="img" aria-label="Rated 5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((star) => (
            <Star key={star} className="h-[20px] w-[20px] fill-[#F5A623] text-[#F5A623]" aria-hidden="true" />
          ))}
        </span>
        <span className="flex items-center gap-[12px]">
          <span className="text-[22px] font-bold leading-none tracking-[-0.02em] text-[#0B1220] underline decoration-[#0B1220]/25 decoration-2 underline-offset-[6px]">
            5.0/5
          </span>
          <a
            href={REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-[6px] whitespace-nowrap text-[14px] text-[#3A4253] underline decoration-[#3A4253]/30 underline-offset-[5px] transition-colors duration-300 hover:text-[#D9631E] hover:decoration-[#D9631E]/50"
          >
            <BadgeCheck className="h-[18px] w-[18px] shrink-0 fill-[#D9631E] text-white" aria-hidden="true" />
            Verified on WordPress.org
            <ArrowUpRight className="h-[13px] w-[13px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </span>
      </div>

      <span aria-hidden="true" className="h-[64px] w-px bg-[#0B1220]/15" />

      {/* Guarantee */}
      <div className="flex items-center gap-[12px] pl-[20px]" role="img" aria-label="30-day money-back guarantee">
        <GuaranteeSeal className="h-[80px] w-auto shrink-0 drop-shadow-[0_6px_12px_rgba(150,100,20,0.28)] transition-transform duration-500 hover:rotate-[6deg]" />
        <span className="flex flex-col" aria-hidden="true">
          <span className="whitespace-nowrap text-[14px] text-[#3A4253]">30-day</span>
          <span className="whitespace-nowrap text-[16px] font-bold text-[#0B1220]">Money-back guarantee</span>
        </span>
      </div>
    </div>
  );
}
