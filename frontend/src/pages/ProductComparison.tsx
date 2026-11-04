import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProjectPlans, type SubscriptionPlan } from "../api/plans.ts";
import {
  getProject,
  getProjectPath,
  getProjectSlug,
  type Project,
} from "../api/projects.ts";
import Footer from "../components/Footer/Footer.tsx";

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

const featureName = (feature: NonNullable<SubscriptionPlan["features"]>[number]) =>
  (typeof feature === "string" ? feature : feature.name).trim();

const formatMoney = (value: string) => {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "Price unavailable";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

const formatDuration = (days: number) => {
  const duration = Number(days);
  if (!Number.isFinite(duration) || duration <= 0) return "No expiry";
  return `${duration} ${duration === 1 ? "day" : "days"}`;
};

const ComparisonMark = ({ included }: { included: boolean }) => (
  <span
    className={`fc-mark ${included ? "yes" : "no"}`}
    aria-label={included ? "Included" : "Not included"}
  >
    {included ? (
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
    ) : (
      <svg
        width="10"
        height="10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    )}
  </span>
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

const ProductComparison = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Project | null>(null);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [requestError, setRequestError] = useState<{
    projectId: string;
    message: string;
  } | null>(null);
  const [requestKey, setRequestKey] = useState(0);
  const [showToTop, setShowToTop] = useState(false);

  useLayoutEffect(() => {
    const viewport = document.head.querySelector<HTMLMetaElement>(
      'meta[name="viewport"]',
    );
    const previousViewport = viewport?.content;
    viewport?.setAttribute("content", "width=1280");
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
    ];
    const addedLinks: HTMLLinkElement[] = [];

    resources.forEach(({ key, href }) => {
      if (document.head.querySelector(`link[data-approved-page="${key}"]`)) {
        return;
      }
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.dataset.approvedPage = key;
      document.head.appendChild(link);
      addedLinks.push(link);
    });

    return () => {
      if (viewport && previousViewport) viewport.content = previousViewport;
      document.body.classList.remove("compare-page");
      addedLinks.forEach((link) => link.remove());
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const requestedSlug = slug ?? "";
    const request = slug
      ? getProject(slug, controller.signal).then(async (loadedProduct) => [
        loadedProduct,
        await getProjectPlans(loadedProduct.id, controller.signal),
      ] as const)
      : Promise.reject(new Error("Product not found."));

    request
      .then(([loadedProduct, loadedPlans]) => {
        setProduct(loadedProduct);
        setPlans(loadedPlans);
        setRequestError(null);
      })
      .catch((requestError: unknown) => {
        if (
          requestError instanceof DOMException &&
          requestError.name === "AbortError"
        ) {
          return;
        }
        setRequestError({
          projectId: requestedSlug,
          message:
            requestError instanceof Error
              ? requestError.message
              : "Unable to load product plans.",
        });
      });

    return () => controller.abort();
  }, [requestKey, slug]);

  useEffect(() => {
    if (!product || !slug || getProjectSlug(product) === slug) return;
    navigate(`${getProjectPath(product)}/compare`, { replace: true });
  }, [navigate, product, slug]);

  useEffect(() => {
    const handleScroll = () => setShowToTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    const featureLabels = new Map<string, string>();

    // Define plan hierarchy
    const getPlanRank = (name: string): number => {
      const planName = name.toLowerCase();

      if (/\bstarter\b/.test(planName)) return 1;
      if (/\bpro\b/.test(planName)) return 2;
      if (/\bpremium\b/.test(planName)) return 3;

      return 999;
    };

    // Preserve existing feature row order
    plans.forEach((plan) => {
      (plan.features ?? []).forEach((feature) => {
        const label = featureName(feature);
        if (!label) return;

        const key = label.toLocaleLowerCase();

        if (!featureLabels.has(key)) {
          featureLabels.set(key, label);
        }
      });
    });

    // Sort plans: Starter -> Pro -> Premium
    const sortedPlans = [...plans].sort(
      (a, b) =>
        getPlanRank(a.plan_name) -
        getPlanRank(b.plan_name)
    );

    // Inherit features from lower-level plans
    const inheritedFeatureKeys = new Set<string>();

    const comparisonPlans: ComparisonPlan[] = sortedPlans.map(
      (plan) => {
        const featureKeys = new Set<string>(
          inheritedFeatureKeys
        );

        (plan.features ?? []).forEach((feature) => {
          const label = featureName(feature);
          if (!label) return;

          const key = label.toLocaleLowerCase();

          featureKeys.add(key);
        });

        // Pass current features to higher-level plans
        featureKeys.forEach((key) => {
          inheritedFeatureKeys.add(key);
        });

        return {
          ...plan,
          featureKeys,
        };
      }
    );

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
      features: Array.from(featureLabels.entries()).reverse(),
      featuredIndex,
    };
  }, [plans]);
  const productPath = product
    ? getProjectPath(product)
    : `/products/${encodeURIComponent(slug ?? "")}`;
  const error = requestError?.projectId === (slug ?? "")
    ? requestError.message
    : "";
  const isLoading =
    !error && (!product || getProjectSlug(product) !== (slug ?? ""));
  const featuredPlan = comparison.plans[comparison.featuredIndex];
  const tableStyle = {
    "--plan-count": Math.max(comparison.plans.length, 1),
    "--table-min-width": `${Math.max(760, 220 + comparison.plans.length * 180)}px`,
  } as CSSProperties;

  return (
    <>
      <div className="compare-page">
        <header className="fc-top">
          <div className="wrap fc-top-inner">
            <Link to={productPath} className="fc-back">
              ← Back to {product?.name || "Product"}
            </Link>
            <Link to={`${productPath}#pricing`} className="btn btn-dark fc-top-btn">
              View Pricing
            </Link>
          </div>
        </header>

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
                    <b>{isLoading ? "—" : comparison.plans.length}</b>
                    {comparison.plans.length === 1 ? "Plan" : "Plans"}
                  </span>
                  <span className="chip stat"><b>Live</b>Pricing</span>
                  <span className="chip stat is-accent">
                    <span className="dot" />Features compared side by side
                  </span>
                </div>
              </div>
              <div className="stack gap-16">
                <p className="lead">
                  See exactly what each plan includes, then choose the option
                  that best fits your launch.
                </p>
                <div className="btn-row">
                  {featuredPlan ? (
                    <Link
                      to={`/checkout/auth?project=${product?.id ?? ""}&plan=${featuredPlan.id}`}
                      className="btn btn-dark"
                    >
                      Choose {featuredPlan.plan_name} →
                    </Link>
                  ) : (
                    <Link to={`${productPath}#pricing`} className="btn btn-dark">
                      View Plans →
                    </Link>
                  )}
                  <Link to={`${productPath}#demo`} className="btn btn-outline">
                    Explore Live Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <main className="wrap fc-wrap">
          <div
            className="fc-table"
            role="table"
            aria-label={`${product?.name || "Product"} plan comparison`}
            aria-busy={isLoading}
            style={tableStyle}
          >
            {isLoading ? (
              <div className="fc-status" role="status">
                <span className="fc-loader" />
                <strong>Loading plans</strong>
                <p>Fetching the latest prices and features…</p>
              </div>
            ) : error ? (
              <div className="fc-status" role="alert">
                <strong>Unable to load plans</strong>
                <p>{error}</p>
                <button
                  type="button"
                  className="fc-retry"
                  onClick={() => {
                    setProduct(null);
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
                  {comparison.plans.map((plan, index) => {
                    const isFeatured =
                      comparison.plans.length > 1 &&
                      index === comparison.featuredIndex;
                    return (
                      <div
                        key={plan.id}
                        className={`fc-plan${isFeatured ? " is-pop" : ""}`}
                        role="columnheader"
                      >
                        <span className="fc-num">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="fc-name">{plan.plan_name}</span>
                        <span className="fc-price">
                          {formatMoney(plan.plan_price)}
                        </span>
                        <span className="fc-tag">
                          {formatDuration(plan.plan_duration)}
                        </span>
                        <Link
                          className={`fc-btn${isFeatured ? " primary" : ""}`}
                          to={`/checkout/auth?project=${product?.id ?? ""}&plan=${plan.id}`}
                          aria-label={`Buy the ${plan.plan_name} plan`}
                        >
                          Buy Now
                        </Link>
                      </div>
                    );
                  })}
                </div>
                <div className="fc-group">Plan features</div>
                {comparison.features.length > 0 ? (
                  comparison.features.map(([key, label]) => (
                    <div className="fc-row" role="row" key={key}>
                      <span className="fc-feature">{label}</span>
                      {comparison.plans.map((plan, index) => (
                        <span
                          key={plan.id}
                          className={`fc-cell${comparison.plans.length > 1 &&
                            index === comparison.featuredIndex
                            ? " is-pop"
                            : ""
                            }`}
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
                Tell us about your marketplace idea and we’ll suggest the plan
                that fits your budget, timeline, and launch goals.
              </p>
            </div>
            <div className="team-grid">
              {salesTeam.map((member) => (
                <div className="team-card" key={member.phoneValue}>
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
          </section>
        </main>
      </div>

      <Footer />
      <button
        type="button"
        className={`to-top${showToTop ? " is-visible" : ""}`}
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
