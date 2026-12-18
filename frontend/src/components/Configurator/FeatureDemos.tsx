import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { Check, ChevronDown, Image as ImageIcon, Monitor, MousePointer2, Smartphone, Tablet } from "lucide-react";
import Chair2D from "./Chair2D";
import { colorOptions, defaultChairConfig, materialOptions } from "./configurator.data";
import type { ChairConfig, MaterialId } from "./configurator.data";

// Demos for Section 05 (features bento). The three large cards are React-driven
// and stop when `playing` is false; the six small ones are CSS-only (features.css).

type DemoProps = { playing: boolean; reduced: boolean };

/** Visitor interaction pauses the automatic demo for this long (ms). */
const USER_PAUSE = 6000;

/* =====================================================================
   Real-Time Product Preview — animated cursor picks options; visitors can click too
   ===================================================================== */
type PreviewAction = { kind: "color"; id: string } | { kind: "material"; id: MaterialId };

const previewScript: PreviewAction[] = [
  { kind: "color", id: "navy" },
  { kind: "material", id: "fabric" },
  { kind: "color", id: "cream" },
  { kind: "material", id: "boucle" },
  { kind: "color", id: "olive" },
  { kind: "material", id: "leather" },
  { kind: "color", id: "cognac" },
];

const keyOf = (action: PreviewAction) => `${action.kind}:${action.id}`;

export function PreviewDemo({ playing, reduced }: DemoProps) {
  const [config, setConfig] = useState<ChairConfig>(defaultChairConfig);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [click, setClick] = useState<{ x: number; y: number; key: number } | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const targets = useRef<Record<string, HTMLButtonElement | null>>({});
  const pausedUntil = useRef(0);

  const apply = (action: PreviewAction) =>
    setConfig((current) =>
      action.kind === "color"
        ? { ...current, color: colorOptions.find((c) => c.id === action.id)!.hex }
        : { ...current, material: action.id },
    );

  useEffect(() => {
    if (!playing || reduced) return;
    let step = 0;
    let clickTimer: number | undefined;
    const tick = () => {
      if (performance.now() < pausedUntil.current) return;
      const action = previewScript[step % previewScript.length];
      step += 1;
      const target = targets.current[keyOf(action)];
      const frame = frameRef.current;
      if (!target || !frame) return;
      const a = target.getBoundingClientRect();
      const f = frame.getBoundingClientRect();
      const point = { x: a.left - f.left + a.width / 2, y: a.top - f.top + a.height / 2 };
      setCursor(point);
      clickTimer = window.setTimeout(() => {
        apply(action);
        setClick({ ...point, key: Date.now() });
      }, 750);
    };
    const timer = window.setInterval(tick, 2000);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(clickTimer);
    };
  }, [playing, reduced]);

  // event.timeStamp uses the same clock as performance.now().
  const userPick = (action: PreviewAction, event: MouseEvent) => {
    pausedUntil.current = event.timeStamp + USER_PAUSE;
    setCursor(null);
    apply(action);
  };

  return (
    <div ref={frameRef} className="relative flex h-full flex-col gap-[14px] rounded-[16px] bg-[radial-gradient(circle_at_35%_55%,#FFFFFF_0%,#F6F0EA_75%)] p-[14px] sm:flex-row">
      <span className="absolute left-[14px] top-[14px] z-10 flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[5px] text-[12px] font-semibold text-[#0B1220] shadow-[0_4px_12px_rgba(70,50,30,0.10)]">
        <span className="h-[7px] w-[7px] rounded-full bg-[#2BB673] shadow-[0_0_0_3px_rgba(43,182,115,0.2)]" />
        Live preview
      </span>

      <div className="ft-fill-transition flex h-[210px] min-w-0 items-center justify-center pt-[24px] sm:h-auto sm:flex-1 sm:pt-0">
        <Chair2D config={config} className="h-full w-full sm:h-[88%]" />
      </div>

      <div className="flex w-full shrink-0 flex-col justify-center gap-[16px] self-stretch sm:w-[196px] sm:self-center rounded-[14px] bg-white p-[14px] shadow-[0_10px_26px_rgba(70,50,30,0.10)]">
        <div>
          <span className="text-[12px] font-semibold text-[#0B1220]">Color</span>
          <div className="mt-[8px] flex gap-[7px]">
            {colorOptions.map((color) => {
              const action: PreviewAction = { kind: "color", id: color.id };
              const selected = config.color === color.hex;
              return (
                <button
                  key={color.id}
                  ref={(el) => {
                    targets.current[keyOf(action)] = el;
                  }}
                  type="button"
                  onClick={(event) => userPick(action, event)}
                  aria-label={color.label}
                  aria-pressed={selected}
                  className={`relative h-[28px] w-[28px] cursor-pointer before:absolute before:-inset-[7px] before:rounded-full before:content-[''] rounded-full border-2 bg-transparent p-[2px] transition-colors duration-300 ${
                    selected ? "border-[#D9631E]" : "border-transparent hover:border-[#0B1220]/20"
                  }`}
                >
                  <span className="block h-full w-full rounded-full ring-1 ring-black/10" style={{ backgroundColor: color.hex }} />
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <span className="text-[12px] font-semibold text-[#0B1220]">Material</span>
          <div className="mt-[8px] flex flex-col gap-[6px]">
            {materialOptions.map((material) => {
              const action: PreviewAction = { kind: "material", id: material.id };
              const selected = config.material === material.id;
              return (
                <button
                  key={material.id}
                  ref={(el) => {
                    targets.current[keyOf(action)] = el;
                  }}
                  type="button"
                  onClick={(event) => userPick(action, event)}
                  aria-pressed={selected}
                  className={`flex h-[30px] cursor-pointer items-center justify-between rounded-[8px] border px-[10px] text-[12px] font-medium transition-colors duration-300 ${
                    selected ? "border-[#D9631E] bg-[#FCE6D6] text-[#7A2F0B]" : "border-[#0B1220]/10 bg-white text-[#1A2233] hover:border-[#0B1220]/25"
                  }`}
                >
                  {material.label}
                  {selected && <Check className="h-[13px] w-[13px] text-[#D9631E]" strokeWidth={3} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated cursor + click ripple (decorative) */}
      {cursor && (
        <MousePointer2
          aria-hidden="true"
          className="pointer-events-none absolute z-20 h-[22px] w-[22px] fill-[#0B1220] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] transition-[left,top] duration-700 ease-[cubic-bezier(.4,0,.2,1)]"
          style={{ left: cursor.x - 3, top: cursor.y - 2 }}
          strokeWidth={1.5}
        />
      )}
      {click && (
        <span
          key={click.key}
          aria-hidden="true"
          className="ft-click pointer-events-none absolute z-10 h-[34px] w-[34px] rounded-full bg-[#D9631E]"
          style={{ left: click.x, top: click.y }}
        />
      )}
    </div>
  );
}

/* =====================================================================
   Dynamic Pricing — add-ons tick on, total counts up
   ===================================================================== */
const BASE_PRICE = 499;
const addOns = [
  { label: "Leather upholstery", price: 90 },
  { label: "Walnut shell", price: 45 },
  { label: "Adjustable headrest", price: 25 },
];
const money = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;

/** Eases a displayed number toward `target`. */
function useTweened(target: number, duration = 650) {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);
  useEffect(() => {
    const from = fromRef.current;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const next = from + (target - from) * (1 - Math.pow(1 - t, 3));
      fromRef.current = next;
      setValue(next);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

export function PricingDemo({ playing, reduced }: DemoProps) {
  // 0–3 add-ons selected, then a short hold before starting over.
  const [tick, setTick] = useState(0);
  const count = reduced ? addOns.length : Math.min(tick, addOns.length);

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = window.setInterval(() => setTick((current) => (current + 1) % (addOns.length + 2)), 1500);
    return () => window.clearInterval(timer);
  }, [playing, reduced]);

  const total = BASE_PRICE + addOns.slice(0, count).reduce((sum, item) => sum + item.price, 0);
  const shown = useTweened(total);
  const lastAdded = count > 0 && !reduced ? addOns[count - 1] : null;

  return (
    <div className="w-full rounded-[14px] bg-white p-[16px] shadow-[0_10px_26px_rgba(70,50,30,0.10)]">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[#0B1220]">Lounge Chair</span>
        <span className="text-[#3A4253]">Base {money(BASE_PRICE)}</span>
      </div>
      <ul className="m-0 mt-[12px] flex list-none flex-col gap-[8px] p-0">
        {addOns.map((item, index) => {
          const on = index < count;
          return (
            <li key={item.label} className="flex items-center gap-[10px] text-[13px]">
              <span
                className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-300 ${
                  on ? "border-[#D9631E] bg-[#D9631E]" : "border-[#0B1220]/20 bg-white"
                }`}
              >
                {on && <Check className="h-[12px] w-[12px] text-white" strokeWidth={3.2} aria-hidden="true" />}
              </span>
              <span className={`flex-1 transition-colors duration-300 ${on ? "text-[#0B1220]" : "text-[#3A4253]/70"}`}>{item.label}</span>
              <span className={`font-semibold transition-colors duration-300 ${on ? "text-[#0B1220]" : "text-[#3A4253]/50"}`}>
                +{money(item.price)}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="relative mt-[12px] flex items-end justify-between border-t border-dashed border-[#0B1220]/15 pt-[10px]">
        <span className="text-[13px] font-semibold text-[#3A4253]">Total</span>
        <span className="text-[26px] font-bold leading-none tracking-[-0.02em] text-[#D9631E] tabular-nums">{money(shown)}</span>
        {lastAdded && (
          <span key={count} className="ft-pop absolute -top-[14px] right-0 rounded-full bg-[#FCE6D6] px-[8px] py-[2px] text-[11px] font-bold text-[#7A2F0B]">
            +{money(lastAdded.price)}
          </span>
        )}
      </div>
    </div>
  );
}

/* =====================================================================
   Flexible Layouts — the plugin's four layouts, morphing in a browser frame
   ===================================================================== */
type Box = { left: string; width: string };
const layouts: { name: string; image: Box; panel: Box; popup?: boolean }[] = [
  { name: "Default", image: { left: "0%", width: "60%" }, panel: { left: "63%", width: "37%" } },
  { name: "Reverse", image: { left: "40%", width: "60%" }, panel: { left: "0%", width: "37%" } },
  { name: "Equal Split", image: { left: "0%", width: "48.5%" }, panel: { left: "51.5%", width: "48.5%" } },
  { name: "Popup / Slide", image: { left: "0%", width: "100%" }, panel: { left: "57%", width: "43%" }, popup: true },
];
const morph = "transition-[left,width,box-shadow] duration-700 ease-[cubic-bezier(.65,0,.35,1)]";

export function LayoutsDemo({ playing, reduced }: DemoProps) {
  const [index, setIndex] = useState(0);
  const pausedUntil = useRef(0);
  const layout = layouts[index];

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = window.setInterval(() => {
      if (performance.now() < pausedUntil.current) return;
      setIndex((current) => (current + 1) % layouts.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing, reduced]);

  const choose = (next: number, event: MouseEvent) => {
    pausedUntil.current = event.timeStamp + USER_PAUSE;
    setIndex(next);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Browser frame */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_10px_26px_rgba(70,50,30,0.10)]">
        <div className="flex h-[28px] shrink-0 items-center gap-[6px] border-b border-[#0B1220]/[0.06] px-[12px]">
          {["#FF6159", "#FFBD2E", "#28C941"].map((color) => (
            <span key={color} className="h-[8px] w-[8px] rounded-full" style={{ backgroundColor: color }} />
          ))}
          <span className="ml-[10px] h-[12px] w-[42%] rounded-full bg-[#0B1220]/[0.05]" />
        </div>
        <div className="relative m-[12px] flex-1">
          <div className={`absolute inset-y-0 overflow-hidden rounded-[10px] bg-[#F6F0EA] ${morph}`} style={layout.image}>
            <div className="flex h-full items-center justify-center p-[6%]">
              <Chair2D config={defaultChairConfig} shadow={false} className="h-full w-full" />
            </div>
            <div className={`absolute inset-0 bg-[#0B1220] transition-opacity duration-500 ${layout.popup ? "opacity-25" : "opacity-0"}`} />
          </div>
          <div
            className={`absolute inset-y-0 flex flex-col gap-[10px] rounded-[10px] border border-[#0B1220]/[0.07] bg-white p-[12px] ${morph} ${
              layout.popup ? "z-10 shadow-[-14px_0_30px_rgba(11,18,32,0.18)]" : ""
            }`}
            style={layout.panel}
          >
            <span className="h-[9px] w-[60%] rounded-full bg-[#0B1220]/80" />
            <span className="h-[6px] w-[85%] rounded-full bg-[#0B1220]/10" />
            <span className="mt-[4px] h-[6px] w-[40%] rounded-full bg-[#0B1220]/25" />
            <div className="flex gap-[6px]">
              {colorOptions.slice(0, 4).map((color) => (
                <span key={color.id} className="h-[16px] w-[16px] rounded-full" style={{ backgroundColor: color.hex }} />
              ))}
            </div>
            <span className="mt-[4px] h-[6px] w-[40%] rounded-full bg-[#0B1220]/25" />
            <div className="flex gap-[6px]">
              <span className="h-[20px] flex-1 rounded-[6px] border-2 border-[#D9631E]" />
              <span className="h-[20px] flex-1 rounded-[6px] border border-[#0B1220]/15" />
            </div>
            <span className="mt-auto h-[24px] w-full rounded-[7px] bg-[#D9631E]" />
          </div>
        </div>
      </div>

      {/* Layout picker */}
      <div className="mt-[14px] flex shrink-0 items-center justify-center gap-[6px] max-[480px]:flex-wrap" role="group" aria-label="Configurator layout">
        {layouts.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={(event) => choose(i, event)}
            aria-pressed={i === index}
            className={`cursor-pointer rounded-full border px-[14px] py-[7px] text-[13px] font-semibold transition-colors duration-300 ${
              i === index ? "border-[#D9631E] bg-[#D9631E] text-white" : "border-[#0B1220]/10 bg-white text-[#1A2233] hover:border-[#0B1220]/25"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/* =====================================================================
   Small cards (CSS-only animations)
   ===================================================================== */
const vars = (values: Record<string, string>) => values as CSSProperties;

export function CategoriesDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-[8px]" aria-hidden="true">
      {["Chairs", "Sofas", "Tables", "Lamps"].map((name, i) => (
        <span
          key={name}
          className="ft-cycle rounded-full border border-[#0B1220]/10 bg-white px-[14px] py-[7px] text-[13px] font-semibold text-[#1A2233]"
          style={vars({ "--ft-total": "8s", animationDelay: `${i * 2}s` })}
        >
          {name}
        </span>
      ))}
    </div>
  );
}

export function GroupsDemo() {
  const rows = [
    { label: "Lounge Chair", depth: 0, strong: true },
    { label: "Upholstery", depth: 1 },
    { label: "Leather · Fabric", depth: 2 },
    { label: "Shell", depth: 1 },
    { label: "Walnut · Oak", depth: 2 },
  ];
  return (
    <ul className="m-0 flex list-none flex-col gap-[2px] p-0 text-[11px] leading-[1.2]" aria-hidden="true">
      {rows.map((row, i) => (
        <li
          key={row.label}
          className="ft-tree-row flex items-center gap-[6px]"
          style={{ paddingLeft: row.depth * 18, animationDelay: `${i * 0.3}s` }}
        >
          {row.depth > 0 && <span className="h-[1px] w-[10px] bg-[#0B1220]/25" />}
          <span
            className={`rounded-[6px] px-[7px] py-[2px] ${
              row.strong
                ? "bg-[#0B1220] font-semibold text-white"
                : row.depth === 1
                  ? "border border-[#D9631E]/30 bg-[#FCE6D6] font-semibold text-[#7A2F0B]"
                  : "border border-[#0B1220]/10 bg-white text-[#1A2233]"
            }`}
          >
            {row.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function OptionStylesDemo() {
  const item = "ft-ring flex h-[40px] items-center justify-center rounded-[9px] border border-[#0B1220]/10 bg-white";
  const delay = (i: number) => vars({ "--ft-total": "7.5s", animationDelay: `${i * 1.5}s` });
  const styles = [
    { name: "Button", body: <span className="rounded-[6px] bg-[#0B1220] px-[8px] py-[3px] text-[10px] font-semibold text-white">M</span> },
    {
      name: "Radio",
      body: (
        <span className="flex h-[14px] w-[14px] items-center justify-center rounded-full border-2 border-[#D9631E]">
          <span className="h-[6px] w-[6px] rounded-full bg-[#D9631E]" />
        </span>
      ),
    },
    {
      name: "Swatch",
      body: (
        <span className="flex gap-[3px] min-[992px]:max-[1120px]:gap-px">
          {colorOptions.slice(0, 3).map((c) => (
            <span key={c.id} className="h-[10px] w-[10px] rounded-full min-[992px]:max-[1120px]:h-[7px] min-[992px]:max-[1120px]:w-[7px]" style={{ backgroundColor: c.hex }} />
          ))}
        </span>
      ),
    },
    { name: "Image", body: <ImageIcon className="h-[18px] w-[18px] text-[#3A4253]" strokeWidth={1.6} /> },
    {
      name: "Dropdown",
      body: (
        <span className="flex items-center gap-[2px] text-[10px] font-semibold text-[#1A2233]">
          Oak <ChevronDown className="h-[11px] w-[11px]" />
        </span>
      ),
    },
  ];
  return (
    <div className="grid w-full grid-cols-5 gap-[6px] min-[992px]:max-[1120px]:gap-[4px]" aria-hidden="true">
      {styles.map((style, i) => (
        <div key={style.name} className="flex flex-col items-center gap-[6px]">
          <div className={`${item} w-full`} style={delay(i)}>
            {style.body}
          </div>
          {/* too narrow for the names between 992 and 1120px */}
          <span className="text-[10px] font-medium text-[#3A4253] min-[992px]:max-[1120px]:hidden">{style.name}</span>
        </div>
      ))}
    </div>
  );
}

export function EnquiryDemo() {
  const field = "flex h-[26px] items-center rounded-[7px] border border-[#0B1220]/10 bg-white px-[9px] text-[11px] text-[#1A2233]";
  return (
    <div className="flex w-[210px] flex-col gap-[6px]" aria-hidden="true">
      <div className={field}>
        <span className="ft-type whitespace-nowrap" style={vars({ "--ft-steps": "9" })}>
          Sarah Lee
        </span>
      </div>
      <div className={field}>
        <span className="ft-type whitespace-nowrap" style={vars({ "--ft-steps": "15", animationDelay: "0.6s" })}>
          sarah@brand.com
        </span>
      </div>
      <div className="relative h-[26px] overflow-hidden rounded-[7px] bg-[#D9631E] text-[11px] font-semibold text-white">
        <div className="ft-swap absolute inset-x-0 top-0 flex h-[52px] flex-col">
          <span className="flex h-[26px] items-center justify-center">Send enquiry</span>
          <span className="flex h-[26px] items-center justify-center gap-[4px]">
            Sent <Check className="h-[12px] w-[12px]" strokeWidth={3} />
          </span>
        </div>
      </div>
    </div>
  );
}

export function ResponsiveDemo() {
  const devices = [
    { Icon: Monitor, size: 46 },
    { Icon: Tablet, size: 36 },
    { Icon: Smartphone, size: 26 },
  ];
  return (
    <div className="flex items-end gap-[18px]" aria-hidden="true">
      {devices.map(({ Icon, size }, i) => (
        <Icon
          key={size}
          className="ft-device text-[#0B1220]/30"
          style={{ width: size, height: size, animationDelay: `${i * 2}s` }}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export function ShortcodeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-[8px]" aria-hidden="true">
      <code className="flex h-[34px] items-center rounded-[8px] bg-[#0B1220] px-[12px] font-mono text-[12px] min-[992px]:max-[1120px]:px-[8px] min-[992px]:max-[1120px]:text-[10.5px] text-[#F5B88F]">
        <span className="ft-type whitespace-nowrap" style={vars({ "--ft-steps": "24" })}>
          [dpcon_product id=&quot;123&quot;]
        </span>
      </code>
      <span className="relative h-[34px] w-[74px] overflow-hidden rounded-[8px] border border-[#0B1220]/10 bg-white text-[11px] font-semibold text-[#1A2233]">
        <span className="ft-swap absolute inset-x-0 top-0 flex h-[68px] flex-col">
          <span className="flex h-[34px] items-center justify-center">Copy</span>
          <span className="flex h-[34px] items-center justify-center gap-[3px] text-[#D9631E]">
            Copied <Check className="h-[11px] w-[11px]" strokeWidth={3} />
          </span>
        </span>
      </span>
    </div>
  );
}
