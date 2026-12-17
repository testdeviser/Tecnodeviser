import type { PurchasePlan } from "../../../hooks/useProductPurchase.ts";
import { plansWith } from "../components/plans.ts";

/** The product image with its four parts explained around it; the numbers match the dots on the image. */
const Overview = ({ plans }: { plans: PurchasePlan[] }) => {
  const iosPlans = plansWith(plans, "iPhone App");
  const parts = [
    // left side of the image, then right
    { area: "android", title: "Android App", text: "Sellers post ads in minutes." },
    { area: "web", title: "Customer Website", text: "Everyone browses and searches, on any device." },
    { area: "admin", title: "Admin Panel", text: "Approve ads, and manage users and payments." },
    { area: "ios", title: "iOS App", text: "Buyers chat and close the deal.", note: iosPlans && `With ${iosPlans}` },
  ];

  return (
    <section className="ovw" id="system">
      <div className="wrap">
        <div className="sec-head">
          {/* no reveal here: this heading already shows at the bottom of the first screen */}
          <span className="eyebrow"><i></i>What you get</span>
          <h2 className="h2 is-still">One System. Four Parts. <b>Always in Sync.</b></h2>
        </div>
        <div className="ovw-grid">
          <div className="ovw-visual glass-frame" data-img>
            <img src="/buysell/img/hero-overview-real.webp" width="760" height="570" alt="What you get with TDBuySell, shown with real screens: the Android app home, the admin panel's ads list on a laptop, the customer website and an in-app buyer-seller chat, all connected to one shared backend." />
            {parts.map(({ area }, index) => (
              <i key={area} className={`ovw-dot at-${area}`} aria-hidden="true">{index + 1}</i>
            ))}
            <span className="ov-hub">One backend, everything in sync</span>
          </div>
          {parts.map(({ area, title, text, note }, index) => (
            <article key={area} className={`ovw-part is-${area}`} data-reveal>
              <i className="ovw-n" aria-hidden="true">{index + 1}</i>
              <h3>{title}</h3>
              <p>{text}</p>
              {note && <small>{note}</small>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Overview;
