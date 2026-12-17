import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePricingCurrency } from "../../context/PricingCurrencyContext";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";

// Pop-up contact form for the Custom plan ("Talk to our team" in the Pricing section).
// Sends to /api/custom-quote.php as a "custom-plan" enquiry (same PHP mailer as the Contact
// page). The backend emails it to CUSTOM_PLAN_MAIL_TO, a temporary test inbox for now.
// Phones: slides up as a bottom sheet. sm and up: a centred dialog.

const websiteCounts = ["11 – 25", "26 – 50", "51 – 100", "100+", "Not sure yet"];
const needs = ["Custom integrations", "Custom 3D models", "Setup & onboarding", "Priority support", "Something else"];
const usdBudgets = ["Under $1,000", "$1,000 – $5,000", "$5,000 – $10,000", "$10,000+", "Not sure yet"];
function inrBudgets(rate: number) {
  const format = (amount: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(amount * rate));
  const [low, middle, high] = [1000, 5000, 10000].map(format);
  return ["Under " + low, low + " – " + middle, middle + " – " + high, high + "+", "Not sure yet"];
}

const FIELD =
  "w-full rounded-[12px] border border-[#0B1220]/[0.12] bg-[#FBF8F5] px-[14px] py-[11px] font-['Golos_Text'] text-[16px] text-[#0B1220] sm:text-[15px] outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#98A2B3] hover:border-[#0B1220]/25 focus:border-[#D9631E] focus:bg-white focus:shadow-[0_0_0_4px_rgba(217,99,30,0.14)]";

function Field({ label, required, htmlFor, children }: { label: string; required?: boolean; htmlFor: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-[6px]">
      <label htmlFor={htmlFor} className="text-[13.5px] font-semibold text-[#0B1220]">
        {label}
        {required ? (
          <span className="text-[#D9631E]" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-[#667085]"> (optional)</span>
        )}
      </label>
      {children}
    </div>
  );
}

export default function CustomQuoteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const id = useId();
  const { currency, loading } = usePricingCurrency();
  const panelRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [rateError, setRateError] = useState(false);
  useEffect(() => {
    if (!open || currency !== "INR") return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => { setExchangeRate(92.32); setRateError(true); controller.abort(); }, 5000);
    setExchangeRate(null);
    setRateError(false);
    fetch("https://api.frankfurter.dev/v2/rate/USD/INR", { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error("Rate unavailable"); return response.json(); })
      .then((data: { rate?: unknown }) => {
        if (typeof data.rate !== "number" || !Number.isFinite(data.rate) || data.rate <= 0) throw new Error("Invalid rate");
        setExchangeRate(data.rate);
      })
      .catch(() => { if (!controller.signal.aborted) { setExchangeRate(92.32); setRateError(true); } })
      .finally(() => window.clearTimeout(timeout));
    return () => { window.clearTimeout(timeout); controller.abort(); };
  }, [open, currency]);
  const [sent, setSent] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Enter animation, focus, Escape to close, Tab kept inside, page scroll locked.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => {
      setVisible(true);
      panelRef.current?.querySelector<HTMLElement>("input, select, textarea, button")?.focus();
    });
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = [...panelRef.current.querySelectorAll<HTMLElement>("a, button, input, select, textarea")].filter(
        (el) => !el.hasAttribute("disabled"),
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      setVisible(false);
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  // The form starts fresh each time it opens: PricingSection mounts this only while open.

  if (!open) return null;

  const toggle = (need: string) =>
    setPicked((current) => (current.includes(need) ? current.filter((n) => n !== need) : [...current, need]));

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const payload = {
      enquiry: "custom-plan",
      name: text("name"),
      email: text("email"),
      company: text("company"),
      website: text("website"),
      websites: text("websites"),
      budget: text("budget"),
      needs: picked,
      message: text("message"),
    };

    const errors: Record<string, string> = {};
    if (!payload.name) errors.name = "Please enter your full name.";
    if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) errors.email = "Please enter a valid email address.";
    if (payload.website) {
      try {
        const url = new URL(payload.website);
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
      } catch { errors.website = "Enter a valid URL starting with http:// or https://."; }
    }
    if (!payload.websites) errors.websites = "Please select the number of websites.";
    if (payload.message.length < 10) errors.message = "Please enter at least 10 characters about your project.";
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      const field = event.currentTarget.elements.namedItem(Object.keys(errors)[0]);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    setSending(true);
    setError("");
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/custom-quote.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!(res.headers.get("content-type") || "").includes("application/json")) {
        throw new Error("We couldn't reach our server. Please try again later.");
      }
      const result = (await res.json().catch(() => null)) as { message?: string } | null;
      if (!res.ok || !result || !(result as { success?: boolean }).success) throw new Error(result?.message || "Unable to send your request. Please try again.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-center font-['Golos_Text'] transition-colors duration-300 sm:items-center sm:p-[24px] ${
        visible ? "bg-[#0B1220]/60 backdrop-blur-[3px]" : "bg-transparent"
      }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-desc`}
        className={`relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[24px] bg-white shadow-[0_40px_100px_-30px_rgba(11,18,32,0.6)] transition-all duration-300 ease-out sm:max-h-[88vh] sm:max-w-[640px] sm:rounded-[24px] ${
          visible ? "translate-y-0 opacity-100 sm:scale-100" : "translate-y-[40px] opacity-0 sm:translate-y-[12px] sm:scale-[0.97]"
        }`}
      >
        {/* Header: same dark-orange look as the Custom plan card */}
        <div
          className="relative shrink-0 overflow-hidden px-[20px] pb-[20px] pt-[22px] text-white sm:px-[28px] sm:pb-[24px] sm:pt-[26px]"
          style={{
            background:
              "radial-gradient(80% 120% at 100% 0%, #E8752F 0%, rgba(217,99,30,0.5) 32%, transparent 64%), linear-gradient(160deg, #2A1408, #0B1220 70%)",
          }}
        >
          <span aria-hidden="true" className="mx-auto mb-[14px] block h-[4px] w-[40px] rounded-full bg-white/30 sm:hidden" />
          <p className="m-0 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFB27F]">Custom plan</p>
          <h2 id={`${id}-title`} className="m-0 mt-[6px] pr-[44px] text-[24px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[28px]">
            Talk to our team
          </h2>
          <p id={`${id}-desc`} className="m-0 mt-[6px] max-w-[440px] text-[14.5px] leading-[1.5] text-white/80">
            Tell us about your project and we'll get back to you with a tailored quote.
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-[14px] top-[14px] flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border-0 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-[18px] sm:top-[18px]"
          >
            <X className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>

        {sent ? (
          <div className="flex flex-col items-center px-[24px] py-[44px] text-center sm:px-[40px] sm:py-[56px]" role="status">
            <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#ECFDF3]">
              <CheckCircle2 className="h-[34px] w-[34px] text-[#16A34A]" aria-hidden="true" />
            </span>
            <h3 className="m-0 mt-[18px] text-[22px] font-bold text-[#0B1220]">Thanks, we've got your request</h3>
            <p className="m-0 mt-[8px] max-w-[380px] text-[15px] leading-[1.55] text-[#475467]">
              Our team will review your requirements and reply by email with a tailored quote.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-[24px] inline-flex cursor-pointer items-center justify-center rounded-[12px] border-0 bg-[#0B1220] px-[26px] py-[12px] text-[15px] font-semibold text-white transition-colors hover:bg-[#1A2233]"
            >
              Close
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} onChange={(event) => { const target = event.target; const name = target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement ? target.name : ""; if (name) setFieldErrors((current) => { const next = { ...current }; delete next[name]; return next; }); }} className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col gap-[16px] overflow-y-auto overscroll-contain px-[20px] py-[20px] sm:px-[28px] sm:py-[24px]">
              <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                <Field label="Full name" required htmlFor={`${id}-name`}>
                  <input id={`${id}-name`} name="name" type="text" required maxLength={255} autoComplete="name" placeholder="Your full name" className={FIELD} />
                {fieldErrors.name && <span role="alert" className="text-[13px] text-[#B42318]">{fieldErrors.name}</span>}
                </Field>
                <Field label="Work email" required htmlFor={`${id}-email`}>
                  <input id={`${id}-email`} name="email" type="email" required maxLength={255} autoComplete="email" placeholder="Your email address" className={FIELD} />
                {fieldErrors.email && <span role="alert" className="text-[13px] text-[#B42318]">{fieldErrors.email}</span>}
                </Field>
                <Field label="Company" htmlFor={`${id}-company`}>
                  <input id={`${id}-company`} name="company" type="text" maxLength={255} autoComplete="organization" placeholder="Your company name" className={FIELD} />
                </Field>
                <Field label="Website" htmlFor={`${id}-website`}>
                  <input id={`${id}-website`} name="website" type="url" maxLength={255} autoComplete="url" placeholder="Your website URL" className={FIELD} />
                {fieldErrors.website && <span role="alert" className="text-[13px] text-[#B42318]">{fieldErrors.website}</span>}
                </Field>
                <Field label="Number of websites" required htmlFor={`${id}-sites`}>
                  <select id={`${id}-sites`} name="websites" required defaultValue="" className={`${FIELD} cursor-pointer`}>
                    <option value="" disabled>
                      Select number of websites
                    </option>
                    {websiteCounts.map((count) => (
                      <option key={count}>{count}</option>
                    ))}
                  </select>
                {fieldErrors.websites && <span role="alert" className="text-[13px] text-[#B42318]">{fieldErrors.websites}</span>}
                </Field>
                <Field label="Budget" htmlFor={`${id}-budget`}>
                  <select key={currency ?? "unknown"} id={`${id}-budget`} name="budget" defaultValue="" disabled={!currency || (currency === "INR" && !exchangeRate)} className={`${FIELD} cursor-pointer`}>
                    <option value="" disabled>
                      {currency ? "Select your budget" : loading ? "Detecting currency..." : "Currency unavailable"}
                    </option>
                    {(currency === "USD" ? usdBudgets : exchangeRate ? inrBudgets(exchangeRate) : []).map((budget) => (
                      <option key={budget}>{budget}</option>
                    ))}
                  </select>
                  {currency === "INR" && (!exchangeRate || rateError) && (
                    <span role="status" className="text-[13px] text-[#667085]">
                      {rateError ? "Using an estimated rate of ₹92.32 per USD." : "Loading exchange rate..."}
                    </span>
                  )}
                </Field>
              </div>

              <fieldset className="m-0 border-0 p-0">
                <legend className="mb-[8px] p-0 text-[13.5px] font-semibold text-[#0B1220]">
                  What do you need? <span className="font-normal text-[#667085]">(choose any)</span>
                </legend>
                <div className="flex flex-wrap gap-[8px]">
                  {needs.map((need) => {
                    const on = picked.includes(need);
                    return (
                      <label
                        key={need}
                        className={`inline-flex cursor-pointer items-center rounded-full border px-[14px] py-[8px] text-[14px] font-medium transition-colors duration-200 has-[:focus-visible]:shadow-[0_0_0_4px_rgba(217,99,30,0.18)] ${
                          on
                            ? "border-[#D9631E] bg-[#D9631E] text-white"
                            : "border-[#0B1220]/[0.12] bg-[#FBF8F5] text-[#344054] hover:border-[#D9631E]/50"
                        }`}
                      >
                        <input type="checkbox" name="needs" value={need} checked={on} onChange={() => toggle(need)} className="sr-only" />
                        {need}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <Field label="Project details" required htmlFor={`${id}-message`}>
                <textarea
                  id={`${id}-message`}
                  name="message"
                  required
                  minLength={10}
                  rows={4}
                  placeholder="Tell us about your project"
                  className={`${FIELD} resize-y`}
                />
              {fieldErrors.message && <span role="alert" className="text-[13px] text-[#B42318]">{fieldErrors.message}</span>}
                </Field>
            </div>

            {error && (
              <p
                role="alert"
                className="m-0 flex shrink-0 items-start gap-[8px] border-t border-[#FDA29B]/60 bg-[#FEF3F2] px-[20px] py-[10px] text-[13.5px] leading-[1.45] text-[#B42318] sm:px-[28px]"
              >
                <AlertCircle className="mt-[1px] h-[16px] w-[16px] shrink-0" aria-hidden="true" />
                {error}
              </p>
            )}
            <div className="flex shrink-0 flex-col-reverse gap-[10px] border-t border-[#0B1220]/[0.08] bg-white px-[20px] pb-[max(16px,env(safe-area-inset-bottom))] pt-[16px] sm:flex-row sm:items-center sm:justify-between sm:px-[28px]">
              <p className="m-0 text-center text-[12.5px] text-[#667085] sm:text-left">
                <span className="text-[#D9631E]">*</span> Required fields
              </p>
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="group inline-flex cursor-pointer items-center disabled:cursor-wait disabled:opacity-80 justify-center gap-[8px] rounded-[12px] border-0 bg-[linear-gradient(180deg,#E8752F,#C2510F)] px-[26px] py-[13px] text-[15px] font-semibold text-white shadow-[0_12px_26px_rgba(217,99,30,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(217,99,30,0.42)]"
              >
                {sending ? "Sending…" : "Request a Quote"}
                {sending ? (
                  <Loader2 className="h-[16px] w-[16px] animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
