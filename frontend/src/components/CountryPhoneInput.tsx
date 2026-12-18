import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEventHandler } from "react";
import { countries } from "../data/phoneCountries";

// Flag emoji from a two-letter country code (regional indicator letters).
// Systems without flag emoji (e.g. Windows) show the two letters instead.
const flagOf = (code: string) =>
  /^[A-Z]{2}$/.test(code) ? String.fromCodePoint(...[...code].map((letter) => 0x1f1a5 + letter.charCodeAt(0))) : "";

export default function CountryPhoneInput({ countryCode, onCountryChange, phoneValue, onPhoneChange, invalid = false, showLabel = true, label = "Phone number", name = "phone", placeholder = "Phone No.", required = true, defaultValue }: {
  countryCode: string;
  onCountryChange: (code: string) => void;
  phoneValue?: string;
  onPhoneChange?: ChangeEventHandler<HTMLInputElement>;
  invalid?: boolean;
  showLabel?: boolean;
  label?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const country = countries.find((item) => item.code === countryCode) ?? countries.find((item) => item.code === "IN")!;
  const search = query.trim().toLowerCase();
  const matches = countries.filter((item) =>
    item.name.toLowerCase().includes(search) || item.code.toLowerCase().includes(search) || item.dialCode.includes(search)
  );

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const select = (code: string) => {
    onCountryChange(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={rootRef} className="relative flex flex-col gap-1.5" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }}>
      <label htmlFor={`${id}-phone`} className={showLabel ? undefined : "sr-only"}>{label}</label>
      <div className={`flex rounded-lg border bg-white focus-within:ring-1 ${invalid ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-500" : "border-[#BFD9EB] focus-within:border-[#217EB9] focus-within:ring-[#217EB9]"}`}>
        <button ref={triggerRef} type="button" aria-expanded={open} aria-controls={`${id}-countries`}
          aria-label={`Country calling code: ${country.name} ${country.dialCode}`}
          onClick={() => { setQuery(""); setOpen(!open); }}
          className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-l-lg border-r border-[#BFD9EB] px-3 py-3 text-sm text-[#217EB9] focus-visible:outline-2 focus-visible:outline-[#217EB9]">
          <span aria-hidden="true" className="text-base leading-none">{flagOf(country.code)}</span><span>{country.dialCode}</span><span aria-hidden="true">▾</span>
        </button>
        <input id={`${id}-phone`} name={name} type="tel" inputMode="numeric" autoComplete="tel-national" required={required}
          value={phoneValue} defaultValue={defaultValue} onChange={(event) => {
            event.currentTarget.value = event.currentTarget.value.replace(/[^0-9]/g, "");
            onPhoneChange?.(event);
          }} aria-invalid={invalid}
          pattern="[0-9]+" maxLength={24} title="Enter digits only, without the country code."
          placeholder={placeholder} className="min-w-0 w-full rounded-r-lg bg-white px-3 py-3 text-[#111] outline-none" />
      </div>
      {open && (
        <div id={`${id}-countries`} role="group" aria-label="Choose a country calling code"
          className="absolute inset-x-0 top-full z-30 mt-1 rounded-lg border border-[#BFD9EB] bg-white p-2 shadow-xl"
          onKeyDown={(event) => {
            if (event.target === searchRef.current && event.key === "Enter") {
              event.preventDefault();
              if (matches[0]) select(matches[0].code);
            }
            if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
            event.preventDefault();
            const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
            const index = options.findIndex((option) => option === document.activeElement);
            const next = index === -1 ? (event.key === "ArrowDown" ? 0 : options.length - 1)
              : (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
            options[next]?.focus();
          }}>
          <input ref={searchRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            aria-label="Search country name or calling code" placeholder="Search country or code…"
            className="mb-2 w-full rounded border border-[#BFD9EB] px-3 py-2 text-sm outline-none focus:border-[#217EB9]" />
          <ul className="max-h-44 overflow-y-auto">
            {matches.map((item) => <li key={item.code}>
              <button type="button" aria-pressed={item.code === countryCode} onClick={() => select(item.code)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded px-3 py-2 text-left text-sm hover:bg-[#E6F5FF] focus:bg-[#E6F5FF] ${item.code === countryCode ? "bg-[#E6F5FF] text-[#217EB9]" : "text-[#111]"}`}>
                <span className="flex min-w-0 items-center gap-2.5"><span aria-hidden="true" className="text-base leading-none">{flagOf(item.code)}</span><span className="truncate">{item.name}</span></span><span className="shrink-0 text-[#5b6280]">{item.dialCode}</span>
              </button>
            </li>)}
            {!matches.length && <li role="status" className="px-3 py-3 text-sm text-gray-600">No matching countries.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
