import "../storeStyles";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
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
import { AdminSection, Categories, CtaFinal, CtaLive, CtaPrice, Faq, Features, Hero, Launch, Parts, Reading, Revenue, Support } from "./sections.tsx";
import "../BuySellNew/buysell-page.css";
import "../BuySellNew/buysell-new.css";
import "../BuySellNew/buysell-responsive.css";
import "./tdnews-theme.css";
import "./tdnews.css";

/**
 * TD News product page (/products/tdnews), in the same design as the BuySell page (pages/BuySellNew):
 * it shares that page's styles, animations, plan box and plans drawer. Its wording is in tdnews.data.ts,
 * its colours in tdnews-theme.css (from the live product, news.tdcatalog.com).
 * Plans and prices load from the license admin (product slug "tdnews"). While that product is off there,
 * the page shows "Request a Price" in their place.
 */
const PRODUCT_SLUG = "tdnews";
const PLANS_LABEL = "TD News plans";

const noSubscribe = () => () => {};
const useIsClient = () => useSyncExternalStore(noSubscribe, () => true, () => false);

const TDNewsPage = () => {
  const purchase = useProductPurchase(PRODUCT_SLUG);
  const navigate = useNavigate();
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
    link.dataset.pageFont = "td-news-fonts";
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    return initBuySellAnimations(rootRef.current);
  }, []);

  // no such product in the license admin yet (or it has no plans). A failed request is different: it keeps "Try Again"
  const priced = purchase.isLoading || purchase.plans.length > 0 || (!!purchase.error && purchase.error !== "Product not found.");

  // Every "See plans" link in the sections opens the plans drawer, or the contact page while there are no plans
  const onPageClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target as Element).closest('a[href="#pricing"]')) return;
    event.preventDefault();
    if (priced) openDrawer();
    else navigate("/products/contact");
  };

  const cheapest = cheapestPlan(purchase.plans);

  return (
    <>
      <div className={`bsp tdn${priced ? "" : " tn-noplans"}`} ref={rootRef} onClick={onPageClick}>
        <div className="bg" aria-hidden="true">
          <span className="b1" />
          <span className="b2" />
          <span className="b3" />
          <span className="b4" />
        </div>
        <BuySellHeader />
        <main>
          <Hero purchase={purchase} priced={priced} />
          <Parts />
          <CtaLive priced={priced} />
          <Categories />
          <Features />
          <AdminSection />
          <Revenue />
          <CtaPrice
            priced={priced}
            fromPrice={<CountUpPrice value={cheapest?.price ?? null} currency={cheapest?.currency ?? null} animate={false} />}
          />
          <Launch />
          <Reading />
          <Support />
          <Faq />
          <CtaFinal priced={priced} />
        </main>
        <CurrencySelector showAttribution={false} />
      </div>
      {isClient && priced &&
        createPortal(
          <div className="bsp bsp-overlay tdn">
            <PlansSide plans={purchase.plans} drawerOpen={drawerOpen} onOpen={openDrawer} label={PLANS_LABEL} />
            <PlansDrawer purchase={purchase} open={drawerOpen} onClose={closeDrawer} comparePath={getComparePath(PRODUCT_SLUG)} label={PLANS_LABEL} />
          </div>,
          document.body,
        )}
      <StoreFooter />
    </>
  );
};

export default TDNewsPage;
