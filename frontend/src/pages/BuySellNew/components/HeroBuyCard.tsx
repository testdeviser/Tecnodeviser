import { useState } from "react";
import { Link } from "react-router-dom";
import type { PurchasePlan, useProductPurchase } from "../../../hooks/useProductPurchase.ts";
import { PLATFORMS, featureRows, isSelfInstall, planAdds, planMark, planPrice, splitInstallation } from "./plans.ts";

type Props = { purchase: ReturnType<typeof useProductPurchase> };

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Tick = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);

// everything the plan lists, setup work included; "Self-install" is already said in the plan's tab
const listedFeatures = (plan: PurchasePlan) => featureRows([plan]).filter((feature) => !isSelfInstall(feature));

const featureLabel = (feature: string) => PLATFORMS.find(([name]) => name === feature)?.[1] ?? feature;

/** Banner: every plan with its price, what the chosen one includes, and the same Add to Cart / Buy Now as the plans drawer. */
const HeroBuyCard = ({ purchase }: Props) => {
  const { plans, status, pendingPlanId, cartItemFor, buyNow, addToCart } = purchase;
  const [chosenId, setChosenId] = useState<number | null>(null);

  // until the visitor picks one: the recommended plan, or the cheapest if none is marked
  const selected =
    plans.find((plan) => plan.id === chosenId) ?? plans.find((plan) => planMark(plan)?.className === "rec") ?? plans[0];
  const selectedInstall = selected ? splitInstallation(selected).install : null;
  const { base, features } = selected
    ? planAdds(plans, selected, listedFeatures)
    : { base: null, features: [] };
  const busy = pendingPlanId !== null;

  return (
    <div className="hb glass" data-pf>
      <div className="hb-head">
        <span id="hbTitle">Choose Your Launch Plan</span>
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
          <div className="hb-tabs" role="radiogroup" aria-labelledby="hbTitle">
            {plans.map((plan) => {
              const { install } = splitInstallation(plan);
              return (
                <label key={plan.id} className={`hb-tab ${plan.id === selected.id ? "is-on" : ""}`}>
                  <input type="radio" name="hero-plan" checked={plan.id === selected.id} onChange={() => setChosenId(plan.id)} />
                  {plan.id === selected.id && <i className="hb-on"><Tick /></i>}
                  {planMark(plan)?.className === "rec" && <em>Recommended</em>}
                  <span>{plan.name}</span>
                  <b>{plan.priceLoading ? "…" : planPrice(plan)}</b>
                  {install && (
                    <small className={install.included ? "is-included" : ""}>
                      {install.included && <Tick />}
                      {install.label}
                    </small>
                  )}
                </label>
              );
            })}
          </div>

          {/* the selected plan's installation in full, then the rest of what it includes */}
          {selectedInstall && (
            <p className={`hb-install ${selectedInstall.included ? "is-included" : ""}`} aria-live="polite">
              {selectedInstall.included && <Tick />}
              {selectedInstall.text}
            </p>
          )}
          {features.length > 0 && (
            <div className="hb-incl" aria-live="polite">
              <b id="hbIncl">{base ? `Everything in ${base}, plus:` : `${selected.name} includes:`}</b>
              <ul aria-labelledby="hbIncl">
                {features.map((feature) => (
                  <li key={feature}><Tick />{featureLabel(feature)}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="hb-buy">
            <div className="hb-price">
              <small>{selected.name.replace(/ plan$/i, "")} plan</small>
              <b>{selected.priceLoading ? "…" : planPrice(selected)}</b>
            </div>
            {cartItemFor(selected.id) ? (
              <Link to="/cart" className="btn btn-glass hb-cart">
                {selected.name.toLowerCase() === "source code" ? "Get Source Code" : "View Cart"}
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
