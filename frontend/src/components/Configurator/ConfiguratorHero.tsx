import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  Box,
  ChevronLeft,
  ChevronRight,
  Layers,
  MousePointerClick,
  MonitorSmartphone,
  Sparkles,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import Chair2D from "./Chair2D";
import { checkGraphicsCard } from "./graphicsCard";
import { useInView } from "./useInView";
import { TrustStrip } from "./TrustBadges";
import { usePrefersReducedMotion } from "./motion";
import chairStill from "../../assets/images/configurator-chair-3d.webp";
import {
  DEMO_PATH,
  BASE_CHAIR_PRICE,
  chairPrice,
  colorOptions,
  defaultChairConfig,
  legsOptions,
  materialOptions,
  shellOptions,
} from "./configurator.data";
import type { AssemblyStepId, ChairConfig, MaterialId } from "./configurator.data";

// three.js is a large download, so it waits until the page is ready and the chair is on screen;
// until then the 2D chair is shown in its place.
const ChairScene = lazy(() => import("./ChairScene"));

const ACCENT = "#D9631E";

const highlights = [
  { icon: Box, label: ["Interactive", "3D & 2D Views"] },
  { icon: SlidersHorizontal, label: ["Real-time", "Customization"] },
  { icon: Layers, label: ["Modular &", "Scalable"] },
  { icon: MonitorSmartphone, label: ["Works Across", "Devices"] },
];

const materialSwatch: Record<MaterialId, CSSProperties> = {
  leather: {
    background:
      "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.35), transparent 45%), radial-gradient(circle at 70% 80%, rgba(0,0,0,0.25), transparent 55%), #B8622A",
  },
  fabric: {
    background:
      "repeating-linear-gradient(0deg, rgba(255,255,255,0.16) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.14) 0 1px, transparent 1px 3px), #8E8F93",
  },
  boucle: {
    background:
      "radial-gradient(circle, rgba(255,255,255,0.7) 1.4px, transparent 2.2px) 0 0 / 6px 6px, radial-gradient(circle, rgba(150,118,84,0.35) 1.4px, transparent 2.2px) 3px 3px / 6px 6px, #E4D5BF",
  },
};

function cycle<T extends { id: string }>(options: T[], current: string, direction: 1 | -1) {
  const index = options.findIndex((option) => option.id === current);
  return options[(index + direction + options.length) % options.length];
}

/** Small part illustrations used by the component rows. */
function PartIcon({ part, config, className = "" }: { part: AssemblyStepId; config: ChairConfig; className?: string }) {
  const shell = shellOptions.find((option) => option.id === config.shell)!;
  const legs = legsOptions.find((option) => option.id === config.legs)!;
  return (
    <svg viewBox="0 0 80 44" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`part-shade-${part}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {part === "cushions" && (
        <g>
          <rect x="8" y="6" width="64" height="32" rx="12" fill={config.color} />
          <rect x="8" y="6" width="64" height="32" rx="12" fill={`url(#part-shade-${part})`} />
          <circle cx="28" cy="22" r="2.2" fill="#000" opacity="0.3" />
          <circle cx="52" cy="22" r="2.2" fill="#000" opacity="0.3" />
        </g>
      )}
      {part === "seat" && (
        <g>
          <path d="M6 22 Q6 12 18 12 H62 Q74 12 74 22 V26 Q74 34 62 34 H18 Q6 34 6 26 Z" fill={config.color} />
          <path d="M6 22 Q6 12 18 12 H62 Q74 12 74 22 V26 Q74 34 62 34 H18 Q6 34 6 26 Z" fill={`url(#part-shade-${part})`} />
          <circle cx="30" cy="20" r="2" fill="#000" opacity="0.3" />
          <circle cx="50" cy="20" r="2" fill="#000" opacity="0.3" />
        </g>
      )}
      {part === "shell" && (
        <g>
          <path d="M6 8 Q8 36 32 36 L66 34 Q76 33 76 22 L76 14 L69 14 L69 22 Q69 27 63 27 L32 28 Q15 28 14 8 Z" fill={shell.hex} />
          <path d="M6 8 Q8 36 32 36 L66 34 Q76 33 76 22 L76 14 L69 14 L69 22 Q69 27 63 27 L32 28 Q15 28 14 8 Z" fill={`url(#part-shade-${part})`} />
        </g>
      )}
      {part === "base" && (
        <g stroke={legs.hex} strokeWidth="3.2" strokeLinecap="round">
          <path d="M40 6 V24" />
          <path d="M40 24 L8 32 M40 24 L72 32 M40 24 L24 40 M40 24 L58 40 M40 24 L40 30" />
        </g>
      )}
    </svg>
  );
}

/** Set once the page has finished loading, the browser has a quiet moment and the graphics card is checked. */
function usePageIdle() {
  const [idle, setIdle] = useState<false | { graphicsCard: boolean }>(false);
  useEffect(() => {
    let timer = 0;
    let request = 0;
    let left = false;
    const done = () =>
      void checkGraphicsCard().then((graphicsCard) => {
        if (!left) setIdle({ graphicsCard });
      });
    const wait = () => {
      if ("requestIdleCallback" in window) request = window.requestIdleCallback(done, { timeout: 2000 });
      else timer = globalThis.setTimeout(done, 300) as unknown as number; // Safari
    };
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      left = true;
      window.removeEventListener("load", wait);
      if (request) window.cancelIdleCallback(request);
      clearTimeout(timer);
    };
  }, []);
  return idle;
}

export default function ConfiguratorHero() {
  const [config, setConfig] = useState<ChairConfig>(defaultChairConfig);
  const [mode, setMode] = useState<"2d" | "3d">("3d");
  const pageIdle = usePageIdle();
  const animate = !usePrefersReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  // Pause the 3D render loop while the banner is scrolled out of view.
  const { inView, seen } = useInView(viewportRef, "0px");

  // Without a graphics card the turning chair would slow the whole page down, so those visitors
  // get a still picture of it; the live 3D starts as soon as they touch the chair or an option.
  const [wants3D, setWants3D] = useState(false);
  const live3D = seen && (wants3D || (pageIdle && pageIdle.graphicsCard));
  const showStill = pageIdle && !pageIdle.graphicsCard && config === defaultChairConfig;
  const still = (
    <img
      src={chairStill}
      alt="3D lounge chair"
      width={960}
      height={960}
      draggable={false}
      className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 cursor-grab"
    />
  );

  const update = (patch: Partial<ChairConfig>) => {
    setWants3D(true);
    setConfig((current) => ({ ...current, ...patch }));
  };
  const price = chairPrice(config);

  const componentRows = [
    {
      label: "Upholstery",
      part: "seat" as const,
      value: materialOptions.find((option) => option.id === config.material)!.label,
      step: (direction: 1 | -1) => update({ material: cycle(materialOptions, config.material, direction).id }),
    },
    {
      label: "Shell",
      part: "shell" as const,
      value: shellOptions.find((option) => option.id === config.shell)!.label,
      step: (direction: 1 | -1) => update({ shell: cycle(shellOptions, config.shell, direction).id }),
    },
    {
      label: "Legs",
      part: "base" as const,
      value: legsOptions.find((option) => option.id === config.legs)!.label,
      step: (direction: 1 | -1) => update({ legs: cycle(legsOptions, config.legs, direction).id }),
    },
  ];

  return (
    <section
      aria-labelledby="configurator-hero-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(105deg,#FBF8F5_0%,#F6F0EA_45%,#EFE6DC_100%)] font-['Golos_Text']"
    >
      {/* ===== Room backdrop ===== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute bottom-0 left-[40%] right-0 top-0 bg-[linear-gradient(180deg,#F8F3EE_0%,#F2EAE2_70%,#EDE3D9_100%)]"
          style={{ borderTopLeftRadius: "34% 100%" }}
        />
        <div
          className="absolute right-0 top-0 h-[72%] w-[34%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.35)_0_12px,rgba(120,90,60,0.03)_12px_26px)]"
          style={{
            maskImage: "linear-gradient(180deg,#000 30%,transparent),linear-gradient(90deg,transparent,#000 35%)",
            maskComposite: "intersect",
            WebkitMaskImage: "linear-gradient(180deg,#000 30%,transparent)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[26%] bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.55))]" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_45%,rgba(255,255,255,0.45)_55%,transparent_66%)]" />
      </div>

      <div className="mx-auto flex w-full max-w-[1680px] flex-col items-stretch gap-6 px-[16px] py-[24px] xs:px-[20px] sm:px-[32px] sm:py-[32px] lg:min-h-[max(760px,calc(100vh-169px))] lg:flex-row lg:items-center lg:px-[48px] lg:py-[32px] xxl:px-[70px] [@media_(min-width:1201px)_and_(max-height:800px)]:py-[16px]">
        {/* ===== Left: copy ===== */}
        <div className="relative z-10 w-full shrink-0 lg:w-[42%]">
          {/* Product name pill + highlighted "Lightweight Plugin" badge. Both are hidden on phones (below 768px). */}
          <div className="hidden flex-wrap items-center gap-[10px] sm:flex">
          {/* Product name pill. Phones: name only, sized to stay on one line; "2D & 3D" joins from sm up. */}
          <p className="m-0 inline-flex max-w-full items-center gap-[8px] rounded-full bg-[#FCE6D6] px-[12px] py-[7px] text-[12.5px] font-semibold text-[#7A2F0B] xs:px-[16px] xs:py-[8px] xs:text-[14px] sm:gap-[10px] sm:px-[20px] sm:py-[10px] sm:text-[16px] xl:text-[17px]">
            <Box className="h-[18px] w-[18px] shrink-0 text-[#D9631E] sm:h-5 sm:w-5" strokeWidth={1.8} aria-hidden="true" />
            <span className="min-w-0 truncate font-bold text-[#0B1220]">Deviser Smart Product Configurator</span>
            <span aria-hidden="true" className="hidden h-[16px] w-px shrink-0 bg-[#D9631E]/40 sm:block" />
            <span className="hidden shrink-0 whitespace-nowrap sm:inline">2D &amp; 3D</span>
          </p>
          <p className="m-0 inline-flex shrink-0 items-center gap-[7px] whitespace-nowrap rounded-full bg-[linear-gradient(135deg,#1D2536_0%,#0B1220_60%)] py-[6px] pl-[6px] pr-[14px] text-[12.5px] font-bold text-white shadow-[0_8px_18px_-10px_rgba(11,18,32,0.45),0_0_0_1px_rgba(232,117,47,0.55)] xs:text-[14px] sm:py-[7px] sm:pr-[18px] sm:text-[15px]">
            <span
              aria-hidden="true"
              className="grid h-[24px] w-[24px] place-items-center rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] sm:h-[28px] sm:w-[28px]"
              style={{ background: "linear-gradient(160deg, #FFB27F 0%, #E8752F 45%, #C2510F 100%)" }}
            >
              <Zap className="h-[13px] w-[13px] fill-white text-white sm:h-[15px] sm:w-[15px]" strokeWidth={2} />
            </span>
            <span className="bg-[linear-gradient(180deg,#FFE3C8_0%,#FFB27F_55%,#E8752F_100%)] bg-clip-text text-transparent">Lightweight</span>
            Plugin
          </p>
          </div>

          <h1 id="configurator-hero-title" className="m-0 sm:mt-[24px] [@media_(min-width:1201px)_and_(max-height:800px)]:mt-[18px]">
            <span className="block text-[clamp(30px,7.6vw,52px)] font-bold lg:text-[clamp(40px,3.45vw,56px)] [@media_(min-width:1201px)_and_(max-height:800px)]:text-[clamp(38px,3.05vw,50px)] leading-[1.08] max-[1199px]:leading-[1.26] tracking-[-0.035em] text-[#0B1220]">
              Don&rsquo;t Just Display Products. Let Customers
              <br className="hidden xs:inline" />{" "}
              <span className="relative inline-block text-[#D9631E]">
                Create Them.
                <svg
                  viewBox="0 0 360 22"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[14px] left-[6%] h-[12px] w-[100%] sm:-bottom-[18px] sm:h-[16px]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="swoosh" x1="0" x2="1">
                      <stop offset="0" stopColor={ACCENT} />
                      <stop offset="0.7" stopColor={ACCENT} stopOpacity="0.6" />
                      <stop offset="1" stopColor={ACCENT} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M4 18 C 90 4, 230 2, 356 8" fill="none" stroke="url(#swoosh)" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </span>
            <span className="mt-[28px] block text-[18px] sm:mt-[36px] [@media_(min-width:1201px)_and_(max-height:800px)]:mt-[28px] sm:text-[clamp(20px,1.45vw,25px)] font-semibold leading-[1.3] tracking-[-0.01em] text-[#0B1220]">
              Custom 2D &amp; 3D Product Configurator Development
            </span>
          </h1>

          <p className="mb-0 mt-[10px] max-w-[620px] font-['Golos_Text'] text-[16px] sm:mt-[12px] sm:text-[clamp(17px,1.15vw,20px)] leading-[1.6] text-[#3A4253]">
            Give your customers an interactive, real-time way to personalize products in 2D &amp; 3D &mdash; from
            colors and materials to components and configurations.
          </p>

          <div className="mt-[20px] flex flex-wrap items-center gap-[12px] max-[480px]:flex-nowrap max-[480px]:gap-[10px] sm:mt-[28px] [@media_(min-width:1201px)_and_(max-height:800px)]:mt-[20px] sm:gap-[16px]">
            <a
              href="#pricing"
              className="group inline-flex items-center gap-3 rounded-[12px] bg-[linear-gradient(180deg,#E8752F,#C2510F)] px-[28px] py-[14px] text-[17px] font-semibold text-white sm:px-[34px] sm:py-[17px] sm:text-[19px] no-underline shadow-[0_14px_30px_rgba(217,99,30,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(217,99,30,0.42)] max-[767px]:py-[12px] min-[481px]:max-[767px]:text-[16px] max-[480px]:min-w-0 max-[480px]:flex-1 max-[480px]:justify-center max-[480px]:gap-[6px] max-[480px]:whitespace-nowrap max-[480px]:px-[6px] max-[480px]:text-[15px] max-[359px]:text-[14px]"
            >
              <Sparkles className="h-[19px] w-[19px] shrink-0 max-[480px]:h-[16px] max-[480px]:w-[16px]" aria-hidden="true" />
              See Our Plans
              <ArrowDown className="h-[18px] w-[18px] shrink-0 max-[480px]:h-[16px] max-[480px]:w-[16px] max-[359px]:hidden transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <Link
              to={DEMO_PATH}
              className="group inline-flex items-center gap-3 rounded-[12px] border border-[#0B1220]/15 bg-white px-[26px] py-[13px] text-[17px] font-semibold text-[#0B1220] no-underline shadow-[0_8px_20px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9631E]/50 hover:text-[#C2510F] hover:shadow-[0_14px_28px_rgba(15,23,42,0.10)] sm:px-[32px] sm:py-[16px] sm:text-[19px] max-[767px]:py-[11px] min-[481px]:max-[767px]:text-[16px] max-[480px]:min-w-0 max-[480px]:flex-1 max-[480px]:justify-center max-[480px]:gap-[6px] max-[480px]:whitespace-nowrap max-[480px]:px-[6px] max-[480px]:text-[15px] max-[359px]:text-[14px]"
            >
              <MousePointerClick className="h-[19px] w-[19px] shrink-0 max-[480px]:h-[16px] max-[480px]:w-[16px] text-[#D9631E]" aria-hidden="true" />
              See Our Demo
            </Link>
          </div>

          {/* Trust badges, below the button */}
          <div className="mt-[18px] sm:mt-[22px]">
            <TrustStrip />
          </div>

          <ul className="m-0 mt-[24px] hidden list-none items-stretch p-0 sm:mt-[28px] sm:flex sm:max-w-[680px]">
            {highlights.map(({ icon: Icon, label }, index) => (
              <li
                key={label.join(" ")}
                className={`flex flex-1 flex-col items-center gap-3 border-[#0B1220]/15 px-3 text-center ${
                  index % 2 === 1 ? "border-l" : ""
                } ${index === 2 ? "sm:border-l" : ""}`}
              >
                <Icon className="h-[28px] w-[28px] text-[#1A2233] sm:h-[34px] sm:w-[34px]" strokeWidth={1.4} aria-hidden="true" />
                <span className="text-[14px] leading-[1.3] text-[#1A2233] sm:text-[16px]">
                  {label[0]}
                  <br />
                  {label[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ===== Right: configurator stage ===== */}
        <div className="relative mt-[12px] flex w-full flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-4 lg:mt-0 lg:h-[710px] lg:w-auto lg:flex-1">
          {/* Product viewport */}
          <div ref={viewportRef} className="relative h-[380px] w-full min-w-0 xs:h-[440px] sm:h-[520px] sm:w-auto sm:flex-1 lg:h-full">
            <div
              role="group"
              aria-label="Preview mode"
              className="absolute left-1/2 top-[8px] z-20 flex -translate-x-1/2 lg:top-[48px] gap-1 rounded-full border border-white bg-white/80 p-[5px] shadow-[0_10px_30px_rgba(70,50,30,0.12)] backdrop-blur-md"
            >
              {(["2d", "3d"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setWants3D(true);
                    setMode(option);
                  }}
                  aria-pressed={mode === option}
                  className={`cursor-pointer rounded-full border-0 px-[22px] py-[6px] text-[16px] font-semibold transition-colors lg:px-[26px] lg:py-[8px] lg:text-[19px] duration-300 ${
                    mode === option ? "bg-[#C4561A] text-white shadow-[0_6px_14px_rgba(196,86,26,0.35)]" : "bg-transparent text-[#0B1220] hover:bg-[#0B1220]/5"
                  }`}
                >
                  {option.toUpperCase()}
                </button>
              ))}
            </div>

            {/* 360° floor ring (3D only: the 2D view does not rotate) */}
            {mode === "3d" && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[2%] bottom-[34px] h-[84px] sm:h-[100px] lg:bottom-[38px] lg:h-[120px]">
              <svg viewBox="0 0 520 120" className="h-full w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="ring" x1="0" x2="1">
                    <stop offset="0" stopColor={ACCENT} stopOpacity="0.15" />
                    <stop offset="0.5" stopColor={ACCENT} stopOpacity="0.9" />
                    <stop offset="1" stopColor={ACCENT} stopOpacity="0.15" />
                  </linearGradient>
                </defs>
                <ellipse cx="260" cy="52" rx="245" ry="44" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="6" />
                <path d="M30 60 C 60 92, 150 100, 205 98" fill="none" stroke="url(#ring)" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M490 60 C 460 92, 370 100, 315 98" fill="none" stroke="url(#ring)" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M205 98 l-12 -7 M205 98 l-12 6" stroke={ACCENT} strokeWidth="3.5" strokeLinecap="round" />
                <path d="M315 98 l12 -7 M315 98 l12 6" stroke={ACCENT} strokeWidth="3.5" strokeLinecap="round" />
              </svg>
              <span className="absolute bottom-[2px] left-1/2 -translate-x-1/2 rounded-full bg-white/70 px-3 text-[24px] font-bold tracking-[-0.02em] text-[#C4561A] lg:text-[32px] backdrop-blur-sm">
                360&deg;
              </span>
            </div>
            )}

            <div
              className="absolute inset-x-0 bottom-[56px] top-[64px] lg:-inset-x-[40px] lg:bottom-[60px] lg:top-[110px]"
              onPointerDown={() => setWants3D(true)}
            >
              {mode === "3d" && live3D ? (
                <Suspense fallback={showStill ? still : <Chair2D config={config} className="h-full w-full animate-pulse opacity-60" />}>
                  <ChairScene config={config} assemblyRun={0} animate={animate} active={inView} />
                </Suspense>
              ) : mode === "3d" && showStill ? (
                still
              ) : (
                <Chair2D config={config} className="h-full w-full p-[6%]" />
              )}
            </div>

            <p className="absolute bottom-0 left-1/2 m-0 -translate-x-1/2 whitespace-nowrap text-[13px] text-[#3A4253]/80">
              {mode === "3d" ? "Interactive demo · Drag to rotate" : "Interactive demo · 2D layered preview"}
            </p>
          </div>

          {/* Customize panel */}
          <aside
            aria-label="Customize your product"
            className="relative z-10 w-full max-w-[420px] shrink-0 self-center rounded-[22px] border border-white bg-white/90 p-[20px] sm:w-[304px] sm:p-[24px] lg:w-[clamp(304px,19vw,322px)] shadow-[0_24px_60px_rgba(70,50,30,0.14)] backdrop-blur-md"
          >
            <h2 className="m-0 border-b border-[#0B1220]/10 pb-[16px] text-[21px] font-semibold tracking-[-0.01em] text-[#0B1220]">
              Customize Your Product
            </h2>

            <fieldset className="m-0 mt-[18px] border-0 border-b border-solid border-[#0B1220]/10 p-0 pb-[20px]">
              <legend className="mb-[14px] p-0 text-[18px] font-semibold text-[#0B1220]">Color</legend>
              <div className="flex items-center justify-between">
                {colorOptions.map((color) => {
                  const selected = config.color === color.hex;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => update({ color: color.hex })}
                      aria-label={color.label}
                      aria-pressed={selected}
                      className={`h-[46px] w-[46px] cursor-pointer rounded-full border-[3px] p-[3px] transition-all duration-200 ${
                        selected ? "border-[#D9631E]" : "border-transparent hover:scale-105"
                      }`}
                    >
                      <span
                        className="block h-full w-full rounded-full shadow-[inset_0_-3px_6px_rgba(0,0,0,0.18)]"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="m-0 mt-[18px] border-0 border-b border-solid border-[#0B1220]/10 p-0 pb-[20px]">
              <legend className="mb-[14px] p-0 text-[18px] font-semibold text-[#0B1220]">Material</legend>
              <div className="grid grid-cols-3 gap-[12px]">
                {materialOptions.map((material) => {
                  const selected = config.material === material.id;
                  return (
                    <button
                      key={material.id}
                      type="button"
                      onClick={() => update({ material: material.id })}
                      aria-pressed={selected}
                      className="group flex cursor-pointer flex-col items-center gap-[6px] border-0 bg-transparent p-0"
                    >
                      <span
                        className={`block aspect-[1.1] w-full rounded-[12px] border-[3px] transition-all duration-200 ${
                          selected ? "border-[#D9631E] shadow-[inset_0_0_0_2px_#fff]" : "border-transparent group-hover:border-[#D9631E]/30"
                        }`}
                        style={materialSwatch[material.id]}
                      />
                      <span className="text-[14px] text-[#1A2233]">{material.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-[18px]">
              <h3 className="m-0 mb-[12px] text-[18px] font-semibold text-[#0B1220]">Components</h3>
              <ul className="m-0 flex list-none flex-col gap-[10px] p-0">
                {componentRows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center gap-[6px] rounded-[12px] border border-[#0B1220]/[0.07] bg-white px-[6px] py-[8px] shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
                  >
                    <PartIcon part={row.part} config={config} className="h-[22px] w-[28px] shrink-0" />
                    <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-[#0B1220]">{row.label}</span>
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => row.step(-1)}
                        aria-label={`Previous ${row.label.toLowerCase()} option`}
                        className="relative flex h-[26px] w-[22px] cursor-pointer before:absolute before:-inset-x-[9px] before:-inset-y-[9px] before:content-[''] items-center justify-center rounded-md border-0 bg-transparent p-0 text-[#1A2233] hover:bg-[#D9631E]/10"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="w-[72px] truncate text-center text-[12.5px] text-[#1A2233]" aria-live="polite">
                        {row.value}
                      </span>
                      <button
                        type="button"
                        onClick={() => row.step(1)}
                        aria-label={`Next ${row.label.toLowerCase()} option`}
                        className="relative flex h-[26px] w-[22px] cursor-pointer before:absolute before:-inset-x-[9px] before:-inset-y-[9px] before:content-[''] items-center justify-center rounded-md border-0 bg-transparent p-0 text-[#1A2233] hover:bg-[#D9631E]/10"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live price: updates with every option change */}
            <div className="mt-[18px] flex items-center justify-between rounded-[14px] bg-[#0B1220] px-[16px] py-[12px] text-white">
              <span className="flex flex-col">
                <span className="text-[12.5px] text-white/65">Total price</span>
                <span className="text-[12px] text-[#FFB27F]">
                  {price > BASE_CHAIR_PRICE ? `+$${(price - BASE_CHAIR_PRICE).toLocaleString("en-US")} options` : "Base configuration"}
                </span>
              </span>
              <span key={price} aria-live="polite" className="animate-[hero-price_.4s_ease_both] text-[24px] font-bold tracking-[-0.02em]">
                ${price.toLocaleString("en-US")}
              </span>
              <style>{"@keyframes hero-price{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}"}</style>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
