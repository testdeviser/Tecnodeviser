import type { ReactNode } from "react";

// Shared centred section heading for the configurator page:
// orange eyebrow, H2 with an underlined highlight phrase, and a short intro.

type Props = {
  id: string;
  eyebrow: string;
  /** Heading text before the highlighted phrase. */
  title: ReactNode;
  /** Orange, underlined phrase (rendered on its own line). */
  highlight: string;
  description?: ReactNode;
};

const ACCENT = "#D9631E";

export default function SectionHeading({ id, eyebrow, title, highlight, description }: Props) {
  const gradientId = `swoosh-${id}`;
  return (
    <div className="mx-auto max-w-[900px] text-center">
      <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
        <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
        {eyebrow}
        <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
      </p>
      <h2
        id={id}
        className="m-0 mt-[12px] text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1220]"
      >
        {title}
        <br />
        <span className="relative inline-block text-[#D9631E]">
          {highlight}
          <svg
            viewBox="0 0 360 22"
            preserveAspectRatio="none"
            className="absolute -bottom-[16px] left-[6%] h-[14px] w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" x2="1">
                <stop offset="0" stopColor={ACCENT} />
                <stop offset="0.7" stopColor={ACCENT} stopOpacity="0.6" />
                <stop offset="1" stopColor={ACCENT} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M4 18 C 90 4, 230 2, 356 8" fill="none" stroke={`url(#${gradientId})`} strokeWidth="5" strokeLinecap="round" />
          </svg>
        </span>
      </h2>
      {description && (
        <p className="mx-auto mb-0 mt-[34px] max-w-[680px] font-['Golos_Text'] text-[17px] leading-[1.6] text-[#3A4253]">
          {description}
        </p>
      )}
    </div>
  );
}
