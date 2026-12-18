import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { PurchasePlan } from "../../../hooks/useProductPurchase.ts";
import { cheapestPlan, planPrice } from "./plans.ts";

type Props = { plans: PurchasePlan[]; drawerOpen: boolean; onOpen: () => void; label?: string };

/** Desktop: a fixed right column with the plans card (opens the drawer) and the pre-sale contact. Appears once the hero has scrolled away; steps aside again for the site footer.
 *  Tablets and phones: the same job as a slim bar at the bottom of the screen. */
const PlansSide = ({ plans, drawerOpen, onOpen, label = "TDBuySell plans" }: Props) => {
  const sideRef = useRef<HTMLDivElement>(null);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const check = () => {
      const hero = document.getElementById("overview");
      const footer = document.querySelector("footer");
      const footerShowing =
        !!footer &&
        footer.getBoundingClientRect().top < window.innerHeight * 0.85;
      if (hero)
        setPastHero(
          hero.getBoundingClientRect().bottom < window.innerHeight * 0.35 &&
            !footerShowing,
        );
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  // starting position: off the right edge, vertically centred (GSAP owns the transform from here on)
  useLayoutEffect(() => {
    if (sideRef.current)
      gsap.set(sideRef.current, { xPercent: 110, yPercent: -50, autoAlpha: 0 });
  }, []);

  useLayoutEffect(() => {
    const side = sideRef.current;
    if (!side) return;
    const show = pastHero && !drawerOpen;
    const tween = gsap.to(side, {
      xPercent: show ? 0 : 110,
      autoAlpha: show ? 1 : 0,
      duration: show ? 0.6 : 0.35,
      ease: show ? "power3.out" : "power2.in",
    });
    return () => {
      tween.kill();
    };
  }, [pastHero, drawerOpen]);

  const cheapest = cheapestPlan(plans);
  const barOn = pastHero && !drawerOpen;

  return (
    <>
      <div className={`pbar ${barOn ? "is-on" : ""}`} aria-hidden={!barOn}>
        <div className="pbar-copy">
          <small>{label} from</small>
          <b>{cheapest ? planPrice(cheapest) : "…"}</b>
        </div>
        <a
          className="pbar-wa"
          href="https://wa.me/917814299777"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with our sales team on WhatsApp"
          tabIndex={barOn ? 0 : -1}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
            />
          </svg>
        </a>
        <button
          type="button"
          className="pbar-btn"
          aria-controls="pdrawer"
          aria-expanded={drawerOpen}
          onClick={onOpen}
          tabIndex={barOn ? 0 : -1}
        >
          View plans <i aria-hidden="true">→</i>
        </button>
      </div>
      <div
        className="pside"
        id="pside"
        ref={sideRef}
        style={{ visibility: "hidden" }}
      >
        <button
          className="ptab"
          type="button"
          aria-controls="pdrawer"
          aria-expanded={drawerOpen}
          aria-label={`View all ${label} and prices`}
          onClick={onOpen}
        >
          <span className="ptab-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="8" cy="8" r="1.6" fill="currentColor" />
            </svg>
          </span>
          <span className="ptab-head">Plans</span>
          <span className="ptab-rows">
            {plans.length === 0 &&
            [0, 1, 2, 3].map((n) => <span key={n} className="ptab-row ptab-row-wait" aria-hidden="true" />)}
          {plans.map((plan) => (
              <span
                key={plan.id}
                className={`ptab-row ${plan.name.toLowerCase() === "premium" ? "rec" : ""}`}
              >
                <span>{plan.name}</span>
                <b>{planPrice(plan)}</b>
              </span>
            ))}
          </span>
          <span className="ptab-more">
            View all plans <i aria-hidden="true">→</i>
          </span>
        </button>
        <div className="psup">
          <span className="psup-q">Have a pre-sale query?</span>
          <div className="psup-who">
            <span className="psup-av" aria-hidden="true">
              VM
            </span>
            <span className="psup-txt">
              <b>Vishnu Malhotra</b>
              <small>Pre-sale Consultant</small>
            </span>
          </div>
          <div className="psup-acts">
            <a
              className="psup-call"
              href="tel:+917814299777"
              aria-label="Call Vishnu Malhotra on +91 78142 99777"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              +91 78142 99777
            </a>
            <a
              className="psup-wa"
              href="https://wa.me/917814299777"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Vishnu Malhotra on WhatsApp"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default PlansSide;
