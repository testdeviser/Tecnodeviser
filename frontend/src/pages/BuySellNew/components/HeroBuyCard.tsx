import { useState } from "react";
import { Link } from "react-router-dom";
import type { useProductPurchase } from "../../../hooks/useProductPurchase.ts";
import { PLATFORMS, planMark, planPrice, splitInstallation } from "./plans.ts";

type Props = { purchase: ReturnType<typeof useProductPurchase> };

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const featureLabel = (feature: string) => PLATFORMS.find(([name]) => name === feature)?.[1] ?? feature;

/** Banner: every plan with its price, what the chosen one includes, and the same Add to Cart / Buy Now as the plans drawer. */
const HeroBuyCard = ({ purchase }: Props) => {
  const { plans, status, pendingPlanId, cartItemFor, buyNow, addToCart } = purchase;
  const [chosenId, setChosenId] = useState<number | null>(null);

  // until the visitor picks one: the recommended plan, or the cheapest if none is marked
  const selected =
    plans.find((plan) => plan.id === chosenId) ?? plans.find((plan) => planMark(plan)?.className === "rec") ?? plans[0];
  const others = selected ? splitInstallation(selected).others : [];
  const busy = pendingPlanId !== null;

  return (
    <div className="hb glass" data-pf>
      <div className="hb-head">
        <span id="hbTitle">Choose your plan</span>
        <a href="#pricing">
          Compare plans <Arrow />
        </a>
      </div>

      {purchase.isLoading ? (
        <div className="hb-wait" role="status">
          <span className="sr-only">Loading plans…</span>
          <i /><i /><i /><i />
        </div>
      ) : !selected ? (
        <div className="hb-empty" role="alert">
          <p>{purchase.error || "We couldn't load the plans. Please check your connection and try again."}</p>
          <button type="button" className="pd-retry" onClick={purchase.retry}>
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="hb-rows" role="radiogroup" aria-labelledby="hbTitle">
            {plans.map((plan) => {
              const { install } = splitInstallation(plan);
              return (
                <label key={plan.id} className={`hb-row ${plan.id === selected.id ? "is-on" : ""}`}>
                  <input type="radio" name="hero-plan" checked={plan.id === selected.id} onChange={() => setChosenId(plan.id)} />
                  <i aria-hidden="true" />
                  <span className="hb-name">
                    {plan.name}
                    {planMark(plan)?.className === "rec" && <em>Recommended</em>}
                  </span>
                  {install && (
                    <small className={install.included ? "is-included" : ""}>
                      {install.included && (
                        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      )}
                      {install.text}
                    </small>
                  )}
                  <b>{plan.priceLoading ? "…" : planPrice(plan)}</b>
                </label>
              );
            })}
          </div>

          {others.length > 0 && (
            <p className="hb-incl" aria-live="polite">
              <b>{selected.name} includes:</b> {others.map(featureLabel).join(" · ")}
            </p>
          )}

          <div className="hb-buy">
            <div className="hb-price">
              <small>{selected.name} plan</small>
              <b>{selected.priceLoading ? "…" : planPrice(selected)}</b>
            </div>
            {cartItemFor(selected.id) ? (
              <Link to="/cart" className="btn btn-glass hb-cart">
                View Cart
              </Link>
            ) : (
              <button type="button" className="btn btn-glass hb-cart" disabled={busy} onClick={() => addToCart(selected.id)}>
                Add to Cart
              </button>
            )}
            <button type="button" className="btn btn-dark" disabled={busy} onClick={() => buyNow(selected.id)}>
              Buy Now
            </button>
          </div>
          {status && (
            <p className={`pd-status is-${status.tone}`} role="status">
              {status.message}
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default HeroBuyCard;
