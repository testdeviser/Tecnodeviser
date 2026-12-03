import { BadgeCheck, Star } from "lucide-react";

// Banner trust strip: WordPress.org rating | 30-day money-back seal.
// Same rating source as the "Built for the platforms you trust" section.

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

/** Gold serrated seal: dark ring with MONEY BACK / GUARANTEE, and a straight "30 DAY" ribbon. */
export function GuaranteeSeal({ className = "" }: { className?: string }) {
  const font = "'Golos Text', sans-serif";
  return (
    <svg viewBox="0 0 170 140" className={className} aria-hidden="true" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
      <defs>
        <linearGradient id="mb-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE7A1" />
          <stop offset="0.45" stopColor="#EDB94A" />
          <stop offset="1" stopColor="#C2861F" />
        </linearGradient>
        <linearGradient id="mb-ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F07A31" />
          <stop offset="1" stopColor="#C4561A" />
        </linearGradient>
        <path id="mb-top" d="M 42 70 A 43 43 0 0 1 128 70" />
        <path id="mb-bottom" d="M 35 70 A 50 50 0 0 0 135 70" />
      </defs>

      {/* Gold serrated rim */}
      <polygon points={serrated(85, 70, 67, 60, 26)} fill="url(#mb-gold)" />
      {/* Dark ring for high-contrast lettering */}
      <circle cx="85" cy="70" r="57" fill="#1B1309" />
      <circle cx="85" cy="70" r="57" fill="none" stroke="#F3CF6E" strokeWidth="2.2" />
      <circle cx="85" cy="70" r="38" fill="url(#mb-gold)" />

      <text fontSize="13.5" fontWeight="900" fill="#FFFFFF" letterSpacing="0.5" fontFamily={font}>
        <textPath href="#mb-top" startOffset="50%" textAnchor="middle">
          MONEY BACK
        </textPath>
      </text>
      <text fontSize="15" fontWeight="900" fill="#FFFFFF" letterSpacing="1.2" fontFamily={font}>
        <textPath href="#mb-bottom" startOffset="50%" textAnchor="middle">
          GUARANTEE
        </textPath>
      </text>

      {/* Stars inside the gold centre */}
      {[
        [73, 44, 4],
        [85, 41, 5],
        [97, 44, 4],
        [73, 96, 4],
        [85, 99, 5],
        [97, 96, 4],
      ].map(([cx, cy, r]) => (
        <polygon key={`${cx}-${cy}`} points={star(cx, cy, r)} fill="#1B1309" />
      ))}

      {/* Straight ribbon with folded tails */}
      <polygon points="2,58 20,58 20,84 2,84 10,71" fill="#8E3A0C" />
      <polygon points="168,58 150,58 150,84 168,84 160,71" fill="#8E3A0C" />
      <rect x="14" y="54" width="142" height="32" rx="2" fill="url(#mb-ribbon)" />
      <rect x="14" y="54" width="142" height="2" fill="#FFFFFF" opacity="0.35" />
      <text x="85" y="78.5" textAnchor="middle" fontSize="24" fontWeight="500" fill="#FFFFFF" letterSpacing="0.6" fontFamily={font}>
        30 DAY
      </text>
    </svg>
  );
}

export function TrustStrip() {
  return (
    <div className="flex flex-wrap items-center gap-y-[16px]">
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
          <span className="flex items-center gap-[6px] whitespace-nowrap text-[14px] text-[#3A4253]">
            <BadgeCheck className="h-[18px] w-[18px] shrink-0 fill-[#D9631E] text-white" aria-hidden="true" />
            Verified on WordPress.org
          </span>
        </span>
      </div>

      <span aria-hidden="true" className="hidden h-[64px] w-px bg-[#0B1220]/15 xs:block lg:hidden xxl:block" />

      {/* Guarantee */}
      <div className="flex items-center gap-[12px] xs:pl-[20px] lg:pl-0 xxl:pl-[20px]" role="img" aria-label="30-day money-back guarantee">
        <GuaranteeSeal className="h-[64px] w-auto sm:h-[80px] shrink-0 drop-shadow-[0_4px_6px_rgba(120,80,10,0.25)] transition-transform duration-500" />
        <span className="flex flex-col" aria-hidden="true">
          <span className="whitespace-nowrap text-[14px] text-[#3A4253]">30-day</span>
          <span className="whitespace-nowrap text-[16px] font-bold text-[#0B1220]">Money-back guarantee</span>
        </span>
      </div>
    </div>
  );
}
