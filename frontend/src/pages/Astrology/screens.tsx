import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons.tsx";

/**
 * Sample screens of the astrology platform, drawn in code (all sizes follow the frame's width).
 * They are illustrations with made-up names and numbers: swap them for real screenshots when those are ready.
 */

const StatusIcons = () => (
  <svg viewBox="0 0 46 12" aria-hidden="true" fill="currentColor">
    <rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0.5" width="3" height="11.5" rx="1" />
    <path d="M27 3.2a9 9 0 0 1 6 2.3l-1.3 1.4a7 7 0 0 0-9.4 0L21 5.5a9 9 0 0 1 6-2.3Zm0 3.6a5 5 0 0 1 3.4 1.3L27 11.6l-3.4-3.5A5 5 0 0 1 27 6.8Z" />
    <rect x="36" y="2" width="9" height="8" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.2" /><rect x="37.6" y="3.6" width="5.8" height="4.8" rx="1.2" />
  </svg>
);

export const Phone = ({ className = "", label, children }: { className?: string; label?: string; children: ReactNode }) => (
  <div className={`sp w ${className}`} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
    <div className="sp-scr">
      <div className="sp-bar"><span>9:41</span><StatusIcons /></div>
      {children}
    </div>
  </div>
);

const SERVICES: Array<[icon: IconName, label: string]> = [["kundli", "Kundli"], ["sun", "Horoscope"], ["puja", "Puja"], ["cart", "Shop"]];

const Brand = () => <b className="ax-brand"><img src="/astrology/td-astrology-logo.webp" alt="" width="160" height="160" />TD Astrology</b>;
const ASTROLOGERS = [
  { initials: "MJ", name: "Meera J.", skill: "Vedic, Kundli", rate: "₹15/min", state: "Approved" },
  { initials: "RS", name: "Rajan S.", skill: "Career", rate: "₹12/min", state: "Approved" },
  { initials: "AK", name: "Anita K.", skill: "Marriage", rate: "₹18/min", state: "Approved" },
  { initials: "DV", name: "Dev V.", skill: "Vastu", rate: "₹10/min", state: "Pending" },
  { initials: "SP", name: "Sunita P.", skill: "Palmistry", rate: "₹14/min", state: "Approved" },
];

export const HomeScreen = () => (
  <div className="ax-home">
    <div className="ax-top"><Brand /><span data-anchor="l3"><Icon name="wallet" />₹250</span></div>
    <div className="ax-today" data-anchor="l1">
      <Icon name="sun" />
      <div><small>Today's horoscope</small><b>Leo</b><p>A good day to start something new.</p></div>
    </div>
    <div className="ax-tiles">
      {SERVICES.map(([icon, label]) => (
        <span key={label} data-anchor={label === "Kundli" ? "l2" : undefined}><i><Icon name={icon} /></i>{label}</span>
      ))}
    </div>
    <div className="ax-label"><b>Astrologers online</b><span>View all</span></div>
    {ASTROLOGERS.slice(0, 3).map((person) => (
      <div key={person.name} className="ax-person">
        <i>{person.initials}</i>
        <div><b>{person.name}</b><small>{person.skill} · {person.rate}</small></div>
        <em>Chat</em>
      </div>
    ))}
    <div className="ax-nav"><Icon name="home" /><Icon name="kundli" /><Icon name="chat" /><Icon name="user" /></div>
  </div>
);

// North Indian chart with Leo rising: the numbers are the signs, counted from the first house at the top
const HOUSES: Array<[x: number, y: number, sign: number]> = [
  [120, 88, 5], [62, 46, 6], [46, 62, 7], [88, 120, 8], [46, 178, 9], [62, 196, 10],
  [120, 152, 11], [178, 196, 12], [194, 178, 1], [152, 120, 2], [194, 62, 3], [178, 46, 4],
];
const PLANETS = [["Sun", "Leo", "1st house"], ["Moon", "Taurus", "10th house"], ["Jupiter", "Sagittarius", "5th house"]];

const KundliChart = () => (
  <svg className="ax-chart" viewBox="0 0 240 240" aria-hidden="true">
    <path d="M3 3h234v234H3zM3 3l234 234M237 3 3 237M120 3l117 117-117 117L3 120z" />
    {HOUSES.map(([x, y, sign]) => <text key={sign} x={x} y={y} textAnchor="middle" dominantBaseline="central">{sign}</text>)}
    <text className="p" x="120" y="56" textAnchor="middle">Su</text>
    <text className="p" x="192" y="125" textAnchor="middle">Mo</text>
    <text className="p" x="22" y="183" textAnchor="middle">Ju</text>
  </svg>
);

export const KundliScreen = () => (
  <div className="ax-home">
    <div className="ax-top"><b>Birth chart</b><span>Lagna</span></div>
    <KundliChart />
    {PLANETS.map(([planet, sign, house]) => (
      <div key={planet} className="ax-planet"><b>{planet}</b><span>{sign}</span><small>{house}</small></div>
    ))}
    <span className="ax-cta">Ask an astrologer</span>
  </div>
);

export const ChatScreen = () => (
  <div className="chat">
    <div className="ch-head">
      <svg className="ch-back" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
      <span className="ax-av">MJ</span>
      <span className="ch-who"><b>Meera J.</b><small>Vedic astrologer</small></span>
      <span className="ch-price">04:12</span>
    </div>
    <div className="ch-offer"><div><small>Wallet balance</small><b>₹187</b></div><span data-anchor="r1">Recharge</span></div>
    <div className="ch-msgs">
      <span className="ch-date">Session started</span>
      <p className="ch-m me">When is a good time to start my shop?</p>
      <p className="ch-m" data-anchor="r2">Let me look at your chart first.</p>
      <span className="ch-sys">Kundli shared</span>
      <p className="ch-m">The weeks after 14 January look good.</p>
      <p className="ch-m me">Thank you!</p>
    </div>
    <div className="ch-in"><span>Message</span><i data-anchor="r3"><Icon name="call" /></i></div>
  </div>
);

const WALLET_ROWS = [["video", "Video call", "Meera J. · 8 min", "-₹120"], ["wallet", "Recharge", "Added to wallet", "+₹500"], ["chat", "Chat", "Rajan S. · 5 min", "-₹60"]] as const;

export const WalletScreen = () => (
  <div className="ax-home">
    <div className="ax-top"><Brand /></div>
    <div className="ax-balance"><small>Wallet balance</small><b>₹320</b></div>
    <div className="ax-amounts"><span>₹100</span><span className="on">₹500</span><span>₹1,000</span></div>
    <span className="ax-cta">Recharge Now</span>
    <div className="ax-label"><b>Recent</b></div>
    {WALLET_ROWS.map(([icon, title, text, amount]) => (
      <div key={title} className="ax-person"><i><Icon name={icon} /></i><div><b>{title}</b><small>{text}</small></div><strong>{amount}</strong></div>
    ))}
  </div>
);

const Window = ({ className, url, label, children }: { className: string; url: string; label?: string; children: ReactNode }) => (
  <div className={`hs-win ax-win ${className}`} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
    <div className="hs-bar"><i /><i /><i /><span>{url}</span></div>
    {children}
  </div>
);

const ADMIN_MENU: Array<[icon: IconName, label: string]> = [
  ["chart", "Dashboard"], ["user", "Astrologers"], ["users", "Customers"], ["chat", "Consultations"],
  ["wallet", "Payouts"], ["puja", "Puja & shop"], ["sun", "Horoscopes"], ["cog", "Settings"],
];

const AdminFrame = ({ active, title, note, action, children }: { active: string; title: string; note: string; action: string; children: ReactNode }) => (
  <div className="ax-admin">
    <div className="ax-menu">
      <Brand />
      {ADMIN_MENU.map(([icon, label]) => <span key={label} className={label === active ? "on" : ""}><Icon name={icon} />{label}</span>)}
    </div>
    <div className="ax-page">
      <div className="ax-page-top"><div><b>{title}</b><small>{note}</small></div><em>{action}</em></div>
      {children}
    </div>
  </div>
);

export const AdminAstrologers = ({ className = "", label }: { className?: string; label?: string }) => (
  <Window className={className} url="astrology.tdcatalog.com/admin/astrologers" label={label}>
    <AdminFrame active="Astrologers" title="Astrologers" note="Review profiles and set their rates" action="+ Add astrologer">
      <div className="ax-row ax-row-head"><span>Name</span><span>Speciality</span><span>Rate</span><span>Status</span></div>
      {ASTROLOGERS.map((row) => (
        <div key={row.name} className="ax-row">
          <span><i>{row.initials}</i>{row.name}</span><span>{row.skill}</span><span>{row.rate}</span>
          <span><em className={row.state === "Pending" ? "wait" : ""}>{row.state}</em></span>
        </div>
      ))}
    </AdminFrame>
  </Window>
);

const COMMISSION = [["Chat consultation", "20%"], ["Call consultation", "25%"], ["Kundli report", "40%"], ["Matching report", "40%"]];

export const AdminCommission = ({ className = "" }: { className?: string }) => (
  <Window className={className} url="astrology.tdcatalog.com/admin/settings" label="Sample admin panel: commission settings.">
    <AdminFrame active="Settings" title="Commission" note="Your share of every paid session" action="Save changes">
      {COMMISSION.map(([name, share]) => <div key={name} className="ax-set"><span>{name}</span><b>{share}</b></div>)}
    </AdminFrame>
  </Window>
);

export const WebsiteWindow = ({ className = "" }: { className?: string }) => (
  <Window className={className} url="astrology.tdcatalog.com">
    <div className="ax-web">
      <div className="ax-web-nav"><Brand /><span>Kundali</span><span>Panchang</span><span>Puja</span><span>Shop</span><em>Sign In</em></div>
      <div className="ax-web-hero">
        <div className="ax-web-kundli"><div><b>Analyze your Kundli for free</b><em>Analyze Now</em></div><KundliChart /></div>
        <div className="ax-web-panchang">
          <b>Today's Panchang</b>
          <p><span>Sunrise 7:00</span><span>Sunset 6:44</span></p>
          <small>Tithi: Dwitiya</small><small>Yog: Sadhya</small>
        </div>
      </div>
      <div className="ax-web-cards">
        {SERVICES.map(([icon, label]) => <span key={label}><Icon name={icon} />{label}</span>)}
      </div>
    </div>
  </Window>
);
