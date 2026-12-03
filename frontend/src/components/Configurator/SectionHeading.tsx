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

export default function SectionHeading({ id, eyebrow, title, highlight, description }: Props) {
  return (
    <div className="mx-auto max-w-[900px] text-center">
      <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
        <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
        {eyebrow}
        <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
      </p>
      <h2
        id={id}
        className="m-0 mt-[12px] text-balance text-[clamp(30px,7.4vw,44px)] font-bold lg:text-[clamp(38px,2.8vw,50px)] leading-[1.1] tracking-[-0.03em] text-[#0B1220]"
      >
        {title}
        <br className="hidden sm:inline" />{" "}
        <span className="relative inline-block text-[#D9631E]">
          {highlight}
         
        </span>
      </h2>
      {description && (
        <p className="mx-auto mb-0 mt-[20px] max-w-[680px] font-['Golos_Text'] text-[16px] sm:mt-[34px] sm:text-[17px] leading-[1.6] text-[#3A4253]">
          {description}
        </p>
      )}
    </div>
  );
}
