import { Suspense, lazy, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ImageIcon, ShoppingCart, Smile, Star } from "lucide-react";
import { useIsClient, usePrefersReducedMotion } from "./motion";
import { useInView } from "./useInView";
import shoeMidnight from "../../assets/images/solutions/shoe-midnight-640.webp";
import shoeBeach from "../../assets/images/solutions/shoe-beach-640.webp";
import shoeStreet from "../../assets/images/solutions/shoe-street-640.webp";
import chairPoster from "../../assets/images/solutions/sheen-chair-mango-640.webp";
import cupRender from "../../assets/images/solutions/teacup-blank-640.webp";
import Chair2D from "./Chair2D";
import { defaultChairConfig } from "./configurator.data";

// Looping card demos for Section 04. Cards 01–03 show real products: HD renders and a live
// 3D model from the Khronos glTF Sample Assets (CC BY 4.0 / CC0, same source as Industries).
// Animations live in solutions.css;
// each element's default style is its finished state (used for reduced motion).

const chairConfig = defaultChairConfig;
const IndustryModel = lazy(() => import("./IndustryModel"));

/* ---------- 01 · 2D Product Configurator: real shoe renders swap colourway ---------- */
const shoes = [
  { src: shoeMidnight, hex: "#1E2A4A" },
  { src: shoeBeach, hex: "#C4A7A5" },
  { src: shoeStreet, hex: "#C8352B" },
];

export function ShoeDemo() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      {shoes.map((shoe, index) => (
        <img
          key={shoe.hex}
          src={shoe.src}
          alt=""
          loading="lazy"
          decoding="async"
          className={`sol-shoe sol-shoe-${index} absolute inset-x-0 top-[2%] mx-auto h-[80%] w-full object-contain`}
        />
      ))}
      <div className="absolute bottom-[12px] left-1/2 flex -translate-x-1/2 items-center gap-[10px] rounded-full border border-[#0B1220]/[0.08] bg-white px-[12px] py-[7px] shadow-[0_4px_12px_rgba(70,50,30,0.08)]">
        {shoes.map((shoe) => (
          <span key={shoe.hex} className="h-[16px] w-[16px] rounded-full" style={{ background: shoe.hex }} />
        ))}
        <span className="sol-swatch-ring pointer-events-none absolute left-[9px] top-1/2 h-[22px] w-[22px] -translate-y-1/2 rounded-full border-2 border-[#D9631E]" />
      </div>
    </div>
  );
}

/* ---------- 02 · 3D Product Configurator: live 3D chair switching velvet ---------- */
const SHEEN_CHAIR =
  "https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@e124e8d8d7330a5372bc2b4d00d39a4a9d7997ea/Models/SheenChair/glTF-Binary/SheenChair.glb";
const chairFabrics = ["Mango Velvet", "Peacock Velvet"];

export function ChairDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { inView, seen } = useInView(ref, "100px");
  const reduced = usePrefersReducedMotion();
  const isClient = useIsClient();
  const [fabric, setFabric] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = window.setInterval(() => setFabric((current) => (current + 1) % chairFabrics.length), 3200);
    return () => window.clearInterval(timer);
  }, [inView, reduced]);

  const poster = (
    <img src={chairPoster} alt="" loading="lazy" decoding="async" className="absolute inset-x-0 top-[4%] mx-auto h-[78%] w-full object-contain" />
  );

  return (
    <div ref={ref} className="relative h-full w-full" aria-hidden="true">
      <div className="absolute inset-x-0 bottom-[44px] top-0">
        {isClient && seen ? (
          <Suspense fallback={poster}>
            <IndustryModel url={SHEEN_CHAIR} variant={chairFabrics[fabric]} active={inView && !reduced} />
          </Suspense>
        ) : (
          poster
        )}
      </div>
      <div className="pointer-events-none absolute bottom-[12px] left-1/2 flex -translate-x-1/2 items-center gap-[8px] rounded-full border border-[#0B1220]/[0.08] bg-white px-[12px] py-[5px] text-[12px] shadow-[0_4px_12px_rgba(70,50,30,0.08)]">
        <span className="text-[#3A4253]">Fabric</span>
        <span className="relative h-[20px] w-[104px] overflow-hidden">
          <span
            className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-500"
            style={{ transform: `translateY(${-20 * fabric}px)` }}
          >
            {chairFabrics.map((name) => (
              <span key={name} className="flex h-[20px] items-center font-semibold text-[#0B1220]">
                {name}
              </span>
            ))}
          </span>
        </span>
      </div>
    </div>
  );
}

/* ---------- 03 · Visual Product Customizer: name + logo on a real cup ---------- */
export function CupDemo() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      {/* Editor toolbar */}
      <div className="absolute left-[18px] top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-[12px] rounded-[12px] border border-[#0B1220]/[0.08] bg-white px-[6px] py-[8px] shadow-[0_4px_12px_rgba(70,50,30,0.06)]">
        <span className="flex h-[26px] w-[28px] items-center justify-center rounded-[8px] bg-[#D9631E] text-[12px] font-bold text-white">Aa</span>
        <ImageIcon className="h-[16px] w-[16px] text-[#3A4253]" strokeWidth={1.7} />
        <Smile className="h-[16px] w-[16px] text-[#3A4253]" strokeWidth={1.7} />
      </div>

      {/* Cup with the design printed on its face */}
      <div className="absolute inset-y-[4%] left-[54%] aspect-[4/3] -translate-x-1/2">
        <img src={cupRender} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
        <div className="absolute left-1/2 top-[30%] flex w-[40%] -translate-x-1/2 flex-col items-center gap-[4px]">
          <span className="sol-logo-drop flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#D9631E]">
            <Star className="h-[12px] w-[12px] fill-white text-white" />
          </span>
          <span className="flex items-center">
            <span className="sol-cup-type block overflow-hidden whitespace-nowrap text-[13px] font-bold leading-[18px] text-[#0B1220]">
              Hello, Sarah
            </span>
            <span className="sol-cup-caret ml-[1px] block h-[15px] w-[2px] rounded-full bg-[#D9631E]" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 04 · Ecommerce Product Configurator: options → price → add to cart ---------- */
export function StoreDemo() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      {/* Cart */}
      <div className="absolute right-[18px] top-[16px] flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(70,50,30,0.12)]">
        <ShoppingCart className="h-[17px] w-[17px] text-[#0B1220]" strokeWidth={1.8} />
        <span className="sol-badge-pop absolute -right-[3px] -top-[3px] h-[16px] w-[16px] overflow-hidden rounded-full bg-[#D9631E] text-[10px] font-bold leading-none text-white">
          <span className="sol-badge-stack absolute inset-x-0 top-0 flex flex-col">
            <span className="flex h-[16px] items-center justify-center">1</span>
            <span className="flex h-[16px] items-center justify-center">2</span>
          </span>
        </span>
      </div>

      {/* Mini product card */}
      <div className="flex w-[268px] gap-[12px] rounded-[14px] bg-white p-[12px] shadow-[0_10px_28px_rgba(70,50,30,0.12)]">
        <div className="flex w-[88px] shrink-0 items-center justify-center self-stretch rounded-[10px] bg-[#F6F0EA]">
          <Chair2D config={chairConfig} shadow={false} className="h-[100px] w-[88px]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[13px] font-bold leading-tight text-[#0B1220]">Lounge Chair</span>
          <span className="mt-[6px] text-[10px] font-medium uppercase tracking-[0.08em] text-[#3A4253]/70">Size</span>
          <div className="relative mt-[4px] flex shrink-0 gap-[6px]">
            {["S", "M", "L"].map((size) => (
              <span
                key={size}
                className="flex h-[22px] w-[28px] shrink-0 items-center justify-center rounded-[6px] border border-[#0B1220]/10 text-[11px] font-semibold text-[#1A2233]"
              >
                {size}
              </span>
            ))}
            <span className="sol-size-ring pointer-events-none absolute left-0 top-0 h-[22px] w-[28px] rounded-[6px] border-2 border-[#D9631E]" />
          </div>
          <span className="relative mt-[8px] block h-[24px] shrink-0 overflow-hidden">
            <span className="sol-price-stack absolute inset-x-0 top-0 flex flex-col">
              {["$1,249", "$1,349", "$1,449"].map((price) => (
                <span key={price} className="flex h-[24px] items-center text-[16px] font-bold text-[#0B1220]">
                  {price}
                </span>
              ))}
            </span>
          </span>
          <span className="sol-cart-btn mt-[8px] flex h-[26px] shrink-0 items-center justify-center rounded-[7px] bg-[#D9631E] text-[11px] font-semibold text-white">
            Add to cart
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 05 · CPQ Configurator: line items → total → quote document ---------- */
const quoteLines = [
  ["Base model", "$1,200"],
  ["Leather upholstery", "+$240"],
  ["Walnut shell", "+$120"],
  ["White-glove delivery", "+$90"],
];

export function QuoteDemo() {
  const delay = (index: number): CSSProperties => ({ animationDelay: `${index * 0.35}s` });
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-[14px]" aria-hidden="true">
      <div className="w-[220px] rounded-[14px] bg-white p-[14px] shadow-[0_10px_28px_rgba(70,50,30,0.12)]">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold text-[#0B1220]">Quote</span>
          <span className="rounded-full bg-[#FCE6D6] px-[8px] py-[2px] text-[10px] font-semibold text-[#7A2F0B]">Lounge Chair</span>
        </div>
        <ul className="m-0 mt-[10px] flex list-none flex-col gap-[7px] p-0">
          {quoteLines.map(([label, price], index) => (
            <li key={label} className="sol-quote-line flex justify-between text-[11px] text-[#3A4253]" style={delay(index)}>
              <span>{label}</span>
              <span className="font-semibold text-[#0B1220]">{price}</span>
            </li>
          ))}
        </ul>
        <div
          className="sol-quote-line mt-[10px] flex justify-between border-t border-dashed border-[#0B1220]/15 pt-[8px] text-[13px] font-bold text-[#0B1220]"
          style={delay(quoteLines.length)}
        >
          <span>Total</span>
          <span className="text-[#D9631E]">$1,650</span>
        </div>
        <span className="sol-quote-btn mt-[10px] flex h-[26px] items-center justify-center rounded-[7px] bg-[#0B1220] text-[11px] font-semibold text-white">
          Generate Quote
        </span>
      </div>

      {/* Quote PDF sliding out */}
      <div className="sol-quote-doc flex h-[104px] w-[78px] flex-col gap-[5px] rounded-[8px] bg-white p-[9px] shadow-[0_10px_24px_rgba(70,50,30,0.16)]">
        <span className="self-start rounded-[3px] bg-[#D9631E] px-[5px] py-[1px] text-[8px] font-bold text-white">PDF</span>
        <span className="h-[4px] w-full rounded bg-[#0B1220]/12" />
        <span className="h-[4px] w-[80%] rounded bg-[#0B1220]/12" />
        <span className="h-[4px] w-[90%] rounded bg-[#0B1220]/12" />
        <span className="h-[4px] w-[60%] rounded bg-[#0B1220]/12" />
        <span className="mt-auto h-[6px] w-[50%] self-end rounded bg-[#D9631E]/70" />
      </div>
    </div>
  );
}
