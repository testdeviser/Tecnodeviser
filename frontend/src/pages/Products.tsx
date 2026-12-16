import { formatPrice, usePricingCurrency } from "../context/PricingCurrencyContext";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import StoreHeader from "../components/StoreHeader/StoreHeader.tsx";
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

// Dedicated product pages hosted on this site take precedence over API links.
const siteLandingPages: Record<string, string> = {
  "deviser-product-configurator": "/products/smart-product-configurator",
};

const countFormatter = new Intl.NumberFormat("en-IN", {
  notation: "compact",
  maximumFractionDigits: 1,
});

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

  const lowestPlans = useMemo(() => {
    const result: Record<number, { plan: SubscriptionPlan; price: number }> = {};
    if (!currency) return result;
    for (const product of products) {
      for (const plan of plansByProduct[product.id] ?? []) {
        const price = getPrice(currency === "USD" ? plan.plan_price_usd : plan.plan_price);
        if (price !== null && price >= 0 && (!result[product.id] || price < result[product.id].price)) {
          result[product.id] = { plan, price };
        }
      }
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
    <div className="flex flex-col gap-[8px]">
      {categories.map((category) => (
        <label
          key={category}
          className="flex cursor-pointer items-center text-[18px] leading-[26px] text-black"
        >
          <input
            type="radio"
            name={radioName}
            checked={selectedCategory === category}
            onChange={() => handleCategory(category)}
            className="mr-[10px] h-[18px] w-[18px] accent-black"
          />
          <span>{category}</span>
        </label>
      ))}
    </div>
  );

  return (
    <>
      <StoreHeader />

      {/* ================= HERO BANNER (same style as Techno School, compact) ================= */}
      <section className="abt-main-scn relative overflow-hidden">
        <div className="container mx-auto w-full max-w-[960px] px-5 max-sm:px-[15px]">
          <div className="abt_lft-section flex w-full flex-col items-center gap-4 pt-[50px] pb-[40px] max-lg:pt-[40px] max-lg:pb-[30px] max-md:gap-[10px] max-md:pt-[30px] max-md:pb-[25px]">
            <div className="tech-text_outer flex w-fit rounded-full border border-[#01BDD0] px-5 py-[7px] max-md:px-4 max-md:py-[5px] max-sm:px-[12px] max-sm:py-[4px]">
              <span className="bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text font-['Instrument_Sans'] text-[14px] font-normal leading-[18px] tracking-[0.5px] text-transparent max-sm:text-[12px] max-sm:leading-[14px]">
                BROWSE • BUY • LAUNCH
              </span>
            </div>

            <div className="flex flex-col items-center gap-3 max-sm:gap-2">
              <h1 className="m-0 text-center font-['Instrument_Sans'] text-[44px] font-bold leading-[120%] text-[#111111] max-xl:text-[40px] max-lg:text-[36px] max-md:text-[30px] max-sm:text-[28px] max-xs:text-[26px]">
                Our Products
              </h1>

              <p className="m-0 max-w-[640px] text-balance text-center font-['DM_Sans'] text-[18px] font-normal leading-[28px] text-[#111111cc] max-lg:text-[17px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                Ready-to-launch digital products and business solutions built
                by Techno Deviser. Pick a product, choose your plan, and get
                started faster.
              </p>
            </div>
          </div>
        </div>

      </section>

      <section className="pt-[10px] pb-[120px] max-xl:pb-[100px] max-lg:pb-[80px] max-md:pb-[60px] max-sm:pb-[50px] devtest">
        <div className="mx-auto w-full max-w-[1440px] px-[40px] max-lg:px-[20px] max-sm:px-[15px]">
          <div className="flex flex-wrap items-center justify-between gap-x-[20px] gap-y-[12px] border-b border-[#217EB9]/15 pb-[20px] max-sm:pb-[15px]">
            <p className="m-0 font-['DM_Sans'] text-[16px] leading-[24px] text-[#111111]/70 max-sm:text-[14px] max-sm:leading-[20px]">
              {isLoading || error
                ? "\u00a0"
                : `Showing ${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"}`}
            </p>

            {categories.length > 1 && (
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                className="hidden h-[44px] rounded-full border border-[#111111]/15 bg-white bg-[url('/images/filter-svgrepo-com-1.svg')] bg-[length:18px] bg-[position:center_right_18px] bg-no-repeat px-[20px] pr-[46px] text-[16px] font-normal capitalize leading-[24px] text-[#111111] max-md:block"
              >
                Filter
              </button>
            )}

            <div className="ml-auto flex items-center gap-[12px]">
              <span className="text-[16px] leading-[24px] text-[#111111]/70 max-sm:hidden">Sort by:</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="h-[44px] w-[210px] cursor-pointer rounded-full border border-[#111111]/15 bg-white px-[20px] pr-[40px] text-[16px] leading-[24px] text-[#111111] outline-none transition-colors [appearance:none] [background-image:url('/images/down-arrow.png')] [background-position:right_18px_center] [background-repeat:no-repeat] [background-size:11px] hover:border-[#217EB9]/50 focus:border-[#217EB9] max-sm:h-[40px] max-sm:w-[180px] max-sm:text-[15px] max-xs:w-[165px]"
              >
                <option value="">Name</option>
                <option value="low">Price: Low To High</option>
                <option value="high">Price: High To Low</option>
                <option value="popularity">Most Popular</option>
              </select>
            </div>
          </div>
          <aside className="flex w-[350px] shrink-0 flex-col gap-[15px] max-lg:w-[280px] max-md:w-full max-md:pb-[20px] max-sm:pb-[15px]">
            <input
              hidden
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="m-0 box-border w-full rounded-[5px] border border-black bg-white bg-[url('/images/search.svg')] bg-[length:25px] bg-[right_15px_center] bg-no-repeat px-[20px] py-[11px] pr-[55px] text-[18px] font-normal leading-[26px] text-black outline-none max-sm:h-[44px]"
            />

            {categories.length > 1 && (
              <div className="flex flex-col gap-[20px] rounded-[10px] bg-[#ddd] p-[20px] max-lg:gap-[15px] max-lg:p-[15px] max-md:hidden">
                <h2 className="m-0 text-[24px] font-normal leading-[32px] text-black">Categories</h2>
                {categoryOptions("category")}
              </div>
            )}
          </aside>
          <div className="flex gap-[30px] pt-[30px] max-lg:gap-[20px] max-md:block max-sm:pt-[20px]">


            <div className="min-w-0 flex-1 max-lg:w-[calc(100%_-_300px)] max-md:w-full">
              <div className="grid grid-cols-3 gap-[24px] max-lg:gap-[20px] max-md:grid-cols-2 max-sm:gap-[15px] max-xs:grid-cols-1">
                {isLoading ? (
                  <div className="col-span-full grid grid-cols-3 gap-[24px] max-lg:gap-[20px] max-md:grid-cols-2 max-sm:gap-[15px] max-xs:grid-cols-1" role="status" aria-label="Loading products" aria-busy="true">
                    {[0, 1, 2].map((card) => (
                      <div key={card} aria-hidden="true" className="flex animate-pulse flex-col rounded-[16px] border border-[#217EB9]/10 bg-white p-[16px] shadow-[0_2px_12px_rgba(17,17,17,0.04)] motion-reduce:animate-none max-sm:rounded-[12px] max-sm:p-[12px]">
                        <div className="aspect-square w-full rounded-[10px] bg-[#e7f0f5]" />
                        <div className="mt-5 h-5 w-2/3 rounded bg-[#e7f0f5]" />
                        <div className="mt-3 h-3 w-1/3 rounded bg-[#e7f0f5]" />
                        <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#111111]/[0.06] pt-[14px]">
                          <div className="flex flex-1 flex-col gap-3">
                            <div className="h-5 w-1/2 rounded bg-[#e7f0f5]" />
                            <div className="h-3 w-2/3 rounded bg-[#e7f0f5]" />
                          </div>
                          <div className="h-10 w-28 rounded-full bg-[#e7f0f5]" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : error ? (
                  <div className="col-span-full py-[30px] text-center" role="alert">
                    <p className="m-0 text-[20px] text-black">{error}</p>
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="mt-[15px] rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-6 py-2 text-[18px] font-medium text-white"
                    >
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
                    const landingUrl = siteLandingPage || product.landing_page_url || null;
                    const image = product.images?.[0];
                    const rating = Math.min(5, Math.max(0, Number(product.overall_rating) || 0));
                    const filledStars = Math.round(rating);

                    return (
                      <article
                        key={product.id}
                        className="group relative flex flex-col overflow-hidden rounded-[16px] border border-[#217EB9]/10 bg-white p-[16px] shadow-[0_2px_12px_rgba(17,17,17,0.04)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_12px_30px_rgba(33,126,185,0.14)] max-sm:rounded-[12px] max-sm:p-[12px]"
                      >
                        <div className="group relative overflow-hidden rounded-[10px] bg-[#eef6fb]">
                          {image ? (
                            <Link
                              to={productPath}
                              className="block"
                            >
                              <img
                                src={image}
                                alt={product.name}
                                className="block h-auto w-full object-contain"
                              />
                            </Link>
                          ) : (
                            <div
                              className="flex aspect-[331/265] w-full items-center justify-center bg-gradient-to-br from-[#047AF9]/10 to-[#00C3D3]/20 text-[48px] font-bold text-[#047AF9]"
                              aria-label={`${product.name} image unavailable`}
                            >
                              {product.name.charAt(0).toUpperCase()}
                            </div>
                          )}

                          {(landingUrl || product.google_play_url || product.apple_app_store_url) && (
                            <div className="invisible absolute inset-0 z-[5] flex items-center justify-center gap-[20px] bg-black/45 opacity-0 transition-all duration-300 ease-in-out group-hover:visible group-hover:opacity-100">
                              {landingUrl &&
                                (landingUrl.startsWith("/") ? (
                                  <Link
                                    to={landingUrl}
                                    className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-white transition-all duration-300 hover:scale-110"
                                  >
                                    <img src={globeIcon} alt={`Visit ${product.name}`} className="h-full w-full object-contain !transform-none" />
                                  </Link>
                                ) : (
                                  <a
                                    href={landingUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-white transition-all duration-300 hover:scale-110"
                                  >
                                    <img src={globeIcon} alt={`Visit ${product.name}`} className="h-full w-full object-contain !transform-none" />
                                  </a>
                                ))}
                              {product.google_play_url && (
                                <a
                                  href={product.google_play_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-white transition-all duration-300 hover:scale-110"
                                >
                                  <img src={googlePlayIcon} alt={`Get ${product.name} on Google Play`} className="h-full w-full object-contain !transform-none" />
                                </a>
                              )}
                              {product.apple_app_store_url && (
                                <a
                                  href={product.apple_app_store_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-white transition-all duration-300 hover:scale-110"
                                >
                                  <img src={appleIcon} alt={`Download ${product.name} on the App Store`} className="h-full w-full object-contain !transform-none" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col gap-[12px] px-[4px] pt-[16px]">
                          <h2 className="m-0 font-['Instrument_Sans'] text-[20px] font-semibold leading-[28px] text-[#111111]">
                            <Link
                              to={productPath}
                              className="text-[#111111] no-underline transition-colors hover:text-[#047AF9]"
                            >
                              {product.name}
                            </Link>
                          </h2>

                          {product.description && product.description !== product.name && (
                            <p className="m-0 line-clamp-2 text-[15px] leading-[22px] text-[#111111]/65">{product.description}</p>
                          )}

                          <div className="mt-auto flex flex-wrap items-end justify-between gap-[10px] border-t border-[#111111]/[0.06] pt-[14px]">
                            <div className="flex min-w-0 flex-1 flex-col gap-[5px] max-sm:w-full max-sm:min-w-full">
                              <div className="flex flex-wrap items-center gap-[8px]">
                                <span className="text-[20px] font-semibold leading-[28px] text-[#111111]">
                                  {formatPrice(price, currency)}
                                </span>
                                {price !== null && <span className="text-[13px] leading-[20px] text-black/60">{lowestPlan?.plan.plan_name} plan</span>}
                              </div>
                              <span className="text-[14px] leading-[18px] text-black">
                                {product.sales_count.toLocaleString("en-IN")} sales
                              </span>
                              <div className="flex items-center gap-[5px]">
                                <span className="text-[20px] text-yellow-400" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
                                  {"★".repeat(filledStars)}
                                  <span className="text-gray-300">{"★".repeat(5 - filledStars)}</span>
                                </span>
                                <span className="text-[14px] leading-[18px] text-black">
                                  {rating.toFixed(1)} ({countFormatter.format(product.review_count)})
                                </span>
                              </div>
                            </div>

                            <Link
                              to={productPath}
                              className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-5 py-[9px] text-[16px] font-medium leading-[22px] text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3]"
                            >
                              More Info
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <div className="col-span-full py-[30px] text-center">
                    <p className="m-0 text-[20px] text-black">No Products Found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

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
