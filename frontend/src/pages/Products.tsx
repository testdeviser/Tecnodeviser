import "./storeStyles";
import { formatPrice, usePricingCurrency } from "../context/PricingCurrencyContext";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import BuySellHeader from "./BuySellNew/components/BuySellHeader.tsx";
import "./BuySellNew/buysell-page.css";
import "./BuySellNew/buysell-new.css";
import "./BuySellNew/buysell-compare.css";
import "./products-page.css";
import {
  getProjectPath,
  getProjectSlug,
  getProjects,
  type Project,
} from "../api/projects.ts";
import globeIcon from "../assets/images/globe2.png";
import googlePlayIcon from "../assets/images/googleplay_logo_icon_147281.webp";
import appleIcon from "../assets/images/apple-logo.png";
import { getProjectPlans, type SubscriptionPlan } from "../api/plans";
import { getDisplayErrorMessage } from "../utils/errors.ts";
import { ArrowRight, BookOpen, Code2, MonitorPlay, Plus, Wrench } from "lucide-react";
import { storeLinks } from "../components/StoreHeader/storeLinks.ts";
import { allFaqGroups } from "../data/storeFaqs.data.ts";

// Dedicated product pages hosted on this site take precedence over API links.
const siteLandingPages: Record<string, string> = {
  "deviser-product-configurator": "/products/smart-product-configurator",
};

// Ratings from the product's WordPress.org page (checked 18 Dec 2026), by key prefix.
// Used only while our own API has no reviews for the product; update when they change.
const wordpressRatings: Record<string, { rating: number; count: number }> = {
  DPCON: { rating: 5, count: 2 },
};

const countFormatter = new Intl.NumberFormat("en-IN", {
  notation: "compact",
  maximumFractionDigits: 1,
});

// "₹4,000.00" -> "₹4,000", as on the BuySell page
const shortPrice = (text: string) => text.replace(/\.00$/, "");

const NEW_LOOK_FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap";

// The four sort choices ("" = by name)
const SORT_OPTIONS = [
  { value: "", label: "Name" },
  { value: "low", label: "Price: Low To High" },
  { value: "high", label: "Price: High To Low" },
  { value: "popularity", label: "Most Popular" },
];

// Trust strip under the hero. Each point matches what the store FAQ says.
const TRUST_POINTS = [
  { icon: MonitorPlay, title: "Live demos", text: "Try web, app and admin demos first" },
  { icon: Code2, title: "Source code", text: "Included with selected plans" },
  { icon: Wrench, title: "Installation help", text: "We help you set up and go live" },
  { icon: BookOpen, title: "Docs & support", text: "Guides plus a team to talk to" },
];

const HOW_IT_WORKS = [
  { title: "Pick a product", text: "Browse the store, try the live demo and compare the plans." },
  { title: "Choose your plan", text: "Add the plan that fits your business to the cart and check out." },
  { title: "We help you set up", text: "Our team helps install and configure the product for you." },
  { title: "Launch your business", text: "Go live faster than building from scratch, with support when you need it." },
];

// A few common questions from the store FAQ (src/data/storeFaqs.data.ts).
const FAQ_PREVIEW_QUESTIONS = [
  "Can I try a product before I buy it?",
  "Is the source code included?",
  "Do you help with installation?",
  "Can you customise a product for my business?",
];
const faqPreview = FAQ_PREVIEW_QUESTIONS
  .map((question) => allFaqGroups.flatMap((group) => group.items).find((item) => item.q === question))
  .filter((item): item is NonNullable<typeof item> => Boolean(item));

// "TDBUYSELL" and "TDBuySell" count as the same text, so a code is not shown as a description.
const sameText = (a?: string | null, b?: string | null) =>
  Boolean(a && b) && a!.replace(/[^a-z0-9]/gi, "").toLowerCase() === b!.replace(/[^a-z0-9]/gi, "").toLowerCase();

const getPrice = (value?: string | null) => {
  if (value === null || value === undefined || value.trim() === "") return null;
  const price = Number(value);
  return Number.isFinite(price) ? price : null;
};

const Products = () => {
  const { currency } = usePricingCurrency();
  const [products, setProducts] = useState<Project[]>([]);
  const [plansByProduct, setPlansByProduct] = useState<Record<number, SubscriptionPlan[]>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestKey, setRequestKey] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  // The BuySell page's fonts, only while this page is open
  useLayoutEffect(() => {
    const key = "products-new-look-fonts";
    if (document.head.querySelector(`link[data-page-font="${key}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = NEW_LOOK_FONTS;
    link.dataset.pageFont = key;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    getProjects(controller.signal)
      .then(async (items) => {
        const results = await Promise.allSettled(items.map((item) => getProjectPlans(item.id, controller.signal)));
        if (controller.signal.aborted) return;
        setProducts(items);
        setPlansByProduct(Object.fromEntries(results.map((result, index) => [items[index].id, result.status === "fulfilled" ? result.value : []])));
      })
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === "AbortError") {
          return;
        }

        setError(getDisplayErrorMessage(requestError, "Unable to load products."));
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [requestKey]);

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(
          products
            .map((product) => product.category?.trim())
            .filter((category): category is string => Boolean(category)),
        ),
      ).sort(),
    ],
    [products],
  );

  // Price shown on each card: the cheapest paid plan. A free plan's price (0) is only
  // shown when the product has no paid plan.
  const lowestPlans = useMemo(() => {
    const result: Record<number, { plan: SubscriptionPlan; price: number; hasFree: boolean }> = {};
    if (!currency) return result;
    for (const product of products) {
      const priced = (plansByProduct[product.id] ?? [])
        .map((plan) => ({ plan, price: getPrice(currency === "USD" ? plan.plan_price_usd : plan.plan_price) }))
        .filter((item): item is { plan: SubscriptionPlan; price: number } => item.price !== null && item.price >= 0)
        .sort((a, b) => a.price - b.price);
      const paid = priced.filter((item) => item.price > 0);
      const shown = paid[0] ?? priced[0];
      if (!shown) continue;
      result[product.id] = {
        ...shown,
        hasFree: paid.length > 0 && paid.length < priced.length,
      };
    }
    return result;
  }, [products, plansByProduct, currency]);

  const filteredProducts = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return products
      .filter((product) => {
        const matchesSearch = [product.name, product.description, product.key_prefix]
          .some((value) => value?.toLowerCase().includes(searchTerm));
        const matchesCategory =
          selectedCategory === "All" || product.category === selectedCategory;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sort === "low" || sort === "high") {
          const aPrice = lowestPlans[a.id]?.price ?? null;
          const bPrice = lowestPlans[b.id]?.price ?? null;

          if (aPrice === null && bPrice === null) return 0;
          if (aPrice === null) return 1;
          if (bPrice === null) return -1;
          return sort === "low" ? aPrice - bPrice : bPrice - aPrice;
        }

        if (sort === "popularity") return b.sales_count - a.sales_count;
        return a.name.localeCompare(b.name);
      });
  }, [products, search, selectedCategory, sort, lowestPlans]);

  const handleCategory = (category: string) => {
    setSelectedCategory(category);
    setFilterOpen(false);
  };

  const handleRetry = () => {
    setIsLoading(true);
    setError("");
    setRequestKey((key) => key + 1);
  };

  const categoryOptions = (radioName: string) => (
    <div className="bsl-cats">
      {categories.map((category) => (
        <label key={category} className="bsl-cat">
          <input
            type="radio"
            name={radioName}
            checked={selectedCategory === category}
            onChange={() => handleCategory(category)}
          />
          <span>{category}</span>
        </label>
      ))}
    </div>
  );

  const storeIcon = "bsl-store";


  return (
    <>
      <div className="bsc bsl">
        <div className="bsc-bg" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="bsp bsp-contents">
          <BuySellHeader />
        </div>

        <section className="bsl-hero">
          <div className="bsl-wrap">
            <span className="bsl-kicker">Browse · Buy · Launch</span>
            <h1 className="h1">
              Our <span className="grad-text">Products</span>
            </h1>
            <p className="lead">
              Ready-to-launch digital products and business solutions built
              by Techno Deviser. Pick a product, choose your plan, and get
              started faster.
            </p>
            <ul className="bsl-trust" aria-label="Why buy from Techno Deviser">
              {TRUST_POINTS.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="bsl-trust-ic"><Icon aria-hidden="true" /></span>
                  <span>
                    <b>{title}</b>
                    <small>{text}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bsl-list">
          <div className="bsl-wrap">
            <div className="bsl-bar">
              <h2 className="bsl-count">
                All products
                {!isLoading && !error && (
                  <span
                    className="bsl-count-n"
                    aria-label={`Showing ${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"}`}
                  >
                    {filteredProducts.length}
                  </span>
                )}
              </h2>

              {categories.length > 1 && (
                <button type="button" onClick={() => setFilterOpen(true)} className="bsl-filter-btn">
                  Filter
                </button>
              )}

              <label className="bsl-sort">
                <span>Sort by</span>
                <span className="bsl-select">
                  <select value={sort} onChange={(event) => setSort(event.target.value)}>
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value || "name"} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </label>
            </div>

            <input
              hidden
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <div className={categories.length > 1 ? "bsl-body has-cats" : "bsl-body"}>
              {categories.length > 1 && (
                <aside className="bsl-side">
                  <h2>Categories</h2>
                  {categoryOptions("category")}
                </aside>
              )}

              <div className="bsl-grid">
                {isLoading ? (
                  [0, 1, 2].map((card) => (
                    <div key={card} className="bsl-card is-wait" role={card === 0 ? "status" : undefined} aria-label={card === 0 ? "Loading products" : undefined} aria-busy="true">
                      <div className="bsl-media" />
                      <div className="bsl-line w60" />
                      <div className="bsl-line w30" />
                      <div className="bsl-line w45 tall" />
                    </div>
                  ))
                ) : error ? (
                  <div className="bsl-msg" role="alert">
                    <p>{error}</p>
                    <button type="button" onClick={handleRetry} className="bsl-btn">
                      Try Again
                    </button>
                  </div>
                ) : filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => {
                    const lowestPlan = lowestPlans[product.id];
                    const price = lowestPlan?.price ?? null;
                    const siteLandingPage = siteLandingPages[getProjectSlug(product)] ||
                      (product.key_prefix === "DPCON" ? "/products/smart-product-configurator" : null);
                    const productPath = siteLandingPage || getProjectPath(product);
                    // Pages on this site open from the image itself; only outside links get a hover icon.
                    const landingUrl = siteLandingPage ? null : product.landing_page_url || null;
                    const image = product.images?.[0];
                    const wordpressRating = product.review_count > 0 ? undefined : wordpressRatings[product.key_prefix ?? ""];
                    const reviewCount = wordpressRating?.count ?? product.review_count;
                    const rating = Math.min(5, Math.max(0, wordpressRating?.rating ?? (Number(product.overall_rating) || 0)));
                    const filledStars = Math.round(rating);

                    return (
                      <article key={product.id} className="bsl-card">
                        <div className="bsl-media">
                          {image ? (
                            <Link to={productPath} className="block">
                              <img src={image} alt={product.name} />
                            </Link>
                          ) : (
                            <div className="bsl-noimg" aria-label={`${product.name} image unavailable`}>
                              {product.name.charAt(0).toUpperCase()}
                            </div>
                          )}

                          {(landingUrl || product.google_play_url || product.apple_app_store_url) && (
                            <div className="bsl-stores">
                              {landingUrl &&
                                (landingUrl.startsWith("/") ? (
                                  <Link to={landingUrl} className={storeIcon}>
                                    <img src={globeIcon} alt={`Visit ${product.name}`} />
                                  </Link>
                                ) : (
                                  <a href={landingUrl} target="_blank" rel="noopener noreferrer" className={storeIcon}>
                                    <img src={globeIcon} alt={`Visit ${product.name}`} />
                                  </a>
                                ))}
                              {product.google_play_url && (
                                <a href={product.google_play_url} target="_blank" rel="noopener noreferrer" className={storeIcon}>
                                  <img src={googlePlayIcon} alt={`Get ${product.name} on Google Play`} />
                                </a>
                              )}
                              {product.apple_app_store_url && (
                                <a href={product.apple_app_store_url} target="_blank" rel="noopener noreferrer" className={storeIcon}>
                                  <img src={appleIcon} alt={`Download ${product.name} on the App Store`} />
                                </a>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="bsl-info">
                          <h2>
                            <Link to={productPath}>{product.name}</Link>
                          </h2>

                          {product.description &&
                            !sameText(product.description, product.name) &&
                            !sameText(product.description, product.key_prefix) && (
                              <p className="bsl-desc">{product.description}</p>
                            )}

                          {(product.category || product.google_play_url || product.apple_app_store_url) && (
                            <ul className="bsl-tags" aria-label="Product details">
                              {product.category && <li className="is-cat">{product.category}</li>}
                              {product.google_play_url && <li>Android</li>}
                              {product.apple_app_store_url && <li>iOS</li>}
                            </ul>
                          )}

                          <div className="bsl-meta">
                            <span className="bsl-rating" title={wordpressRating ? "Rating on WordPress.org" : undefined}>
                              <span className="bsl-stars" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
                                {"★".repeat(filledStars)}
                                <span className="off">{"★".repeat(5 - filledStars)}</span>
                              </span>
                              <b>{rating.toFixed(1)}</b> ({countFormatter.format(reviewCount)})
                            </span>
                            <span className="bsl-sales">{product.sales_count.toLocaleString("en-IN")} sales</span>
                          </div>

                          <div className="bsl-foot">
                            <div className="bsl-price">
                              {price !== null && <small>Starting at · {lowestPlan?.plan.plan_name} plan</small>}
                              <b>{shortPrice(formatPrice(price, currency))}</b>
                              {lowestPlan?.hasFree && lowestPlan.plan.plan_duration === 365 && <span className="bsl-per"> / year</span>}
                            </div>
                            <Link to={productPath} className="bsl-btn">
                              More Info <i aria-hidden="true">→</i>
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <div className="bsl-msg">
                    <p>No Products Found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* How buying works */}
        <section className="bsl-more" aria-labelledby="bsl-how-title">
          <div className="bsl-wrap">
            <div className="bsl-head">
              <span className="bsl-kicker">How it works</span>
              <h2 id="bsl-how-title" className="h2">From idea to launch in four steps</h2>
            </div>
            <ol className="bsl-steps">
              {HOW_IT_WORKS.map((step, index) => (
                <li key={step.title}>
                  <span className="bsl-step-n">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="bsl-steps-link">
              <Link to={storeLinks.installation}>
                See how installation works <ArrowRight aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        {/* Common questions, from the store FAQ */}
        {faqPreview.length > 0 && (
          <section className="bsl-more" aria-labelledby="bsl-faq-title">
            <div className="bsl-wrap bsl-faq">
              <div className="bsl-head is-left">
                <span className="bsl-kicker">FAQ</span>
                <h2 id="bsl-faq-title" className="h2">Common questions</h2>
                <p>Quick answers before you buy. Find more on the FAQ page.</p>
                <Link to={storeLinks.support} className="bsl-btn is-light">
                  Visit Support Center <i aria-hidden="true">→</i>
                </Link>
              </div>
              <div className="bsl-faq-list">
                {faqPreview.map((item) => (
                  <details key={item.q}>
                    <summary>
                      {item.q}
                      <Plus aria-hidden="true" />
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Custom work call to action */}
        <section className="bsl-more is-last">
          <div className="bsl-wrap">
            <div className="bsl-cta">
              <div>
                <h2>Need something custom?</h2>
                <p>Tell us what you need and our team will shape a product around your business.</p>
              </div>
              <Link to={storeLinks.contact} className="bsl-btn is-white">
                Talk to us <i aria-hidden="true">→</i>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {filterOpen && (
        <div className="fixed inset-0 z-[9998] bg-black/40" onClick={() => setFilterOpen(false)} />
      )}

      {categories.length > 1 && (
        <div
          className={`fixed right-0 top-0 z-[9999] h-screen w-full max-w-[400px] overflow-y-auto bg-white p-[20px] transition-transform duration-300 ${filterOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="mb-[20px] flex items-center justify-between">
            <h2 className="m-0 text-[24px] font-normal leading-[32px] text-black">Filter</h2>
            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              className="text-[40px] leading-none text-black"
              aria-label="Close filters"
            >
              ×
            </button>
          </div>
          <div className="flex flex-col gap-[20px] rounded-[10px] bg-[#f1f1f1] p-[20px] max-lg:gap-[15px] max-lg:p-[15px]">
            <h2 className="m-0 text-[24px] font-normal leading-[32px] text-black">Categories</h2>
            {categoryOptions("mobile-category")}
          </div>
        </div>
      )}

      <StoreFooter />
    </>
  );
};

export default Products;
