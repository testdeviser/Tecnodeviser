/* Converted from design/buysell-redesign/index.html (section #ctaPrice). */
import type { ReactNode } from "react";

const CtaPrice = ({ fromPrice }: { fromPrice: ReactNode }) => (
    <section className="cta-sec" id="ctaPrice">
          <div className="wrap">
            <div className="cta-band" data-cta>
              <div className="cb-glow" aria-hidden="true"></div>
              <div className="cb-copy">
                <span className="cb-eyebrow">Apps + website + admin panel</span>
                <b>Start your marketplace from <em id="ctaFrom">{fromPrice}</em></b>
                <span>Full source code included on every plan with the Android app.</span>
              </div>
              <div className="cta-acts">
                <a className="btn btn-light js-open-plans" href="#pricing">Compare plans <span className="dot">→</span></a>
                <a className="btn btn-line" href="#demo">Try the demo again</a>
              </div>
            </div>
          </div>
        </section>
);

export default CtaPrice;
