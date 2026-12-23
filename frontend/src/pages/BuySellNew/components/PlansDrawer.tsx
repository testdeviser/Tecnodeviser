import { useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import type { useProductPurchase } from "../../../hooks/useProductPurchase.ts";
import { PLATFORMS, featureRows, planAdds, planMark, planPrice } from "./plans.ts";

type Purchase = ReturnType<typeof useProductPurchase>;
type Props = { purchase: Purchase; open: boolean; onClose: () => void; comparePath: string; label?: string };

/** Slides in from the right with all plans side by side. Buy, Add to cart and quantity use the real cart. */
const PlansDrawer = ({ purchase, open, onClose, comparePath, label = "TDBuySell plans" }: Props) => {
  const { plans, status, pendingPlanId, cartItemFor, buyNow, addToCart, updateQuantity, decrease, increase } = purchase;
  const drawerRef = useRef<HTMLElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // open / close animation; the drawer stays mounted so it can slide out
  useLayoutEffect(() => {
    const drawer = drawerRef.current, scrim = scrimRef.current;
    if (!drawer || !scrim) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open) {
      drawer.hidden = false;
      scrim.hidden = false;
      if (!reduce) {
        gsap.fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
        gsap.fromTo(drawer, { xPercent: 110 }, { xPercent: 0, duration: 0.55, ease: "power3.out" });
        gsap.from(drawer.querySelectorAll(".pd-plan"), { x: 60, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: "power3.out", delay: 0.15 });
      }
      closeRef.current?.focus();
      return;
    }
    if (drawer.hidden) return;
    const done = () => {
      drawer.hidden = true;
      scrim.hidden = true;
    };
    if (reduce) return done();
    gsap.to(scrim, { autoAlpha: 0, duration: 0.25 });
    const tween = gsap.to(drawer, { xPercent: 110, duration: 0.4, ease: "power3.in", onComplete: done });
    return () => {
      tween.kill();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      <div className="pscrim" ref={scrimRef} hidden onClick={onClose} />
      <aside className="pdrawer glass" id="pdrawer" ref={drawerRef} role="dialog" aria-modal="true" aria-labelledby="pdrawerTitle" hidden>
        <div className="pd-head">
          <div>
            <span className="eyebrow">
              <i />
              {label}
            </span>
            <div className="pd-title">
              <h3 id="pdrawerTitle">Pick your plan</h3>
              <Link className="pd-compare" to={comparePath}>
                See full comparison
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
          <button className="pd-close" ref={closeRef} type="button" aria-label="Close pricing" onClick={onClose}>
            ✕
          </button>
        </div>

        {purchase.isLoading ? (
          <p className="pd-empty" role="status">Loading plans…</p>
        ) : purchase.error || !purchase.product ? (
          // network errors come back with an empty message (utils/errors.ts hides them), so check the product too
          <div className="pd-empty" role="alert">
            <p>{purchase.error || "We couldn't load the plans. Please check your connection and try again."}</p>
            <button type="button" className="pd-retry" onClick={purchase.retry}>
              Try again
            </button>
          </div>
        ) : plans.length === 0 ? (
          <p className="pd-empty">No plans are available right now. Please contact us for pricing.</p>
        ) : (
          <div className="pd-list">
            {plans.map((plan) => {
              const mark = planMark(plan);
              const item = cartItemFor(plan.id);
              const busy = pendingPlanId !== null;
              const { base, features } = planAdds(plans, plan, (each) => featureRows([each]));
              return (
                <article key={plan.id} className={`pd-plan ${mark?.className ?? ""}`}>
                  {mark && <span className={`pd-tag ${mark.className === "top" ? "pd-tag-top" : ""}`}>{mark.badge}</span>}
                  <div className="pd-top">
                    <span className="pd-name">{plan.name}</span>
                    <span className="pd-price">{planPrice(plan)}</span>
                  </div>
                  {/* only what the plan adds; the comparison link lists what every plan includes */}
                  {base && <span className="pd-base">Everything in {base}, plus</span>}
                  {features.map((feature) => {
                    const platform = PLATFORMS.find(([name]) => name === feature);
                    return (
                      <span key={feature} className={`pd-f y ${platform?.[2] ?? ""}`}>
                        <b aria-hidden="true">✓</b>
                        {platform ? platform[1] : feature}
                      </span>
                    );
                  })}
                  <div className="pd-acts">
                    <button type="button" className="pd-buy" disabled={busy} onClick={() => buyNow(plan.id)}>
                      Buy {plan.name}
                    </button>
                    {item ? (
                      <div className="pd-qty" role="group" aria-label={`${plan.name} quantity in cart`}>
                        <button type="button" disabled={busy} onClick={() => decrease(item)} aria-label={item.quantity === 1 ? "Remove from cart" : "Decrease quantity"}>
                          −
                        </button>
                        <input
                          key={item.quantity}
                          type="number"
                          min={1}
                          max={item.max_quantity}
                          defaultValue={item.quantity}
                          disabled={busy}
                          aria-label="Quantity"
                          onBlur={(event) => {
                            const value = Number.parseInt(event.currentTarget.value, 10);
                            if (value !== item.quantity) {
                              event.currentTarget.value = String(item.quantity);
                              updateQuantity(item, Number.isNaN(value) ? -1 : value);
                            }
                          }}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") event.currentTarget.blur();
                          }}
                        />
                        <button type="button" disabled={busy || item.quantity >= item.max_quantity} onClick={() => increase(item)} aria-label="Increase quantity">
                          +
                        </button>
                      </div>
                    ) : (
                      <button type="button" className="pd-cart" disabled={busy} onClick={() => addToCart(plan.id)}>
                        {pendingPlanId === plan.id ? "Adding…" : "Add to cart"}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className={`pd-status ${status ? `is-${status.tone}` : ""}`} role="status" aria-live="polite">
          {status?.message}
        </p>
        <p className="pd-foot">
          Prices load live from our plans. Need something custom? <Link to="/products/contact">Talk to us</Link>
        </p>
      </aside>
    </>
  );
};

export default PlansDrawer;
