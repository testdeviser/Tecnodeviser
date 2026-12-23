import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons.tsx";

/**
 * Screens of TD News. The app and website pictures are real (public/td-news); only AdminNews is drawn in code,
 * as a sample, because the real admin panel needs a login: swap it for a screenshot when there is one.
 */

const StatusIcons = () => (
  <svg viewBox="0 0 46 12" aria-hidden="true" fill="currentColor">
    <rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0.5" width="3" height="11.5" rx="1" />
    <path d="M27 3.2a9 9 0 0 1 6 2.3l-1.3 1.4a7 7 0 0 0-9.4 0L21 5.5a9 9 0 0 1 6-2.3Zm0 3.6a5 5 0 0 1 3.4 1.3L27 11.6l-3.4-3.5A5 5 0 0 1 27 6.8Z" />
    <rect x="36" y="2" width="9" height="8" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.2" /><rect x="37.6" y="3.6" width="5.8" height="4.8" rx="1.2" />
  </svg>
);

// `anchors`: where the feature labels' lines end, in % of the picture
const APP_SCREENS = {
  home: { alt: "TD News app home: local weather, news categories, a live ticker and the top story.", anchors: [["l1", 12, 13], ["l2", 8, 23], ["l3", 7, 30.5]] },
  article: { alt: "TD News app story page: save, share, comment, like, text size and Speak Loud.", anchors: [["r1", 91, 4.5], ["r2", 84, 51], ["r3", 86, 92]] },
  videos: { alt: "TD News app video section.", anchors: [] },
} satisfies Record<string, { alt: string; anchors: Array<[id: string, left: number, top: number]> }>;

export const AppPhone = ({ screen, className = "", decorative = false }: { screen: keyof typeof APP_SCREENS; className?: string; decorative?: boolean }) => (
  <div className={`sp w tn-${screen} ${className}`}>
    <div className="sp-scr">
      <div className="sp-bar" aria-hidden="true"><span>9:41</span><StatusIcons /></div>
      <div className="sp-img">
        <div className="sp-fit">
          <img src={`/td-news/app-${screen}.webp`} width="588" height="1196" decoding="async" alt={decorative ? "" : APP_SCREENS[screen].alt} />
          {APP_SCREENS[screen].anchors.map(([id, left, top]) => <i key={id} className="anc" data-anchor={id} style={{ left: `${left}%`, top: `${top}%` }} />)}
        </div>
      </div>
    </div>
  </div>
);

const Window = ({ className, url, label, children }: { className: string; url: string; label?: string; children: ReactNode }) => (
  <div className={`hs-win tn-win ${className}`} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
    <div className="hs-bar"><i /><i /><i /><span>{url}</span></div>
    {children}
  </div>
);

export const WebsiteWindow = ({ className = "", page }: { className?: string; page: "home" | "category" }) => (
  <Window className={className} url="news.tdcatalog.com">
    <img src={`/td-news/web-${page}.webp`} width="1280" height="809" decoding="async" alt="" />
  </Window>
);

export const AdminLogin = ({ className = "" }: { className?: string }) => (
  <Window className={className} url="news-admin.tdcatalog.com" label="TD News admin panel login page.">
    <img src="/td-news/admin-login.webp" width="1280" height="800" decoding="async" alt="" />
  </Window>
);

const ADMIN_MENU: Array<[icon: IconName, label: string]> = [
  ["chart", "Dashboard"], ["news", "News"], ["tag", "Categories"], ["live", "Breaking news"],
  ["play", "Live & videos"], ["doc", "eNews"], ["ad", "Ad spaces"], ["toggle", "Settings"],
];

// Headlines of the live website
const STORIES = [
  { title: "5G Technology and the Future…", category: "Technology", date: "19 Nov 2026", state: "Published" },
  { title: "Artificial Intelligence Is Changing…", category: "Technology", date: "19 Nov 2026", state: "Published" },
  { title: "The Future of OER in Higher…", category: "Education", date: "18 Nov 2026", state: "Published" },
  { title: "Major Technology Innovations…", category: "Technology", date: "19 Nov 2026", state: "Draft" },
  { title: "Stay Ahead of the Curve…", category: "Business", date: "17 Nov 2026", state: "Published" },
];

export const AdminNews = ({ className = "", label }: { className?: string; label?: string }) => (
  <Window className={className} url="news-admin.tdcatalog.com" label={label}>
    <div className="tn-admin">
      <div className="tn-menu">
        <img className="tn-logo" src="/td-news/td-news-logo.webp" alt="" width="520" height="110" />
        {ADMIN_MENU.map(([icon, name]) => <span key={name} className={name === "News" ? "on" : ""}><Icon name={icon} />{name}</span>)}
      </div>
      <div className="tn-page">
        <div className="tn-page-top"><div><b>News</b><small>Write, edit and publish your stories</small></div><em>+ Add news</em></div>
        <div className="tn-row tn-row-head"><span>Title</span><span>Category</span><span>Date</span><span>Status</span></div>
        {STORIES.map((row) => (
          <div key={row.title} className="tn-row">
            <span>{row.title}</span><span>{row.category}</span><span>{row.date}</span>
            <span><em className={row.state === "Draft" ? "wait" : ""}>{row.state}</em></span>
          </div>
        ))}
      </div>
    </div>
  </Window>
);
