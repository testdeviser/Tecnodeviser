import { useLayoutEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Search } from "lucide-react";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import BuySellHeader from "./BuySellNew/components/BuySellHeader.tsx";
import "./BuySellNew/buysell-page.css";
import "./BuySellNew/buysell-new.css";
import "./BuySellNew/buysell-compare.css";
import "./products-page.css";
import "./store-faq.css";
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

// The BuySell page's fonts (Inter Tight + Inter), shared with the Products page.
const NEW_LOOK_FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap";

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

  useLayoutEffect(() => {
    const key = "products-new-look-fonts";
    if (document.head.querySelector(`link[data-page-font="${key}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = NEW_LOOK_FONTS;
    link.dataset.pageFont = key;
    document.head.appendChild(link);
  }, []);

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
        className={`bsf-topic${active ? " is-on" : ""}`}
      >
        <span>{label}</span>
        <span className="bsf-topic-n">{count}</span>
      </button>
    );
  };

  const contactCard = (className: string) => (
    <div className={`bsf-help ${className}`}>
      <h2>Still have questions?</h2>
      <p>Talk to our team about plans, installation or a custom setup.</p>
      <Link to={storeLinks.contact} className="bsf-btn">
        Contact Us
        <ArrowRight aria-hidden="true" />
      </Link>
    </div>
  );

  return (
    <>
      <div className="bsc bsl bsf">
        <div className="bsc-bg" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="bsp bsp-contents">
          <BuySellHeader />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Hero, the same as the Products page */}
        <section className="bsl-hero">
          <div className="bsl-wrap">
            <span className="bsl-kicker">Help Center · FAQ</span>
            <h1 className="h1">
              Frequently Asked <span className="grad-text">Questions</span>
            </h1>
            <p className="lead">
              Answers about our products, plans, payments, licensing and
              support. Can&apos;t find what you need? Our team is happy to help.
            </p>

            <label className="bsf-search">
              <span className="sr-only">Search questions</span>
              <Search aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  // A search always looks across every topic.
                  setSearch(event.target.value);
                  setActiveGroup(ALL);
                }}
                placeholder="Search questions..."
              />
            </label>
          </div>
        </section>

        <section className="bsf-main">
          <div className="bsl-wrap bsf-layout">
            {/* Sidebar: topic filters + contact card */}
            <aside className="bsf-side">
              <nav aria-label="FAQ topics" className="bsf-topics">
                {filterButton(ALL, "All Questions", allFaqGroups.reduce((n, g) => n + g.items.length, 0))}

                <p className="bsf-topics-label">Store</p>
                {generalFaqGroups.map((group) => filterButton(group.id, group.title, group.items.length))}

                {productFaqGroups.length > 0 && <p className="bsf-topics-label">Products</p>}
                {productFaqGroups.map((group) => filterButton(group.id, group.title, group.items.length))}
              </nav>

              {contactCard("is-side")}
            </aside>

            {/* Question groups */}
            <div className="bsf-groups">
              {searchTerm && resultCount > 0 && (
                <p className="bsf-status" role="status">
                  {`Showing ${resultCount} ${resultCount === 1 ? "question" : "questions"} for "${search.trim()}"`}
                </p>
              )}

              {visibleGroups.length === 0 && (
                <div className="bsf-empty">
                  <p>We couldn&apos;t find an answer for that.</p>
                  <div className="bsf-empty-actions">
                    <button
                      type="button"
                      className="bsf-btn is-light"
                      onClick={() => {
                        setSearch("");
                        setActiveGroup(ALL);
                      }}
                    >
                      Clear Search
                    </button>
                    <Link to={storeLinks.contact} className="bsf-btn">
                      Ask Our Team
                    </Link>
                  </div>
                </div>
              )}

              {visibleGroups.map((group) => (
                <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="bsf-group">
                  <div className="bsf-group-head">
                    <div>
                      <h2 id={`${group.id}-title`}>{group.title}</h2>
                      <p>{group.description}</p>
                    </div>
                    {group.productPath && (
                      <Link to={group.productPath} className="bsf-btn">
                        View Product
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    )}
                  </div>

                  <div className="bsf-list">
                    {group.items.map((item) => {
                      const key = itemKey(group.id, item.q);
                      const open = openItems.has(key) || Boolean(searchTerm);
                      return (
                        <div key={key} className={`bsf-item${open ? " is-open" : ""}`}>
                          <h3>
                            <button
                              type="button"
                              id={`faq-q-${key}`}
                              aria-expanded={open}
                              aria-controls={`faq-a-${key}`}
                              onClick={() => toggleItem(key)}
                            >
                              {item.q}
                              <span className="bsf-plus">
                                <Plus aria-hidden="true" strokeWidth={2.6} />
                              </span>
                            </button>
                          </h3>
                          <div
                            id={`faq-a-${key}`}
                            role="region"
                            aria-labelledby={`faq-q-${key}`}
                            inert={!open}
                            className="bsf-answer"
                            style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                          >
                            <div>
                              <div className="bsf-answer-in">
                                <p>{item.a}</p>
                                {item.link && (
                                  <Link to={item.link.to} className="bsf-more">
                                    {item.link.label}
                                    <ArrowRight aria-hidden="true" />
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
              {contactCard("is-bottom")}
            </div>
          </div>
        </section>
      </div>

      <StoreFooter />
    </>
  );
};

export default StoreFaq;
