import "./storeStyles";
import { formatPrice, usePricingCurrency } from "../context/PricingCurrencyContext";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { getProjectPlans, type SubscriptionPlan } from "../api/plans.ts";
import {
  CONFIGURATOR_SLUG,
  getComparePath,
  getProject,
  getProjectPath,
  getProjectSlug,
  getProjects,
  type Project,
} from "../api/projects.ts";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import BuySellHeader from "./BuySellNew/components/BuySellHeader.tsx";
import "./BuySellNew/buysell-page.css";
import "./BuySellNew/buysell-new.css";
import "./BuySellNew/buysell-compare.css";
import { getDisplayErrorMessage } from "../utils/errors.ts";

type ComparisonPlan = SubscriptionPlan & {
  featureKeys: Set<string>;
};

const salesTeam = [
  {
    initials: "AK",
    name: "Arjun Kapoor",
    role: "Head of Sales",
    phone: "+91 98765 43210",
    phoneValue: "+919876543210",
  },
  {
    initials: "RM",
    name: "Rahul Mehta",
    role: "Sales Executive",
    phone: "+91 98765 43211",
    phoneValue: "+919876543211",
  },
  {
    initials: "PS",
    name: "Priya Shah",
    role: "Sales Executive",
    phone: "+91 98765 43212",
    phoneValue: "+919876543212",
  },
];

const DEFAULT_SLUG = "buysell";

const NEW_LOOK_FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap";

const ComparisonShell = ({ children }: { children: ReactNode }) => (
  <div className="bsc">
    <div className="bsc-bg" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
    <div className="bsp bsp-contents">
      <BuySellHeader />
    </div>
    {children}
  </div>
);

const featureName = (feature: NonNullable<SubscriptionPlan["features"]>[number]) =>
  (typeof feature === "string" ? feature : feature.name).trim();

const formatDuration = (days: number) => {
  const duration = Number(days);
  if (!Number.isFinite(duration) || duration <= 0) return "No expiry";
  return `${duration} ${duration === 1 ? "day" : "days"}`;
};

const ComparisonMark = ({ included }: { included: boolean }) =>
  included ? (
    <span className="fc-mark yes" role="img" aria-label="Included">
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 12.5l5 5L20 6.5" />
      </svg>
    </span>
  ) : (
    // Short grey line (styled by .fc-mark.no), same as staging
    <span className="fc-mark no" role="img" aria-label="Not included" />
  );

const WhatsAppIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
    <path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.6-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z" />
  </svg>
);

// Holds the table's space while the plans load: the same cells as the real table, with grey bars
const SKELETON_PLANS = 4;
const SKELETON_ROWS = 20;

const TableSkeleton = () => (
  <>
    <div className="fc-status fc-sr" role="status">Loading plans</div>
    <div className="fc-header fc-skel" aria-hidden="true">
      <div className="fc-corner"><span className="pc-label">Features</span></div>
      {Array.from({ length: SKELETON_PLANS }, (_, plan) => (
        <div className="fc-plan" key={plan}>
          <span className="fc-name"><i /></span>
          <span className="fc-price"><i /></span>
          <span className="fc-btn" />
        </div>
      ))}
    </div>
    {Array.from({ length: SKELETON_ROWS }, (_, row) => (
      <div className="fc-row fc-skel" aria-hidden="true" key={row}>
        <span className="fc-feature"><i /></span>
        {Array.from({ length: SKELETON_PLANS }, (_, plan) => (
          <span className="fc-cell" key={plan}><span className="fc-mark" /></span>
        ))}
      </div>
    ))}
  </>
);

const ProductComparison = () => {
  const { currency } = usePricingCurrency();
  const [searchParams] = useSearchParams();
  const slug = searchParams.get("product") || DEFAULT_SLUG;
  const [products, setProducts] = useState<Project[]>([]);
  const navigate = useNavigate();
  const [product, setProduct] = useState<Project | null>(null);
  const [loadedSlug, setLoadedSlug] = useState("");
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [requestError, setRequestError] = useState<{
    projectId: string;
    message: string;
  } | null>(null);
  const [requestKey, setRequestKey] = useState(0);
  // The page shows once, in place: when its stylesheet, the product's name and the product choices are in
  const [stylesReady, setStylesReady] = useState(false);
  const [productSettled, setProductSettled] = useState(false);
  const [choicesSettled, setChoicesSettled] = useState(false);
  const [waitedLongEnough, setWaitedLongEnough] = useState(false);
  const isReady = waitedLongEnough || (stylesReady && productSettled && choicesSettled);
  const [showToTop, setShowToTop] = useState(false);
  const [teamIndex, setTeamIndex] = useState(0);
  const [teamPerView, setTeamPerView] = useState(2);
  const [teamPaused, setTeamPaused] = useState(false);
  const teamSwipeStart = useRef<number | null>(null);

  useLayoutEffect(() => {
    document.body.classList.add("compare-page");

    const resources = [
      {
        key: "product-comparison-font",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap",
      },
      {
        key: "product-comparison-styles",
        href: "/product-detail/css/styles.css",
      },
      {
        key: "product-comparison-dynamic-styles",
        href: "/product-detail/css/compare-dynamic.css",
      },
      { key: "product-comparison-new-look-fonts", href: NEW_LOOK_FONTS },
    ];
    const addedLinks: HTMLLinkElement[] = [];
    const pending: Promise<void>[] = [];
    let active = true;

    resources.forEach(({ key, href }) => {
      if (document.head.querySelector(`link[data-approved-page="${key}"]`)) {
        return;
      }
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.dataset.approvedPage = key;
      // fonts may arrive later; the layout only needs the two page stylesheets
      if (href.startsWith("/")) {
        pending.push(new Promise((resolve) => {
          link.onload = () => resolve();
          link.onerror = () => resolve();
        }));
      }
      document.head.appendChild(link);
      addedLinks.push(link);
    });

    void Promise.all(pending).then(() => {
      if (active) setStylesReady(true);
    });

    return () => {
      active = false;
      document.body.classList.remove("compare-page");
      addedLinks.forEach((link) => link.remove());
    };
  }, []);

  // Never keep the page hidden for long on a slow connection
  useEffect(() => {
    const timer = window.setTimeout(() => setWaitedLongEnough(true), 4_000);
    return () => window.clearTimeout(timer);
  }, []);

  // The product choices above the table; without them the page still compares the product in the link
  useEffect(() => {
    const controller = new AbortController();
    getProjects(controller.signal)
      .then((loaded) => setProducts(loaded.filter((item) => getProjectSlug(item) !== CONFIGURATOR_SLUG)))
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setChoicesSettled(true);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const requestedSlug = slug;
    const request = getProject(slug, controller.signal).then(async (loadedProduct) => {
      if (!controller.signal.aborted) {
        setProduct(loadedProduct);
        setProductSettled(true);
      }
      return [loadedProduct, await getProjectPlans(loadedProduct.id, controller.signal)] as const;
    });

    request
      .then(([loadedProduct, loadedPlans]) => {
        setProduct(loadedProduct);
        setPlans(loadedPlans);
        setLoadedSlug(requestedSlug);
        setRequestError(null);
      })
      .catch((requestError: unknown) => {
        if (
          requestError instanceof DOMException &&
          requestError.name === "AbortError"
        ) {
          return;
        }
        setProductSettled(true);
        setRequestError({
          projectId: requestedSlug,
          message: getDisplayErrorMessage(requestError, "Unable to load product plans."),
        });
      });

    return () => controller.abort();
  }, [requestKey, slug]);

  useEffect(() => {
    // A link by id (?product=2) becomes the product's own slug
    if (!product || loadedSlug !== slug || getProjectSlug(product) === slug) return;
    navigate(getComparePath(getProjectSlug(product)), { replace: true });
  }, [loadedSlug, navigate, product, slug]);

  useEffect(() => {
    const handleScroll = () => setShowToTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // "Talk to an Expert": slider at ≤1280px (2 per view, 1 on phones) as on staging;
  // on desktop the CSS shows a plain grid and ignores the transform
  useEffect(() => {
    const phoneQuery = window.matchMedia("(max-width: 767px)");
    const update = () => setTeamPerView(phoneQuery.matches ? 1 : 2);
    update();
    phoneQuery.addEventListener("change", update);
    return () => phoneQuery.removeEventListener("change", update);
  }, []);

  const teamPositions = Math.max(1, salesTeam.length - teamPerView + 1);
  const activeTeam = teamIndex % teamPositions;
  const goToTeam = (index: number) =>
    setTeamIndex(((index % teamPositions) + teamPositions) % teamPositions);

  useEffect(() => {
    if (teamPaused || teamPositions < 2) return;
    const timer = window.setInterval(
      () => setTeamIndex((index) => (index + 1) % teamPositions),
      5_000,
    );
    return () => window.clearInterval(timer);
  }, [teamPaused, teamPositions, teamIndex]);

  useEffect(() => {
    if (!product) return;
    const previousTitle = document.title;
    const nextTitle = `${product.name} | Compare Plans`;
    document.title = nextTitle;
    return () => {
      if (document.title === nextTitle) document.title = previousTitle;
    };
  }, [product]);

  const comparison = useMemo(() => {
    // Same rules as the product page's pricing table: cheapest plan first, one
    // row per feature in first-seen order, ✓ only where the plan lists it
    const featureLabels = new Map<string, string>();
    const sortedPlans = [...plans].sort(
      (first, second) =>
        (Number(first.plan_price) || 0) - (Number(second.plan_price) || 0),
    );

    sortedPlans.forEach((plan) => {
      (plan.features ?? []).forEach((feature) => {
        const label = featureName(feature);
        if (label && !featureLabels.has(label)) featureLabels.set(label, label);
      });
    });

    const comparisonPlans: ComparisonPlan[] = sortedPlans.map((plan) => ({
      ...plan,
      featureKeys: new Set(
        (plan.features ?? []).map(featureName).filter(Boolean),
      ),
    }));

    const featuredIndex = comparisonPlans.reduce(
      (bestIndex, plan, index) =>
        Number(plan.plan_price) >
          Number(comparisonPlans[bestIndex]?.plan_price)
          ? index
          : bestIndex,
      0,
    );

    return {
      plans: comparisonPlans,
      features: Array.from(featureLabels.entries()),
      featuredIndex,
    };
  }, [plans]);
  const productPath = product
    ? getProjectPath(product)
    : `/products/${encodeURIComponent(slug)}`;
  const error = requestError?.projectId === slug
    ? requestError.message
    : "";
  const isLoading =
    !error && loadedSlug !== slug;
  const featuredPlan = comparison.plans[comparison.featuredIndex];
  const featuredIncludesAll =
    comparison.plans.length > 1 &&
    comparison.features.length > 0 &&
    comparison.features.every(([key]) => featuredPlan?.featureKeys.has(key));
  const isFeatured = (index: number) =>
    comparison.plans.length > 1 && index === comparison.featuredIndex;
  const tableStyle = {
    "--plan-count": isLoading ? SKELETON_PLANS : Math.max(comparison.plans.length, 1),
  } as CSSProperties;

  return (
    <>
      <ComparisonShell>
      <div className={`compare-page${isReady ? "" : " is-waiting"}`}>
        <div className="hero-band">
          <div className="wrap hero-head-wrap">
            <div className="hero-head">
              <div className="hero-intro">
                <span className="eyebrow">Full Plan Comparison</span>
                <h1 className="h1">
                  Compare Every{" "}
                  <span className="grad-text">
                    {product?.name || "Product"} Plan
                  </span>{" "}
                  Side by Side.
                </h1>
                <div className="chips">
                  <span className="chip stat">
                    <b className="bsc-count">{isLoading ? "–" : comparison.plans.length}</b>
                    {comparison.plans.length === 1 ? "Plan" : "Plans"}
                  </span>
                  <span className="chip stat"><b>Live</b>Pricing</span>
                  <span className="chip stat is-accent">
                    <span className="dot" />
                    {featuredIncludesAll && featuredPlan
                      ? `${featuredPlan.plan_name} includes everything`
                      : "Features compared side by side"}
                  </span>
                </div>
              </div>
              <div className="stack gap-16">
                <Link to={productPath} className="fc-back bsc-back">
                  ← Back to {product?.name || "Product"}
                </Link>
                <p className="lead">
                  See exactly what each plan includes, from launch essentials to
                  complete branding, then pick the one that fits your launch.
                </p>
              </div>
            </div>
          </div>
        </div>

        <main className="wrap fc-wrap">
          <div className="stack pricing-head">
            <h2 className="h2">Compare What’s Included</h2>
            <p className="lead">
              Let our expert team handle your installation from start to finish.
              You get a secure, error-free setup, optimized for performance and
              configured for your server, so you save time, avoid technical
              issues and go live with confidence.
            </p>
            {products.length > 1 && (
              <nav className="bsc-products" aria-label="Choose a product to compare">
                {products.map((item) => {
                  const itemSlug = getProjectSlug(item);
                  return (
                    <Link key={item.id} to={getComparePath(itemSlug)} replace aria-current={itemSlug === slug ? "page" : undefined}>
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            )}
          </div>
          <div
            className="fc-table"
            role="table"
            aria-label={`${product?.name || "Product"} plan comparison`}
            aria-busy={isLoading}
            style={tableStyle}
          >
            {isLoading ? (
              <TableSkeleton />
            ) : error ? (
              <div className="fc-status" role="alert">
                <strong>Unable to load plans</strong>
                <p>{error}</p>
                <button
                  type="button"
                  className="fc-retry"
                  onClick={() => {
                    setProduct(null);
                    setLoadedSlug("");
                    setPlans([]);
                    setRequestError(null);
                    setRequestKey((value) => value + 1);
                  }}
                >
                  Try again
                </button>
              </div>
            ) : comparison.plans.length === 0 ? (
              <div className="fc-status" role="status">
                <strong>No plans available</strong>
                <p>There are currently no active plans to compare.</p>
              </div>
            ) : (
              <>
                <div className="fc-header" role="row">
                  <div className="fc-corner">
                    <span className="pc-label">Features</span>
                  </div>
                  {comparison.plans.map((plan, index) => (
                    <div
                      key={plan.id}
                      className={`fc-plan${isFeatured(index) ? " is-pop" : ""}`}
                      role="columnheader"
                    >
                      <span className="fc-name">{plan.plan_name}</span>
                      <span className="fc-price">
                        {formatPrice(currency === "USD" ? plan.plan_price_usd : plan.plan_price, currency)}
                      </span>
                      <Link
                        className={`fc-btn${isFeatured(index) ? " primary" : ""}`}
                        to={`/checkout?project=${product?.id ?? ""}&plan=${plan.id}`}
                        aria-label={`Buy the ${plan.plan_name} plan`}
                      >
                        Buy Now
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="fc-row" role="row">
                  <span className="fc-feature">Plan Duration</span>
                  {comparison.plans.map((plan, index) => (
                    <span
                      key={plan.id}
                      className={`fc-cell${isFeatured(index) ? " is-pop" : ""}`}
                      role="cell"
                    >
                      <span className="fc-duration">
                        {formatDuration(plan.plan_duration)}
                      </span>
                    </span>
                  ))}
                </div>
                {comparison.features.length > 0 ? (
                  comparison.features.map(([key, label]) => (
                    <div className="fc-row" role="row" key={key}>
                      <span className="fc-feature">{label}</span>
                      {comparison.plans.map((plan, index) => (
                        <span
                          key={plan.id}
                          className={`fc-cell${isFeatured(index) ? " is-pop" : ""}`}
                          role="cell"
                        >
                          <ComparisonMark included={plan.featureKeys.has(key)} />
                        </span>
                      ))}
                    </div>
                  ))
                ) : (
                  <div className="fc-status">
                    <strong>No features listed</strong>
                    <p>These plans do not have comparison features yet.</p>
                  </div>
                )}
              </>
            )}
          </div>

          <p className="fine-print fc-note">
            *Prices, durations, and included features are loaded from the current
            plan catalogue.
          </p>

          <section className="team">
            <div className="team-head">
              <div className="stack gap-14">
                <span className="team-pill">Talk to an Expert</span>
                <h2 className="h2">
                  Need help choosing a plan?<br />Our team is one call away.
                </h2>
              </div>
              <p className="lead team-lead">
                Tell us about your idea and we’ll suggest the plan
                that fits your budget, timeline and launch goals. Reach us by
                call or WhatsApp.
              </p>
            </div>
            <div
              className="slider team-slider"
              onMouseEnter={() => setTeamPaused(true)}
              onMouseLeave={() => setTeamPaused(false)}
              onPointerDown={(event) => {
                teamSwipeStart.current = event.clientX;
              }}
              onPointerUp={(event) => {
                if (teamSwipeStart.current === null) return;
                const distance = event.clientX - teamSwipeStart.current;
                if (Math.abs(distance) > 40) {
                  goToTeam(activeTeam + (distance < 0 ? 1 : -1));
                }
                teamSwipeStart.current = null;
              }}
            >
              <div className="slider-viewport">
                <div
                  className="slider-track team-grid"
                  style={{
                    transform: `translateX(calc(${-activeTeam} * (100% + 20px) / ${teamPerView}))`,
                  }}
                >
                  {salesTeam.map((member) => (
                    <div className="team-card slide" key={member.phoneValue}>
                      <span className="team-avatar">{member.initials}</span>
                      <div className="team-info">
                        <span className="team-name">{member.name}</span>
                        <span className="team-role">{member.role}</span>
                        <a className="team-phone" href={`tel:${member.phoneValue}`}>
                          {member.phone}
                        </a>
                      </div>
                      <a
                        className="team-wa"
                        href={`https://wa.me/${member.phoneValue.replace("+", "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat with ${member.name} on WhatsApp`}
                      >
                        <WhatsAppIcon />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              <div className="slider-controls" hidden={teamPositions < 2}>
                <div
                  className="slider-dots"
                  role="tablist"
                  aria-label="Choose team member"
                >
                  {Array.from({ length: teamPositions }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      role="tab"
                      className={index === activeTeam ? "is-active" : undefined}
                      aria-selected={index === activeTeam}
                      aria-label={`Show team member ${index + 1}`}
                      onClick={() => goToTeam(index)}
                    />
                  ))}
                </div>
                <div className="slider-arrows">
                  <button
                    type="button"
                    className="slider-arrow"
                    aria-label="Previous team member"
                    onClick={() => goToTeam(activeTeam - 1)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="slider-arrow"
                    aria-label="Next team member"
                    onClick={() => goToTeam(activeTeam + 1)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      </ComparisonShell>

      <StoreFooter />
      <button
        type="button"
        className={`to-top bsc-to-top${showToTop ? " is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  );
};

export default ProductComparison;
