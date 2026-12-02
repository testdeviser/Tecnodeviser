import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  MonitorSmartphone,
  Play,
  Settings,
  SlidersHorizontal,
} from "lucide-react";
import Chair2D from "./Chair2D";
import { useInView } from "./useInView";
import { useIsClient, usePrefersReducedMotion } from "./motion";
import {
  ASSEMBLY_PART_DURATION,
  assemblySteps,
  assemblyTimeline,
  colorOptions,
  defaultChairConfig,
  legsOptions,
  materialOptions,
  shellOptions,
} from "./configurator.data";
import type { AssemblyStepId, ChairConfig, MaterialId } from "./configurator.data";

// three.js is only downloaded in the browser, after the page has rendered.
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

/** Small part illustrations used by the Assembly card and component rows. */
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

export default function ConfiguratorHero() {
  const [config, setConfig] = useState<ChairConfig>(defaultChairConfig);
  const [mode, setMode] = useState<"2d" | "3d">("3d");
  const mounted = useIsClient();
  const animate = !usePrefersReducedMotion();
  const [assemblyRun, setAssemblyRun] = useState(0);
  const [built, setBuilt] = useState<AssemblyStepId[]>([]);
  const timers = useRef<number[]>([]);
  const viewportRef = useRef<HTMLDivElement>(null);
  // Pause the 3D render loop while the banner is scrolled out of view.
  const { inView } = useInView(viewportRef, "0px");

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  // Light up each Assembly thumbnail as its part lands in the 3D scene.
  const handleRunStart = useCallback(() => {
    // Mutate the same array so the unmount cleanup always sees the live timers.
    timers.current.splice(0).forEach((timer) => window.clearTimeout(timer));
    setBuilt([]);
    timers.current.push(
      ...assemblySteps.map((step) =>
        window.setTimeout(
          () => setBuilt((current) => [...current, step.id]),
          (assemblyTimeline[step.id] + ASSEMBLY_PART_DURATION * 0.8) * 1000,
        ),
      ),
    );
  }, []);

  const replayAssembly = () => {
    setMode("3d");
    if (animate) setAssemblyRun((run) => run + 1);
  };

  const update = (patch: Partial<ChairConfig>) => setConfig((current) => ({ ...current, ...patch }));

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

      <div className="mx-auto flex min-h-[max(820px,calc(100vh-80px))] w-full max-w-[1680px] items-center gap-6 px-[70px] py-[60px] max-xxl:px-[48px]">
        {/* ===== Left: copy ===== */}
        <div className="relative z-10 w-[42%] shrink-0">
          <p className="m-0 inline-flex items-center gap-2 rounded-full bg-[#FCE6D6] px-[20px] py-[10px] text-[17px] font-semibold text-[#7A2F0B]">
            <Box className="h-5 w-5 text-[#D9631E]" strokeWidth={1.8} aria-hidden="true" />
            2D &amp; 3D Product Configurator
          </p>

          <h1 id="configurator-hero-title" className="m-0 mt-[34px]">
            <span className="block text-[clamp(44px,3.45vw,62px)] font-bold leading-[1.08] tracking-[-0.035em] text-[#0B1220]">
              Don&rsquo;t Just Display Products. Let Customers
              <br />
              <span className="relative inline-block text-[#D9631E]">
                Create Them.
                <svg
                  viewBox="0 0 360 22"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[18px] left-[6%] h-[16px] w-[100%]"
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
            <span className="mt-[44px] block text-[clamp(20px,1.45vw,25px)] font-semibold leading-[1.3] tracking-[-0.01em] text-[#0B1220]">
              Custom 2D &amp; 3D Product Configurator Development
            </span>
          </h1>

          <p className="mb-0 mt-[16px] max-w-[620px] font-['Golos_Text'] text-[clamp(17px,1.15vw,20px)] leading-[1.6] text-[#3A4253]">
            Give your customers an interactive, real-time way to personalize products in 2D &amp; 3D &mdash; from
            colors and materials to components and configurations.
          </p>

          <div className="mt-[40px] flex items-center gap-5">
            <a
              href="#examples"
              className="inline-flex items-center gap-3 rounded-[12px] bg-[linear-gradient(180deg,#E8752F,#C2510F)] px-[34px] py-[17px] text-[19px] font-semibold text-white no-underline shadow-[0_14px_30px_rgba(217,99,30,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(217,99,30,0.42)]"
            >
              <Play className="h-[18px] w-[18px] fill-white" aria-hidden="true" />
              Explore Live Demo
            </a>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-3 rounded-[12px] border-2 border-[#D9631E] bg-white/60 px-[26px] py-[15px] text-[19px] font-semibold text-[#7A2F0B] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              <Settings className="h-[21px] w-[21px] text-[#D9631E]" aria-hidden="true" />
              Build Your Configurator
            </Link>
          </div>

          <ul className="m-0 mt-[64px] flex list-none items-stretch p-0">
            {highlights.map(({ icon: Icon, label }, index) => (
              <li
                key={label.join(" ")}
                className={`flex flex-1 flex-col items-center gap-3 px-3 text-center ${
                  index > 0 ? "border-l border-[#0B1220]/15" : ""
                }`}
              >
                <Icon className="h-[34px] w-[34px] text-[#1A2233]" strokeWidth={1.4} aria-hidden="true" />
                <span className="text-[16px] leading-[1.3] text-[#1A2233]">
                  {label[0]}
                  <br />
                  {label[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ===== Right: configurator stage ===== */}
        <div className="relative flex h-[760px] flex-1 items-center gap-4">
          {/* Assembly card */}
          <div className="relative z-10 w-[118px] shrink-0 self-center rounded-[20px] border border-white/80 bg-white/55 p-[12px] shadow-[0_18px_40px_rgba(70,50,30,0.10)] backdrop-blur-md">
            <button
              type="button"
              onClick={replayAssembly}
              className="flex w-full cursor-pointer items-center gap-[6px] border-0 bg-transparent p-0 text-[14px] font-semibold text-[#0B1220]"
              aria-label="Replay assembly animation"
            >
              <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#D9631E]">
                <Play className="ml-[1px] h-[9px] w-[9px] fill-white text-white" aria-hidden="true" />
              </span>
              Assembly
            </button>
            <ol className="m-0 mt-[12px] flex list-none flex-col items-center p-0">
              {assemblySteps.map((step, index) => {
                const isBuilt = mode === "2d" || !animate || built.includes(step.id);
                return (
                  <li key={step.id} className="flex flex-col items-center">
                    {index > 0 && <ChevronDown className="my-[2px] h-4 w-4 text-[#0B1220]/40" aria-hidden="true" />}
                    <div
                      title={step.label}
                      className={`flex h-[64px] w-[88px] items-center justify-center rounded-[12px] transition-all duration-500 ${
                        isBuilt ? "scale-100 opacity-100" : "scale-90 opacity-35"
                      }`}
                    >
                      <PartIcon part={step.id} config={config} className="h-[48px] w-[84px]" />
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Product viewport */}
          <div ref={viewportRef} className="relative h-full min-w-0 flex-1">
            <div
              role="group"
              aria-label="Preview mode"
              className="absolute left-1/2 top-[48px] z-20 flex -translate-x-1/2 gap-1 rounded-full border border-white bg-white/80 p-[5px] shadow-[0_10px_30px_rgba(70,50,30,0.12)] backdrop-blur-md"
            >
              {(["2d", "3d"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMode(option)}
                  aria-pressed={mode === option}
                  className={`cursor-pointer rounded-full border-0 px-[26px] py-[8px] text-[19px] font-semibold transition-colors duration-300 ${
                    mode === option ? "bg-[#C4561A] text-white shadow-[0_6px_14px_rgba(196,86,26,0.35)]" : "bg-transparent text-[#0B1220] hover:bg-[#0B1220]/5"
                  }`}
                >
                  {option.toUpperCase()}
                </button>
              ))}
            </div>

            {/* 360° floor ring (3D only: the 2D view does not rotate) */}
            {mode === "3d" && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[2%] bottom-[38px] h-[120px]">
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
              <span className="absolute bottom-[2px] left-1/2 -translate-x-1/2 rounded-full bg-white/70 px-3 text-[32px] font-bold tracking-[-0.02em] text-[#C4561A] backdrop-blur-sm">
                360&deg;
              </span>
            </div>
            )}

            <div className="absolute inset-x-0 bottom-[60px] top-[110px]">
              {mode === "3d" && mounted ? (
                <Suspense fallback={<Chair2D config={config} className="h-full w-full animate-pulse opacity-60" />}>
                  <ChairScene config={config} assemblyRun={assemblyRun} animate={animate} onRunStart={handleRunStart} active={inView} />
                </Suspense>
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
            className="relative z-10 w-[clamp(280px,19vw,322px)] shrink-0 self-center rounded-[22px] border border-white bg-white/90 p-[24px] shadow-[0_24px_60px_rgba(70,50,30,0.14)] backdrop-blur-md"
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
                    className="flex items-center gap-[8px] rounded-[12px] border border-[#0B1220]/[0.07] bg-white px-[8px] py-[8px] shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
                  >
                    <PartIcon part={row.part} config={config} className="h-[24px] w-[38px] shrink-0" />
                    <span className="flex-1 text-[14px] font-semibold text-[#0B1220]">{row.label}</span>
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => row.step(-1)}
                        aria-label={`Previous ${row.label.toLowerCase()} option`}
                        className="flex h-[26px] w-[22px] cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-[#1A2233] hover:bg-[#D9631E]/10"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="w-[78px] text-center text-[13px] text-[#1A2233]" aria-live="polite">
                        {row.value}
                      </span>
                      <button
                        type="button"
                        onClick={() => row.step(1)}
                        aria-label={`Next ${row.label.toLowerCase()} option`}
                        className="flex h-[26px] w-[22px] cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-[#1A2233] hover:bg-[#D9631E]/10"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
