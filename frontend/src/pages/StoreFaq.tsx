import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Search } from "lucide-react";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import StoreHeader from "../components/StoreHeader/StoreHeader.tsx";
import { storeLinks } from "../components/StoreHeader/storeLinks.ts";
import {
  allFaqGroups,
  generalFaqGroups,
  productFaqGroups,
  type FaqGroup,
} from "../data/storeFaqs.data.ts";

// Store FAQ page (/products/faq). Content lives in src/data/storeFaqs.data.ts;
// adding a product there adds its filter and section here.

const ALL = "all";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaqGroups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  ),
};

// Stable id per question, safe for use in element ids.
const itemKey = (groupId: string, question: string) =>
  `${groupId}-${question.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

const StoreFaq = () => {
  const [activeGroup, setActiveGroup] = useState(ALL);
  const [search, setSearch] = useState("");
  const [openItems, setOpenItems] = useState<Set<string>>(
    () => new Set([itemKey(allFaqGroups[0].id, allFaqGroups[0].items[0].q)]),
  );

  const searchTerm = search.trim().toLowerCase();

  const visibleGroups = useMemo<FaqGroup[]>(
    () =>
      allFaqGroups
        .filter((group) => activeGroup === ALL || group.id === activeGroup)
        .map((group) => ({
          ...group,
          items: searchTerm
            ? group.items.filter((item) =>
                `${item.q} ${item.a}`.toLowerCase().includes(searchTerm),
              )
            : group.items,
        }))
        .filter((group) => group.items.length > 0),
    [activeGroup, searchTerm],
  );

  const resultCount = visibleGroups.reduce((total, group) => total + group.items.length, 0);

  const toggleItem = (key: string) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const filterButton = (id: string, label: string, count: number) => {
    const active = activeGroup === id;
    return (
      <button
        key={id}
        type="button"
        aria-pressed={active}
        onClick={() => setActiveGroup(id)}
        className={`flex w-full cursor-pointer items-center justify-between gap-[12px] rounded-[12px] border-0 px-[16px] py-[11px] text-left font-['DM_Sans'] text-[16px] leading-[22px] transition-all duration-300 max-lg:w-auto max-lg:shrink-0 max-lg:rounded-full max-lg:px-[18px] max-lg:py-[9px] max-sm:text-[15px] ${
          active
            ? "bg-gradient-to-r from-[#047AF9] to-[#00C3D3] font-medium text-white shadow-[0_10px_24px_-14px_rgba(4,122,249,0.9)]"
            : "bg-transparent text-[#111111]/75 hover:bg-[#047AF9]/[0.07] hover:text-[#111111] max-lg:bg-white max-lg:shadow-[inset_0_0_0_1px_rgba(17,17,17,0.12)]"
        }`}
      >
        <span>{label}</span>
        <span
          className={`grid min-w-[26px] place-items-center rounded-full px-[7px] text-[13px] leading-[22px] max-lg:hidden ${
            active ? "bg-white/25 text-white" : "bg-[#047AF9]/[0.08] text-[#047AF9]"
          }`}
        >
          {count}
        </span>
      </button>
    );
  };

  return (
    <>
      <StoreHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ================= HERO (matches the store Products page) ================= */}
      <section className="abt-main-scn relative overflow-hidden">
        <div className="container mx-auto w-full max-w-[960px] px-5 max-sm:px-[15px]">
          <div className="abt_lft-section flex w-full flex-col items-center gap-4 pt-[50px] pb-[40px] max-lg:pt-[40px] max-lg:pb-[30px] max-md:gap-[10px] max-md:pt-[30px] max-md:pb-[25px]">
            <div className="tech-text_outer flex w-fit rounded-full border border-[#01BDD0] px-5 py-[7px] max-md:px-4 max-md:py-[5px] max-sm:px-[12px] max-sm:py-[4px]">
              <span className="bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text font-['Instrument_Sans'] text-[14px] font-normal leading-[18px] tracking-[0.5px] text-transparent max-sm:text-[12px] max-sm:leading-[14px]">
                HELP CENTER • FAQ
              </span>
            </div>

            <div className="flex flex-col items-center gap-3 max-sm:gap-2">
              <h1 className="m-0 text-center font-['Instrument_Sans'] text-[44px] font-bold leading-[120%] text-[#111111] max-xl:text-[40px] max-lg:text-[36px] max-md:text-[30px] max-sm:text-[28px] max-xs:text-[26px]">
                Frequently Asked Questions
              </h1>

              <p className="m-0 max-w-[640px] text-balance text-center font-['DM_Sans'] text-[18px] font-normal leading-[28px] text-[#111111cc] max-lg:text-[17px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                Answers about our products, plans, payments, licensing and
                support. Can&apos;t find what you need? Our team is happy to help.
              </p>
            </div>

            <label className="relative mt-[10px] w-full max-w-[560px] max-sm:mt-[6px]">
              <span className="sr-only">Search questions</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-[20px] top-1/2 h-[19px] w-[19px] -translate-y-1/2 text-[#111111]/45"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  // A search always looks across every topic.
                  setSearch(event.target.value);
                  setActiveGroup(ALL);
                }}
                placeholder="Search questions..."
                className="m-0 box-border h-[54px] w-full rounded-full border border-[#111111]/15 bg-white pl-[52px] pr-[22px] font-['DM_Sans'] text-[16px] leading-[24px] text-[#111111] shadow-[0_10px_30px_-18px_rgba(33,126,185,0.45)] outline-none transition-colors placeholder:text-[#111111]/45 hover:border-[#217EB9]/50 focus:border-[#217EB9] max-sm:h-[48px]"
              />
            </label>
          </div>
        </div>
      </section>

      {/* ================= FAQ CONTENT ================= */}
      <section className="pt-[10px] pb-[120px] max-xl:pb-[100px] max-lg:pb-[80px] max-md:pb-[60px] max-sm:pb-[50px]">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-[300px_minmax(0,1fr)] items-start gap-[40px] px-[40px] max-xl:grid-cols-[260px_minmax(0,1fr)] max-xl:gap-[30px] max-lg:grid-cols-1 max-lg:gap-[24px] max-lg:px-[20px] max-sm:px-[15px]">
          {/* Sidebar: topic filters + contact card */}
          <aside className="sticky top-[110px] flex flex-col gap-[20px] max-lg:static">
            <nav
              aria-label="FAQ topics"
              className="flex flex-col gap-[4px] rounded-[16px] border border-[#217EB9]/10 bg-white p-[12px] shadow-[0_2px_12px_rgba(17,17,17,0.04)] max-lg:-mx-[20px] max-lg:flex-row max-lg:gap-[8px] max-lg:overflow-x-auto max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden max-lg:rounded-none max-lg:border-0 max-lg:bg-transparent max-lg:px-[20px] max-lg:py-[2px] max-lg:shadow-none max-sm:-mx-[15px] max-sm:px-[15px]"
            >
              {filterButton(ALL, "All Questions", allFaqGroups.reduce((n, g) => n + g.items.length, 0))}

              <p className="m-0 px-[16px] pt-[12px] pb-[4px] font-['Instrument_Sans'] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#111111]/45 max-lg:hidden">
                Store
              </p>
              {generalFaqGroups.map((group) => filterButton(group.id, group.title, group.items.length))}

              {productFaqGroups.length > 0 && (
                <p className="m-0 px-[16px] pt-[12px] pb-[4px] font-['Instrument_Sans'] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#111111]/45 max-lg:hidden">
                  Products
                </p>
              )}
              {productFaqGroups.map((group) => filterButton(group.id, group.title, group.items.length))}
            </nav>

            <div className="relative overflow-hidden rounded-[16px] bg-gradient-to-br from-[#047AF9] to-[#00C3D3] p-[24px] text-white max-lg:hidden">
              <span aria-hidden="true" className="absolute -right-[40px] -top-[40px] h-[140px] w-[140px] rounded-full bg-white/10" />
              <h2 className="relative m-0 font-['Instrument_Sans'] text-[22px] font-semibold leading-[28px]">
                Still have questions?
              </h2>
              <p className="relative m-0 mt-[8px] font-['DM_Sans'] text-[15px] leading-[22px] text-white/85">
                Talk to our team about plans, installation or a custom setup.
              </p>
              <Link
                to={storeLinks.contact}
                className="relative mt-[18px] inline-flex items-center gap-[8px] rounded-full bg-white px-[20px] py-[9px] font-['DM_Sans'] text-[15px] font-medium leading-[22px] text-[#047AF9] transition-transform duration-300 hover:-translate-y-[2px]"
              >
                Contact Us
                <ArrowRight aria-hidden="true" className="h-[16px] w-[16px]" />
              </Link>
            </div>
          </aside>

          {/* Question groups */}
          <div className="flex min-w-0 flex-col gap-[48px] max-lg:gap-[36px]">
            {searchTerm && resultCount > 0 && (
              <p className="m-0 -mb-[24px] font-['DM_Sans'] text-[16px] leading-[24px] text-[#111111]/70" role="status">
                {`Showing ${resultCount} ${resultCount === 1 ? "question" : "questions"} for "${search.trim()}"`}
              </p>
            )}

            {visibleGroups.length === 0 && (
              <div className="rounded-[16px] border border-[#217EB9]/10 bg-white px-[24px] py-[40px] text-center">
                <p className="m-0 font-['DM_Sans'] text-[18px] leading-[26px] text-[#111111]">
                  We couldn&apos;t find an answer for that.
                </p>
                <div className="mt-[16px] flex flex-wrap justify-center gap-[12px]">
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveGroup(ALL);
                    }}
                    className="cursor-pointer rounded-full border border-[#111111]/15 bg-white px-[20px] py-[9px] text-[16px] leading-[22px] text-[#111111] transition-colors hover:border-[#217EB9]/50"
                  >
                    Clear Search
                  </button>
                  <Link
                    to={storeLinks.contact}
                    className="rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-[20px] py-[9px] text-[16px] font-medium leading-[22px] text-white"
                  >
                    Ask Our Team
                  </Link>
                </div>
              </div>
            )}

            {visibleGroups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-[110px]">
                <div className="mb-[18px] flex flex-wrap items-end justify-between gap-[12px] border-b border-[#217EB9]/15 pb-[14px]">
                  <div>
                    <h2
                      id={`${group.id}-title`}
                      className="m-0 font-['Instrument_Sans'] text-[28px] font-semibold leading-[36px] text-[#111111] max-md:text-[24px] max-md:leading-[32px]"
                    >
                      {group.title}
                    </h2>
                    <p className="m-0 mt-[4px] font-['DM_Sans'] text-[16px] leading-[24px] text-[#111111]/65 max-sm:text-[15px]">
                      {group.description}
                    </p>
                  </div>
                  {group.productPath && (
                    <Link
                      to={group.productPath}
                      className="inline-flex items-center gap-[6px] rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-[18px] py-[8px] font-['DM_Sans'] text-[15px] font-medium leading-[22px] text-white transition-all duration-300 hover:-translate-y-[2px]"
                    >
                      View Product
                      <ArrowRight aria-hidden="true" className="h-[16px] w-[16px]" />
                    </Link>
                  )}
                </div>

                <div className="flex flex-col gap-[12px]">
                  {group.items.map((item) => {
                    const key = itemKey(group.id, item.q);
                    const open = openItems.has(key) || Boolean(searchTerm);
                    return (
                      <div
                        key={key}
                        className={`rounded-[16px] border bg-white transition-all duration-300 ${
                          open
                            ? "border-[#047AF9]/30 shadow-[0_16px_36px_-24px_rgba(4,122,249,0.55)]"
                            : "border-[#217EB9]/10 shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-[#217EB9]/30"
                        }`}
                      >
                        <h3 className="m-0">
                          <button
                            type="button"
                            id={`faq-q-${key}`}
                            aria-expanded={open}
                            aria-controls={`faq-a-${key}`}
                            onClick={() => toggleItem(key)}
                            className="flex w-full cursor-pointer items-center justify-between gap-[16px] border-0 bg-transparent px-[24px] py-[18px] text-left font-['Instrument_Sans'] text-[18px] font-semibold leading-[26px] text-[#111111] max-sm:gap-[12px] max-sm:px-[16px] max-sm:py-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
                          >
                            {item.q}
                            <span
                              className={`grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full transition-all duration-300 max-sm:h-[30px] max-sm:w-[30px] ${
                                open
                                  ? "rotate-45 bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white"
                                  : "bg-[#047AF9]/[0.08] text-[#047AF9]"
                              }`}
                            >
                              <Plus aria-hidden="true" className="h-[17px] w-[17px]" strokeWidth={2.6} />
                            </span>
                          </button>
                        </h3>
                        <div
                          id={`faq-a-${key}`}
                          role="region"
                          aria-labelledby={`faq-q-${key}`}
                          inert={!open}
                          className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
                          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                        >
                          <div className="overflow-hidden">
                            <div className="px-[24px] pb-[22px] max-sm:px-[16px] max-sm:pb-[16px]">
                              <p className="m-0 font-['DM_Sans'] text-[16px] leading-[26px] text-[#111111]/70 max-sm:text-[15px] max-sm:leading-[24px]">
                                {item.a}
                              </p>
                              {item.link && (
                                <Link
                                  to={item.link.to}
                                  className="mt-[10px] inline-flex items-center gap-[6px] font-['DM_Sans'] text-[15px] font-medium leading-[22px] text-[#047AF9] transition-colors hover:text-[#00A9C0]"
                                >
                                  {item.link.label}
                                  <ArrowRight aria-hidden="true" className="h-[15px] w-[15px]" />
                                </Link>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* Contact card for small screens (the sidebar card is hidden there) */}
            <div className="hidden rounded-[16px] bg-gradient-to-br from-[#047AF9] to-[#00C3D3] p-[24px] text-white max-lg:block max-sm:p-[20px]">
              <h2 className="m-0 font-['Instrument_Sans'] text-[22px] font-semibold leading-[28px]">
                Still have questions?
              </h2>
              <p className="m-0 mt-[8px] font-['DM_Sans'] text-[15px] leading-[22px] text-white/85">
                Talk to our team about plans, installation or a custom setup.
              </p>
              <Link
                to={storeLinks.contact}
                className="mt-[16px] inline-flex items-center gap-[8px] rounded-full bg-white px-[20px] py-[9px] font-['DM_Sans'] text-[15px] font-medium leading-[22px] text-[#047AF9]"
              >
                Contact Us
                <ArrowRight aria-hidden="true" className="h-[16px] w-[16px]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <StoreFooter />
    </>
  );
};

export default StoreFaq;
