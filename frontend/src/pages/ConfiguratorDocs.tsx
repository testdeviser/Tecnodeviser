import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, Info, Lightbulb, Search, X } from "lucide-react";
import ConfiguratorHeader from "../components/Configurator/ConfiguratorHeader";
import ConfiguratorFooter from "../components/Configurator/ConfiguratorFooter";
import {
  DOCS_PATH,
  DOCS_VERSION,
  docPages,
  docPath,
  docSections,
  type DocBlock,
} from "../components/Configurator/docs/configuratorDocs.data";

// User guide: /products/smart-product-configurator/docs[/:slug]
// Desktop layout in three columns: page list on the left, the page in the middle, "On this page" on the right.
// Breakpoints: page list from lg (1201px), "On this page" from 1280px. Below lg the side columns are hidden and the page reads on its own.

const HEADER_OFFSET = 80; // height of the sticky ConfiguratorHeader on desktop

/** Renders **bold**, `code` and [label](slug) links inside a line of text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-[#0B1220]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="rounded-[6px] bg-[#F2ECE6] px-[6px] py-[2px] font-mono text-[0.88em] text-[#9A3F0C]">
              {part.slice(1, -1)}
            </code>
          );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <Link key={i} to={docPath(link[2])} className="font-semibold text-[#C2510F] underline decoration-[#D9631E]/40 underline-offset-[3px] hover:decoration-[#D9631E]">
              {link[1]}
            </Link>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function Block({ block, onZoom }: { block: DocBlock; onZoom: (src: string, alt: string) => void }) {
  switch (block.type) {
    case "p":
      return (
        <p className="m-0 text-[17px] leading-[1.75] text-[#3D4656]">
          <Inline text={block.text} />
        </p>
      );
    case "h3":
      return (
        <h2 id={block.id} className="m-0 scroll-mt-[110px] pt-[18px] text-[26px] font-bold leading-[1.25] tracking-[-0.01em] text-[#0B1220]">
          {block.text}
        </h2>
      );
    case "steps":
      return (
        <ol className="m-0 flex list-none flex-col gap-[12px] p-0">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-[14px] text-[17px] leading-[1.7] text-[#3D4656]">
              <span className="mt-[2px] flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full bg-[#D9631E]/10 text-[14px] font-bold text-[#C2510F]">
                {i + 1}
              </span>
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "list":
      return (
        <ul className="m-0 flex list-none flex-col gap-[10px] p-0">
          {block.items.map((item, i) => (
            <li key={i} className="relative pl-[22px] text-[17px] leading-[1.7] text-[#3D4656] before:absolute before:left-[4px] before:top-[12px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#D9631E]">
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-hidden rounded-[14px] border border-[#0F172A]/[0.08] bg-white">
          <table className="w-full border-collapse text-left text-[16px]">
            <thead>
              <tr className="bg-[#F7F2ED]">
                {block.head.map((cell) => (
                  <th key={cell} className="px-[20px] py-[13px] text-[14px] font-semibold uppercase tracking-[0.04em] text-[#5B6474]">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([first, second]) => (
                <tr key={first} className="border-t border-[#0F172A]/[0.07] align-top">
                  <td className="w-[34%] px-[20px] py-[13px] font-semibold text-[#0B1220]">
                    <Inline text={first} />
                  </td>
                  <td className="px-[20px] py-[13px] leading-[1.6] text-[#3D4656]">
                    <Inline text={second} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "img":
      return (
        <figure className="m-0">
          <button
            type="button"
            onClick={() => onZoom(block.src, block.alt)}
            className="block w-full cursor-zoom-in overflow-hidden rounded-[14px] border border-[#0F172A]/[0.08] bg-white p-0 shadow-[0_12px_32px_rgba(15,23,42,0.07)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(15,23,42,0.12)]"
            aria-label={`Enlarge screenshot: ${block.alt}`}
          >
            <img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" className="block h-auto w-full" />
          </button>
          {block.caption && (
            <figcaption className="mt-[10px] text-[15px] leading-[1.6] text-[#667085]">
              <Inline text={block.caption} />
            </figcaption>
          )}
        </figure>
      );
    case "callout": {
      const tip = block.tone === "tip";
      const Icon = tip ? Lightbulb : Info;
      return (
        <aside className={`flex gap-[14px] rounded-[14px] border px-[20px] py-[16px] ${tip ? "border-[#0F9488]/25 bg-[#0F9488]/[0.06]" : "border-[#D9631E]/25 bg-[#D9631E]/[0.06]"}`}>
          <Icon className={`mt-[3px] h-[20px] w-[20px] flex-none ${tip ? "text-[#0F9488]" : "text-[#D9631E]"}`} aria-hidden="true" />
          <p className="m-0 text-[16px] leading-[1.7] text-[#3D4656]">
            <span className={`mr-[6px] font-bold ${tip ? "text-[#0B7A70]" : "text-[#C2510F]"}`}>{tip ? "Tip:" : "Note:"}</span>
            <Inline text={block.text} />
          </p>
        </aside>
      );
    }
    case "faq":
      return (
        <dl className="m-0 flex flex-col gap-[14px]">
          {block.items.map((item) => (
            <div key={item.q} className="rounded-[14px] border border-[#0F172A]/[0.08] bg-white px-[22px] py-[18px]">
              <dt className="text-[18px] font-semibold text-[#0B1220]">{item.q}</dt>
              <dd className="m-0 mt-[6px] text-[16px] leading-[1.7] text-[#3D4656]">
                <Inline text={item.a} />
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}

/** Plain text of a page, for the sidebar filter. */
function pageText(blocks: DocBlock[]) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "p":
        case "callout":
        case "h3":
          return block.text;
        case "steps":
        case "list":
          return block.items.join(" ");
        case "table":
          return block.rows.flat().join(" ");
        case "img":
          return `${block.alt} ${block.caption ?? ""}`;
        case "faq":
          return block.items.map((item) => `${item.q} ${item.a}`).join(" ");
      }
    })
    .join(" ")
    .toLowerCase();
}

export default function ConfiguratorDocs() {
  const { slug } = useParams();
  const index = slug ? docPages.findIndex((page) => page.slug === slug) : 0;
  const page = docPages[index];

  const [filter, setFilter] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

  const headings = useMemo(
    () => (page ? page.blocks.filter((block): block is Extract<DocBlock, { type: "h3" }> => block.type === "h3") : []),
    [page],
  );

  const searchIndex = useMemo(
    () => new Map(docPages.map((p) => [p.slug, `${p.title} ${p.summary} ${pageText(p.blocks)}`.toLowerCase()])),
    [],
  );
  const query = filter.trim().toLowerCase();
  const visibleSections = docSections
    .map((section) => ({ ...section, pages: section.pages.filter((p) => !query || searchIndex.get(p.slug)!.includes(query)) }))
    .filter((section) => section.pages.length > 0);

  // Highlight the "On this page" entry for the heading nearest the top of the screen.
  useEffect(() => {
    if (!headings.length) return;
    const onScroll = () => {
      let current = headings[0].id;
      for (const heading of headings) {
        const el = document.getElementById(heading.id);
        if (el && el.getBoundingClientRect().top <= HEADER_OFFSET + 60) current = heading.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  if (!page) return <Navigate to={DOCS_PATH} replace />;

  const prev = docPages[index - 1];
  const next = docPages[index + 1];

  return (
    <div className="min-h-screen bg-[#FBF8F5] font-['Golos_Text']">
      <ConfiguratorHeader bordered />

      <div className="mx-auto grid w-full max-w-[1680px] grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] min-[1280px]:grid-cols-[280px_minmax(0,1fr)_240px]">
        {/* Page list */}
        <aside className="sticky top-[80px] hidden h-[calc(100vh-80px)] overflow-y-auto border-r border-[#0F172A]/[0.08] px-[28px] pb-[40px] pt-[32px] lg:block">
          <p className="m-0 flex items-center gap-[8px] text-[13px] font-bold uppercase tracking-[0.12em] text-[#667085]">
            <BookOpen className="h-[16px] w-[16px] text-[#D9631E]" aria-hidden="true" />
            Documentation
          </p>
          <label className="relative mt-[16px] block">
            <span className="sr-only">Filter pages</span>
            <Search className="pointer-events-none absolute left-[12px] top-1/2 h-[16px] w-[16px] -translate-y-1/2 text-[#98A2B3]" aria-hidden="true" />
            <input
              type="search"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Filter pages…"
              className="w-full rounded-[10px] border border-[#0F172A]/[0.12] bg-white py-[10px] pl-[36px] pr-[12px] text-[15px] text-[#0B1220] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#D9631E]/60"
            />
          </label>

          <nav aria-label="Documentation pages" className="mt-[22px]">
            {visibleSections.length === 0 && <p className="m-0 text-[15px] text-[#667085]">No pages match “{filter}”.</p>}
            {visibleSections.map((section) => (
              <div key={section.title} className="mb-[22px]">
                <p className="m-0 mb-[8px] text-[14px] font-semibold text-[#0B1220]">{section.title}</p>
                <ul className="m-0 flex list-none flex-col gap-[2px] border-l border-[#0F172A]/[0.08] p-0">
                  {section.pages.map((p) => {
                    const active = p.slug === page.slug;
                    return (
                      <li key={p.slug}>
                        <Link
                          to={docPath(p.slug)}
                          aria-current={active ? "page" : undefined}
                          className={`-ml-px block border-l-2 py-[7px] pl-[16px] pr-[8px] text-[15px] no-underline transition-colors ${
                            active
                              ? "border-[#D9631E] bg-[#D9631E]/[0.07] font-semibold text-[#C2510F]"
                              : "border-transparent text-[#475467] hover:border-[#0F172A]/20 hover:text-[#0B1220]"
                          }`}
                        >
                          {p.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* Page */}
        <main className="min-w-0 px-[20px] pb-[80px] pt-[32px] sm:px-[40px] min-[1280px]:px-[56px]">
          <article className="mx-auto max-w-[860px]">
            <nav aria-label="Breadcrumb" className="flex items-center gap-[6px] text-[14px] text-[#667085]">
              <Link to={DOCS_PATH} className="text-[#667085] no-underline hover:text-[#C2510F]">
                Smart Product Configurator Pro docs
              </Link>
              <ChevronRight className="h-[14px] w-[14px]" aria-hidden="true" />
              <span>{page.section}</span>
            </nav>

            <div className="mt-[22px] flex items-center gap-[10px]">
              <span className="rounded-full bg-[#0B1220] px-[12px] py-[5px] text-[12px] font-bold uppercase tracking-[0.1em] text-white">Guide</span>
              <span className="text-[14px] text-[#667085]">Version {DOCS_VERSION}</span>
            </div>
            <h1 className="m-0 mt-[16px] text-[46px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0B1220]">{page.title}</h1>
            <span className="mt-[18px] block h-[4px] w-[56px] rounded-full bg-gradient-to-r from-[#D9631E] to-[#F2A15F]" aria-hidden="true" />
            <p className="m-0 mt-[20px] text-[19px] leading-[1.6] text-[#475467]">{page.summary}</p>

            <div className="mt-[32px] flex flex-col gap-[22px]">
              {page.blocks.map((block, i) => (
                <Block key={i} block={block} onZoom={(src, alt) => setZoom({ src, alt })} />
              ))}
            </div>

            {/* Previous / next */}
            <nav aria-label="Previous and next pages" className="mt-[56px] grid grid-cols-2 gap-[16px] border-t border-[#0F172A]/[0.08] pt-[32px]">
              {prev ? (
                <Link to={docPath(prev.slug)} className="group rounded-[14px] border border-[#0F172A]/[0.1] bg-white px-[20px] py-[16px] no-underline transition-colors hover:border-[#D9631E]/50">
                  <span className="flex items-center gap-[6px] text-[13px] text-[#667085]">
                    <ArrowLeft className="h-[14px] w-[14px] transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                    Previous
                  </span>
                  <span className="mt-[4px] block text-[17px] font-semibold text-[#0B1220] group-hover:text-[#C2510F]">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={docPath(next.slug)} className="group rounded-[14px] border border-[#0F172A]/[0.1] bg-white px-[20px] py-[16px] text-right no-underline transition-colors hover:border-[#D9631E]/50">
                  <span className="flex items-center justify-end gap-[6px] text-[13px] text-[#667085]">
                    Next
                    <ArrowRight className="h-[14px] w-[14px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-[4px] block text-[17px] font-semibold text-[#0B1220] group-hover:text-[#C2510F]">{next.title}</span>
                </Link>
              )}
            </nav>

            <p className="m-0 mt-[28px] text-[15px] text-[#667085]">
              Still stuck?{" "}
              <Link to="/products/contact" className="font-semibold text-[#C2510F] no-underline hover:underline">
                Contact our support team
              </Link>
              .
            </p>
          </article>
        </main>

        {/* On this page */}
        <aside className="sticky top-[80px] hidden h-[calc(100vh-80px)] overflow-y-auto px-[24px] pt-[40px] min-[1280px]:block">
          {headings.length > 0 && (
            <>
              <p className="m-0 text-[13px] font-bold uppercase tracking-[0.12em] text-[#667085]">On this page</p>
              <ul className="m-0 mt-[14px] flex list-none flex-col gap-[2px] border-l border-[#0F172A]/[0.08] p-0">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      className={`-ml-px block border-l-2 py-[6px] pl-[14px] text-[14px] leading-[1.4] no-underline transition-colors ${
                        activeId === heading.id ? "border-[#D9631E] font-semibold text-[#C2510F]" : "border-transparent text-[#667085] hover:text-[#0B1220]"
                      }`}
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>

      <ConfiguratorFooter />

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.alt}
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-[#0B1220]/80 p-[40px] backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setZoom(null)}
            aria-label="Close"
            className="absolute right-[24px] top-[24px] flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border-0 bg-white/90 text-[#0B1220]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img src={zoom.src} alt={zoom.alt} className="max-h-full max-w-full rounded-[12px] shadow-[0_30px_80px_rgba(0,0,0,0.4)]" />
        </div>
      )}
    </div>
  );
}
