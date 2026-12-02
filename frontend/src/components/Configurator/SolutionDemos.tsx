import type { CSSProperties } from "react";
import { ShoppingCart } from "lucide-react";
import Chair2D from "./Chair2D";
import { defaultChairConfig } from "./configurator.data";

// Looping card demos for Section 04. Animations live in solutions.css;
// each element's default style is its finished state (used for reduced motion).

const chairConfig = defaultChairConfig;

/* ---------- 01 · 2D Product Configurator: T-shirt recolour + print layer ---------- */
export function ShirtDemo() {
  const shirt =
    "M128 34 L108 41 L84 60 L97 84 L114 76 L114 170 Q114 175 119 175 L201 175 Q206 175 206 170 L206 76 L223 84 L236 60 L212 41 L192 34 Q188 50 160 50 Q132 50 128 34 Z";
  const swatches = ["#D9631E", "#2C4466", "#3F6B35", "#1C1C1E"];
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sol-shirt-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="184" rx="62" ry="6" fill="#000" opacity="0.07" />
      <path d={shirt} className="sol-shirt" fill="#D9631E" />
      <path d={shirt} fill="url(#sol-shirt-shade)" />
      <path d="M128 34 Q132 50 160 50 Q188 50 192 34" fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth="3" />
      {/* Print layer */}
      <g className="sol-print sol-fb">
        <circle cx="160" cy="106" r="22" fill="#fff" opacity="0.94" />
        <path d="M146 116 L155 100 L161 110 L166 103 L175 116 Z" fill="#0B1220" opacity="0.8" />
        <circle cx="167" cy="96" r="3" fill="#D9631E" />
      </g>
      {/* Swatches with moving selection ring */}
      {swatches.map((color, index) => (
        <circle key={color} cx={121 + index * 26} cy="203" r="8" fill={color} />
      ))}
      <circle cx="121" cy="203" r="11.5" fill="none" stroke="#D9631E" strokeWidth="2" className="sol-swatch-ring" />
    </svg>
  );
}

/* ---------- 02 · 3D Product Configurator: rotating box, changing finish ---------- */
const cubeFaces: { transform: string; shade: string; logo?: boolean; tape?: boolean }[] = [
  { transform: "translateZ(52px)", shade: "rgba(255,255,255,0.10)", logo: true },
  { transform: "rotateY(180deg) translateZ(52px)", shade: "rgba(0,0,0,0.10)", logo: true },
  { transform: "rotateY(90deg) translateZ(52px)", shade: "rgba(0,0,0,0.18)" },
  { transform: "rotateY(-90deg) translateZ(52px)", shade: "rgba(0,0,0,0.05)" },
  { transform: "rotateX(90deg) translateZ(52px)", shade: "rgba(255,255,255,0.22)", tape: true },
  { transform: "rotateX(-90deg) translateZ(52px)", shade: "rgba(0,0,0,0.3)" },
];
const finishes = ["Kraft", "Matte Black", "Gloss White", "Signature Orange"];

export function BoxDemo() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="absolute bottom-[46px] h-[14px] w-[130px] rounded-[50%] bg-black/10 blur-[6px]" />
      <div className="-mt-[22px] [perspective:700px]">
        <div className="sol-cube relative h-[104px] w-[104px]">
          {cubeFaces.map((face) => (
            <div
              key={face.transform}
              className="sol-face absolute inset-0 flex items-center justify-center overflow-hidden rounded-[3px] border border-black/10 bg-[#c9a27a]"
              style={{ transform: face.transform }}
            >
              <div className="absolute inset-0" style={{ background: face.shade }} />
              {face.logo && (
                <span className="relative text-[13px] font-bold tracking-[0.2em] text-white mix-blend-difference">BRAND</span>
              )}
              {face.tape && <div className="absolute inset-y-0 left-1/2 w-[18px] -translate-x-1/2 bg-black/10" />}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[14px] left-1/2 flex -translate-x-1/2 items-center gap-[8px] rounded-full border border-[#0B1220]/[0.08] bg-white px-[12px] py-[5px] text-[12px] shadow-[0_4px_12px_rgba(70,50,30,0.08)]">
        <span className="text-[#3A4253]">Finish</span>
        <span className="relative h-[20px] w-[112px] overflow-hidden">
          <span className="sol-finish-label absolute inset-x-0 top-0 flex flex-col">
            {finishes.map((finish) => (
              <span key={finish} className="flex h-[20px] items-center font-semibold text-[#0B1220]">
                {finish}
              </span>
            ))}
          </span>
        </span>
      </div>
    </div>
  );
}

/* ---------- 03 · Visual Product Customizer: typed name + logo on a mug ---------- */
export function MugDemo() {
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sol-mug-shade" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.08" />
          <stop offset="0.18" stopColor="#000" stopOpacity="0" />
          <stop offset="0.82" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Editor toolbar */}
      <rect x="34" y="62" width="40" height="104" rx="12" fill="#fff" stroke="#0B1220" strokeOpacity="0.08" />
      <rect x="40" y="70" width="28" height="26" rx="8" fill="#D9631E" />
      <text x="54" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="inherit">
        Aa
      </text>
      <rect x="45" y="106" width="18" height="14" rx="3" fill="none" stroke="#3A4253" strokeWidth="1.6" />
      <path d="M47 118 L52 112 L55 115 L58 111 L61 118" fill="none" stroke="#3A4253" strokeWidth="1.4" />
      <circle cx="54" cy="145" r="8" fill="none" stroke="#3A4253" strokeWidth="1.6" />
      <path d="M50.5 147 Q54 150 57.5 147" fill="none" stroke="#3A4253" strokeWidth="1.4" />

      {/* Mug */}
      <ellipse cx="166" cy="186" rx="64" ry="6" fill="#000" opacity="0.07" />
      <path d="M222 82 h10 a24 24 0 0 1 0 48 h-10" fill="none" stroke="#E7DED4" strokeWidth="11" />
      <rect x="104" y="56" width="122" height="126" rx="14" fill="#fff" stroke="#0B1220" strokeOpacity="0.08" />
      <rect x="104" y="56" width="122" height="126" rx="14" fill="url(#sol-mug-shade)" />
      <ellipse cx="165" cy="58" rx="60" ry="4" fill="#0B1220" opacity="0.06" />

      {/* Logo dropping in */}
      <g className="sol-logo-drop sol-fb">
        <circle cx="165" cy="96" r="15" fill="#D9631E" />
        <path d="M165 87 l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" fill="#fff" />
      </g>

      {/* Typed name: a clip window widens to reveal the text, caret follows */}
      <clipPath id="sol-type-clip">
        <rect x="115" y="122" width="102" height="26" className="sol-type-reveal" />
      </clipPath>
      <text x="117" y="140" fontSize="15" fontWeight="700" fill="#0B1220" fontFamily="inherit" clipPath="url(#sol-type-clip)">
        Hello, Sarah
      </text>
      <rect x="115" y="125" width="2" height="18" rx="1" fill="#D9631E" className="sol-type-caret" />
    </svg>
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

/* ---------- 06 · AR Product Configurator: scan → placement ring → chair lands ---------- */
export function ArDemo() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="relative h-[206px] w-[124px] overflow-hidden rounded-[22px] border-[5px] border-[#0B1220] bg-[#EFE6DC] shadow-[0_14px_30px_rgba(11,18,32,0.22)]">
        {/* Room */}
        <div className="absolute inset-x-0 top-0 h-[55%] bg-[linear-gradient(180deg,#F4ECE3,#EADFD3)]" />
        <div className="absolute left-[14px] top-[18px] h-[48px] w-[38px] rounded-[3px] border-2 border-white/80 bg-[#DDEBF3]" />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(180deg,#D8C4AE,#C9B096)]" />
        {/* Notch */}
        <div className="absolute left-1/2 top-[5px] h-[6px] w-[38px] -translate-x-1/2 rounded-full bg-[#0B1220]" />

        <svg viewBox="0 0 114 196" className="absolute inset-0 h-full w-full">
          {/* Plane-detection dots */}
          <g className="sol-ar-dots" fill="#fff" opacity="0.9">
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <circle key={`${row}-${col}`} cx={17 + col * 20 + row * 2} cy={124 + row * 12} r="1.4" />
              )),
            )}
          </g>
          {/* Placement ring */}
          <g className="sol-ar-ring sol-fb">
            <ellipse cx="57" cy="150" rx="34" ry="9" fill="#D9631E" fillOpacity="0.18" stroke="#fff" strokeWidth="2" />
          </g>
        </svg>

        {/* Chair placed on the ring */}
        <div className="absolute bottom-[34px] left-1/2 h-[92px] w-[88px] -translate-x-1/2">
          <div className="sol-ar-chair h-full w-full">
            <Chair2D config={chairConfig} shadow={false} className="h-full w-full" />
          </div>
        </div>

        <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2">
          <span className="sol-ar-chip block whitespace-nowrap rounded-full bg-white/90 px-[8px] py-[3px] text-[8px] font-semibold text-[#0B1220]">
            View in your space
          </span>
        </div>
      </div>
    </div>
  );
}
