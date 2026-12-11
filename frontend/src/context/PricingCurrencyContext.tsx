/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type PricingCurrency = "INR" | "USD";
type PricingContext = { currency: PricingCurrency | null; loading: boolean; verified: boolean };
const Context = createContext<PricingContext>({ currency: null, loading: true, verified: false });

export function PricingCurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<PricingCurrency | null>(null);
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  useEffect(() => {
    const base = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");
    if (!base) { void Promise.resolve().then(() => setLoading(false)); return; }
    let active = true;
    let controller: AbortController | null = null;
    let timeout: number | undefined;
    const checkLocation = async () => {
      if (controller || document.visibilityState === "hidden") return;
      const request = new AbortController();
      controller = request;
      timeout = window.setTimeout(() => request.abort(), 5000);
      try {
        const response = await fetch(`${base}/api/pricing-location`, {
          signal: request.signal,
          cache: "no-store",
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Location unavailable");
        const data = await response.json() as { currency?: unknown };
        if (data.currency !== "INR" && data.currency !== "USD") throw new Error("Location unavailable");
        if (active) {
          setCurrency(data.currency);
          setVerified(true);
        }
      } catch {
        if (active) setVerified(false);
      } finally {
        window.clearTimeout(timeout);
        controller = null;
        if (active) setLoading(false);
      }
    };
    const onVisible = () => { if (document.visibilityState === "visible") void checkLocation(); };
    void checkLocation();
    const interval = window.setInterval(() => void checkLocation(), 10000);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    window.addEventListener("online", onVisible);
    return () => {
      active = false;
      window.clearInterval(interval);
      window.clearTimeout(timeout);
      controller?.abort();
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
      window.removeEventListener("online", onVisible);
    };
  }, []);
  return <Context.Provider value={{ currency, loading, verified }}>{children}</Context.Provider>;
}

export const usePricingCurrency = () => useContext(Context);
export function formatPrice(value: string | number | null | undefined, currency: PricingCurrency | null): string {
  if (!currency) return "Price unavailable";
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) return "Contact for price";
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(Number(value));
}

export function CurrencySelector({ showAttribution = true }: { showAttribution?: boolean }) {
  const { currency, loading, verified } = usePricingCurrency();
  if (!showAttribution && (loading || (currency && verified))) return null;
  return <div style={{ padding: "12px 20px", textAlign: "center", fontSize: 14 }}>
    {!currency && <span role="status">{loading ? "Detecting your location…" : "Unable to determine your location. Please try again later."}{showAttribution && " · "}</span>}
    {currency && !verified && <span role="status">Location check unavailable. Reconnecting…{showAttribution && " · "}</span>}
    {showAttribution && <a href="https://ipinfo.io/" target="_blank" rel="noreferrer">IP data by IPinfo</a>}
  </div>;
}
