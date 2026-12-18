import type { useProductPurchase } from "../../../hooks/useProductPurchase.ts";
import { firstInstalledPlan } from "./plans.ts";

/** "Launch in 3 steps" card. Not on the page at the moment: kept so it can be put back. */
const LaunchSteps = ({ purchase }: { purchase: ReturnType<typeof useProductPurchase> }) => {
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
  );
};

export default LaunchSteps;
