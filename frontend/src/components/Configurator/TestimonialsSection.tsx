import type { CSSProperties } from "react";
import { Star } from "lucide-react";
import { reviews } from "../ReviewSlider/reviews.data";

// Section — Testimonials (desktop).
// Big rating on the left, a two-weight heading on the right, then one row of
// review cards drifting left. Hovering the row pauses it and
// lights up the card under the cursor. Reviews are the client reviews already
// published on the site (ReviewSlider).

// Brand-neutral section: leave out reviews whose quote names the agency.
const shown = reviews.filter((review) => !/techno ?deviser/i.test(review.text));

const MARQUEE_CSS = `
.tm-track{display:flex;width:max-content;gap:16px;animation:tm-left var(--d) linear infinite}
.tm-track.tm-right{animation-name:tm-right}
.tm-row:hover .tm-track{animation-play-state:paused}
@keyframes tm-left{from{transform:translateX(0)}to{transform:translateX(calc(-50% - 8px))}}
@keyframes tm-right{from{transform:translateX(calc(-50% - 8px))}to{transform:translateX(0)}}
@media (prefers-reduced-motion:reduce){.tm-track{animation:none}}
`;

function Stars({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-[3px] ${className}`} aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} style={{ width: size, height: size }} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

function ReviewCard({ name, role, text, hidden }: { name: string; role: string; text: string; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="m-0 flex w-[280px] shrink-0 flex-col rounded-[20px] border border-[#0B1220]/[0.07] bg-white/80 px-[18px] py-[18px] sm:w-[340px] sm:px-[22px] sm:py-[20px] shadow-[0_10px_30px_-22px_rgba(70,50,30,0.4)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D9631E]/40 hover:bg-white hover:shadow-[0_22px_44px_-24px_rgba(217,99,30,0.45)]"
    >
      <Stars className="text-[#F5A623]" />
      <figcaption className="mt-[10px] text-[16px] font-bold text-[#0B1220]">{name}</figcaption>
      <blockquote className="m-0 mt-[6px] line-clamp-3 text-[14px] leading-[1.55] text-[#3A4253]">{text}</blockquote>
      <p className="m-0 mt-auto pt-[12px] text-[12.5px] text-[#3A4253]/70">{role}</p>
    </figure>
  );
}

function Row({ items, reverse, duration }: { items: typeof reviews; reverse?: boolean; duration: number }) {
  return (
    <div className="tm-row relative overflow-hidden py-[6px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={`tm-track ${reverse ? "tm-right" : ""}`} style={{ "--d": `${duration}s` } as CSSProperties}>
        {[...items, ...items].map((review, i) => (
          <ReviewCard key={`${review.id}-${i}`} name={review.name} role={review.role} text={review.text} hidden={i >= items.length} />
        ))}
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#FBF6F1_55%,#F6EEE6_100%)] font-['Golos_Text'] text-[#0B1220]"
    >
      <style>{MARQUEE_CSS}</style>
      <span aria-hidden="true" className="pointer-events-none absolute -left-[280px] -top-[60px] h-[660px] w-[760px] bg-[radial-gradient(closest-side,rgba(232,117,47,0.12),rgba(232,117,47,0.046)_55%,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[280px] -bottom-[80px] h-[660px] w-[760px] bg-[radial-gradient(closest-side,rgba(217,99,30,0.1),rgba(217,99,30,0.038)_55%,transparent)]" />

      <div className="relative mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pb-[44px] pt-[56px] sm:pt-[72px] lg:pt-[88px]">
        <div className="mx-auto flex max-w-[1460px] flex-col-reverse items-start gap-[28px] md:flex-row md:items-center md:gap-[64px]">
          {/* Rating */}
          <div className="shrink-0">
            <p className="m-0 text-[64px] font-light sm:text-[100px] leading-[0.9] tracking-[-0.05em] text-[#0B1220]">
              5<span className="text-[#D9631E]">.</span>0
            </p>
            <Stars size={20} className="mt-[14px] text-[#F5A623]" />
            <div className="mt-[14px] flex flex-wrap items-center gap-[10px] text-[13.5px] text-[#3A4253]">
              <span>
                <b className="text-[#0B1220]">{shown.length} +</b> client reviews
              </span>
              <span className="inline-flex items-center gap-[6px] rounded-full border border-[#D9631E]/25 bg-[#FCE6D6] px-[11px] py-[4px] text-[12.5px] font-semibold text-[#7A2F0B]">
                <Star className="h-[12px] w-[12px] text-[#D9631E]" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                Verified clients
              </span>
            </div>
          </div>

          {/* Heading */}
          <div className="md:border-l md:border-[#0B1220]/10 md:pl-[64px]">
            <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
              <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
              Testimonials
              <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            </p>
            <h2 id="testimonials-title" className="m-0 mt-[12px] text-[clamp(30px,7.4vw,44px)] lg:text-[clamp(40px,3.2vw,58px)] leading-[1.05] tracking-[-0.035em]">
              <span className="font-bold">Loved by teams</span> <span className="font-light text-[#3A4253]">that</span>
              <br />
              <span className="font-light text-[#3A4253]">sell </span>
              <span className="font-bold text-[#D9631E]">custom products.</span>
            </h2>
            
          </div>
        </div>
      </div>

      {/* Review rows */}
      <div className="relative pb-[44px] sm:pb-[60px]">
        {/* All reviews in one row; duration scales with the count to keep the old drift speed. */}
        <Row items={shown} duration={Math.round((60 / Math.ceil(shown.length / 2)) * shown.length)} />
      </div>
    </section>
  );
}
