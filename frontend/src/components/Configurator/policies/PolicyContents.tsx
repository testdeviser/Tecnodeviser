import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

// "On this page" list of a policy page. It highlights the section being read.
// Desktop: a sticky card beside the text. Below md: a closed bar that opens on tap.

/** A section counts as being read once its heading passes this distance from the top. */
const READING_LINE = 180;

export default function PolicyContents({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = 0;
      sections.forEach((section, index) => {
        const top = document.getElementById(section.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= READING_LINE) current = index;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  // On short screens the list scrolls by itself: keep the highlighted item in view.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!list || !item || list.scrollHeight <= list.clientHeight) return;
    const offset = item.getBoundingClientRect().top - list.getBoundingClientRect().top;
    list.scrollTop += offset - (list.clientHeight - item.offsetHeight) / 2;
  }, [active]);

  return (
    <nav
      aria-label="On This Page"
      className="overflow-hidden rounded-[18px] border border-[#0B1220]/[0.08] bg-white shadow-[0_18px_44px_-20px_rgba(70,50,30,0.22)] md:sticky md:top-[104px] md:flex md:max-h-[calc(100vh-128px)] md:flex-col"
    >
      {/* Phones and small tablets: tap to open */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="policy-contents"
        className="flex w-full cursor-pointer items-center justify-between gap-[12px] border-0 bg-transparent px-[18px] py-[15px] text-left font-['Golos_Text'] text-[16px] font-semibold text-[#0B1220] md:hidden"
      >
        <span>
          On This Page
          <span className="ml-[8px] font-['DM_Sans'] text-[14px] font-medium text-[#0B1220]/65">{sections.length} Sections</span>
        </span>
        <ChevronDown className={`h-[20px] w-[20px] shrink-0 text-[#B94E12] transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {/* Desktop heading with reading progress */}
      <div className="hidden shrink-0 px-[22px] pt-[20px] md:block">
        <div className="flex items-baseline justify-between gap-[12px]">
          <h2 className="m-0 font-['Golos_Text'] text-[17px] font-semibold text-[#0B1220]">On This Page</h2>
          <span aria-hidden="true" className="font-['DM_Sans'] text-[14px] font-medium tabular-nums text-[#0B1220]/65">
            {active + 1} of {sections.length}
          </span>
        </div>
        <div aria-hidden="true" className="mt-[14px] h-[4px] overflow-hidden rounded-full bg-[#FCEFE6]">
          <div
            className="h-full origin-left rounded-full bg-[linear-gradient(90deg,#F08A4B,#D9631E)] transition-transform duration-300 motion-reduce:transition-none"
            style={{ transform: `scaleX(${(active + 1) / sections.length})` }}
          />
        </div>
      </div>

      <ol
        ref={listRef}
        id="policy-contents"
        className={`m-0 list-none flex-col gap-[2px] p-[10px] md:flex md:min-h-0 md:overflow-y-auto md:p-[12px] ${open ? "flex border-t border-[#0B1220]/[0.07] md:border-t-0" : "hidden"}`}
      >
        {sections.map((section, index) => {
          const current = index === active;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                aria-current={current ? "location" : undefined}
                className={`group flex items-center gap-[11px] rounded-[11px] px-[10px] py-[8px] font-['DM_Sans'] text-[15px] leading-[1.35] no-underline transition-colors duration-200 max-md:py-[10px] ${
                  current ? "bg-[#FCEFE6] font-semibold text-[#0B1220]" : "text-[#0B1220]/75 hover:bg-[#FBF6F1] hover:text-[#0B1220]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[8px] text-[12.5px] font-semibold tabular-nums transition-colors duration-200 ${
                    current ? "bg-[#C4561A] text-white" : "bg-[#F6EEE6] text-[#7A3A14] group-hover:bg-[#FCE0CE]"
                  }`}
                >
                  {index + 1}
                </span>
                {section.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
