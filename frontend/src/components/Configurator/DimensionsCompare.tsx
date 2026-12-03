import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode, SVGProps } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Box,
  Image as ImageIcon,
  Layers,
  MousePointer2,
  PackagePlus,
  Palette,
  SlidersHorizontal,
  Type,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Chair2D from "./Chair2D";
import { chair2DLayers, colorOptions, defaultChairConfig } from "./configurator.data";
import type { ChairConfig, MaterialId } from "./configurator.data";
import { useIsClient, usePrefersReducedMotion } from "./motion";
import { useInView } from "./useInView";

// Section 03 — 2D vs 3D Product Configurator (desktop).
// The same chair on both sides: on scroll, the 2D card's transparent layers
// merge into one product while the 3D chair turns into position. Once landed,
// both chairs restyle themselves (pausing while the visitor hovers the cards).

const ChairScene = lazy(() => import("./ChairScene"));

const ACCENT = "#D9631E";

/** "360°" with an orbit arrow, drawn to match the lucide line style. */
function Icon360(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3.5 9.5C5 6.3 8.2 4.5 12 4.5s7 1.8 8.5 5" />
      <path d="M20.5 9.5l.4-3.4M20.5 9.5l-3.3-.8" />
      <text x="12" y="20" textAnchor="middle" fontSize="10" fontWeight="600" fill="currentColor" stroke="none" fontFamily="inherit">
        360°
      </text>
    </svg>
  );
}

/** VR headset, drawn to match the lucide line style. */
function IconVR(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 5.5h14a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-3.4a2 2 0 0 1-1.7-1l-.6-1.1a1.5 1.5 0 0 0-2.6 0l-.6 1.1a2 2 0 0 1-1.7 1H5a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3Z" />
      <circle cx="7.5" cy="11.5" r="2.1" />
      <circle cx="16.5" cy="11.5" r="2.1" />
    </svg>
  );
}

type Feature = { label: string; icon: LucideIcon | typeof Icon360 };

const features2D: Feature[] = [
  { label: "Layer-based visualization", icon: Layers },
  { label: "Multiple product views", icon: Box },
  { label: "Image-based customization", icon: ImageIcon },
  { label: "Color and texture switching", icon: Palette },
  { label: "Text and logo personalization", icon: Type },
  { label: "Lightweight experience", icon: Zap },
];

const features3D: Feature[] = [
  { label: "Interactive 3D models", icon: Box },
  { label: "360° rotation", icon: Icon360 },
  { label: "Realistic material rendering", icon: Layers },
  { label: "Component customization", icon: SlidersHorizontal },
  { label: "Interactive assembly", icon: PackagePlus },
  { label: "Immersive visualization", icon: IconVR },
];

/** How far the 3D chair is turned away (radians) before the section scrolls in. */
const START_YAW = -Math.PI * 0.7;
/** Spacing between the 2D layers when fully separated (px). */
const LAYER_GAP = 92;
/** Time between automatic restyles (ms). */
const DEMO_INTERVAL = 2600;

/** Colour + material looks the demo steps through. */
const demoMaterials: MaterialId[] = ["leather", "fabric", "boucle", "fabric", "leather"];
const demoLooks = colorOptions.map((color, index) => ({ color: color.hex, material: demoMaterials[index] }));
/** The 3D card runs a few looks ahead so the two cards never match. */
const LOOK_OFFSET_3D = 2;

/** Six features in a row: icon above a short label, split by thin dividers. */
function FeatureIcons({ items }: { items: Feature[] }) {
  return (
    <ul className="m-0 mt-[24px] grid list-none grid-cols-6 p-0">
      {items.map(({ label, icon: Icon }, index) => (
        <li
          key={label}
          className={`group/feature flex flex-col items-center gap-[10px] px-[6px] text-center ${
            index > 0 ? "border-l border-[#0B1220]/[0.08]" : ""
          }`}
        >
          <Icon
            className="h-[26px] w-[26px] text-[#1A2233] transition-all duration-300 group-hover/card:text-[#D9631E] group-hover/feature:-translate-y-0.5"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <span className="text-[13px] leading-[1.3] text-[#1A2233]">{label}</span>
        </li>
      ))}
    </ul>
  );
}

function CardHeader({ label, title, note }: { label: string; title: string; note: string }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <span className="inline-flex rounded-full border border-[#D9631E]/30 bg-[#FCE6D6] px-[12px] py-[5px] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7A2F0B]">
          {label}
        </span>
        <h3 className="m-0 mt-[12px] text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B1220]">{title}</h3>
      </div>
      <p className="m-0 max-w-[260px] text-right font-['Golos_Text'] text-[14px] leading-[1.5] text-[#3A4253]/80">{note}</p>
    </div>
  );
}

/** Small frosted label pinned to the top-left of a visual. */
function VisualBadge({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="pointer-events-none absolute left-[14px] top-[14px] z-10 flex items-center gap-[8px] rounded-full border border-white bg-white/80 px-[12px] py-[7px] text-[13px] font-semibold text-[#0B1220] shadow-[0_6px_18px_rgba(70,50,30,0.10)] backdrop-blur-md">
      {icon}
      {children}
    </span>
  );
}

/** Step dots showing the automatic restyle progress. */
function DemoDots({ active }: { active: number }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute bottom-[16px] right-[16px] z-10 flex items-center gap-[6px]">
      {demoLooks.map((look, index) => (
        <span
          key={look.color}
          className={`h-[6px] rounded-full transition-all duration-500 ${index === active ? "w-[18px] bg-[#D9631E]" : "w-[6px] bg-[#0B1220]/15"}`}
        />
      ))}
    </span>
  );
}

const cardClass =
  "group/card flex flex-col rounded-[24px] border border-[#0B1220]/[0.08] bg-white p-[24px] shadow-[0_18px_48px_rgba(70,50,30,0.07)] transition-all duration-500 hover:-translate-y-1 hover:border-[#D9631E]/25 hover:shadow-[0_28px_60px_rgba(217,99,30,0.12)]";

const visualClass =
  "relative mt-[20px] h-[400px] overflow-hidden rounded-[18px] bg-[radial-gradient(circle_at_50%_60%,#FFFFFF_0%,#F6F0EA_72%)]";

export default function DimensionsCompare() {
  const reduced = usePrefersReducedMotion();
  const isClient = useIsClient();

  const stackRef = useRef<HTMLDivElement>(null);
  const visual2DRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const yawRef = useRef(START_YAW);
  const landedRef = useRef(false);

  const [landed, setLanded] = useState(false);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const { inView, seen } = useInView(viewportRef);

  const index2D = step % demoLooks.length;
  const index3D = (step + LOOK_OFFSET_3D) % demoLooks.length;
  const config2D: ChairConfig = { ...defaultChairConfig, ...demoLooks[index2D] };
  const config3D: ChairConfig = { ...defaultChairConfig, ...demoLooks[index3D] };

  // Scroll-linked merge: --m goes 0 → 1 as the 2D visual scrolls up the screen.
  useEffect(() => {
    const apply = (m: number) => {
      stackRef.current?.style.setProperty("--m", m.toFixed(4));
      yawRef.current = START_YAW * (1 - m);
      const isLanded = m > 0.97;
      if (isLanded !== landedRef.current) {
        landedRef.current = isLanded;
        setLanded(isLanded);
      }
    };

    if (reduced) {
      apply(1);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const progress = { m: 0 };
    apply(0);
    const tween = gsap.to(progress, {
      m: 1,
      ease: "none",
      onUpdate: () => apply(progress.m),
      // Merge while the 2D visual travels from the lower screen to just above centre.
      scrollTrigger: { trigger: visual2DRef.current, start: "top 75%", end: "center 45%", scrub: 0.8 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced]);

  // Once landed, step both chairs through the demo looks; hovering the cards pauses it.
  useEffect(() => {
    if (!landed || paused || reduced || !inView) return;
    const timer = window.setInterval(() => setStep((current) => current + 1), DEMO_INTERVAL);
    return () => window.clearInterval(timer);
  }, [landed, paused, reduced, inView]);

  return (
    <section id="compare" aria-labelledby="compare-title" className="relative bg-white font-['Golos_Text'] text-[#0B1220]">
      <div className="mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] py-[56px] sm:py-[72px] lg:py-[88px]">
        {/* Heading */}
        <div className="mx-auto max-w-[860px] text-center">
          <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            2D vs 3D
            <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
          </p>
          <h2
            id="compare-title"
            className="m-0 mt-[12px] text-[clamp(30px,7.4vw,44px)] lg:text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1220]"
          >
            Two Dimensions or Three.
            <br />
            <span className="relative inline-block text-[#D9631E]">
              Endless Possibilities.
              {/* Same hand-drawn underline as the banner headline */}
              {/* <svg
                viewBox="0 0 360 22"
                preserveAspectRatio="none"
                className="absolute -bottom-[16px] left-[6%] h-[14px] w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="swoosh-compare" x1="0" x2="1">
                    <stop offset="0" stopColor={ACCENT} />
                    <stop offset="0.7" stopColor={ACCENT} stopOpacity="0.6" />
                    <stop offset="1" stopColor={ACCENT} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M4 18 C 90 4, 230 2, 356 8" fill="none" stroke="url(#swoosh-compare)" strokeWidth="5" strokeLinecap="round" />
              </svg> */}
            </span>
          </h2>
          <p className="mx-auto mb-0 mt-[34px] max-w-[660px] font-['Golos_Text'] text-[17px] leading-[1.6] text-[#3A4253]">
            Choose a fast, lightweight 2D configurator or a fully immersive 3D experience &mdash; both built around
            your product and the way your customers shop.
          </p>
        </div>

        {/* Cards */}
        <div
          className="relative mt-[48px] grid grid-cols-2 gap-[40px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* ===== 2D card ===== */}
          <article className={cardClass}>
            <CardHeader label="2D Product Configurator" title="Layered & Lightweight" note="Transparent image layers combine into one customized product." />

            <div ref={visual2DRef} id="compare-visual" className={`${visualClass} [perspective:1600px]`}>
              <VisualBadge icon={<Layers className="h-[15px] w-[15px] text-[#D9631E]" aria-hidden="true" />}>
                {landed ? "1 customized product" : "4 transparent layers"}
              </VisualBadge>

              <div
                ref={stackRef}
                aria-hidden="true"
                className="absolute inset-0 [transform-style:preserve-3d]"
                style={
                  {
                    "--m": 0,
                    transform:
                      "rotateX(calc((1 - var(--m)) * 56deg)) rotateZ(calc((1 - var(--m)) * -34deg)) scale(calc(0.78 + var(--m) * 0.22))",
                  } as CSSProperties
                }
              >
                {chair2DLayers.map((layer, index) => (
                  <div
                    key={layer.id}
                    className="absolute inset-x-[16%] inset-y-[4%]"
                    style={{
                      transform: `translateZ(calc((1 - var(--m)) * ${(index - (chair2DLayers.length - 1) / 2) * LAYER_GAP}px))`,
                    }}
                  >
                    {/* Glass sheet: fully gone before the layers finish merging */}
                    <div
                      className="absolute inset-0 rounded-[18px] border border-[#0B1220]/15 bg-white/25 shadow-[0_20px_50px_rgba(70,50,30,0.10)]"
                      style={{ opacity: "calc(1 - var(--m) * 1.3)" }}
                    />
                    <span
                      className="absolute left-[14px] top-[12px] text-[13px] font-semibold uppercase tracking-[0.1em] text-[#D9631E]"
                      style={{ opacity: "calc(1 - var(--m) * 1.6)" }}
                    >
                      Layer {index + 1} &middot; {layer.label}
                    </span>
                    <Chair2D config={config2D} layer={layer.id} className="relative h-full w-full" />
                  </div>
                ))}
              </div>

              {landed && <DemoDots active={index2D} />}
            </div>

            <FeatureIcons items={features2D} />
          </article>

          {/* VS badge, centred on the visuals */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[300px] z-10 flex h-[58px] w-[58px] -translate-x-1/2 rotate-45 items-center justify-center rounded-[14px] border-4 border-white bg-[#D9631E] shadow-[0_12px_30px_rgba(217,99,30,0.40)]"
          >
            <span className="-rotate-45 text-[16px] font-bold tracking-[0.04em] text-white">VS</span>
          </div>

          {/* ===== 3D card ===== */}
          <article className={cardClass}>
            <CardHeader label="3D Product Configurator" title="Immersive & Realistic" note="A real-time 3D model customers can rotate, inspect and restyle." />

            <div ref={viewportRef} className={visualClass}>
              <VisualBadge icon={<Box className="h-[15px] w-[15px] text-[#D9631E]" aria-hidden="true" />}>
                Real-time 3D
              </VisualBadge>

              {isClient && seen ? (
                <Suspense fallback={<Chair2D config={config3D} className="h-full w-full p-[8%] opacity-40" />}>
                  <ChairScene
                    config={config3D}
                    assemblyRun={0}
                    animate={false}
                    autoRotate={false}
                    yawRef={yawRef}
                    active={inView}
                    cameraPosition={[2.4, 1.6, 3.6]}
                  />
                </Suspense>
              ) : (
                <Chair2D config={config3D} className="h-full w-full p-[8%] opacity-40" />
              )}

              <span className="pointer-events-none absolute bottom-[14px] left-[16px] flex items-center gap-[6px] whitespace-nowrap text-[13px] text-[#3A4253]/75">
                <MousePointer2 className="h-[14px] w-[14px]" aria-hidden="true" />
                Drag to rotate &middot; 360&deg;
              </span>
              {landed && <DemoDots active={index3D} />}
            </div>

            <FeatureIcons items={features3D} />
          </article>
        </div>

        {/* CTA */}
        <div className="mt-[44px] flex items-center justify-center gap-[24px]">
          <p className="m-0 font-['Golos_Text'] text-[18px] text-[#3A4253]">Not sure which fits your product?</p>
          <Link
            to="/contact-us"
            className="group inline-flex items-center gap-[10px] rounded-[12px] px-[24px] py-[13px] text-[17px] font-semibold text-white no-underline shadow-[0_12px_28px_rgba(217,99,30,0.35)] transition-all duration-300 hover:-translate-y-0.5"
            style={{ background: `linear-gradient(180deg, #E8752F, ${ACCENT})` }}
          >
            Get a Recommendation
            <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
