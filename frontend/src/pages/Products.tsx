import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer/Footer.tsx";
import Header from "../components/Header/Header.tsx";
import {
  getProjectPath,
  getProjects,
  type Project,
} from "../api/projects.ts";
import globeIcon from "../assets/images/globe2.png";
import googlePlayIcon from "../assets/images/googleplay_logo_icon_147281.webp";
import appleIcon from "../assets/images/apple-logo.png";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
});

const countFormatter = new Intl.NumberFormat("en-IN", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const getPrice = (value?: string | null) => {
  if (value === null || value === undefined || value.trim() === "") return null;
  const price = Number(value);
  return Number.isFinite(price) ? price : null;
};

const getDiscountPercentage = (product: Project) => {
  const percentage = Number(product.discount_percentage);
  return Number.isFinite(percentage) && percentage > 0 ? percentage : null;
};

const Products = () => {
  const [products, setProducts] = useState<Project[]>([]);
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
      .then(setProducts)
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === "AbortError") {
          return;
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load products.",
        );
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
          const aPrice = getPrice(a.starting_price);
          const bPrice = getPrice(b.starting_price);

          if (aPrice === null) return 1;
          if (bPrice === null) return -1;
          return sort === "low" ? aPrice - bPrice : bPrice - aPrice;
        }

        if (sort === "popularity") return b.sales_count - a.sales_count;
        return a.name.localeCompare(b.name);
      });
  }, [products, search, selectedCategory, sort]);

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
      <Header />

      <section className="py-[80px_120px] max-xl:py-[80px_100px] max-lg:py-[70px] max-md:py-[50px] max-sm:py-[50px] devtest">
        <div className="mx-auto w-full max-w-[1440px] px-[40px] max-lg:px-[20px] max-sm:px-[15px]">
          <div className="mb-[50px] text-center max-xl:mb-[35px] max-lg:mb-[25px]">
            <h1 className="m-0 text-center font-['Instrument_Sans'] text-[64px] font-bold leading-[120%] text-[#111111] max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">
              Our Products
            </h1>
          </div>

          <div className="flex items-center justify-end gap-[20px] max-md:justify-between">
            {categories.length > 1 && (
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                className="hidden rounded-[5px] border border-black bg-white bg-[url('/images/filter-svgrepo-com-1.svg')] bg-[length:21px] bg-[position:center_right_20px] bg-no-repeat px-[20px] py-[11px] pr-[50px] text-[18px] font-normal capitalize leading-[24px] text-black max-md:block max-sm:h-[44px] max-sm:py-0"
              >
                Filter
              </button>
            )}

            <div className="flex items-center gap-[20px]">
              <span className="text-[18px] leading-[26px] text-black max-xs:hidden">Sort By:</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="w-[210px] rounded-[5px] border border-black bg-white px-[20px] py-[11px] text-[18px] leading-[26px] text-black outline-none [appearance:none] [background-image:url('/images/down-arrow.png')] [background-position:right_15px_center] [background-repeat:no-repeat] [background-size:12px] max-sm:h-[44px] max-sm:py-0"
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
          <div className="mt-[15px] flex gap-[30px] border-t border-[#ddd] pt-[50px] max-lg:gap-[20px] max-lg:pt-[25px] max-md:block max-sm:pt-[15px]">


            <div className="min-w-0 flex-1 max-lg:w-[calc(100%_-_300px)] max-md:w-full">
              <div className="grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-2 max-sm:gap-[15px] max-xs:grid-cols-1">
                {isLoading ? (
                  <div className="col-span-full py-[30px] text-center" role="status">
                    <p className="m-0 text-[20px] text-black">Loading products...</p>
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
                    const price = getPrice(product.starting_price);
                    const discountPercentage = getDiscountPercentage(product);
                    const strikethroughPrice = discountPercentage === null
                      ? null
                      : getPrice(product.strikethrough_price);
                    const offerTag = discountPercentage === null
                      ? null
                      : product.offer_tag?.trim() && product.offer_tag.trim() !== "0"
                        ? product.offer_tag.trim()
                        : `${discountPercentage.toLocaleString("en-IN", { maximumFractionDigits: 2 })}% Off`;
                    const productPath = getProjectPath(product);
                    const image = product.images?.[0];
                    const rating = Math.min(5, Math.max(0, Number(product.overall_rating) || 0));
                    const filledStars = Math.round(rating);

                    return (
                      <article
                        key={product.id}
                        className="group relative overflow-hidden rounded-[10px] border border-[#f1f1f1] bg-white p-[20px] transition-all duration-300 hover:shadow-[0_5px_20px_rgba(0,0,0,0.1)] max-lg:p-[15px]"
                      >
                        <div className="group relative overflow-hidden rounded-[5px]">
                          {image ? (
                            <Link
                              to={productPath}
                              className="block"
                            >
                              <img
                                src={image}
                                alt={product.name}
                                className="block aspect-[331/265] w-full object-cover transition-transform duration-300 group-hover:scale-110"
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

                          {offerTag && (
                            <span className="absolute left-0 top-0 z-10 rounded-br-[10px] bg-[#b9213f] px-[10px] py-[5px] text-[14px] font-medium leading-[20px] text-white">
                              {offerTag}
                            </span>
                          )}

                          {(product.landing_page_url || product.google_play_url || product.apple_app_store_url) && (
                            <div className="invisible absolute inset-0 z-[5] flex items-center justify-center gap-[20px] bg-black/45 opacity-0 transition-all duration-300 ease-in-out group-hover:visible group-hover:opacity-100">
                              {product.landing_page_url && (
                                <a
                                  href={product.landing_page_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex h-[55px] w-[55px] items-center justify-center rounded-full bg-white transition-all duration-300 hover:scale-110"
                                >
                                  <img src={globeIcon} alt={`Visit ${product.name}`} className="h-full w-full object-contain !transform-none" />
                                </a>
                              )}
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

                        <div className="flex flex-col gap-[15px] pt-[15px]">
                          <h2 className="m-0 text-[20px] font-normal leading-[28px] text-black">
                            <Link
                              to={productPath}
                              className="text-black no-underline hover:text-[#047AF9] transition-colors"
                            >
                              {product.name}
                            </Link>
                          </h2>

                          {product.description && product.description !== product.name && (
                            <p className="m-0 text-[14px] leading-[20px] text-black/70">{product.description}</p>
                          )}

                          <div className="flex flex-wrap items-end justify-between gap-[10px]">
                            <div className="flex min-w-0 flex-1 flex-col gap-[5px] max-sm:w-full max-sm:min-w-full">
                              <div className="flex flex-wrap items-center gap-[8px]">
                                <span className="text-[18px] leading-[26px] text-black">
                                  {price === null ? "Contact for price" : currencyFormatter.format(price)}
                                </span>
                                {strikethroughPrice !== null && (
                                  <span className="text-[15px] leading-[22px] text-black/50 line-through">
                                    {currencyFormatter.format(strikethroughPrice)}
                                  </span>
                                )}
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
                              className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-6 py-2 text-[18px] font-medium text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:px-[15px] max-sm:text-[16px] max-sm:leading-[24px]"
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

      <Footer />
    </>
  );
};

export default Products;
