import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowRight, Box, MousePointer2 } from "lucide-react";
import { useIsClient, usePrefersReducedMotion } from "./motion";
import { useInView } from "./useInView";

// Section — Industries we serve (desktop).
// Expanding panels: one industry is open at a time, the others are slim strips.
// Every industry has 2D colour variants (HD renders) with a live price; Furniture and Sports
// can also switch to the live 3D model.
// HD renders (assets/images/industries) and 3D models: Khronos glTF Sample Assets (CC BY 4.0 / CC0).
// Automotive renders (car-*.webp) instead use the three.js example sports car (ferrari.glb, CC BY 4.0,
// "Ferrari 458 Italia" by vicent091036 on Sketchfab) with every brand badge removed; 2D only.
// TODO: CC BY 4.0 needs attribution somewhere on the site (e.g. footer credits), or replace with own photos.

const IndustryModel = lazy(() => import("./IndustryModel"));

const MODEL_BASE = "https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@e124e8d8d7330a5372bc2b4d00d39a4a9d7997ea/Models";
// HD product renders (1600×1200), made from the same models. Keys: "<image>" or "<image>-<variant>".
const renders = import.meta.glob<string>("../../assets/images/industries/*.webp", { eager: true, import: "default" });
const render = (key: string) => renders[`../../assets/images/industries/${key}.webp`];
const slug = (value: string) => value.toLowerCase().replace(/\s+/g, "-");
const photo = (industry: Industry, variant = industry.defaultVariant) => render(`${industry.image}-${slug(variant)}`);
const glb = (name: string) => `${MODEL_BASE}/${name}/glTF-Binary/${name}.glb`;
const money = (value: number) => `$${value.toLocaleString("en-US")}`;

/** One 2D variant: `variant` names its render (and the glTF variant when the model has 3D). */
type Swatch = { variant: string; label: string; hex: string; price: number };
type Industry = {
  key: string;
  name: string;
  text: string;
  model: string;
  /** Base name of its HD renders in assets/images/industries: "<image>-<variant>.webp". */
  image: string;
  /** What the swatches change, e.g. "Lens tint". */
  variantLabel: string;
  /** Example starting price for the demo. */
  basePrice: number;
  swatches: Swatch[];
  defaultVariant: string;
  /** The model has real glTF colour variants, so a live 3D view is offered too. */
  has3D?: boolean;
};

const industries: Industry[] = [
  {
    key: "furniture",
    name: "Furniture & Home Décor",
    text: "Shoppers choose fabric, colour and finish, then see the exact sofa in 3D before it’s made.",
    model: "GlamVelvetSofa",
    image: "sofa",
    variantLabel: "Velvet colour",
    basePrice: 1299,
    has3D: true,
    defaultVariant: "Navy",
    swatches: [
      { variant: "Champagne", label: "Champagne", hex: "#D8C3A0", price: 0 },
      { variant: "Navy", label: "Navy", hex: "#22305A", price: 25 },
      { variant: "Gray", label: "Gray", hex: "#8E9096", price: 15 },
      { variant: "Black", label: "Black", hex: "#1D1D20", price: 40 },
      { variant: "Pale Pink", label: "Pale Pink", hex: "#E9B9B4", price: 60 },
    ],
  },
  {
    key: "fashion",
    name: "Fashion & Luxury",
    text: "Colourways, premium materials and monograms, shown exactly as the customer will receive them.",
    model: "SunglassesKhronos",
    image: "sunglasses",
    variantLabel: "Lens tint",
    basePrice: 149,
    defaultVariant: "Blue Mirror",
    swatches: [
      { variant: "Blue Mirror", label: "Blue Mirror", hex: "#1E5FAF", price: 0 },
      { variant: "Amber", label: "Amber", hex: "#C7761F", price: 15 },
      { variant: "Emerald", label: "Emerald", hex: "#1F7A4C", price: 10 },
      { variant: "Rose", label: "Rose", hex: "#D9789A", price: 20 },
    ],
  },
  {
    key: "gadgets",
    name: "Gadgets & Gifts",
    text: "Engraved names, uploaded photos and gift-ready extras for one-of-a-kind presents.",
    model: "AntiqueCamera",
    image: "camera",
    variantLabel: "Tripod finish",
    basePrice: 249,
    defaultVariant: "Classic Walnut",
    swatches: [
      { variant: "Classic Walnut", label: "Classic Walnut", hex: "#6B4226", price: 0 },
      { variant: "Ebony", label: "Ebony", hex: "#232323", price: 35 },
    ],
  },
  {
    key: "sports",
    name: "Sports & Fitness",
    text: "Team colours, names and numbers on shoes, kits and gear, previewed live in 3D.",
    model: "MaterialsVariantsShoe",
    image: "shoe",
    variantLabel: "Colourway",
    basePrice: 129,
    has3D: true,
    defaultVariant: "beach",
    swatches: [
      { variant: "midnight", label: "Midnight", hex: "#1E2A4A", price: 0 },
      { variant: "beach", label: "Beach", hex: "#c4a7a5", price: 5 },
      { variant: "street", label: "Street", hex: "#C8352B", price: 10 },
    ],
  },
  {
    key: "automotive",
    name: "Automotive",
    text: "Paint, wheels and interior packs, so buyers configure their car with confidence.",
    model: "CarConcept",
    image: "car",
    variantLabel: "Paint",
    basePrice: 64900,
    defaultVariant: "Carmine Red",
    swatches: [
      { variant: "Carmine Red", label: "Carmine Red", hex: "#B3161E", price: 0 },
      { variant: "Midnight Black", label: "Midnight Black", hex: "#141518", price: 800 },
      { variant: "Pearl White", label: "Pearl White", hex: "#E9E9EC", price: 1200 },
      { variant: "Racing Blue", label: "Racing Blue", hex: "#1D4ED8", price: 1500 },
      { variant: "Sunset Orange", label: "Sunset Orange", hex: "#E8752F", price: 2200 },
    ],
  },
];

const ROTATE_MS = 6500;
const ACCENT_GRADIENT = "linear-gradient(180deg, #E8752F, #D9631E)";

export default function IndustriesSection() {
  const reduced = usePrefersReducedMotion();
  const isClient = useIsClient();
  const sectionRef = useRef<HTMLElement>(null);
  const { inView, seen } = useInView(sectionRef);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [variants, setVariants] = useState<Record<string, string>>(() =>
    Object.fromEntries(industries.map((i) => [i.key, i.defaultVariant])),
  );
  const [view, setView] = useState<"3d" | "2d">("2d");

  // Slowly cycle through the industries until the visitor interacts.
  useEffect(() => {
    if (reduced || paused || touched || !inView) return;
    // Below lg the panels stack vertically; auto-cycling would make the page jump.
    if (!window.matchMedia("(min-width: 1201px)").matches) return;
    const timer = window.setInterval(() => setActive((a) => (a + 1) % industries.length), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [reduced, paused, touched, inView]);

  const open = (index: number) => {
    setTouched(true);
    setActive(index);
  };

  return (
    <section
      id="industries"
      ref={sectionRef}
      aria-labelledby="industries-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#FBF6F1_60%,#F6EEE6_100%)] font-['Golos_Text'] text-[#0B1220]"
    >
      <span aria-hidden="true" className="pointer-events-none absolute -left-[280px] top-[260px] h-[660px] w-[760px] bg-[radial-gradient(closest-side,rgba(232,117,47,0.13),rgba(232,117,47,0.049)_55%,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[280px] top-[80px] h-[660px] w-[760px] bg-[radial-gradient(closest-side,rgba(217,99,30,0.1),rgba(217,99,30,0.038)_55%,transparent)]" />

      <div className="relative mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] py-[56px] sm:py-[72px] lg:py-[88px]">
        {/* Heading */}
        <div className="mx-auto flex max-w-[1460px] flex-col items-start justify-between gap-[18px] lg:flex-row lg:items-end lg:gap-[40px]">
          <div>
            <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
              <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
              Industries we serve
              <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
            </p>
            <h2 id="industries-title" className="m-0 mt-[12px] text-[clamp(30px,7.4vw,44px)] lg:text-[clamp(38px,2.8vw,50px)] font-bold leading-[1.1] tracking-[-0.03em]">
              Built for Every Product
              <br />
              <span className="text-[#D9631E]">That Can Be Personalised</span>
            </h2>
          </div>
          <div className="max-w-[470px] pb-[6px]">
            <p className="m-0 text-[16px] leading-[1.6] text-[#3A4253] sm:text-[17px]">
              Choose an industry to explore it. Pick a colour to update the product and its price live.
            </p>
            <div className="mt-[14px] flex items-center gap-[10px] text-[13px] text-[#3A4253]">
              <span aria-hidden="true" className="h-[4px] w-[120px] overflow-hidden rounded-full bg-[#EADFD4]">
                <span
                  className="block h-full rounded-full transition-[width] duration-700"
                  style={{ width: `${((active + 1) / industries.length) * 100}%`, background: ACCENT_GRADIENT }}
                />
              </span>
              <span aria-live="polite">
                {industries[active].name} · {active + 1} of {industries.length}
              </span>
            </div>
          </div>
        </div>

        {/* Panels */}
        <div
          className="mx-auto mt-[32px] flex max-w-[1460px] flex-col gap-[10px] sm:mt-[44px] lg:h-[560px] lg:flex-row lg:gap-[12px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {industries.map((industry, index) => {
            const isOpen = index === active;
            return (
              <div
                key={industry.key}
                className={`relative flex-[0_0_auto] ${isOpen ? "cursor-default" : "cursor-pointer"} overflow-hidden rounded-[20px] border transition-[flex-grow,flex-basis,box-shadow,border-color] lg:rounded-[26px] lg:[flex:var(--f)] ${isOpen ? "" : "h-[68px] lg:h-auto"} duration-700 ease-[cubic-bezier(.2,.7,.2,1)] ${
                  isOpen
                    ? "border-[#D9631E]/30 bg-white shadow-[0_24px_50px_-34px_rgba(217,99,30,0.3)]"
                    : "border-[#0B1220]/[0.06] bg-[#F3ECE5]"
                }`}
                style={{ "--f": isOpen ? "1 1 0%" : "0 0 112px" } as CSSProperties}
                onMouseEnter={() => open(index)}
              >
                {isOpen ? (
                  <OpenPanel
                    industry={industry}
                    index={index}
                    variant={variants[industry.key]}
                    onVariant={(variant) => {
                      setTouched(true);
                      setVariants((current) => ({ ...current, [industry.key]: variant }));
                    }}
                    view={view}
                    onView={(next) => {
                      setTouched(true);
                      setView(next);
                    }}
                    show3D={isClient && seen}
                    active={inView}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => open(index)}
                    onFocus={() => open(index)}
                    aria-label={`Show ${industry.name}`}
                    className="group absolute inset-0 cursor-pointer border-0 bg-transparent p-0"
                  >
                    {/* Inactive strips sit under a black overlay; hover lightens it. */}
                    <img
                      src={photo(industry)}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-black/60 transition-colors duration-500 group-hover:bg-black/35 group-focus-visible:bg-black/35" />
                    <span className="absolute left-[16px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[12.5px] font-bold text-[#D9631E] lg:left-1/2 lg:top-[16px] lg:-translate-x-1/2 lg:translate-y-0">
                      0{index + 1}
                    </span>
                    <span className="absolute left-[62px] top-1/2 -translate-y-1/2 whitespace-nowrap text-[17px] font-bold text-white lg:bottom-[24px] lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:[writing-mode:vertical-rl]">
                      {industry.name}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type OpenPanelProps = {
  industry: Industry;
  index: number;
  variant?: string;
  onVariant: (variant: string) => void;
  view: "3d" | "2d";
  onView: (view: "3d" | "2d") => void;
  show3D: boolean;
  active: boolean;
};

function OpenPanel({ industry, index, variant, onVariant, view, onView, show3D, active }: OpenPanelProps) {
  const has3D = !!industry.has3D;
  const use3D = has3D && view === "3d" && show3D;
  const current = industry.swatches.find((s) => s.variant === variant) ?? industry.swatches[0];
  const total = industry.basePrice + current.price;
  // Every colour render is stacked in the same spot and loaded together; picking a colour only
  // cross-fades opacity, so the product never moves or reloads.
  const poster = (
    <>
      {industry.swatches.map((swatch) => {
        const on = swatch.variant === current.variant;
        return (
          <img
            key={swatch.variant}
            loading="lazy"
            decoding="async"
            src={photo(industry, swatch.variant)}
            alt={on ? `${industry.name}, ${swatch.label}` : ""}
            aria-hidden={!on}
            className={`absolute inset-[4%] h-[92%] w-[92%] object-contain drop-shadow-[0_14px_18px_rgba(70,50,30,0.12)] transition-opacity duration-300 ease-out ${on ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}
    </>
  );

  return (
    <div className="grid h-full animate-[pc-fade_.6s_cubic-bezier(.2,.7,.2,1)_both] grid-cols-1 sm:grid-cols-[1.25fr_1fr]">
      <style>{"@keyframes pc-fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}"}</style>

      {/* Product stage */}
      <div className="relative min-h-[280px] overflow-hidden bg-[radial-gradient(75%_75%_at_50%_55%,#FFFFFF,#F6F0EA_65%,#EDE2D6)] xs:min-h-[340px] lg:min-h-0">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[75%] w-[60%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.55)_0_14px,rgba(120,90,60,0.04)_14px_30px)]"
        />
        {has3D && (
          <div className="absolute left-[20px] top-[20px] z-10 flex rounded-full bg-white p-[4px] shadow-[0_4px_12px_rgba(70,50,30,0.1)]" role="group" aria-label="Preview mode">
            {(["2d", "3d"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={view === mode}
                onClick={() => onView(mode)}
                className={`cursor-pointer rounded-full border-0 px-[18px] py-[7px] text-[13.5px] font-bold uppercase transition-colors duration-300 ${view === mode ? "text-white" : "bg-transparent text-[#0B1220]"}`}
                style={view === mode ? { background: ACCENT_GRADIENT } : undefined}
              >
                {mode}
              </button>
            ))}
          </div>
        )}

        <div className="absolute inset-0">
          {use3D ? (
            <Suspense fallback={poster}>
              <IndustryModel url={glb(industry.model)} variant={variant ?? ""} active={active} />
            </Suspense>
          ) : (
            poster
          )}
        </div>

        <span className="absolute bottom-[20px] left-[20px] z-10 flex items-center gap-[7px] rounded-full bg-white/90 px-[13px] py-[8px] text-[12.5px] font-semibold shadow-[0_4px_10px_rgba(70,50,30,0.08)]">
          {use3D ? (
            <>
              <MousePointer2 className="h-[14px] w-[14px] text-[#D9631E]" aria-hidden="true" /> Live 3D · Drag to rotate
            </>
          ) : (
            <>
              <Box className="h-[14px] w-[14px] text-[#D9631E]" aria-hidden="true" /> Product preview
            </>
          )}
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-col px-[18px] pb-[20px] pt-[22px] sm:px-[26px] sm:pb-[24px] sm:pt-[28px]">
        <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D9631E]">0{index + 1} · Industry</span>
        <h3 className="m-0 mt-[8px] text-[24px] font-bold sm:text-[30px] leading-[1.1] tracking-[-0.02em]">{industry.name}</h3>
        <p className="m-0 mt-[10px] text-[15.5px] leading-[1.6] text-[#3A4253]">{industry.text}</p>

        <p className="m-0 mt-[20px] flex items-center justify-between text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#3A4253]/70">
          <span>
            {industry.variantLabel} · <span className="text-[#0B1220]">{current.label}</span>
          </span>
          <span className="normal-case tracking-normal text-[#D9631E]">{current.price ? `+${money(current.price)}` : "Included"}</span>
        </p>
        <div className="mt-[10px] flex gap-[10px]" role="radiogroup" aria-label={`${industry.name} ${industry.variantLabel.toLowerCase()}`}>
          {industry.swatches.map((swatch) => {
            const on = swatch.variant === current.variant;
            return (
              <button
                key={swatch.variant}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={`${swatch.label}${swatch.price ? `, plus ${money(swatch.price)}` : ""}`}
                title={`${swatch.label}${swatch.price ? ` (+${money(swatch.price)})` : ""}`}
                onClick={() => onVariant(swatch.variant)}
                className="h-[34px] w-[34px] cursor-pointer rounded-full border-0 shadow-[inset_0_-4px_7px_-4px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-110"
                style={{ background: swatch.hex, outline: on ? "2.5px solid #D9631E" : "none", outlineOffset: 3 }}
              />
            );
          })}
        </div>


        <div className="mt-[20px] grid grid-cols-2 gap-[10px] sm:mt-auto sm:pt-[20px]">
          {/* Info tiles, not controls: no link, no hover. */}
          <div className="rounded-[14px] bg-[#FBF6F1] px-[14px] py-[12px]">
            <b className="block text-[20px]">{has3D ? "2D & 3D" : "2D"}</b>
            <span className="text-[12.5px] text-[#3A4253]/80">Preview modes</span>
          </div>
          <div className="rounded-[14px] bg-[#0B1220] px-[14px] py-[12px] text-white" aria-live="polite">
            <b key={total} className="block animate-[pc-fade_.4s_ease_both] text-[20px]">
              {money(total)}
            </b>
            <span className="text-[12.5px] text-white/70">Live price</span>
          </div>
        </div>
       <a
              href="#pricing"
          className="group mt-[14px] inline-flex items-center justify-center gap-[8px] rounded-[14px] py-[14px] text-[15.5px] font-bold text-white no-underline shadow-[0_8px_18px_rgba(217,99,30,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
          style={{ background: ACCENT_GRADIENT }}
        >
          Build One for {industry.name.split(" ")[0]}
          <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
