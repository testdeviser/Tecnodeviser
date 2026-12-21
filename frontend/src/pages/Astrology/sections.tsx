import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { useProductPurchase } from "../../hooks/useProductPurchase.ts";
import HeroBuyCard from "../BuySellNew/components/HeroBuyCard.tsx";
import { Icon, WhatsAppDot, type IconName } from "./icons.tsx";
import { AdminAstrologers, AdminCommission, ChatScreen, HomeScreen, KundliScreen, Phone, WalletScreen, WebsiteWindow } from "./screens.tsx";
import { LIVE_SITE, features, faqs, parts, revenue, services, support } from "./astrology.data.ts";

/** Sections of /products/astrology. Same layout, class names and ids as the BuySell page, so its styles and animations apply as they are. */

const WHATSAPP = "https://wa.me/917814299777";

const Head = ({ className, eyebrow, title, children }: { className: string; eyebrow: string; title: ReactNode; children: ReactNode }) => (
  <div className={className}>
    <span className="eyebrow" data-reveal><i></i>{eyebrow}</span>
    <h2 className="h2" data-reveal>{title}</h2>
    <p className="lead" data-reveal>{children}</p>
  </div>
);

const Cursor = ({ who, children }: { who: string; children: string }) => (
  <span className={`cur cur-${who}`} data-cur={who} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 2l17 8.5-7.2 1.8L9.6 20z" /></svg><em>{children}</em></span>
);

const Done = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
);

const PLATFORM_TAGS = [["and", "Android App"], ["ios", "iOS App"], ["web", "Website"], ["adm", "Admin Panel"]];
const PlatformTags = () => PLATFORM_TAGS.map(([tone, name]) => (
  <span key={tone} className={`pill-tag tag-${tone}`}><i className="pd" aria-hidden="true"></i>{name}</span>
));

const EXTRAS: Array<[icon: IconName, title: string, text: string]> = [
  ["video", "Consultations", "Chat, audio & video"],
  ["wallet", "Wallet", "Pay per minute"],
  ["globe", "Languages", "5 built in"],
];

export const Hero = ({ purchase }: { purchase: ReturnType<typeof useProductPurchase> }) => (
  <section className="pf" id="overview">
    <div className="wrap hx">
      <div className="hx-left">
        <div className="hx-copy">
          <div className="title-wrap" id="titleWrap">
            {/* the cursor animation counts on these seven words, with the bold part as words 4 to 6 */}
            <h1 className="pf-title" id="pfTitle">Launch Your Own<br /> <b>Astro &amp; Kundli</b><br /> Platform</h1>
            <span className="sel" data-sel="seller" aria-hidden="true"></span>
            <span className="sel" data-sel="buyer" aria-hidden="true"></span>
            <span className="sel" data-sel="owner" aria-hidden="true"></span>
            <Cursor who="seller">Astrologer</Cursor>
            <Cursor who="buyer">Customer</Cursor>
            <Cursor who="owner">You</Cursor>
          </div>
        </div>
        <HeroBuyCard purchase={purchase} />
      </div>

      <div className="pf-right">
        <span className="pf-glow" aria-hidden="true"></span>
        <div className="pf-visual glass-frame" data-pf>
          <div className="ax-stage" role="img" aria-label="Sample screens of the astrology platform: the admin panel, the customer app, a consultation chat and the customer website.">
            <AdminAstrologers className="ax-s-admin" />
            <WebsiteWindow className="ax-s-web" />
            <Phone className="ax-s-left"><HomeScreen /></Phone>
            <Phone className="ax-s-right"><ChatScreen /></Phone>
          </div>
          <span className="ov-tag ov-admin"><i>1</i>Admin panel<small>you manage it all</small></span>
          <span className="ov-tag ov-android"><i>2</i>Customer app<small>horoscope &amp; Kundli</small></span>
          <span className="ov-tag ov-ios"><i>3</i>Consultation<small>chat, audio, video</small></span>
          <span className="ov-tag ov-web"><i>4</i>Customer website<small>everyone browses</small></span>
        </div>
        <div className="hx-foot" data-pf>
          <ul className="hx-points">
            {EXTRAS.map(([icon, title, text]) => (
              <li key={title}><Icon name={icon} /><span><b>{title}</b>{text}</span></li>
            ))}
          </ul>
          <a className="hx-demo" href={LIVE_SITE} target="_blank" rel="noopener noreferrer">Try Live Website <Icon name="arrow" /></a>
        </div>
      </div>
    </div>
  </section>
);

const PART_VISUALS: ReactNode[] = [
  <div key="app" className="dc-visual v-app" aria-hidden="true">
    <Phone className="dc-sp"><HomeScreen /></Phone>
    <div className="bubble b1">When should I start my new job?</div>
    <div className="bubble b2 me">Let me look at your chart.</div>
  </div>,
  <div key="admin" className="dc-visual v-admin" aria-hidden="true">
    <div className="approve glass win">
      <div className="win-title">New astrologers <small>Waiting for review</small></div>
      <div className="row"><span className="ax-face">DV</span><div><b>Dev V.</b><span>Vastu · ₹10/min</span></div></div>
      <div className="acts"><span className="ok" id="dcApprove">Approve profile</span></div>
    </div>
    <div className="mini-stats">
      <div><small>Sessions</small><b>128</b></div>
      <div><small>Revenue</small><b>₹24,500</b></div>
    </div>
  </div>,
  <div key="web" className="dc-visual v-web" aria-hidden="true">
    <WebsiteWindow className="ax-dc-web" />
    <div className="search-card glass win">
      <div className="result"><span className="ax-face">MJ</span><div><b>Meera J.</b><span>Vedic · Online now</span></div><em>₹15/min</em></div>
    </div>
  </div>,
];

export const Parts = () => (
  <section className="demo" id="demo">
    <div className="wrap wide">
      <Head className="demo-head" eyebrow="Customer website is live" title={<>Three Parts, <b>One Platform</b></>}>
        Customers, astrologers and you each get their own side. Open the live website now, and ask us to show you the rest.
      </Head>
      <div className="demo-flow" id="demoFlow">
        {parts.map((part, index) => (
          <article key={part.title} className="dcard glass" data-dcard>
            <header className="dc-head">
              <span className="dc-num">{index + 1}</span>
              <div><small>{part.who}</small><h3>{part.title}</h3></div>
              {part.live && <span className="live"><i></i>Live</span>}
            </header>
            {PART_VISUALS[index]}
            <div className="dc-access">
              <div className="scan-row">
                <a className="scan" href={part.scan.url} target="_blank" rel="noopener noreferrer">
                  <span className="scan-code"><img src={part.scan.image} alt={`QR code: ${part.scan.title}`} /><i className="c1"></i><i className="c2"></i><i className="c3"></i><i className="c4"></i><span className="beam"></span></span>
                  <b>{part.scan.title}</b><small>{part.scan.text}</small>
                </a>
              </div>
              {part.login && (
                <div className="cred">
                  {part.login.map(({ label, value }) => (
                    <div key={label} className="cred-row"><div><label>{label}</label><code>{value}</code></div><button type="button" className="copy" data-copy={value} aria-label={`Copy ${label.toLowerCase()}`}>Copy</button></div>
                  ))}
                </div>
              )}
              {part.note && <p className="small dc-note">{part.note}</p>}
              {part.link ? (
                <a className="btn btn-dark" href={part.link} target="_blank" rel="noopener noreferrer">{part.linkLabel} <span className="dot">→</span></a>
              ) : (
                <Link className="btn btn-dark" to="/products/contact">Request a Demo <span className="dot">→</span></Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const CtaCase = () => (
  <section className="cta-sec" id="ctaDemo">
    <div className="wrap">
      <div className="cta-strip glass" data-cta>
        <span className="cta-ic"><Icon name="star" /></span>
        <div className="cta-copy">
          <b>We have worked on an astrology platform before.</b>
          <span>See what our team did for AstroManch, from app development to marketing.</span>
        </div>
        <div className="cta-acts">
          <Link className="btn btn-glass" to="/case-studies/AstroManch">Read case study</Link>
          <a className="btn btn-dark js-open-plans" href="#pricing">See plans <span className="dot">→</span></a>
        </div>
      </div>
    </div>
  </section>
);

// Same rings as the BuySell page
const RING_RADIUS = { 1: 296, 2: 413, 3: 538 } as const;
const DOTS: Array<[ring: number, deg: number]> = [[1, 20], [1, 160], [2, 175], [2, 350], [3, 190], [3, 250], [3, 345]];
const at = (deg: number, r: number) => [Math.cos((deg * Math.PI) / 180) * r, Math.sin((deg * Math.PI) / 180) * r].map((n) => Math.round(n));

const ServiceChip = ({ service }: { service: (typeof services)[number] }) => (
  <>
    <span className="ic ax-chip-ic"><Icon name={service.icon} /></span>
    <div>{service.name}<small>{service.text}</small></div>
  </>
);

export const Services = () => (
  <section className="build" id="build">
    <div className="wrap">
      <Head className="build-head" eyebrow="One platform, every service" title={<>Offer Every Kind of<br /><b>Astrology Service</b></>}>
        Horoscopes and Kundli bring people in. Consultations, pujas, reports and the shop turn them into customers.
      </Head>
      <ul className="orbit-list" aria-label="Example services">
        {services.map((service) => <li key={service.name} className="chip glass"><ServiceChip service={service} /></li>)}
      </ul>
      <div className="orbit-stage" id="orbitStage">
        <div className="rings" aria-hidden="true">
          {([1, 2, 3] as const).map((ring) => {
            const r = RING_RADIUS[ring];
            return (
              <div key={ring} className={`ring r${ring}`} data-ring={ring}>
                {services.filter((service) => service.ring === ring).map((service) => {
                  const [x, y] = at(service.deg, r);
                  return (
                    <div key={service.name} className="cat" style={{ transform: `translate(${x}px, ${y}px)` }}>
                      <div className="chip glass"><ServiceChip service={service} /></div>
                    </div>
                  );
                })}
                {DOTS.filter(([dotRing]) => dotRing === ring).map(([, deg]) => {
                  const [x, y] = at(deg, r);
                  return <span key={deg} className="dot" style={{ left: r + x - 4, top: r + y - 4 }} />;
                })}
              </div>
            );
          })}
        </div>
        <div className="build-device" id="buildPhone">
          <Phone className="bp" label="Sample app screen: a birth chart with planet positions."><KundliScreen /></Phone>
        </div>
      </div>
    </div>
  </section>
);

const CALLOUTS: Array<[spot: string, tone: string, icon: IconName, title: string, text: string]> = [
  ["l1", "c-use", "sun", "Daily horoscope", "a reason to open the app each day"],
  ["l2", "c-grow", "kundli", "Free Kundli", "from date, time and place of birth"],
  ["l3", "c-use", "wallet", "Wallet balance", "always in view"],
  ["r1", "c-trust", "card", "Quick recharge", "without leaving the chat"],
  ["r2", "c-use", "chat", "Live chat", "billed by the minute"],
  ["r3", "c-grow", "call", "Audio & video call", "with the same astrologer"],
];

export const Features = () => (
  <section className="feats" id="features">
    <div className="wrap">
      <Head className="sec-head" eyebrow="Built for astrology" title={<>Everything Your<br /><b>Astrology App Needs</b></>}>
        What customers use every day, what astrologers need to work, and the admin tools you run it all from.
      </Head>
      <figure className="sec-banner feat-hero glass" data-img>
        <div className="fh-stage">
          <div className="fh-ph fh-p1"><Phone label="Sample app home: daily horoscope, services and astrologers online."><HomeScreen /></Phone></div>
          <div className="fh-ph fh-p2"><Phone label="Sample consultation chat with a running timer and wallet balance."><ChatScreen /></Phone></div>
        </div>
        <svg className="fh-lines" aria-hidden="true"></svg>
        <span className="fco-top"><i></i>Real screens of TD Astrology</span>
        {CALLOUTS.map(([spot, tone, icon, title, text]) => (
          <span key={spot} className={`fco fco-${spot} ${tone}`} data-co={spot}><i><Icon name={icon} /></i><span><b>{title}</b><small>{text}</small></span></span>
        ))}
      </figure>
      <div className="fwrap">
        {features.map((group) => (
          <div key={group.title} className={`fgroup g-${group.tone}`}>
            <div className="fg-head" data-reveal><b>{group.title}</b><span>{group.text}</span></div>
            <div className="fg-grid">
              {group.items.map((item) => (
                <article key={item.title} className="feat glass" data-feat>
                  <span className="feat-ic"><Icon name={item.icon} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const AdminSection = () => (
  <section className="admin" id="admin">
    <div className="wrap">
      <div className="admin-head">
        <span className="eyebrow" data-reveal><i></i>Admin panel</span>
        <h2 className="h2" data-reveal>Run Everything From<br /><b>One Dashboard</b></h2>
        <p className="lead admin-lead" data-reveal>Astrologers, horoscopes, pujas, shop orders and payouts, all in one place.</p>
        <div className="tags" id="adminTags"><PlatformTags /></div>
      </div>
      <div className="admin-stage" id="adminStage">
        <div className="adm-shots" id="adminPanel">
          <AdminCommission className="as-back" />
          <AdminAstrologers className="as-front" label="Sample admin panel: list of astrologers with speciality, rate and approval status." />
        </div>
        <div className="chip glass float-a ap-chip" style={{ position: "absolute" }}>
          <span className="ax-face">DV</span>
          <div><span className="ap-ok"><Done />Astrologer approved</span><small>Dev V. can now take sessions</small><small className="ap-meta">Vastu · ₹10/min</small></div>
        </div>
        <div className="chip glass float-b ap-chip ax-chip-b" style={{ position: "absolute" }}>
          <span className="rev-ic"><Icon name="percent" /></span>
          <div><span className="ap-ok"><Done />Session completed</span><small>Meera J. · 20 min chat</small><small className="ap-meta">₹300 paid · ₹60 commission</small></div>
        </div>
      </div>
    </div>
  </section>
);

export const Revenue = () => (
  <section className="revs" id="revenue">
    <div className="wrap">
      <div className="rev-layout">
        <div className="rev-side">
          <Head className="" eyebrow="Ways to earn" title={<>Six Ways Your<br />Platform <b>Earns</b></>}>
            Free Kundli and daily readings bring people in. These six services earn from them.
          </Head>
          <figure className="rev-img" data-img>
            <div className="rev-ph">
              <Phone className="ax-rev-phone" label="Sample consultation chat with the wallet balance shown."><ChatScreen /></Phone>
              <div className="chip glass ap-chip rev-float rev-float-a">
                <span className="rev-ic" aria-hidden="true"><Icon name="wallet" /></span>
                <div><span className="ap-ok"><Done />Wallet recharged</span><small>Ready for the next session</small><small className="ap-meta">+₹500 balance</small></div>
              </div>
              <div className="chip glass ap-chip rev-float rev-float-b">
                <span className="rev-ic" aria-hidden="true"><Icon name="doc" /></span>
                <div><span className="ap-ok"><Done />Report sold</span><small>Career &amp; job</small><small className="ap-meta">+₹299 earned</small></div>
              </div>
            </div>
          </figure>
        </div>
        <div className="rev-grid">
          {revenue.map((item) => (
            <article key={item.title} className="rev glass" data-rev>
              <div className="rev-top"><span className="rev-ic"><Icon name={item.icon} /></span><span className="rev-chip">{item.chip}</span></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const CtaPrice = ({ fromPrice }: { fromPrice: ReactNode }) => (
  <section className="cta-sec" id="ctaPrice">
    <div className="wrap">
      <div className="cta-band" data-cta>
        <div className="cb-glow" aria-hidden="true"></div>
        <div className="cb-copy">
          <span className="cb-eyebrow">Plans for every stage</span>
          <b>Start your astrology platform from <em id="ctaFrom">{fromPrice}</em></b>
          <span>Starting plan price.</span>
        </div>
        <div className="cta-acts">
          <a className="btn btn-light js-open-plans" href="#pricing">Compare plans <span className="dot">→</span></a>
          <Link className="btn btn-line" to="/products/contact">Request a Demo</Link>
        </div>
      </div>
    </div>
  </section>
);

const STEPS: Array<[icon: IconName, title: string, text: string]> = [
  ["cart", "Choose your plan", "Pick the plan that fits your business and pay securely."],
  ["wrench", "Set up & configure", "Our team helps you set up your services, rates, commission and payments."],
  ["rocket", "Brand & go live", "Add your logo and colours, invite your astrologers and open to customers."],
];

export const Launch = () => (
  <section className="launch" id="launch">
    <div className="wrap">
      <Head className="sec-head" eyebrow="From purchase to live" title={<>Launch in <b>3 Easy Steps</b></>}>
        Our team is with you from the day you buy to the day you go live.
      </Head>
      <div className="steps" id="steps">
        <div className="steps-line" aria-hidden="true"><i id="stepsFill"></i></div>
        {STEPS.map(([icon, title, text], index) => (
          <article key={title} className="step glass" data-step>
            <span className="step-n">0{index + 1}</span>
            <span className="step-ic"><Icon name={icon} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Payments = () => (
  <section className="pays" id="payments">
    <div className="wrap">
      <div className="pay-card glass">
        <div className="pay-copy">
          <span className="eyebrow" data-reveal><i></i>Payments</span>
          <h2 className="h2" data-reveal>One Wallet,<br /><b>Simple Payments</b></h2>
          <p className="lead" data-reveal>Customers add money once and use it for every session. If the balance runs low, the site asks them to recharge before the next one.</p>
        </div>
        <div className="pay-vis">
          <div className="ax-pay" data-img><Phone label="Sample wallet screen: balance, recharge amounts and recent sessions."><WalletScreen /></Phone></div>
          <div className="pay-chips">{["Chat", "Audio call", "Video call"].map((name) => <span key={name} className="pay-chip" data-pay>{name}</span>)}</div>
        </div>
      </div>
    </div>
  </section>
);

export const Support = () => (
  <section className="supports" id="support">
    <div className="wrap">
      <Head className="sec-head" eyebrow="We stay with you" title={<>Build With <b>Confidence</b></>}>
        From planning and setup to launch and beyond, our team helps you keep your platform running.
      </Head>
      <div className="sup-grid">
        {support.map((item) => (
          <article key={item.title} className="sup glass" data-sup>
            <span className="sup-ic"><Icon name={item.icon} /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <Link className="lead-link" to={item.to}>{item.link} <span>→</span></Link>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Faq = () => (
  <section className="faqs" id="faq">
    <div className="wrap">
      <div className="faq-layout">
        <div className="faq-side">
          <span className="eyebrow" data-reveal><i></i>FAQ</span>
          <h2 className="h2" data-reveal>Questions,<br /><b>Answered</b></h2>
          <p className="lead" data-reveal>Can't find what you need? Message our sales team on WhatsApp.</p>
          <a className="btn btn-glass faq-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer" data-reveal><WhatsAppDot />Ask on WhatsApp</a>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.q} className="faq glass" data-faq open={index === 0}>
              <summary><span>{faq.q}</span><i aria-hidden="true">+</i></summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const CtaFinal = () => (
  <section className="cta-sec cta-final-sec" id="ctaFinal">
    <div className="wrap">
      <div className="cta-final glass" data-cta>
        <div className="cf-badges" aria-hidden="true"><PlatformTags /></div>
        <h2 className="cf-title">Ready to launch your <b>astrology brand?</b></h2>
        <p>Try the live website, pick a plan, and our team helps you with setup.</p>
        <div className="cta-acts">
          <a className="btn btn-dark js-open-plans" href="#pricing">Choose your plan <span className="dot">→</span></a>
          <a className="btn btn-glass" href={LIVE_SITE} target="_blank" rel="noopener noreferrer">Try Live Website</a>
        </div>
      </div>
    </div>
  </section>
);
