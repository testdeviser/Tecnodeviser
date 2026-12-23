import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { useProductPurchase } from "../../hooks/useProductPurchase.ts";
import HeroBuyCard from "../BuySellNew/components/HeroBuyCard.tsx";
import { Icon, WhatsAppDot, type IconName } from "./icons.tsx";
import { AdminLogin, AdminNews, AppPhone, WebsiteWindow } from "./screens.tsx";
import { LIVE_SITE, categories, features, faqs, parts, revenue, support } from "./tdnews.data.ts";

/** Sections of /products/tdnews. Same layout, class names and ids as the BuySell page, so its styles and animations apply as they are. */

const WHATSAPP = "https://wa.me/917814299777";

/** `priced` is false while TD News has no plans in the license admin: the page then asks visitors to contact the team for a price. */
type Priced = { priced: boolean };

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
  ["live", "Breaking & live", "News as it happens"],
  ["sound", "Speak Loud", "Stories read aloud"],
  ["ad", "Ad spaces", "Earn from readers"],
];

const PriceCard = () => (
  <div className="hb glass tn-ask" data-pf>
    <div className="hb-head"><span>Get Your Price</span></div>
    <p>Tell us what you need: the website, the app, or both. Our team replies with a price and a demo.</p>
    <div className="tn-ask-acts">
      <Link className="btn btn-dark" to="/products/contact">Request a Price <span className="dot">→</span></Link>
      <a className="btn btn-glass" href={WHATSAPP} target="_blank" rel="noopener noreferrer"><WhatsAppDot />WhatsApp</a>
    </div>
  </div>
);

export const Hero = ({ purchase, priced }: { purchase: ReturnType<typeof useProductPurchase> } & Priced) => (
  <section className="pf" id="overview">
    <div className="wrap hx">
      <div className="hx-left">
        <div className="hx-copy">
          <div className="title-wrap" id="titleWrap">
            {/* the cursor animation counts on these seven words, with the bold part as words 4 to 6 */}
            <h1 className="pf-title" id="pfTitle">Launch Your Own<br /> <b>News &amp; Media</b><br /> Platform</h1>
            <span className="sel" data-sel="seller" aria-hidden="true"></span>
            <span className="sel" data-sel="buyer" aria-hidden="true"></span>
            <span className="sel" data-sel="owner" aria-hidden="true"></span>
            <Cursor who="seller">Editor</Cursor>
            <Cursor who="buyer">Reader</Cursor>
            <Cursor who="owner">You</Cursor>
          </div>
        </div>
        {priced ? <HeroBuyCard purchase={purchase} /> : <PriceCard />}
      </div>

      <div className="pf-right">
        <span className="pf-glow" aria-hidden="true"></span>
        <div className="pf-visual glass-frame" data-pf>
          <div className="tn-stage" role="img" aria-label="TD News: a sample of the admin panel, the news website, the app's home screen and a story in the app.">
            <AdminNews className="tn-s-admin" />
            <WebsiteWindow className="tn-s-web" page="category" />
            <AppPhone className="tn-s-left" screen="home" decorative />
            <AppPhone className="tn-s-right" screen="article" decorative />
          </div>
          <span className="ov-tag ov-admin"><i>1</i>Admin panel<small>you manage it all</small></span>
          <span className="ov-tag ov-android"><i>2</i>News app<small>all the headlines</small></span>
          <span className="ov-tag ov-ios"><i>3</i>Story page<small>read, listen, share</small></span>
          <span className="ov-tag ov-web"><i>4</i>News website<small>everyone reads</small></span>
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
    <AppPhone className="dc-sp" screen="home" decorative />
    <div className="bubble b1">What's new today?</div>
    <div className="bubble b2 me">Read it to me</div>
  </div>,
  <div key="admin" className="dc-visual v-admin" aria-hidden="true">
    <div className="approve glass win">
      <div className="win-title">New story <small>Ready to publish</small></div>
      <div className="row"><span className="tn-face"><Icon name="news" /></span><div><b>5G Technology and the Future of Internet</b><span>Technology</span></div></div>
      <div className="acts"><span className="ok" id="dcApprove">Publish story</span></div>
    </div>
    <div className="mini-stats">
      <div><small>Sections</small><b>11</b></div>
      <div><small>Languages</small><b>2</b></div>
    </div>
  </div>,
  <div key="web" className="dc-visual v-web" aria-hidden="true">
    <WebsiteWindow className="tn-dc-web" page="home" />
    <div className="search-card glass win">
      <div className="result"><span className="tn-face"><Icon name="live" /></span><div><b>Breaking news</b><span>On its own page</span></div><em>Live</em></div>
    </div>
  </div>,
];

export const Parts = () => (
  <section className="demo" id="demo">
    <div className="wrap wide">
      <Head className="demo-head" eyebrow="News website is live" title={<>Three Parts, <b>One Platform</b></>}>
        Readers use the app and the website. You run both from the admin panel. Open the live website now, and ask us to show you the rest.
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
              <p className="small dc-note">{part.note}</p>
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

export const CtaLive = ({ priced }: Priced) => (
  <section className="cta-sec" id="ctaDemo">
    <div className="wrap">
      <div className="cta-strip glass" data-cta>
        <span className="cta-ic"><Icon name="news" /></span>
        <div className="cta-copy">
          <b>See a real story on the live website.</b>
          <span>Change the text size, switch to dark mode, and see where a sponsor's banner goes.</span>
        </div>
        <div className="cta-acts">
          <a className="btn btn-glass" href={`${LIVE_SITE}/breaking-news/the-future-of-oer-in-higher-education`} target="_blank" rel="noopener noreferrer">Open a story</a>
          <a className="btn btn-dark js-open-plans" href="#pricing">{priced ? "See plans" : "Get a price"} <span className="dot">→</span></a>
        </div>
      </div>
    </div>
  </section>
);

// Same rings as the BuySell page
const RING_RADIUS = { 1: 296, 2: 413, 3: 538 } as const;
const DOTS: Array<[ring: number, deg: number]> = [[1, 20], [1, 160], [2, 175], [2, 350], [3, 190], [3, 250], [3, 345]];
const at = (deg: number, r: number) => [Math.cos((deg * Math.PI) / 180) * r, Math.sin((deg * Math.PI) / 180) * r].map((n) => Math.round(n));

const CategoryChip = ({ category }: { category: (typeof categories)[number] }) => (
  <>
    <span className="ic tn-chip-ic"><Icon name={category.icon} /></span>
    <div>{category.name}<small>{category.text}</small></div>
  </>
);

export const Categories = () => (
  <section className="build" id="build">
    <div className="wrap">
      <Head className="build-head" eyebrow="One platform, every topic" title={<>Cover Every<br /><b>Kind of News</b></>}>
        From city stories to world politics, give every topic its own section, with written news, videos and live streams.
      </Head>
      <ul className="orbit-list" aria-label="News categories">
        {categories.map((category) => <li key={category.name} className="chip glass"><CategoryChip category={category} /></li>)}
      </ul>
      <div className="orbit-stage" id="orbitStage">
        <div className="rings" aria-hidden="true">
          {([1, 2, 3] as const).map((ring) => {
            const r = RING_RADIUS[ring];
            return (
              <div key={ring} className={`ring r${ring}`} data-ring={ring}>
                {categories.filter((category) => category.ring === ring).map((category) => {
                  const [x, y] = at(category.deg, r);
                  return (
                    <div key={category.name} className="cat" style={{ transform: `translate(${x}px, ${y}px)` }}>
                      <div className="chip glass"><CategoryChip category={category} /></div>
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
          <AppPhone className="bp" screen="videos" />
        </div>
      </div>
    </div>
  </section>
);

const CALLOUTS: Array<[spot: string, tone: string, icon: IconName, title: string, text: string]> = [
  ["l1", "c-use", "cloud", "Local weather", "on the home screen"],
  ["l2", "c-grow", "tag", "News categories", "one tap to change topic"],
  ["l3", "c-use", "live", "Live ticker", "latest headlines, always moving"],
  ["r1", "c-trust", "bookmark", "Save & share", "from the top of every story"],
  ["r2", "c-use", "text", "Easy to read", "with a text size button"],
  ["r3", "c-grow", "sound", "Speak Loud", "listen to the story"],
];

export const Features = () => (
  <section className="feats" id="features">
    <div className="wrap">
      <Head className="sec-head" eyebrow="Built for news" title={<>Everything Your<br /><b>News Platform Needs</b></>}>
        What readers use every day, what keeps them coming back, and the admin tools you run it all from.
      </Head>
      <figure className="sec-banner feat-hero glass" data-img>
        <div className="fh-stage">
          <div className="fh-ph fh-p1"><AppPhone screen="home" /></div>
          <div className="fh-ph fh-p2"><AppPhone screen="article" /></div>
        </div>
        <svg className="fh-lines" aria-hidden="true"></svg>
        <span className="fco-top"><i></i>Real screens of TD News</span>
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
        <p className="lead admin-lead" data-reveal>News, categories, breaking stories, videos and ad spaces, all in one place.</p>
        <div className="tags" id="adminTags"><PlatformTags /></div>
      </div>
      <div className="admin-stage" id="adminStage">
        <div className="adm-shots" id="adminPanel">
          <AdminLogin className="as-back" />
          <AdminNews className="as-front" label="Sample of the admin panel: a list of news stories with category, date and status." />
        </div>
        <div className="chip glass float-a ap-chip" style={{ position: "absolute" }}>
          <span className="tn-face"><Icon name="news" /></span>
          <div><span className="ap-ok"><Done />Story published</span><small>5G Technology and the Future</small><small className="ap-meta">Website and app</small></div>
        </div>
        <div className="chip glass float-b ap-chip tn-chip-b" style={{ position: "absolute" }}>
          <span className="rev-ic"><Icon name="ad" /></span>
          <div><span className="ap-ok"><Done />Banner added</span><small>Homepage ad space</small><small className="ap-meta">Shown between sections</small></div>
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
            Good stories bring readers in. These six ad spaces earn from them.
          </Head>
          <figure className="rev-img" data-img>
            <div className="rev-ph">
              <AppPhone className="tn-rev-phone" screen="article" />
              <div className="chip glass ap-chip rev-float rev-float-a">
                <span className="rev-ic" aria-hidden="true"><Icon name="ad" /></span>
                <div><span className="ap-ok"><Done />Sponsor banner</span><small>Your ad spaces</small><small className="ap-meta">Website and app</small></div>
              </div>
              <div className="chip glass ap-chip rev-float rev-float-b">
                <span className="rev-ic" aria-hidden="true"><Icon name="phone" /></span>
                <div><span className="ap-ok"><Done />App ads</span><small>Google or Unity</small><small className="ap-meta">You turn them on</small></div>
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

export const CtaPrice = ({ fromPrice, priced }: { fromPrice: ReactNode } & Priced) => (
  <section className="cta-sec" id="ctaPrice">
    <div className="wrap">
      <div className="cta-band" data-cta>
        <div className="cb-glow" aria-hidden="true"></div>
        <div className="cb-copy">
          <span className="cb-eyebrow">{priced ? "Plans for every stage" : "Pricing"}</span>
          {priced ? (
            <><b>Start your news platform from <em id="ctaFrom">{fromPrice}</em></b><span>Starting plan price.</span></>
          ) : (
            <><b>Start your own news platform</b><span>Tell us what you need and get a price from our team.</span></>
          )}
        </div>
        <div className="cta-acts">
          <a className="btn btn-light js-open-plans" href="#pricing">{priced ? "Compare plans" : "Get a price"} <span className="dot">→</span></a>
          <Link className="btn btn-line" to="/products/contact">Request a Demo</Link>
        </div>
      </div>
    </div>
  </section>
);

const STEPS: Array<[icon: IconName, title: string, text: string]> = [
  ["cart", "Choose your plan", "Pick the plan that fits your business and pay securely."],
  ["wrench", "Set up & configure", "Our team helps you set up your categories, languages and ad spaces."],
  ["rocket", "Brand & go live", "Add your logo and colours, publish your first stories and open to readers."],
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

export const Reading = () => (
  <section className="pays" id="reading">
    <div className="wrap">
      <div className="pay-card glass">
        <div className="pay-copy">
          <span className="eyebrow" data-reveal><i></i>Reading</span>
          <h2 className="h2" data-reveal>Read It,<br /><b>Or Just Listen</b></h2>
          <p className="lead" data-reveal>Readers pick the text size that suits them, or tap Speak Loud and let the app read the story. On the website they can switch to dark mode at night.</p>
        </div>
        <div className="pay-vis">
          <div className="tn-read" data-img><AppPhone screen="article" /></div>
          <div className="pay-chips">{["Text size", "Speak Loud", "Dark mode"].map((name) => <span key={name} className="pay-chip" data-pay>{name}</span>)}</div>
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

export const CtaFinal = ({ priced }: Priced) => (
  <section className="cta-sec cta-final-sec" id="ctaFinal">
    <div className="wrap">
      <div className="cta-final glass" data-cta>
        <div className="cf-badges" aria-hidden="true"><PlatformTags /></div>
        <h2 className="cf-title">Ready to launch your <b>news brand?</b></h2>
        <p>{priced ? "Try the live website, pick a plan, and our team helps you with setup." : "Try the live website, ask for a price, and our team helps you with setup."}</p>
        <div className="cta-acts">
          <a className="btn btn-dark js-open-plans" href="#pricing">{priced ? "Choose your plan" : "Get a price"} <span className="dot">→</span></a>
          <a className="btn btn-glass" href={LIVE_SITE} target="_blank" rel="noopener noreferrer">Try Live Website</a>
        </div>
      </div>
    </div>
  </section>
);
