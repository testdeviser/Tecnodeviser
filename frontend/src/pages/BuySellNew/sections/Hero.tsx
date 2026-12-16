/* Converted from design/buysell-redesign/index.html (section #overview). */
import type { ReactNode } from "react";

/** fromPrice: the cheapest plan, in the visitor's currency (counts up on load). */
const Hero = ({ fromPrice }: { fromPrice: ReactNode }) => (
    <section className="pf" id="overview">
          <div className="wrap pf-grid">
            {/* Left: what the product is, what you get, price */}
            <div className="pf-copy">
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
              <p className="pf-sub" data-pf>Android &amp; iOS apps, a customer website and an admin panel, ready to brand as your own and launch in days.</p>
              <ul className="incl" aria-label="Included">
                <li><span className="tk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg></span>Android &amp; iOS apps</li>
                <li><span className="tk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg></span>Customer website</li>
                <li><span className="tk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg></span>Admin panel</li>
                <li><span className="tk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg></span>Full source code</li>
              </ul>
              <div className="pf-buy" data-pf>
                <div className="from"><small>Starting at</small><b id="fromPrice">{fromPrice}</b></div>
                <a href="#pricing" className="btn btn-dark">View Plans
                  <span className="dot"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                </a>
                <a href="#demo" className="btn btn-glass">Try Live Demo</a>
              </div>
              <p className="pf-note small" data-pf>9+ payment gateways · Push notifications · Multi-language</p>
            </div>

            {/* Right: one image that explains the product (generated in Canva) inside a glass frame */}
            <div className="pf-right">
              <span className="pf-glow" aria-hidden="true"></span>
              <div className="pf-visual glass-frame" id="heroFrame">
                <img id="heroConcept" src="/buysell/img/hero-overview-real.webp" width="760" height="570" alt="What you get with TDBuySell, shown with real screens: the Android app home, the admin panel's ads list on a laptop, the customer website and an in-app buyer-seller chat, all connected to one shared backend." />
                <span className="ov-tag ov-admin"><i>1</i>Admin panel<small>you approve &amp; manage</small></span>
                <span className="ov-tag ov-android"><i>2</i>Android app<small>sellers post ads</small></span>
                <span className="ov-tag ov-ios"><i>3</i>iOS app<small>buyers chat &amp; deal</small></span>
                <span className="ov-tag ov-web"><i>4</i>Customer website<small>everyone browses</small></span>
                <span className="ov-hub">One backend, everything in sync</span>
              </div>

              <div className="stores glass" id="heroStores">
                <div className="stores-label"><b>Available on both platforms</b><span>Try the live demo apps on your phone</span></div>
                <a className="store" href="https://play.google.com/store/apps/details?id=com.tdbysell.com" target="_blank" rel="noopener noreferrer">
                  <svg className="store-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d4ff" d="M3.6 1.8 13.3 12l-9.7 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1z" /><path fill="#00f076" d="M16.6 8.7 13.3 12 3.6 1.8c.2-.1.5-.1.8 0z" /><path fill="#ff3a44" d="M16.6 15.3 4.4 22.2c-.3.1-.6.1-.8 0L13.3 12z" /><path fill="#ffd400" d="m20.4 10.8-3.8-2.1L13.3 12l3.3 3.3 3.8-2.1c.9-.5.9-1.9 0-2.4z" /></svg>
                  <span><small>Get it on</small>Google Play</span>
                </a>
                <a className="store" href="https://testflight.apple.com/join/hr2EAER4" target="_blank" rel="noopener noreferrer">
                  <svg className="store-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0f1530" d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.3 0 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.2 3-2.5 1-1.4 1.3-2.7 1.4-2.8-.1 0-2.7-1-2.7-4zM14 5.2c.7-.8 1.2-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4z" /></svg>
                  <span><small>Download on the</small>App Store</span>
                </a>
              </div>
            </div>
          </div>
        </section>
);

export default Hero;
