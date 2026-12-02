import type { ReactNode } from "react";
import { ArrowUpRight, BadgeCheck, Star } from "lucide-react";

// Section 02 — Built for the platforms you trust (desktop).
// Lists the current WordPress environment and planned native integrations.
// Marks are simple icon + wordmark renderings (not official logo files), and the
// footnote makes clear these are not endorsements or partnerships.

const REVIEWS_URL = "https://wordpress.org/plugins/deviser-smart-product-configurator/#reviews";

type Platform = { name: ReactNode; label: string; icon: ReactNode };

const iconBox = "flex h-[40px] w-[40px] shrink-0 items-center justify-center";

const platforms: Platform[] = [
  {
    label: "WordPress",
    name: <span className="text-[#1E1E1E]">WordPress</span>,
    icon: (
      <span className={iconBox}>
        <svg viewBox="0 0 30 30" className="h-full w-full" aria-hidden="true">
          <circle cx="15" cy="15" r="13" fill="none" stroke="#21759B" strokeWidth="2.4" />
          <text x="15" y="21" textAnchor="middle" fontSize="17" fontWeight="700" fill="#21759B" fontFamily="Georgia, serif">
            W
          </text>
        </svg>
      </span>
    ),
  },
  {
    label: "WooCommerce",
    name: <span className="text-[#1E1E1E]">Commerce</span>,
    icon: (
      <span className="flex h-[40px] shrink-0 items-center rounded-[9px] bg-[#7F54B3] px-[9px] text-[20px] font-extrabold leading-none text-white">
        Woo
      </span>
    ),
  },
  {
    label: "Elementor",
    name: <span className="text-[#1E1E1E]">Elementor</span>,
    icon: (
      <span className={`${iconBox} rounded-full bg-[#92003B]`}>
        <svg viewBox="0 0 30 30" className="h-[24px] w-[24px]" aria-hidden="true">
          <rect x="8" y="7" width="3.4" height="16" fill="#fff" />
          <rect x="14" y="7" width="8" height="3.4" fill="#fff" />
          <rect x="14" y="13.3" width="8" height="3.4" fill="#fff" />
          <rect x="14" y="19.6" width="8" height="3.4" fill="#fff" />
        </svg>
      </span>
    ),
  },
  {
    label: "Divi",
    name: <span className="text-[#7E3BD0]">Divi</span>,
    icon: (
      <span className={iconBox}>
        <svg viewBox="0 0 30 30" className="h-[30px] w-[30px]" aria-hidden="true">
          <rect x="7" y="7" width="16" height="16" transform="rotate(45 15 15)" fill="none" stroke="#7E3BD0" strokeWidth="3" />
          <circle cx="15" cy="15" r="2.6" fill="#7E3BD0" />
        </svg>
      </span>
    ),
  },
  {
    label: "Gutenberg",
    name: <span className="text-[#1E1E1E]">Gutenberg</span>,
    icon: (
      <span className={iconBox}>
        <svg viewBox="0 0 30 30" className="h-[32px] w-[32px]" aria-hidden="true">
          <rect x="4" y="6" width="22" height="18" rx="2" fill="none" stroke="#1E1E1E" strokeWidth="2.2" />
          {[9, 13, 17, 21].map((x) => (
            <rect key={x} x={x - 1} y="9" width="2" height="12" fill="#1E1E1E" />
          ))}
        </svg>
      </span>
    ),
  },
  {
    label: "Avada",
    name: <span className="text-[#4F9A62]">Avada</span>,
    icon: (
      <span className={iconBox}>
        <svg viewBox="0 0 30 30" className="h-[30px] w-[30px]" aria-hidden="true">
          <path d="M15 4 L27 25 H3 Z" fill="#4F9A62" />
        </svg>
      </span>
    ),
  },
  {
    label: "WPBakery",
    name: <span className="text-[#0B6FB0]">WPBakery</span>,
    icon: (
      <span className={iconBox}>
        <svg viewBox="0 0 30 30" className="h-[30px] w-[30px]" aria-hidden="true">
          <rect x="4" y="5" width="22" height="20" rx="2" fill="none" stroke="#0B6FB0" strokeWidth="2.4" />
          <rect x="8" y="10" width="14" height="2.4" fill="#0B6FB0" />
          <rect x="8" y="14" width="14" height="2.4" fill="#0B6FB0" />
          <rect x="8" y="18" width="14" height="2.4" fill="#0B6FB0" />
        </svg>
      </span>
    ),
  },
];

/** One copy of the platform list; the slider renders it twice for a seamless loop. */
function PlatformGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="m-0 flex shrink-0 list-none items-center p-0">
      {platforms.map((platform) => (
        <li
          key={platform.label}
          className="group flex h-[64px] shrink-0 items-center border-r border-[#0B1220]/[0.08] px-[56px]"
        >
          <span
            className="flex items-center gap-[12px] whitespace-nowrap text-[29px] font-extrabold leading-none tracking-[-0.03em] transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-label={hidden ? undefined : platform.label}
          >
            {platform.icon}
            <span aria-hidden="true">{platform.name}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function PlatformsSection() {
  return (
    <section aria-labelledby="platforms-title" className="relative border-y border-[#0B1220]/[0.06] bg-white font-['Golos_Text']">
      <div className="mx-auto w-full max-w-[1680px] px-[70px] pb-[28px] pt-[64px] max-xxl:px-[48px]">
        {/* Heading row */}
        <div className="flex items-start justify-between gap-[48px]">
          <div className="max-w-[900px]">
            <p className="m-0 flex items-center gap-[10px] text-[13px] font-bold uppercase tracking-[0.18em] text-[#D9631E]">
              <span aria-hidden="true" className="h-[9px] w-[9px] rounded-full bg-[#D9631E] shadow-[0_0_0_4px_rgba(217,99,30,0.15)]" />
              A Familiar Foundation
            </p>
            <h2
              id="platforms-title"
              className="m-0 mt-[14px] text-[clamp(40px,3vw,52px)] font-bold leading-[1.08] tracking-[-0.035em] text-[#0B1220]"
            >
              Built for the platforms <span className="text-[#D9631E]">you trust.</span>
            </h2>
            <p className="mb-0 mt-[14px] max-w-[820px] font-['Golos_Text'] text-[18px] leading-[1.6] text-[#3A4253]">
              Start with WordPress. Connect your visual selling experience to your preferred commerce and design tools as
              Pro rolls out.
            </p>
          </div>

          {/* Rating card */}
          <a
            href={REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-[18px] flex shrink-0 flex-col gap-[8px] rounded-[18px] border border-[#D9631E]/20 bg-[#FBF8F5] px-[24px] py-[18px] no-underline shadow-[0_10px_28px_rgba(70,50,30,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9631E]/40"
            aria-label="Rated 5.0 out of 5, verified on WordPress.org (opens in a new tab)"
          >
            <span className="flex items-center gap-[18px]">
              <span className="flex gap-[3px]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-[20px] w-[20px] fill-[#F5A623] text-[#F5A623]" />
                ))}
              </span>
              <span className="text-[24px] font-bold leading-none tracking-[-0.02em] text-[#0B1220]">5.0 / 5</span>
            </span>
            <span className="flex items-center gap-[7px] text-[14px] text-[#3A4253]">
              <BadgeCheck className="h-[18px] w-[18px] fill-[#D9631E] text-white" aria-hidden="true" />
              Verified on WordPress.org
              <ArrowUpRight
                className="h-[14px] w-[14px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>

      </div>

      {/* Full-width platform slider: two identical groups loop left; pauses on hover. */}
      <div
        className="group/marquee relative mb-[20px] mt-[12px] w-full overflow-hidden py-[14px]"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
        }}
      >
        <div className="flex w-max animate-[logoMarqueeLeft_38s_linear_infinite] group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
          <PlatformGroup />
          <PlatformGroup hidden />
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1680px] px-[70px] pb-[56px] max-xxl:px-[48px]">
        <p className="mb-0 mt-0 text-center font-['Golos_Text'] text-[14px] text-[#3A4253]/80">
          Platform brands identify the current WordPress environment and planned native integrations, not customer
          endorsements or official partnerships.
        </p>
      </div>
    </section>
  );
}
