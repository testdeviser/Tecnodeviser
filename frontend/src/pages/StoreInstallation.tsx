import "./storeStyles";
import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Globe,
  Headphones,
  LayoutDashboard,
  Minus,
  Palette,
  Plus,
  Rocket,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import BuySellHeader from "./BuySellNew/components/BuySellHeader.tsx";
import "./BuySellNew/buysell-page.css";
import "./BuySellNew/buysell-new.css";
import "./BuySellNew/buysell-compare.css";
import "./products-page.css";
import "./store-faq.css";
import "./store-installation.css";
import { storeLinks } from "../components/StoreHeader/storeLinks.ts";
import { formatPrice } from "../context/PricingCurrencyContext";
import { allFaqGroups } from "../data/storeFaqs.data.ts";

// Store Installation page (/products/installation): the four installation packages,
// a side-by-side comparison, how setup works, what we need from the customer and FAQs.
// Prices are one-time, in Indian rupees; every package links to Contact to start the order.

// The BuySell page's fonts (Inter Tight + Inter), shared with the Products page.
const NEW_LOOK_FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap";

// What a package can deliver; each package lights up the ones it includes
const DELIVERABLES: { key: string; label: string; icon: LucideIcon }[] = [
  { key: "web", label: "Website", icon: Globe },
  { key: "admin", label: "Admin panel", icon: LayoutDashboard },
  { key: "android", label: "Android app", icon: Smartphone },
  { key: "ios", label: "iOS app", icon: AppWindow },
  { key: "brand", label: "Branding", icon: Palette },
];

type Package = {
  id: string;
  tier: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  price: number;
  bestFor: string;
  delivers: string[];
  highlight?: string;
  features: string[];
};

const PACKAGES: Package[] = [
  {
    id: "source-code",
    tier: "Package 1",
    name: "Source Code",
    price: 5000,
    icon: Code2,
    tagline: "The complete code, ready for your own team to install.",
    bestFor: "Developers and teams who install themselves",
    delivers: [],
    features: [
      "Website source code",
      "Admin panel source code",
      "Android app source code",
      "iOS app source code",
      "Setup documentation",
    ],
  },
  {
    id: "web-launch",
    tier: "Package 2",
    name: "Web Launch",
    price: 15000,
    icon: Globe,
    tagline: "We put your website and admin panel live for you.",
    bestFor: "Going live on the web first",
    delivers: ["web", "admin"],
    features: [
      "Everything in Source Code",
      "Website installed on your server",
      "Admin panel installed and configured",
      "Domain and SSL connected",
      "Database set up",
    ],
  },
  {
    id: "full-launch",
    tier: "Package 3",
    name: "Full Launch",
    price: 35000,
    icon: Rocket,
    tagline: "Website, admin panel and both mobile apps, all set up.",
    bestFor: "Launching on web, Android and iOS together",
    delivers: ["web", "admin", "android", "ios"],
    highlight: "Most complete setup",
    features: [
      "Everything in Web Launch",
      "Android app set up with your details",
      "iOS app set up with your details",
      "Apps connected to your website and admin",
      "App builds ready for store submission",
    ],
  },
  {
    id: "brand-launch",
    tier: "Package 4",
    name: "Brand Launch",
    price: 50000,
    icon: Sparkles,
    tagline: "Everything installed, and dressed in your brand.",
    bestFor: "A finished, branded product from day one",
    delivers: ["web", "admin", "android", "ios", "brand"],
    features: [
      "Everything in Full Launch",
      "Your logo and brand colours applied",
      "App icon and splash screen",
      "App store screenshots",
      "Branded website and admin look",
      "90 days of priority support",
    ],
  },
];

// Comparison table: one value per package, in PACKAGES order
const COMPARE: { group: string; rows: { label: string; values: boolean[] }[] }[] = [
  {
    group: "Source code",
    rows: [
      { label: "Website, admin, Android and iOS source code", values: [true, true, true, true] },
      { label: "Setup documentation", values: [true, true, true, true] },
    ],
  },
  {
    group: "Web installation",
    rows: [
      { label: "Website installed on your server", values: [false, true, true, true] },
      { label: "Admin panel installed and configured", values: [false, true, true, true] },
      { label: "Domain, SSL and database set up", values: [false, true, true, true] },
    ],
  },
  {
    group: "Mobile apps",
    rows: [
      { label: "Android app set up with your details", values: [false, false, true, true] },
      { label: "iOS app set up with your details", values: [false, false, true, true] },
      { label: "App builds ready for store submission", values: [false, false, true, true] },
    ],
  },
  {
    group: "Branding",
    rows: [
      { label: "Logo and brand colours applied", values: [false, false, false, true] },
      { label: "App icon and splash screen", values: [false, false, false, true] },
      { label: "App store screenshots", values: [false, false, false, true] },
    ],
  },
  {
    group: "Support",
    rows: [{ label: "90 days of priority support", values: [false, false, false, true] }],
  },
];

const STEPS = [
  { icon: Store, title: "Pick your package", text: "Choose the product and the installation package that fits your launch." },
  { icon: UserCheck, title: "Share your details", text: "Send your server, domain and (for apps) developer account details, plus brand files for Brand Launch." },
  { icon: Server, title: "We set it up", text: "Our team installs, configures and tests everything included in your package." },
  { icon: Rocket, title: "You go live", text: "We hand over your live product with logins, and stay available for questions." },
];

const NEEDS = [
  { title: "Hosting server", text: "A server or hosting account for the website and admin panel.", from: "Web Launch" },
  { title: "Domain name", text: "The domain you want to use, with access to its DNS settings.", from: "Web Launch" },
  { title: "App store accounts", text: "A Google Play Console and an Apple Developer account in your name.", from: "Full Launch" },
  { title: "Brand files", text: "Your logo, brand colours and any screenshots or images you want used.", from: "Brand Launch" },
];

// Hosting partner (shown after "What we need from you")
const HOSTING_PARTNER = { name: "IndeedHost", url: "https://indeedhost.com", domain: "indeedhost.com" };
const HOSTING_POINTS = [
  { icon: ShieldCheck, title: "Tested with our products", text: "A setup our team knows, so installation is quicker and smoother." },
  { icon: Rocket, title: "Ready for your launch", text: "Pick a plan that fits now, and move up as your business grows." },
  { icon: Headphones, title: "We handle the setup", text: "Buy hosting, share the access, and we install your product on it." },
];

const installFaqs = allFaqGroups.find((group) => group.id === "installation-support")?.items ?? [];

const StoreInstallation = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const { hash } = useLocation();

  // "See full comparison" links here with #compare. ScrollToTop may run before this page has downloaded, so go there once it shows.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
  }, [hash]);

  useLayoutEffect(() => {
    const key = "products-new-look-fonts";
    if (document.head.querySelector(`link[data-page-font="${key}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = NEW_LOOK_FONTS;
    link.dataset.pageFont = key;
    document.head.appendChild(link);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <div className="bsc bsl bsf bsi">
        <div className="bsc-bg" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="bsp bsp-contents">
          <BuySellHeader />
        </div>

        {/* Hero */}
        <section className="bsl-hero">
          <div className="bsl-wrap">
            <span className="bsl-kicker">Installation</span>
            <h1 className="h1">
              Launch your product, <span className="grad-text">your way</span>
            </h1>
            <p className="lead">
              Take the source code and install it yourself, or let our team put
              your website, admin panel and mobile apps live, in your brand.
            </p>
            <div className="bsi-hero-cta">
              <button type="button" className="bsi-btn is-dark" onClick={() => scrollTo("packages")}>
                See the packages
                <ArrowRight aria-hidden="true" />
              </button>
              <button type="button" className="bsi-btn is-light" onClick={() => scrollTo("compare")}>
                Compare side by side
              </button>
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="bsi-packages" id="packages" aria-label="Installation packages">
          <div className="bsl-wrap">
            <ol className="bsi-grid">
              {PACKAGES.map((pkg) => {
                const Icon = pkg.icon;
                return (
                  <li key={pkg.id} className={`bsi-pkg${pkg.highlight ? " is-featured" : ""}`}>
                    {pkg.highlight && <span className="bsi-badge">{pkg.highlight}</span>}
                    <div className="bsi-pkg-head">
                      <span className="bsi-pkg-ic"><Icon aria-hidden="true" /></span>
                      <span className="bsi-tier">{pkg.tier}</span>
                    </div>
                    <h2>{pkg.name}</h2>
                    <p className="bsi-tagline">{pkg.tagline}</p>
                    <p className="bsi-price">
                      <b>{formatPrice(pkg.price, "INR").replace(/\.00$/, "")}</b>
                      <span>one-time</span>
                    </p>

                    {/* what we install for you */}
                    <div className="bsi-delivers" aria-label={`${pkg.name} installs`}>
                      <span className="bsi-delivers-label">{pkg.delivers.length ? "We set up" : "You install"}</span>
                      <div className="bsi-delivers-row">
                        {DELIVERABLES.map(({ key, label, icon: DIcon }) => {
                          const on = pkg.delivers.includes(key);
                          return (
                            <span key={key} className={`bsi-dv${on ? " is-on" : ""}`} title={label}>
                              <DIcon aria-hidden="true" />
                              <span className="sr-only">{`${label}: ${on ? "included" : "not included"}`}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <ul className="bsi-features">
                      {pkg.features.map((feature, index) => (
                        <li key={feature} className={index === 0 && pkg.id !== "source-code" ? "is-base" : undefined}>
                          <Check aria-hidden="true" strokeWidth={2.6} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <p className="bsi-best"><b>Best for:</b> {pkg.bestFor}</p>
                    <Link to={storeLinks.contact} className={`bsi-btn ${pkg.highlight ? "is-grad" : "is-dark"} bsi-pkg-cta`}>
                      Get {pkg.name}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ol>
            <p className="bsi-note">
              One-time prices in Indian rupees. Hosting, domain and app store account fees are paid by you to those providers.
            </p>
          </div>
        </section>

        {/* Comparison */}
        <section className="bsi-section" id="compare">
          <div className="bsl-wrap">
            <div className="bsi-head">
              <span className="bsl-kicker">Compare</span>
              <h2 className="h2">What each package includes</h2>
            </div>
            <div className="bsi-table-wrap">
              <table className="bsi-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Feature</span></th>
                    {PACKAGES.map((pkg) => (
                      <th key={pkg.id} scope="col" className={pkg.highlight ? "is-featured" : undefined}>
                        <small>{pkg.tier}</small>
                        {pkg.name}
                        <span className="bsi-th-price">{formatPrice(pkg.price, "INR").replace(/\.00$/, "")}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                {COMPARE.map((section) => (
                  <tbody key={section.group}>
                    <tr className="bsi-group">
                      <th scope="colgroup" colSpan={PACKAGES.length + 1}>{section.group}</th>
                    </tr>
                    {section.rows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        {row.values.map((value, index) => (
                          <td key={PACKAGES[index].id} className={PACKAGES[index].highlight ? "is-featured" : undefined}>
                            {value ? (
                              <span className="bsi-yes"><Check aria-hidden="true" strokeWidth={2.8} /><span className="sr-only">Included</span></span>
                            ) : (
                              <span className="bsi-no"><Minus aria-hidden="true" /><span className="sr-only">Not included</span></span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bsi-section">
          <div className="bsl-wrap">
            <div className="bsi-head">
              <span className="bsl-kicker">How it works</span>
              <h2 className="h2">From order to live in four steps</h2>
            </div>
            <ol className="bsi-steps">
              {STEPS.map(({ icon: Icon, title, text }, index) => (
                <li key={title} className="bsi-step">
                  <div className="bsi-step-top">
                    <span className="bsi-step-ic"><Icon aria-hidden="true" /></span>
                    <span className="bsi-step-n">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What we need */}
        <section className="bsi-section">
          <div className="bsl-wrap">
            <div className="bsi-needs">
              <div className="bsi-needs-text">
                <span className="bsl-kicker">Before we start</span>
                <h2 className="h2">What we need from you</h2>
                <p>
                  Have these ready and we can begin your installation straight
                  away. Not sure what to get? We&apos;ll guide you.
                </p>
                <Link to={storeLinks.support} className="bsi-btn is-light">
                  Ask our support team
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <ul className="bsi-needs-list">
                {NEEDS.map((need) => (
                  <li key={need.title}>
                    <span className="bsi-need-check"><Check aria-hidden="true" strokeWidth={2.6} /></span>
                    <div>
                      <b>{need.title}</b>
                      <p>{need.text}</p>
                      <span className="bsi-need-from">{need.from}+</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Hosting partner */}
        <section className="bsi-section">
          <div className="bsl-wrap">
            <div className="bsi-host">
              <div className="bsi-host-main">
                <span className="bsi-host-tag"><Server aria-hidden="true" />Need hosting?</span>
                <h2>Get your product a reliable home with our hosting partner</h2>
                <p>
                  No server yet? We recommend <b>{HOSTING_PARTNER.name}</b>. Get
                  hosting from them, share the access with us, and our team takes
                  care of the rest.
                </p>
                <div className="bsi-host-actions">
                  <a href={HOSTING_PARTNER.url} target="_blank" rel="noopener noreferrer" className="bsi-btn is-white">
                    Visit {HOSTING_PARTNER.domain}
                    <ExternalLink aria-hidden="true" />
                  </a>
                  <Link to={storeLinks.contact} className="bsi-host-link">
                    Ask which plan to choose
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="bsi-host-side">
                <a href={HOSTING_PARTNER.url} target="_blank" rel="noopener noreferrer" className="bsi-host-partner">
                  <span className="bsi-host-mark" aria-hidden="true"><Server /></span>
                  <span className="bsi-host-id">
                    <span className="bsi-host-badge"><ShieldCheck aria-hidden="true" /><span className="bsi-host-badge-x">Official&nbsp;</span>hosting partner</span>
                    <b>{HOSTING_PARTNER.name}</b>
                    <small>{HOSTING_PARTNER.domain}</small>
                  </span>
                  <span className="bsi-host-go" aria-hidden="true"><ArrowUpRight /></span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <ul className="bsi-host-points">
                  {HOSTING_POINTS.map(({ icon: Icon, title, text }) => (
                    <li key={title}>
                      <span className="bsi-host-ic"><Icon aria-hidden="true" /></span>
                      <div>
                        <b>{title}</b>
                        <p>{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        {installFaqs.length > 0 && (
          <section className="bsi-section">
            <div className="bsl-wrap bsi-faq">
              <div className="bsi-head">
                <span className="bsl-kicker">FAQ</span>
                <h2 className="h2">Installation questions</h2>
              </div>
              <div className="bsi-faq-list">
                {installFaqs.map((item, index) => {
                  const open = openFaq === index;
                  return (
                    <div key={item.q} className={`bsi-faq-item${open ? " is-open" : ""}`}>
                      <h3>
                        <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : index)}>
                          {item.q}
                          <Plus aria-hidden="true" strokeWidth={2.4} />
                        </button>
                      </h3>
                      {open && <p>{item.a}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="bsi-section is-last">
          <div className="bsl-wrap">
            <div className="bsi-cta">
              <div>
                <h2>Not sure which package fits?</h2>
                <p>Tell us about your launch and we&apos;ll recommend the right setup.</p>
              </div>
              <Link to={storeLinks.contact} className="bsi-btn is-white">
                Talk to our team
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <StoreFooter />
    </>
  );
};

export default StoreInstallation;
