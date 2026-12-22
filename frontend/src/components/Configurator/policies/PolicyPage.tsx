import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ConfiguratorHeader from "../ConfiguratorHeader";
import ConfiguratorFooter from "../ConfiguratorFooter";
import PolicyContents from "./PolicyContents";
import { policyLinks } from "./policyPaths";

// Shared layout of the Smart Product Configurator policy pages (Terms, Refund Policy, Privacy Policy):
// heading with links between the three, key points, contents list and numbered sections.

export type PolicySection = { id: string; title: string; body: ReactNode };

type PolicyPageProps = {
  path: string;
  title: string;
  intro: string;
  updated: string;
  keyPoints: { title: string; text: string }[];
  sections: PolicySection[];
};

const bodyText = "m-0 font-['DM_Sans'] text-[18px] leading-[1.65] text-[#0B1220]/80 max-sm:text-[17px]";

export function Text({ children }: { children: ReactNode }) {
  return <p className={bodyText}>{children}</p>;
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="m-0 mt-[8px] font-['Golos_Text'] text-[21px] font-semibold leading-[1.35] text-[#0B1220] max-sm:text-[19px]">{children}</h3>;
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-[10px] p-0">
      {items.map((item, index) => (
        <li key={index} className={`${bodyText} relative pl-[24px] before:absolute before:left-[4px] before:top-[0.68em] before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#D9631E]`}>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A table on wide screens. On phones each row is a card: a title bar, then label and value side by side
 *  (a two-column table shows just the title and its text). The roles keep it a table for screen readers. */
export function Table({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  const labelled = head.length > 2;
  return (
    <table
      role="table"
      className="block w-full border-separate border-spacing-0 text-left font-['DM_Sans'] text-[16px] leading-[1.5] text-[#0B1220]/80 sm:table sm:overflow-hidden sm:rounded-[14px] sm:border sm:border-[#D9631E]/20 sm:bg-white sm:text-[17px]"
    >
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
        <tr role="row">
          {head.map((label) => (
            <th key={label} role="columnheader" scope="col" className="bg-[#FCEFE6] px-[18px] py-[13px] font-['Golos_Text'] text-[16px] font-semibold text-[#0B1220]">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="flex flex-col gap-[12px] sm:table-row-group">
        {rows.map((row, rowIndex) => (
          <tr
            key={rowIndex}
            role="row"
            className="block overflow-hidden rounded-[14px] border border-[#0B1220]/[0.08] bg-white shadow-[0_10px_24px_-16px_rgba(70,50,30,0.25)] sm:table-row sm:shadow-none"
          >
            {row.map((cell, index) =>
              index === 0 ? (
                <td
                  key={head[index]}
                  role="cell"
                  className="block bg-[#FCEFE6] px-[14px] py-[10px] font-['Golos_Text'] text-[17px] font-semibold text-[#0B1220] sm:table-cell sm:border-t sm:border-[#D9631E]/15 sm:bg-transparent sm:px-[18px] sm:py-[14px] sm:align-top sm:font-['DM_Sans']"
                >
                  {cell}
                </td>
              ) : (
                <td
                  key={head[index]}
                  role="cell"
                  className={`px-[14px] py-[11px] sm:table-cell sm:border-t sm:border-[#D9631E]/15 sm:px-[18px] sm:py-[14px] sm:align-top ${
                    labelled
                      ? `grid grid-cols-[136px_minmax(0,1fr)] gap-[8px] ${index > 1 ? "border-t border-[#0B1220]/[0.07]" : ""}`
                      : "block"
                  }`}
                >
                  {labelled && (
                    <span aria-hidden="true" className="text-[15px] leading-[24px] text-[#0B1220]/65 sm:hidden">
                      {head[index]}
                    </span>
                  )}
                  <span className={labelled ? "font-medium text-[#0B1220] sm:font-normal sm:text-inherit" : undefined}>{cell}</span>
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const linkClass = "font-medium text-[#B94E12] underline underline-offset-[3px] hover:text-[#0B1220]";

export function PageLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className={linkClass}>{children}</Link>;
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>;
}

export function Email({ address }: { address: string }) {
  return <a href={`mailto:${address}`} className={`${linkClass} break-words`}>{address}</a>;
}

export default function PolicyPage({ path, title, intro, updated, keyPoints, sections }: PolicyPageProps) {
  return (
    <div className="min-h-screen bg-[#FBF8F5] font-['Golos_Text'] text-[#0B1220]">
      <ConfiguratorHeader bordered />
      <main>
        <section className="border-b border-[#D9631E]/15 bg-[#FCEFE6]">
          <div className="mx-auto max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pt-[28px] pb-[32px] sm:pt-[44px] sm:pb-[48px]">
            <nav aria-label="Policies" className="flex flex-wrap gap-[8px]">
              {policyLinks.map((policy) => (
                <Link
                  key={policy.to}
                  to={policy.to}
                  aria-current={policy.to === path ? "page" : undefined}
                  className={`rounded-full border px-[16px] py-[8px] font-['DM_Sans'] text-[15px] font-medium no-underline transition-colors duration-200 max-sm:px-[13px] max-sm:text-[14px] ${
                    policy.to === path
                      ? "border-[#B94E12] bg-[#B94E12] text-white"
                      : "border-[#D9631E]/30 bg-white text-[#0B1220] hover:border-[#B94E12] hover:text-[#B94E12]"
                  }`}
                >
                  {policy.label}
                </Link>
              ))}
            </nav>
            <h1 className="m-0 mt-[28px] font-['Golos_Text'] text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0B1220] max-sm:mt-[22px]">
              {title}
            </h1>
            <p className="m-0 mt-[16px] max-w-[820px] font-['DM_Sans'] text-[19px] leading-[1.6] text-[#0B1220]/80 max-sm:text-[17px]">{intro}</p>
            <p className="m-0 mt-[14px] font-['DM_Sans'] text-[16px] text-[#0B1220]/70">Last Updated: {updated}</p>
          </div>
        </section>

        <div className="mx-auto grid w-full grid-cols-1 items-start gap-[32px] md:gap-[44px] xl:gap-[64px] max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pt-[28px] pb-[56px] sm:pt-[48px] sm:pb-[88px] md:grid-cols-[300px_minmax(0,1fr)]">
          <PolicyContents sections={sections} />

          <article className="flex min-w-0 max-w-[960px] flex-col gap-[48px] max-sm:gap-[36px]">
            <section aria-labelledby="key-points">
              <h2 id="key-points" className="m-0 font-['Golos_Text'] text-[28px] font-bold text-[#0B1220] max-sm:text-[24px]">Key Points</h2>
              <dl className="m-0 mt-[18px] grid grid-cols-2 gap-[14px] max-sm:grid-cols-1">
                {keyPoints.map((point) => (
                  <div key={point.title} className="rounded-[14px] border border-[#D9631E]/20 bg-white p-[20px]">
                    <dt className="font-['Golos_Text'] text-[18px] font-semibold text-[#0B1220]">{point.title}</dt>
                    <dd className="m-0 mt-[6px] font-['DM_Sans'] text-[17px] leading-[1.55] text-[#0B1220]/75">{point.text}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {sections.map((section, index) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="flex scroll-mt-[88px] sm:scroll-mt-[104px] flex-col gap-[14px]">
                <h2 id={`${section.id}-title`} className="m-0 font-['Golos_Text'] text-[28px] font-bold leading-[1.25] text-[#0B1220] max-sm:text-[23px]">
                  {index + 1}. {section.title}
                </h2>
                {section.body}
              </section>
            ))}
          </article>
        </div>
      </main>
      <ConfiguratorFooter />
    </div>
  );
}
