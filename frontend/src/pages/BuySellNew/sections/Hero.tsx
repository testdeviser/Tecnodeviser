import type { useProductPurchase } from "../../../hooks/useProductPurchase.ts";
import HeroBuyCard from "../components/HeroBuyCard.tsx";
import { firstInstalledPlan } from "../components/plans.ts";

/** The "Compatible with" row under the launch steps: hidden for now, set to true to bring it back. */
const SHOW_COMPATIBLE = false;

/** Left: what it is and how to launch. Right: the plans. On phones the plans come before the launch steps. */
const Hero = ({ purchase }: { purchase: ReturnType<typeof useProductPurchase> }) => {
  // the plan names come from the live plans, so the setup step follows the license admin
  const installPlan = firstInstalledPlan(purchase.plans);
  const appPlan = firstInstalledPlan(purchase.plans, /mobile apps/i);
  const setup = !installPlan
    ? "Our team installs it for you in selected plans"
    : appPlan && appPlan !== installPlan
      ? `Website from ${installPlan}, apps from ${appPlan}`
      : `Installed by our team from the ${installPlan} plan`;
  const steps = [
    { title: "Choose your plan", note: "Compare what's included and buy online" },
    { title: "We set it up", note: setup },
    { title: "Brand it & launch", note: "Add your name and logo, then go live" },
  ];
  const extras = ["9+ payment gateways", "Buyer & seller chat", "Ads & subscriptions"];

  return (
    <section className="pf" id="overview">
      <div className="wrap hx">
        <div className="hx-copy">
          <div className="title-wrap" id="titleWrap">
            <h1 className="pf-title" id="pfTitle">Launch Your Own<br /> <b>Buy &amp; Sell</b><br /> Marketplace</h1>
            {/* collaborator-style cursors: the three people who use the product */}
            <span className="sel" data-sel="seller" aria-hidden="true"></span>
            <span className="sel" data-sel="buyer" aria-hidden="true"></span>
            <span className="sel" data-sel="owner" aria-hidden="true"></span>
            <span className="cur cur-seller" data-cur="seller" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 2l17 8.5-7.2 1.8L9.6 20z" /></svg><em>Seller</em></span>
            <span className="cur cur-buyer" data-cur="buyer" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 2l17 8.5-7.2 1.8L9.6 20z" /></svg><em>Buyer</em></span>
            <span className="cur cur-owner" data-cur="owner" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 2l17 8.5-7.2 1.8L9.6 20z" /></svg><em>You</em></span>
          </div>
          <p className="pf-sub" data-pf>Mobile apps, a customer website and an admin panel, ready to brand as your own and launch in days.</p>
        </div>

        {/* the product image, joined to the top of the plan card; on phones it moves below the launch steps.
            The animated version (components/HeroJourney.tsx) is kept but switched off for now. */}
        <figure className="hs-visual hs-photo glass" data-pf>
          <img src="/buysell/img/hero-system-landscape.webp" width="1774" height="887" decoding="async" alt="TDBuySell as one connected system: the Android app, the admin panel on a laptop, the customer website and a buyer-seller chat on iPhone, all linked to one shared backend." />
        </figure>

        <HeroBuyCard purchase={purchase} />

        <div className="hx-more">
          <div className="hx-launch glass" data-pf>
            <div className="hx-launch-head">
              <h2 className="hx-launch-title" id="hxLaunch">Launch in 3 steps</h2>
              <a className="hx-demo hx-launch-demo" href="#demo">
                Try Live Demo
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </div>
            <ol className="hx-steps" aria-labelledby="hxLaunch">
              {steps.map(({ title, note }, index) => (
                <li key={title}>
                  <i aria-hidden="true">{index + 1}</i>
                  <span><b>{title}</b><small>{note}</small></span>
                </li>
              ))}
            </ol>
            <ul className="hx-extras" aria-label="Also included">
              {extras.map((extra) => (
                <li key={extra}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                  {extra}
                </li>
              ))}
            </ul>
          </div>
          {SHOW_COMPATIBLE && (
            <div className="hx-compat" data-pf>
              <span id="hxCompat">Compatible with</span>
              <ul aria-labelledby="hxCompat">
                <li><span>
                  <svg className="store-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d4ff" d="M3.6 1.8 13.3 12l-9.7 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1z" /><path fill="#00f076" d="M16.6 8.7 13.3 12 3.6 1.8c.2-.1.5-.1.8 0z" /><path fill="#ff3a44" d="M16.6 15.3 4.4 22.2c-.3.1-.6.1-.8 0L13.3 12z" /><path fill="#ffd400" d="m20.4 10.8-3.8-2.1L13.3 12l3.3 3.3 3.8-2.1c.9-.5.9-1.9 0-2.4z" /></svg>
                  Android
                </span></li>
                <li><span>
                  <svg className="store-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0f1530" d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.3 0 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.2 3-2.5 1-1.4 1.3-2.7 1.4-2.8-.1 0-2.7-1-2.7-4zM14 5.2c.7-.8 1.2-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4z" /></svg>
                  iOS
                </span></li>
                <li><span>
                  <svg className="store-ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#3651d8" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3.6 6 3.6 9s-.6 6-3.6 9c-3-3-3.6-6-3.6-9S9 6 12 3z" /></svg>
                  Web browsers
                </span></li>
              </ul>
              <a className="hx-demo" href="#demo">Try Live Demo
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
