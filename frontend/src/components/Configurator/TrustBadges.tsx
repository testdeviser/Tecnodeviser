import { ArrowUpRight, BadgeCheck, Star } from "lucide-react";

// Banner trust strip: WordPress.org rating | 30-day money-back seal.
// Same rating source as the "Built for the platforms you trust" section.

const REVIEWS_URL = "https://wordpress.org/plugins/deviser-smart-product-configurator/#reviews";

/** Outlined "Money back · 30 days · Guarantee" seal in brand colours. */
function GuaranteeSeal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        {/* Top text sits on an arc inside the ring band; bottom text runs the other way so it reads upright. */}
        <path id="seal-top" d="M 15 60 A 45 45 0 0 1 105 60" />
        <path id="seal-bottom" d="M 8 60 A 52 52 0 0 0 112 60" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="#FFF4EB" stroke="#D9631E" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="40" fill="#fff" stroke="#D9631E" strokeWidth="1.5" />
      <text fontSize="10.5" fontWeight="800" fill="#7A2F0B" letterSpacing="1.6" fontFamily="'Golos Text', sans-serif">
        <textPath href="#seal-top" startOffset="50%" textAnchor="middle">
          MONEY BACK
        </textPath>
      </text>
      <text fontSize="10.5" fontWeight="800" fill="#7A2F0B" letterSpacing="1.6" fontFamily="'Golos Text', sans-serif">
        <textPath href="#seal-bottom" startOffset="50%" textAnchor="middle">
          GUARANTEE
        </textPath>
      </text>
      <circle cx="11.5" cy="60" r="2" fill="#D9631E" />
      <circle cx="108.5" cy="60" r="2" fill="#D9631E" />
      <text x="60" y="66" textAnchor="middle" fontSize="34" fontWeight="900" fill="#D9631E" fontFamily="'Golos Text', sans-serif" letterSpacing="-1">
        30
      </text>
      <text x="56" y="81" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0B1220" letterSpacing="2" fontFamily="'Golos Text', sans-serif">
        DAYS
      </text>
      <circle cx="80" cy="78" r="5" fill="#D9631E" />
      <path d="M77.6 78.2 L79.4 80 L82.6 76.6" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TrustStrip() {
  return (
    <div className="flex items-center">
      {/* Rating */}
      <div className="flex flex-col gap-[10px] pr-[28px]">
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
            className="group flex items-center gap-[6px] text-[15px] text-[#3A4253] underline decoration-[#3A4253]/30 underline-offset-[5px] transition-colors duration-300 hover:text-[#D9631E] hover:decoration-[#D9631E]/50"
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
      <div className="flex items-center gap-[14px] pl-[28px]" role="img" aria-label="30-day money-back guarantee">
        <GuaranteeSeal className="h-[76px] w-[76px] shrink-0 transition-transform duration-500 hover:rotate-[10deg]" />
        <span className="flex flex-col" aria-hidden="true">
          <span className="text-[15px] text-[#3A4253]">30-day</span>
          <span className="text-[17px] font-bold text-[#0B1220]">Money-back guarantee</span>
        </span>
      </div>
    </div>
  );
}
