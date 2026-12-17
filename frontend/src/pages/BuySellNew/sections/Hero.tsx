import type { useProductPurchase } from "../../../hooks/useProductPurchase.ts";
import HeroBuyCard from "../components/HeroBuyCard.tsx";
import { firstInstalledPlan, plansWith } from "../components/plans.ts";

/** Left: what it is and the key points. Right: the plans. On phones the plans come before the key points. */
const Hero = ({ purchase }: { purchase: ReturnType<typeof useProductPurchase> }) => {
  const iosPlans = plansWith(purchase.plans, "iPhone App");
  const installPlan = firstInstalledPlan(purchase.plans);
  // the plan names come from the live plans, so these notes follow the license admin
  const points = [
    { title: "Android & iOS apps", note: iosPlans ? `iOS app with ${iosPlans}` : "iOS app in selected plans" },
    { title: "Website & admin panel", note: "One backend, always in sync" },
    { title: "Installation by our team", note: installPlan ? `From the ${installPlan} plan` : "In selected plans" },
    { title: "9+ payment gateways", note: "Cards, UPI, bank transfer and cash" },
    { title: "Buyer & seller chat", note: "With offers and in-app calls" },
    { title: "More ways to earn", note: "Ads, subscriptions and commissions" },
  ];

  return (
    <section className="pf" id="overview">
      <div className="wrap hx">
        <div className="hx-copy">
          <div className="pf-badges" data-pf>
            <span className="badge">Marketplace software</span>
            <span className="rating"><span className="stars">★★★★★</span> 4.9 <em>client rating</em></span>
          </div>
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

        <HeroBuyCard purchase={purchase} />

        <div className="hx-more">
          <ul className="hx-points" aria-label="Key points">
            {points.map(({ title, note }) => (
              <li key={title} data-pf>
                <span className="tk"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg></span>
                <span><b>{title}</b><small>{note}</small></span>
              </li>
            ))}
          </ul>
          <div className="hx-compat" data-pf>
            <span id="hxCompat">Compatible with</span>
            <ul aria-labelledby="hxCompat">
              <li><a href="https://play.google.com/store/apps/details?id=com.tdbysell.com" target="_blank" rel="noopener noreferrer" title="Open the Android demo app">
                <svg className="store-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d4ff" d="M3.6 1.8 13.3 12l-9.7 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1z" /><path fill="#00f076" d="M16.6 8.7 13.3 12 3.6 1.8c.2-.1.5-.1.8 0z" /><path fill="#ff3a44" d="M16.6 15.3 4.4 22.2c-.3.1-.6.1-.8 0L13.3 12z" /><path fill="#ffd400" d="m20.4 10.8-3.8-2.1L13.3 12l3.3 3.3 3.8-2.1c.9-.5.9-1.9 0-2.4z" /></svg>
                Android
              </a></li>
              <li><a href="https://testflight.apple.com/join/hr2EAER4" target="_blank" rel="noopener noreferrer" title="Open the iOS demo app">
                <svg className="store-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0f1530" d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.3 0 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.2 3-2.5 1-1.4 1.3-2.7 1.4-2.8-.1 0-2.7-1-2.7-4zM14 5.2c.7-.8 1.2-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4z" /></svg>
                iOS
              </a></li>
              <li><a href="https://buysell.tdcatalog.com/en" target="_blank" rel="noopener noreferrer" title="Open the demo website">
                <svg className="store-ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#3651d8" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3.6 6 3.6 9s-.6 6-3.6 9c-3-3-3.6-6-3.6-9S9 6 12 3z" /></svg>
                Web browsers
              </a></li>
            </ul>
            <a className="hx-demo" href="#demo">Try Live Demo
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
