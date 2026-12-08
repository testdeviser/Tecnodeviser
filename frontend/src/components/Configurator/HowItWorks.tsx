import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Box, ImageIcon, Monitor, Rocket, SlidersHorizontal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Chair2D from "./Chair2D";
import { colorOptions, defaultChairConfig } from "./configurator.data";
import { usePrefersReducedMotion } from "./motion";

// Section — How it works.
// Below md: the five steps form a compact tappable icon row, and only the
// active step's text and result card are shown underneath.
// Five steps across the top, each with its own colour. As the section scrolls
// past, the steps light up in turn, the curved line fills and the
// matching result card below lifts and glows. Steps and cards can also be clicked.

type Step = { title: string; text: string; short: string; color: string; icon: LucideIcon };

const steps: Step[] = [
  { title: "Create Your Product", text: "Add a product within the dashboard.", short: "Create product", color: "#D9631E", icon: Box },
  { title: "Organize Your Options", text: "Set up categories, groups and customizable selections.", short: "Organize options", color: "#0F9488", icon: SlidersHorizontal },
  { title: "Add Product Visuals", text: "Assign images and define option prices.", short: "Product visuals", color: "#5B5BD6", icon: ImageIcon },
  { title: "Customize Your Layout", text: "Select the preferred interface and form.", short: "Layout & form", color: "#E0457B", icon: Monitor },
  { title: "Publish Your Product", text: "Embed the product using its shortcode.", short: "Publish", color: "#0EA5E9", icon: Rocket },
];

// Detail rows and chips light up in the step's colour while that step is selected.
const ROW_BASE = "flex min-w-0 items-center justify-between gap-[8px] rounded-[9px] border px-[9px] py-[6px] transition-colors duration-500";
const ROW_OFF = "border-[#0B1220]/[0.08] bg-white";
const ROW_ON = "border-[color-mix(in_srgb,var(--c)_45%,transparent)] bg-[color-mix(in_srgb,var(--c)_8%,#fff)] shadow-[0_6px_14px_-8px_color-mix(in_srgb,var(--c)_50%,transparent)]";
const CHIP_BASE = "inline-flex items-center whitespace-nowrap rounded-full px-[9px] py-[4px] text-[12px] transition-colors duration-500";
const CHIP_OFF = "bg-[color-mix(in_srgb,var(--c)_10%,#fff)] text-[color-mix(in_srgb,var(--c)_80%,#000)]";
const CHIP_ON = "bg-[var(--c)] text-white";

/** Mini layout icons: proportions of preview vs options; `true` puts options first. */
const layouts: [number, number, boolean][] = [
  [3, 2, false],
  [2, 3, true],
  [1, 1, false],
];

/** The small result shown under each step's scene. */
function SceneDetails({ index, on }: { index: number; on: boolean }) {
  const ROW = `${ROW_BASE} ${on ? ROW_ON : ROW_OFF}`;
  const CHIP = `${CHIP_BASE} ${on ? CHIP_ON : CHIP_OFF}`;
  switch (index) {
    case 0:
      return (
        <>
          <span className={ROW}>
            <b>Aria Lounge Chair</b>
            <span className={CHIP}>New</span>
          </span>
          <span className={ROW}>
            Category <b>Furniture</b>
          </span>
        </>
      );
    case 1:
      return (
        <span className="flex flex-wrap gap-[6px]">
          {["Colour · 5", "Material · 3", "Shell · 3", "Legs · 3"].map((group) => (
            <span key={group} className={CHIP}>
              {group}
            </span>
          ))}
        </span>
      );
    case 2:
      return (
        <>
          {[colorOptions[1], colorOptions[2]].map((color) => (
            <span key={color.id} className={ROW}>
              <span className="flex items-center gap-[6px]">
                <span className="h-[12px] w-[12px] rounded-full" style={{ background: color.hex }} />
                {color.label}
              </span>
              <b>+$30</b>
            </span>
          ))}
        </>
      );
    case 3:
      return (
        <>
          <span className="flex gap-[6px]">
            {layouts.map(([a, b, optionsFirst], i) => (
              <span
                key={i}
                className={`flex h-[40px] flex-1 gap-[3px] rounded-[8px] border-[1.5px] p-[4px] transition-shadow duration-500 ${
                  i === 0 ? `border-[var(--c)] ${on ? "shadow-[0_0_0_3px_color-mix(in_srgb,var(--c)_20%,transparent)]" : ""}` : "border-[#0B1220]/10"
                }`}
              >
                <span className={`rounded-[3px] ${optionsFirst ? "bg-[var(--c)]" : "bg-[color-mix(in_srgb,var(--c)_22%,#fff)]"}`} style={{ flex: a }} />
                <span className={`rounded-[3px] ${optionsFirst ? "bg-[color-mix(in_srgb,var(--c)_22%,#fff)]" : "bg-[var(--c)]"}`} style={{ flex: b }} />
              </span>
            ))}
          </span>
          <span className={ROW}>
            Form <b>Inquiry</b>
          </span>
        </>
      );
    default:
      return (
        <>
          <span
            className={`flex min-w-0 items-center justify-between gap-[8px] rounded-[9px] bg-[#0B1220] px-[10px] py-[8px] font-mono text-[12px] text-[#7DD3FC] transition-shadow duration-500 ${
              on ? "shadow-[0_0_0_3px_color-mix(in_srgb,var(--c)_35%,transparent),0_10px_20px_-10px_var(--c)]" : ""
            }`}
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">[dpcon_product id="123"]</span>
            <span className="shrink-0 rounded-[5px] bg-white/15 px-[6px] py-[2px] font-['Golos_Text'] text-[10.5px] text-white">Copy</span>
          </span>
          <span className={ROW}>
            Status <b className="text-[#16A34A]">● Live</b>
          </span>
        </>
      );
  }
}

const WAVE = "M0 20 C 60 0, 140 0, 250 20 S 440 40, 500 20 S 640 0, 750 20 S 940 40, 1000 20";

export default function HowItWorks() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Light the steps up in turn as the section scrolls through the screen.
  // Measured live on each scroll, so it stays right when sections above change height.
  useEffect(() => {
    const section = sectionRef.current;
    if (reduced || !section) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section top reaches 75% of the screen, 1 when its bottom reaches 95%.
      const start = vh * 0.75;
      const distance = rect.height - vh * 0.2;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / distance));
      setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const fill = active / (steps.length - 1);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F7F6FC_55%,#F2F4FB_100%)] font-['Golos_Text'] text-[#0B1220]"
    >
      {/* Soft colour glows. Radial gradients rather than filter: blur(), which iOS Safari
          re-rasterises while scrolling and makes the glow flicker behind the step cards. */}
      <span aria-hidden="true" className="pointer-events-none absolute -left-[280px] top-[420px] h-[660px] w-[760px] bg-[radial-gradient(closest-side,rgba(15,148,136,0.13),rgba(15,148,136,0.05)_55%,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[260px] top-[400px] h-[660px] w-[760px] bg-[radial-gradient(closest-side,rgba(224,69,123,0.12),rgba(224,69,123,0.045)_55%,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[580px] h-[660px] w-[880px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(91,91,214,0.12),rgba(91,91,214,0.045)_55%,transparent)]" />

      <div className="relative mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] py-[56px] sm:py-[72px] lg:py-[88px]">
        {/* Heading (brand orange, like the other sections) */}
        <div className="mx-auto max-w-[860px] text-center">
          <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            How it works
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
          </p>
          <h2 id="process-title" className="m-0 mt-[12px] text-[clamp(30px,7.4vw,44px)] lg:text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1220]">
            From Product Setup to
            <br />
            <span className="text-[#D9631E]">Interactive Experiences</span>
          </h2>
          <p className="mx-auto mb-0 mt-[16px] max-w-[600px] text-[16px] sm:text-[17px] leading-[1.6] text-[#3A4253]">
            Create and publish interactive products directly within WordPress.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mx-auto mt-[40px] max-w-[1440px] sm:mt-[56px]">
          <svg aria-hidden="true" viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute left-[10%] right-[10%] top-[20px] h-[40px] w-[80%]">
            <defs>
              <linearGradient id="process-wave" x1="0" x2="1">
                {steps.map((s, i) => (
                  <stop key={s.color} offset={i / (steps.length - 1)} stopColor={s.color} />
                ))}
              </linearGradient>
            </defs>
            <path d={WAVE} fill="none" stroke="#D6D8E6" strokeWidth="2" strokeDasharray="6 7" />
            <path
              d={WAVE}
              fill="none"
              stroke="url(#process-wave)"
              strokeWidth="2.5"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - fill}
              style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(.2,.7,.2,1)" }}
            />
          </svg>

          <ol className="relative m-0 grid list-none grid-cols-5 gap-[6px] p-0 sm:gap-[12px] md:gap-[20px]">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const on = i === active;
              return (
                <li key={s.title} className="text-center">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={on ? "step" : undefined}
                    aria-label={`Step ${i + 1}: ${s.title}`}
                    className="group flex w-full cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-inherit md:px-[6px]"
                    style={{ "--c": s.color } as CSSProperties}
                  >
                    <span className="relative z-[2] grid h-[38px] w-[38px] place-items-center rounded-full bg-[var(--c)] text-[14px] font-bold text-white shadow-[0_0_0_6px_#fff,0_10px_22px_color-mix(in_srgb,var(--c)_40%,transparent)]">
                      0{i + 1}
                    </span>
                    <span
                      className={`-mt-[8px] grid h-[52px] w-[52px] place-items-center rounded-[16px] sm:h-[64px] sm:w-[64px] md:h-[72px] md:w-[72px] md:rounded-[20px] border transition-all duration-500 ${
                        on
                          ? "scale-105 border-transparent bg-[var(--c)] text-white shadow-[0_22px_44px_color-mix(in_srgb,var(--c)_45%,transparent)]"
                          : "border-[color-mix(in_srgb,var(--c)_22%,transparent)] bg-[color-mix(in_srgb,var(--c)_9%,#fff)] text-[var(--c)] shadow-[0_18px_40px_color-mix(in_srgb,var(--c)_14%,transparent)] group-hover:-translate-y-1"
                      }`}
                    >
                      <Icon className="h-[24px] w-[24px] md:h-[32px] md:w-[32px]" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="mt-[18px] hidden text-[20px] font-bold tracking-[-0.01em] md:block">{s.title}</span>
                    <span className="mx-auto mt-[8px] hidden max-w-[230px] text-[15px] leading-[1.55] text-[#3A4253] md:block">{s.text}</span>
                    <span
                      aria-hidden="true"
                      className={`mx-auto mt-[16px] h-[3px] rounded-full transition-all duration-500 ${on ? "w-[56px] bg-[var(--c)]" : "w-[34px] bg-[color-mix(in_srgb,var(--c)_25%,#fff)]"}`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Below md: the active step's title and text */}
          <div className="mx-auto mt-[22px] max-w-[420px] text-center md:hidden" aria-live="polite">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.12em]" style={{ color: steps[active].color }}>
              Step 0{active + 1}
            </p>
            <h3 className="m-0 mt-[6px] text-[20px] font-bold tracking-[-0.01em]">{steps[active].title}</h3>
            <p className="m-0 mt-[6px] text-[15px] leading-[1.55] text-[#3A4253]">{steps[active].text}</p>
          </div>
        </div>

        {/* What each step produces: one card under each step, lit in that step's colour */}
        <ol className="relative mx-auto mt-[24px] grid max-w-[420px] list-none grid-cols-1 gap-[20px] p-0 md:mt-[48px] md:max-w-[1440px] md:grid-cols-5 md:gap-[16px] lg:gap-[20px]">
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title} className={on ? "block" : "hidden md:block"}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Step ${i + 1}: ${s.title}`}
                  className={`group relative block h-full w-full cursor-pointer overflow-hidden rounded-[22px] border bg-white p-[16px] text-left text-inherit transition-all duration-500 ${
                    on
                      ? "-translate-y-[8px] border-[1.5px] border-[var(--c)] shadow-[0_30px_60px_-26px_color-mix(in_srgb,var(--c)_55%,transparent)]"
                      : "border-[#0B1220]/[0.06] shadow-[0_24px_50px_-30px_rgba(60,60,120,0.35)] hover:-translate-y-1"
                  }`}
                  style={{ "--c": s.color } as CSSProperties}
                >
                  <span className="block text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--c)]">
                    0{i + 1} · {s.short}
                  </span>

                  <span className="relative mt-[10px] block h-[200px] overflow-hidden md:h-[150px] rounded-[14px] bg-[radial-gradient(70%_70%_at_50%_58%,#FFFFFF,color-mix(in_srgb,var(--c)_10%,#fff))]">
                    {i === 4 && (
                      <span className="absolute left-[10px] top-[10px] z-10 rounded-full bg-white px-[8px] py-[3px] text-[11px] font-bold text-[#16A34A]">● Live</span>
                    )}
                    <Chair2D
                      config={i === 2 ? { ...defaultChairConfig, color: colorOptions[1].hex } : defaultChairConfig}
                      className={`absolute inset-[6%] h-[88%] w-[88%] transition-transform duration-500 ${on ? "scale-105" : ""}`}
                    />
                  </span>

                  <span className="mt-[12px] flex flex-col gap-[7px] text-[12.5px]">
                    <SceneDetails index={i} on={on} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
