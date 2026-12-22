import "../storeStyles";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import StoreFooter from "../../components/StoreFooter/StoreFooter.tsx";
import { CurrencySelector } from "../../context/PricingCurrencyContext";
import { useProductPurchase } from "../../hooks/useProductPurchase.ts";
import { initBuySellAnimations } from "../BuySellNew/animations.ts";
import { getComparePath } from "../../api/projects.ts";
import BuySellHeader from "../BuySellNew/components/BuySellHeader.tsx";
import CountUpPrice from "../BuySellNew/components/CountUpPrice.tsx";
import PlansDrawer from "../BuySellNew/components/PlansDrawer.tsx";
import PlansSide from "../BuySellNew/components/PlansSide.tsx";
import { cheapestPlan } from "../BuySellNew/components/plans.ts";
import { AdminSection, CtaCase, CtaFinal, CtaPrice, Faq, Features, Hero, Launch, Parts, Payments, Revenue, Services, Support } from "./sections.tsx";
import "../BuySellNew/buysell-page.css";
import "../BuySellNew/buysell-new.css";
import "../BuySellNew/buysell-responsive.css";
import "./astrology-theme.css";
import "./astrology.css";

/**
 * Astrology product page (/products/astrology), in the same design as the BuySell page (pages/BuySellNew):
 * it shares that page's styles, animations, plan box and plans drawer. Its wording is in astrology.data.ts,
 * its colours in astrology-theme.css (from the live product, astrology.tdcatalog.com),
 * and plans and prices load from the license admin (product slug "astrology").
 */
const PRODUCT_SLUG = "astrology";
const PLANS_LABEL = "Astrology plans";

const noSubscribe = () => () => {};
const useIsClient = () => useSyncExternalStore(noSubscribe, () => true, () => false);

const AstrologyPage = () => {
  const purchase = useProductPurchase(PRODUCT_SLUG);
  const rootRef = useRef<HTMLDivElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isClient = useIsClient();
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  // The design's fonts, only while this page is open
  useLayoutEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap";
    link.dataset.pageFont = "astrology-fonts";
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    return initBuySellAnimations(rootRef.current);
  }, []);

  // Every "See plans" link in the sections opens the plans drawer
  const onPageClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target as Element).closest('a[href="#pricing"]')) return;
    event.preventDefault();
    openDrawer();
  };

  const cheapest = cheapestPlan(purchase.plans);

  return (
    <>
      <div className="bsp ast" ref={rootRef} onClick={onPageClick}>
        <div className="bg" aria-hidden="true">
          <span className="b1" />
          <span className="b2" />
          <span className="b3" />
          <span className="b4" />
        </div>
        <BuySellHeader />
        <main>
          <Hero purchase={purchase} />
          <Parts />
          <CtaCase />
          <Services />
          <Features />
          <AdminSection />
          <Revenue />
          <CtaPrice
            fromPrice={<CountUpPrice value={cheapest?.price ?? null} currency={cheapest?.currency ?? null} animate={false} />}
          />
          <Launch />
          <Payments />
          <Support />
          <Faq />
          <CtaFinal />
        </main>
        <CurrencySelector showAttribution={false} />
      </div>
      {isClient &&
        createPortal(
          <div className="bsp bsp-overlay ast">
            <PlansSide plans={purchase.plans} drawerOpen={drawerOpen} onOpen={openDrawer} label={PLANS_LABEL} />
            <PlansDrawer purchase={purchase} open={drawerOpen} onClose={closeDrawer} comparePath={getComparePath(PRODUCT_SLUG)} label={PLANS_LABEL} />
          </div>,
          document.body,
        )}
      <StoreFooter />
    </>
  );
};

export default AstrologyPage;
