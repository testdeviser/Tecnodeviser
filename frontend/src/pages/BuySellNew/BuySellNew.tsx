import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import BuySellHeader from "./components/BuySellHeader.tsx";
import StoreFooter from "../../components/StoreFooter/StoreFooter.tsx";
import { CurrencySelector } from "../../context/PricingCurrencyContext";
import { useProductPurchase } from "../../hooks/useProductPurchase.ts";
import { initBuySellAnimations } from "./animations.ts";
import CountUpPrice from "./components/CountUpPrice.tsx";
import PlansDrawer from "./components/PlansDrawer.tsx";
import PlansSide from "./components/PlansSide.tsx";
import { cheapestPlan } from "./components/plans.ts";
import Hero from "./sections/Hero.tsx";
import Overview from "./sections/Overview.tsx";
import DemoHub from "./sections/DemoHub.tsx";
import CtaDemo from "./sections/CtaDemo.tsx";
import Orbit from "./sections/Orbit.tsx";
import Features from "./sections/Features.tsx";
import AdminSection from "./sections/AdminSection.tsx";
import Revenue from "./sections/Revenue.tsx";
import CtaPrice from "./sections/CtaPrice.tsx";
import Launch from "./sections/Launch.tsx";
import Payments from "./sections/Payments.tsx";
import Support from "./sections/Support.tsx";
import Faq from "./sections/Faq.tsx";
import CtaFinal from "./sections/CtaFinal.tsx";
import "./buysell-page.css";
import "./buysell-new.css";
import "./buysell-responsive.css";

/**
 * New TDBuySell product page (preview at /products/buysell-new), built from the approved design in
 * design/buysell-redesign. Prices, Add to cart and checkout come from useProductPurchase, which follows
 * the live product page step for step; the design's sections are static components animated by animations.ts.
 * The page never waits for the API: prices show "…" until the plans arrive, and the plans drawer
 * shows loading or an error with Try again.
 */
const PRODUCT_SLUG = "buysell";

// false while the page is prerendered at build time (no document there) and during hydration, true after
const noSubscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
const COMPARE_PATH = `/products/${PRODUCT_SLUG}/compare`;

const BuySellNew = () => {
  const purchase = useProductPurchase(PRODUCT_SLUG);
  const rootRef = useRef<HTMLDivElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isClient = useIsClient();
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  // The design's fonts, only while this page is open
  useLayoutEffect(() => {
    const key = "buysell-new-fonts";
    if (document.head.querySelector(`link[data-page-font="${key}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap";
    link.dataset.pageFont = key;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  // The page shows at once (only prices wait for the API); animations stop when the visitor leaves
  useEffect(() => {
    if (!rootRef.current) return;
    return initBuySellAnimations(rootRef.current);
  }, []);

  // Every "View plans" / "See plans" link in the sections opens the plans drawer
  const onPageClick = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as Element).closest('a[href="#pricing"]');
    if (!link) return;
    event.preventDefault();
    openDrawer();
  };

  const cheapest = cheapestPlan(purchase.plans);
  const fromPrice = (
    <CountUpPrice
      value={cheapest?.price ?? null}
      currency={cheapest?.currency ?? null}
      animate={false}
    />
  );

  return (
    <>
      <div className="bsp" ref={rootRef} onClick={onPageClick}>
        <div className="bg" aria-hidden="true">
          <span className="b1" />
          <span className="b2" />
          <span className="b3" />
          <span className="b4" />
        </div>
        <BuySellHeader />
        <main>
          <Hero purchase={purchase} />
          <Overview plans={purchase.plans} />
          <DemoHub />
          <CtaDemo />
          <Orbit />
          <Features />
          <AdminSection />
          <Revenue />
          <CtaPrice fromPrice={fromPrice} />
          <Launch />
          <Payments />
          <Support />
          <Faq />
          <CtaFinal />
        </main>
        <CurrencySelector showAttribution={false} />
      </div>
      {/* Fixed layers live at the top of the document, so the site header and footer can't paint over them */}
      {isClient &&
        createPortal(
          <div className="bsp bsp-overlay">
            <PlansSide
              plans={purchase.plans}
              drawerOpen={drawerOpen}
              onOpen={openDrawer}
            />
            <PlansDrawer
              purchase={purchase}
              open={drawerOpen}
              onClose={closeDrawer}
              comparePath={COMPARE_PATH}
            />
          </div>,
          document.body,
        )}
      <StoreFooter />
    </>
  );
};

export default BuySellNew;
