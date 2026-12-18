import type { useProductPurchase } from "../../../hooks/useProductPurchase.ts";
import HeroBuyCard from "../components/HeroBuyCard.tsx";

const EXTRAS = [
  { title: "Payments", text: "9+ gateways", icon: <><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18M7 15h3" /></> },
  { title: "Live chat", text: "Buyer & seller", icon: <path d="M20 12a7.5 7.5 0 0 1-7.5 7.5c-1.3 0-2.5-.3-3.5-.8L4 20l1.3-4.5A7.5 7.5 0 1 1 20 12zM9 12h.01M12.5 12h.01M16 12h.01" /> },
  { title: "Earnings", text: "Ads & subscriptions", icon: <path d="M4 16.5l5.5-5.5 3.5 3.5L20 7.5M15 7.5h5v5" /> },
];

/**
 * Left: what it is and the plans. Right: the product picture with its four parts, and the live demo link.
 * Kept but not used: components/LaunchSteps.tsx (3-step card) and components/HeroJourney.tsx (animated version).
 */
const Hero = ({ purchase }: { purchase: ReturnType<typeof useProductPurchase> }) => (
  <section className="pf" id="overview">
    <div className="wrap hx">
      <div className="hx-left">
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
        </div>
        <HeroBuyCard purchase={purchase} />
      </div>

      <div className="pf-right">
        <span className="pf-glow" aria-hidden="true"></span>
        <div className="pf-visual glass-frame" data-pf>
          <img src="/buysell/img/hero-overview-real.webp" width="760" height="570" decoding="async" alt="What you get with TDBuySell, shown with real screens: the Android app home, the admin panel's ads list on a laptop, the customer website and an in-app buyer-seller chat, all connected to one shared backend." />
          <span className="ov-tag ov-admin"><i>1</i>Admin panel<small>you approve &amp; manage</small></span>
          <span className="ov-tag ov-android"><i>2</i>Android app<small>sellers post ads</small></span>
          <span className="ov-tag ov-ios"><i>3</i>iOS app<small>buyers chat &amp; deal</small></span>
          <span className="ov-tag ov-web"><i>4</i>Customer website<small>everyone browses</small></span>
          <span className="ov-hub">One backend, everything in sync</span>
        </div>
        <div className="hx-foot" data-pf>
          <ul className="hx-points">
            {EXTRAS.map(({ title, text, icon }) => (
              <li key={title}>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
                <span><b>{title}</b>{text}</span>
              </li>
            ))}
          </ul>
          <a className="hx-demo" href="#demo">
            Try Live Demo
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
