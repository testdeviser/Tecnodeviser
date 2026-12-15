import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { PricingCurrency } from "../../../context/PricingCurrencyContext";

const money = (value: number, currency: PricingCurrency) =>
  (currency === "USD" ? "$" : "₹") + Math.round(value).toLocaleString(currency === "USD" ? "en-US" : "en-IN");

type Props = { value: number | null; currency: PricingCurrency | null; animate?: boolean; delay?: number };

/** A price that counts up from 0 when it first shows; React owns the element, the effect writes its text. */
const CountUpPrice = ({ value, currency, animate = true, delay = 0 }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);
  const ready = value !== null && currency !== null;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!ready) {
      el.textContent = "…";
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!animate || reduce) {
      el.textContent = money(value, currency);
      return;
    }
    const counter = { v: 0 };
    const tween = gsap.to(counter, {
      v: value,
      duration: 1.4,
      delay,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = money(counter.v, currency);
      },
    });
    return () => {
      tween.kill();
      el.textContent = money(value, currency);
    };
  }, [animate, currency, delay, ready, value]);

  // no React children: the effect writes the text, so React and GSAP never fight over the same text node
  return <span ref={ref} />;
};

export default CountUpPrice;
