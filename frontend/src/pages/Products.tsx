import { useState } from "react";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";

import buysell from "../assets/images/buysell.png";
import news from "../assets/images/news.png";
import astrology from "../assets/images/astrology.jpg";
import globeIcon from "../assets/images/globe2.png";
import googlePlayIcon from "../assets/images/googleplay_logo_icon_147281.webp";
import appleIcon from "../assets/images/apple-logo.png";


interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  sales: number;
  image: string;
  url: string;
}

const productData: Product[] = [
  {
    id: 1,
    title: "TD BuySell",
    category: "eCommerce",
    price: 1,
    oldPrice: 2,
    discount: "50% OFF",
    sales: 543,
    image: buysell,
    url: "/buysell",
  },
  {
    id: 2,
    title: "TD News",
    category: "Technology",
    price: 6500,
    oldPrice: 13000,
    discount: "50% OFF",
    sales: 546,
    image: news,
    // url: "https://technodeviser.com/news/",
      url: "#",
  },
  {
    id: 3,
    title: "TD Astrology",
    category: "Education",
    price: 13000,
    sales: 545,
    image: astrology,
    // url: "https://technodeviser.com/astrology/",
      url: "#",
  },
];

const categories = [
  "All",
  "eCommerce",
  "Education",
  "Technology",
];

const Products = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const filteredProducts = productData
    .filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "low") {
        return a.price - b.price;
      }

      if (sort === "high") {
        return b.price - a.price;
      }

      if (sort === "popularity") {
        return b.sales - a.sales;
      }

      return 0;
    });

  const handleCategory = (category: string) => {
    setSelectedCategory(category);
    setFilterOpen(false);
  };

  return (
    <>
      <Header />

      <section className=" py-[80px_120px] max-md:py-[50px] max-xl:py-[80px_100px] max-lg:py-[70px] max-sm:py-[50px] devtest">
        <div className="mx-auto w-full max-w-[1440px] px-[40px] max-sm:px-[15px] max-lg:px-[20px]">

          {/* TITLE */}
          <div className="mb-[50px] text-center max-xl:mb-[35px] max-lg:mb-[25px]">
            <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] text-center">
              Our Products
            </h1>
          </div>

          {/* TOP BAR */}
          <div className="flex items-center justify-end gap-[20px] max-md:justify-between">

            {/* MOBILE FILTER BUTTON */}
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className="hidden rounded-[5px] border border-black bg-white px-[20px] py-[11px] pr-[50px] text-[18px] font-normal leading-[24px] text-black capitalize bg-[url('/tecno-new/images/filter-svgrepo-com-1.svg')] bg-[length:21px] bg-[position:center_right_20px] bg-no-repeat max-md:block max-sm:h-[44px] max-sm:py-0" >
              Filter
            </button>

            {/* SORT */}
            <div className="flex items-center gap-[20px]">
              <span className="text-[18px] leading-[26px] text-black max-xs:hidden">
                Sort By:
              </span>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-[5px] border border-black bg-white px-[20px] py-[11px] text-[18px] leading-[26px] text-black outline-none [appearance:none] [background-image:url('/tecno-new/images/down-arrow.png')] [background-size:12px] [background-position:right_15px_center] [background-repeat:no-repeat] max-sm:h-[44px] max-sm:py-[0]"
              >
                <option value="">Select Filter</option>
                <option value="low">Price: Low To High</option>
                <option value="high">Price: High To Low</option>
                <option value="popularity">Most Popular</option>
              </select>
            </div>
          </div>

          {/* MAIN AREA */}
          <div className="mt-[15px] flex gap-[30px] border-t border-[#ddd]  pt-[50px] max-md:block max-lg:gap-[20px] max-lg:pt-[25px] max-sm:pt-[15px]">

            {/* DESKTOP FILTER */}
            <aside className="flex w-[350px] shrink-0 flex-col gap-[15px] max-lg:w-[280px] max-md:w-full max-md:pb-[20px] max-sm:pb-[15px]">

              {/* SEARCH */}
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="m-0 box-border w-full rounded-[5px] border border-black bg-white bg-[url('/tecno-new/images/search.svg')] bg-[length:25px] bg-[right_15px_center] bg-no-repeat px-[20px] py-[11px] pr-[55px] text-[18px] font-normal leading-[26px] text-black outline-none max-sm:h-[44px]"
              />

              {/* CATEGORY */}
              <div className="flex flex-col gap-[20px] rounded-[10px] bg-[#ddd] p-[20px] max-lg:p-[15px] max-lg:gap-[15px] max-md:hidden">

                <h3 className="m-0 text-[24px] font-normal leading-[32px] text-black">
                  Category&apos;s
                </h3>

                <div className="flex flex-col gap-[5px]">

                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex cursor-pointer items-center text-[18px] leading-[26px] text-black"
                    >
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => handleCategory(category)}
                        className="mr-[10px] h-[18px] w-[18px] accent-black"
                      />

                      <span>{category}</span>
                    </label>
                  ))}

                </div>
              </div>
            </aside>

            {/* PRODUCT GRID */}
            <div className="min-w-0 flex-1 max-lg:w-[calc(100%_-_300px)] max-md:w-full">
              <div className="grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-2  max-sm:gap-[15px] max-xs:grid-cols-1">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <div key={product.id} className="group relative overflow-hidden rounded-[10px] border border-[#f1f1f1] bg-white p-[20px] transition-all duration-300 hover:shadow-[0_5px_20px_rgba(0,0,0,0.1)] max-lg:p-[15px]" >
                      {/* IMAGE AREA */}
                      <div className="group relative overflow-hidden rounded-[5px]">
                        {/* PRODUCT IMAGE */}
                        <a href={product.url} target="_blank" rel="noopener noreferrer" className="block" >
                          <img src={product.image} alt={product.title} className="block aspect-[331/265] w-full object-cover transition-transform duration-300 group-hover:scale-110" />
                        </a>
                        {/* STORE ICON OVERLAY */}
                        <div className=" absolute inset-0 z-[5] flex items-center justify-center gap-[20px] bg-black/45 opacity-0 invisible transition-all duration-300 ease-in-out group-hover:visible group-hover:opacity-100 " >
                          {/* WEBSITE */}
                          <a href="https://technodeviser.com/buysell/#scrolling-section" target="_blank" rel="noopener noreferrer" className=" flex h-[55px] w-[55px] items-center justify-center rounded-full bg-white transition-all duration-300 hover:scale-110 " >
                            <img src={globeIcon} alt="Website" className="h-full w-full object-contain !transform-none" />
                          </a>
                          {/* GOOGLE PLAY */}
                          <a href="https://play.google.com/store/apps?hl=en_IN" target="_blank" rel="noopener noreferrer" className=" flex h-[55px] w-[55px] items-center justify-center rounded-full bg-white transition-all duration-300 hover:scale-110 " >
                            <img src={googlePlayIcon} alt="Google Play Store" className="h-full w-full object-contain !transform-none" />
                          </a>
                          {/* APPLE APP STORE */}
                          <a href="https://www.apple.com/in/app-store/" target="_blank" rel="noopener noreferrer" className=" flex h-[55px] w-[55px] items-center justify-center rounded-full bg-white transition-all duration-300 hover:scale-110 " >
                           <img src={appleIcon} alt="Apple App Store" className="h-full w-full object-contain !transform-none" />
                          </a>
                        </div>
                      </div>
                      {/* PRODUCT CONTENT */}
                      <div className="flex flex-col gap-[15px] pt-[15px]">
                        {/* TITLE */}
                        <h3 className="m-0 text-[20px] font-normal leading-[28px] text-black">
                          <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-black no-underline" >
                            {product.title}
                          </a>
                        </h3>

                        {/* PRICE + BUTTON */}
                        <div className="flex items-end justify-between gap-[10px] flex-wrap">

                          <div className="flex min-w-0 flex-1 flex-col gap-[5px] max-sm:w-full max-sm:min-w-full">

                            {/* DISCOUNT */}
                            {product.discount && (
                              <span className="absolute left-[0px] top-[0px] rounded-br-[10px] bg-[#b9213f] px-[10px] py-[5px] text-[14px] font-medium leading-[20px] text-white">
                                {product.discount}
                              </span>
                            )}

                            {/* PRICE */}
                            <div className="flex items-center gap-[10px]">

                              <span className="text-[18px] leading-[26px] text-black ">
                                ₹{product.price}.00
                              </span>

                              {product.oldPrice !== undefined && (
                                <del className="text-[14px] leading-[18px] text-[rgba(0,0,0,0.4)]">
                                  ₹{product.oldPrice}.00
                                </del>
                              )}

                            </div>

                            {/* SALES */}
                            <span className="text-[14px] leading-[18px] text-black">
                              {product.sales} sales
                            </span>

                            {/* RATING */}
                            <div className="flex items-center gap-[5px]">

                              <span className="text-[20px] text-yellow-400">
                                ★★★★★
                              </span>

                              <span className="text-[14px] leading-[18px] text-black">
                                (26.2k)
                              </span>

                            </div>

                          </div>

                          {/* MORE INFO */}
                          <a
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-6 py-2 text-[18px] font-medium text-white transition-all duration-300 hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-xl:px-[15px] max-sm:text-[16px] max-sm:leading-[24px]"
                          >
                            More Info
                          </a>

                        </div>
                      </div>

                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-[30px] text-center">
                    <p className="m-0 text-[20px] text-black">
                      No Products Found
                    </p>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MOBILE FILTER BACKDROP */}
      {filterOpen && (
        <div
          className="fixed inset-0 z-[9998] bg-black/40"
          onClick={() => setFilterOpen(false)}
        />
      )}

      {/* MOBILE FILTER */}
      <div
        className={`fixed right-0 top-0 z-[9999] h-screen w-full max-w-[400px] overflow-y-auto bg-white p-[20px] transition-transform duration-300 ${
          filterOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >

        <div className="mb-[20px] flex items-center justify-between">

          <h3 className="m-0 text-[24px] font-normal leading-[32px] text-black">
            Filter
          </h3>

          <button
            type="button"
            onClick={() => setFilterOpen(false)}
            className="text-[40px] leading-none text-black"
          >
            ×
          </button>

        </div>

        {/* MOBILE CATEGORY */}
        <div className="flex flex-col gap-[20px] rounded-[10px] bg-[#f1f1f1] p-[20px] max-lg:gap-[15px] max-lg:p-[15px]">

          <h3 className="m-0 text-[24px] font-normal leading-[32px] text-black">
            Category&apos;s
          </h3>

          <div className="flex flex-col gap-[8px]">

            {categories.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center text-[18px] leading-[26px] text-black"
              >
                <input
                  type="radio"
                  name="mobile-category"
                  checked={selectedCategory === category}
                  onChange={() => handleCategory(category)}
                  className="mr-[10px] h-[18px] w-[18px] accent-black"
                />

                <span>{category}</span>
              </label>
            ))}

          </div>
        </div>

      </div>

      <Footer />
    </>
  );
};

export default Products;