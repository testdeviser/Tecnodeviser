// Shopify page. Place in src/pages/Shopify.jsx.
// Images: public/images/shopify-landing/ (included placeholders in ZIP).
// Tailwind v3+ needed; for full styles ensure Tailwind content scans src/pages.
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import CountryPhoneInput from "../components/CountryPhoneInput";
import { internationalPhone } from "../data/phoneCountries";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, FormEvent, MouseEvent, ReactNode, Ref, RefObject, SyntheticEvent } from "react";

type AnimationStyle = CSSProperties & { [key: `--${string}`]: string | number };
type StartProps = { onStart: (event: MouseEvent<HTMLButtonElement>) => void };
type HeadingProps = { id: string; title: ReactNode; dark?: boolean };
type LeadValues = { name: string; email: string; phone: string; message: string };
type LeadErrors = Partial<Record<keyof LeadValues, string>>;
type LeadStatus = { type: "success" | "error"; msg: string };


import carCoverWorld from "../assets/images/car-cover-world.webp";
import liveUltimate from "../assets/images/clarisound.webp";
import bladnoch from "../assets/images/bladnoch.webp";
import clarisound from "../assets/images/epic.webp";
import verive from "../assets/images/car-cover-world.webp";
import epic from "../assets/images/clarisound.webp";
import astromanch from "../assets/images/bladnoch.webp";
import flytpath from "../assets/images/epic.webp";

import logo1 from "../assets/images/Logo-1-InHV7yY0.svg";
import logo2 from "../assets/images/Logo-2-Drf0LHWd.svg";
import logo3 from "../assets/images/Logo-3-B-8sUp8L.svg";
import logo4 from "../assets/images/Logo-4-B8amZX1S.svg";
import logo5 from "../assets/images/Logo-5-3hMg7JWN.svg";

import svcDesign from "../assets/images/svc-design.jpg";
import svcDevelopment from "../assets/images/svc-development.avif";
import svcPlus from "../assets/images/svc-plus.png";
import svcMigration from "../assets/images/svc-migration.webp";
import svcApps from "../assets/images/svc-apps.avif";
import svcCro from "../assets/images/svc-cro.webp";

import goalIcon1 from "../assets/images/Icon_goal-1-DREsk7Gc.svg";
import goalIcon2 from "../assets/images/Icon_goal-2-BuYlLHB1.svg";
import goalIcon3 from "../assets/images/Icon_goal-3-bR3B4bJP.svg";
import goalIcon4 from "../assets/images/Icon_goal-4-DQucdQH7.svg";

import indFashion from "../assets/images/industry-fashion.avif";
import indBeauty from "../assets/images/industry-beauty.avif";
import indFood from "../assets/images/industry-food.jpg";
import indHealth from "../assets/images/industry-health.jpg";
import indHome from "../assets/images/industry-home.jpg";
import indElectronics from "../assets/images/industry-electronics.jpg";

import portfolioBg from "../assets/images/portfolio-bg.webp";
import goalBg from "../assets/images/goal-bg.webp";
import whyBg from "../assets/images/why-bg.webp";
import formBg from "../assets/images/form-bg.webp";
import ellipseBg from "../assets/images/ellipse-bg.webp";
import inarrow from "../assets/images/inarrow.svg";
import plusPartner from "../assets/images/shopify-plus-partner.png";
import { Link } from "react-router-dom";
/* Image paths above refer to public/images/shopify-landing/. If an image is
   missing, the page displays a branded SVG placeholder instead of a broken icon. */
const fallbackImage = (label = "Shopify") => {
  const safe = String(label).replace(/[<>&"']/g, "").slice(0, 50);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><defs><linearGradient id="g"><stop stop-color="#0d365a"/><stop offset="1" stop-color="#217eb9"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="660" cy="80" r="180" fill="#00c3d3" opacity=".14"/><path d="M0 350L800 180" stroke="#8ceaff" stroke-width="2" opacity=".3"/><text x="400" y="250" font-size="39" fill="white" font-family="Arial,sans-serif" text-anchor="middle">${safe}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};
const imageFallback = (event: SyntheticEvent<HTMLImageElement>) => {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = fallbackImage(img.alt || "Shopify Development");
};

/* ------------------------------------------------------------------ Content */
const STYLES = `
.tdsl [data-reveal]{opacity:1;transform:none;transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:var(--delay,0s)}
.tdsl.reveal-ready [data-reveal]{opacity:0;transform:translateY(26px)}
.tdsl [data-reveal].is-visible{opacity:1;transform:none}

.tdsl-hero{background:radial-gradient(60% 50% at 15% 10%,rgba(4,122,249,.12),transparent 70%),radial-gradient(55% 45% at 85% 15%,rgba(0,195,211,.12),transparent 70%),linear-gradient(180deg,#eaf4fb 0%,#f5fafd 55%,#fff 100%)}
.tdsl-hero::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background-image:radial-gradient(rgba(33,126,185,.22) 1.2px,transparent 1.4px);background-size:24px 24px;-webkit-mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.6) 55%,transparent 90%);mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.6) 55%,transparent 90%)}

.tdsl-fade-y{-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 72%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 72%,transparent)}
.tdsl-col-up{animation:tdsl-col-up var(--dur,70s) linear infinite}
.tdsl-col-down{animation:tdsl-col-down var(--dur,70s) linear infinite}
@keyframes tdsl-col-up{from{transform:translateY(0)}to{transform:translateY(-50%)}}
@keyframes tdsl-col-down{from{transform:translateY(-50%)}to{transform:translateY(0)}}

.tdsl-fade-x{-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.tdsl-marquee{animation:tdsl-marquee var(--dur,40s) linear infinite}
.tdsl-marquee-rev{animation-direction:reverse}
.tdsl-fade-x:hover .tdsl-marquee{animation-play-state:paused}
@keyframes tdsl-marquee{to{transform:translateX(-50%)}}

.tdsl-char{animation:tdsl-char-in .55s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--i) * 28ms + .08s)}
@keyframes tdsl-char-in{from{opacity:0;transform:translateY(.45em) rotateX(-70deg);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
.tdsl-sweep{transform:scaleX(0);transform-origin:left;animation:tdsl-sweep .56s cubic-bezier(.65,0,.35,1)}
@keyframes tdsl-sweep{0%{transform:scaleX(0);transform-origin:left}46%{transform:scaleX(1);transform-origin:left}54%{transform:scaleX(1);transform-origin:right}100%{transform:scaleX(0);transform-origin:right}}

.tdsl-step-glow{animation:tdsl-step-glow 4.5s ease-in-out infinite;animation-delay:calc(var(--i) * 1.5s)}
@keyframes tdsl-step-glow{0%,30%,100%{box-shadow:0 10px 30px -14px rgba(16,49,89,.35)}12%{box-shadow:0 0 0 6px rgba(33,126,185,.14),0 16px 40px -10px rgba(4,122,249,.55);background:#217eb9;color:#fff}}
.tdsl-flip{display:inline-block;animation:tdsl-flip .5s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--i) * 70ms)}
@keyframes tdsl-flip{from{transform:rotateY(90deg) scale(.8);opacity:0}to{transform:none;opacity:1}}

.tdsl-fade-floor{-webkit-mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent);mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent)}
.tdsl-floor{position:absolute;left:-50%;right:-50%;top:0;height:200%;transform-origin:50% 0;transform:rotateX(68deg);background-image:linear-gradient(90deg,rgba(33,126,185,.24) 1px,transparent 1px),linear-gradient(0deg,rgba(33,126,185,.2) 1px,transparent 1px);background-size:64px 64px;background-position:50% 0;animation:tdsl-floor 3.2s linear infinite}
@keyframes tdsl-floor{to{background-position:50% 64px}}
.tdsl-pulse{position:absolute;top:0;left:calc(50% + var(--x) * 64px - 1px);width:3px;height:90px;border-radius:3px;background:linear-gradient(180deg,transparent,#00c3d3,#047af9);opacity:0;animation:tdsl-pulse var(--t,3s) linear var(--d,0s) infinite}
@keyframes tdsl-pulse{0%{transform:translateY(-90px);opacity:0}12%,80%{opacity:1}100%{transform:translateY(900px);opacity:0}}

.tdsl-ripple{animation:tdsl-ripple 1.8s ease-out infinite}
@keyframes tdsl-ripple{from{transform:scale(1);opacity:.8}to{transform:scale(1.7);opacity:0}}
.tdsl-tick{animation:tdsl-tick .25s ease}
@keyframes tdsl-tick{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}
.tdsl-fade-ticker{-webkit-mask-image:linear-gradient(180deg,transparent,#000 26%,#000 74%,transparent);mask-image:linear-gradient(180deg,transparent,#000 26%,#000 74%,transparent)}

@media (prefers-reduced-motion:reduce){
  .tdsl [data-reveal]{opacity:1;transform:none;transition:none}
  .tdsl-col-up,.tdsl-col-down,.tdsl-marquee,.tdsl-char,.tdsl-sweep,.tdsl-step-glow,.tdsl-flip,.tdsl-floor,.tdsl-pulse,.tdsl-ripple{animation:none!important}
}
`;


const CONTACT = {
  email: "info@technodeviser.com",
  phone: "+91 8699449777",
  phoneHref: "tel:+918699449777",
  address: "Sector 75, Industrial Area Phase 8-A, Sahibzada Ajit Singh Nagar, Punjab 140307",
};
/* Same endpoint and payload shape as the main TD contact form */
const CONTACT_ENDPOINT = `${import.meta.env.BASE_URL}api/contact.php`;
const CASE_STUDIES_URL = "/case-studies";

/* Rotating headline word + the three icons shown on the hero floor for it */
const HERO_WORDS = [
  { word: "Experiences", icons: ["design", "mobile", "conversion"] },
  { word: "Brands", icons: ["palette", "store", "growth"] },
  { word: "Websites", icons: ["code", "speed", "launch"] },
];
const HERO_WORD_DELAY = 2200;

const COLUMN_LEFT = [carCoverWorld, clarisound, bladnoch, epic];
const COLUMN_RIGHT = [liveUltimate, verive, astromanch, flytpath];

const PARTNERS = [
  [logo1, "Shopify Plus"],
  [logo2, "Top Rated Plus"],
  [logo3, "Meta"],
  [logo4, "Shopify Partners"],
  [logo5, "Certified partner badge"],
  [logo1, "Shopify Plus"],
  [logo2, "Top Rated Plus"],
  [logo3, "Meta"],
  [logo4, "Shopify Partners"],
  [logo5, "Certified partner badge"],
];

const CASES = [
  {
    slug: "Car-Cover-World",
    img: carCoverWorld,
    industry: "Automotive E-Commerce",
    title: "Car Cover World",
    desc: "An automotive retail store for custom car covers, seat covers, floor mats and accessories, with category-led navigation that helps shoppers find the right fit fast across a large multi-brand catalog.",
    tags: ["E-Commerce", "UI/UX Design", "Brand Storytelling", "SEO-Friendly Structure"],
    alt: "Car Cover World online store",
  },
  {
    slug: "Live-Ultimate",
    img: liveUltimate,
    industry: "Wellness & Nutrition E-Commerce",
    title: "Live Ultimate",
    desc: "A Shopify wellness brand joining clean-ingredient education, paid acquisition and online shopping into one coherent customer journey.",
    tags: ["Shopify", "Shopping UX"],
    alt: "Live Ultimate wellness store",
  },
  {
    slug: "Bladnoch-Distillery",
    img: bladnoch,
    industry: "Heritage Whisky & Premium Retail",
    title: "Bladnoch Distillery",
    desc: "Premium Shopify e-commerce for a Scottish distillery dating to 1817: single malts, luxury gifting and tour experiences in one brand journey.",
    tags: ["Shopify", "Premium E-Commerce"],
    alt: "Bladnoch Distillery online store",
  },
];

const SERVICES = [
  { icon: "design", img: svcDesign, title: "Shopify Design", desc: "Storefront design that pairs brand craft with conversion, delivered as a system your team can merchandise without a developer.", points: ["Store & web design", "UX/UI and identity", "Mobile-first design", "Design systems"] },
  { icon: "code", img: svcDevelopment, title: "Shopify Development", desc: "Custom storefronts and themes engineered for performance, built on clean Liquid your team can maintain.", points: ["Custom themes", "Section architecture", "Headless & Hydrogen", "Performance engineering"] },
  { icon: "layers", img: svcPlus, title: "Shopify Plus", desc: "Advanced solutions for high-growth and enterprise merchants running complex, multi-market operations.", points: ["Multi-store & Markets", "B2B and wholesale", "Launchpad & Flow", "Peak event readiness"] },
  { icon: "migrate", img: svcMigration, title: "Shopify Migration", desc: "Plan, migrate, test and launch with minimal disruption, from any platform onto Shopify.", points: ["Platform migrations", "Data mapping", "SEO & redirects", "Post-launch QA"] },
  { icon: "plug", img: svcApps, title: "Apps & Integrations", desc: "Custom apps and reliable connections between Shopify and the systems your business already runs on.", points: ["Custom apps", "ERP, OMS & CRM", "Payments & shipping", "APIs & middleware"] },
  { icon: "growth", img: svcCro, title: "CRO & Ongoing Growth", desc: "Research, testing and continuous optimization so the store keeps improving after launch.", points: ["Conversion optimization", "A/B testing", "Analytics & reporting", "Managed support"] },
];

const WHY = [
  [goalIcon1, "Strategy First", "We understand your business goals, customers and market before creating solutions."],
  [goalIcon2, "Conversion Focused", "Every design and development decision is made to improve customer experience and sales."],
  [goalIcon3, "Shopify + AI Expertise", "Deep knowledge of Shopify’s ecosystem, paired with the AI tooling we use to ship faster."],
  [goalIcon4, "Long-Term Partnership", "We support brands beyond launch with continuous improvements and optimization."],
];

const INDUSTRIES = [
  [indFashion, "Fashion & Apparel", "Premium online stores designed to showcase collections and increase sales."],
  [indBeauty, "Beauty & Cosmetics", "Customer-focused ecommerce experiences built for growing beauty brands."],
  [indFood, "Food & Beverage", "Easy-to-use Shopify stores that simplify product discovery and purchasing."],
  [indHealth, "Health & Wellness", "Trust-focused ecommerce solutions for health-driven brands."],
  [indHome, "Home & Lifestyle", "Beautiful storefronts designed around customer experience."],
  [indElectronics, "Electronics", "Scalable Shopify solutions for product-driven businesses."],
];

const PROCESS = [
  ["Discover", "Understand the business, the customers and the commercial goals behind the project."],
  ["Strategize", "Define UX direction, technology choices and the Shopify architecture the store will run on."],
  ["Design", "Create the storefront experience as a design system, not a set of one-off pages."],
  ["Develop", "Build a fast, scalable Shopify store with clean, maintainable code."],
  ["Integrate & Test", "Connect the tools your operations depend on and test every path before launch."],
  ["Launch & Grow", "Launch, monitor and keep optimizing against the numbers we agreed on."],
];

const PAINS = ["Low conversion rates", "Poor mobile experience", "Slow page speed", "Limited scalability", "Disconnected tools", "Missed revenue opportunities"];

const PLATFORMS = [
  ["M", "Magento", "#F0522C"],
  ["W", "WooCommerce", "#9658E8"],
  ["P", "PrestaShop", "#DF4275"],
  ["O", "OpenCart", "#38A6E0"],
  ["B", "BigCommerce", "#3E5BD8"],
  ["S", "Salesforce", "#0091C9"],
];

const TESTIMONIALS = [
  ["P", "Priya Menon", "VP Product · Helix Health", "TechnoDeviser completely transformed our digital presence. Our social media following grew by over 300% in six months, and lead quality improved significantly thanks to their AI-targeted campaigns."],
  ["J", "James Hartley", "CEO · BrightPath Solutions", "From the first meeting to launch day, the team was transparent, focused, and delivered above expectations. Our new platform has reduced support tickets by 40%."],
  ["S", "Sarah Lee", "Head of Marketing · Luminary Co.", "The AI-powered SEO strategy they built for us doubled our organic traffic within three months. Incredible team with deep technical and creative expertise."],
];

const INTEGRATIONS = [
  ["K", "Klaviyo", "Email & SMS", "#18181B"],
  ["R", "Recharge", "Subscriptions", "#2F49B8"],
  ["G", "Gorgias", "Support", "#00796B"],
  ["Y", "Yotpo", "Reviews & loyalty", "#212121"],
  ["S", "Stripe", "Payments", "#635BFF"],
  ["GA", "Google Analytics", "Analytics", "#B86E00"],
  ["M", "Meta Pixel", "Advertising", "#1877F2"],
  ["E", "ERP Systems", "Operations", "#4B5162"],
];

const FAQ = [
  {
    category: "Getting Started",
    items: [
      ["How do we start working together?", "We begin with a discovery call to understand your business, goals and current setup. From there we share a scope, timeline and fixed proposal before any work starts."],
      ["How much does Shopify development cost?", "Pricing depends on scope, design, functionality, integrations and requirements. Most projects sit between a focused theme build and a full custom Shopify Plus programme."],
      ["How long does a Shopify store take?", "Timelines depend on project complexity. A focused build typically runs 4 to 8 weeks; larger Plus programmes run longer. We confirm a clear timeline after discovery."],
      ["Do you work with our existing team?", "Yes. We can lead the full project or plug into your in-house design, development and marketing teams as an extension of them."],
      ["Can you migrate our existing store?", "Yes. We handle migration of products, customers, orders, content and relevant functionality while considering SEO and continuity."],
    ],
  },
  {
    category: "Design & Build",
    items: [
      ["How do you ensure my store aligns with my brand?", "We start from your brand guidelines, audience and positioning, then design the storefront system around them so every template and component stays on brand."],
      ["Do you design custom themes or use existing ones?", "Both. We build fully custom themes when the brand needs it, and customise a strong base theme when speed to launch matters more."],
      ["Will the store be fast on mobile?", "Yes. We build mobile-first, keep third-party scripts under control and benchmark Core Web Vitals before launch."],
      ["Can you build custom functionality?", "Yes. Custom apps, bundles, product configurators, subscription flows and headless front ends are all within scope."],
    ],
  },
  {
    category: "Shopify Plus",
    items: [
      ["Does Shopify Plus support multi-store and multi-currency?", "Yes. You can run multiple storefronts and sell in many currencies, either as separate stores per market or through Shopify Markets, with localized pricing and centralized operations."],
      ["Should we upgrade to Shopify Plus?", "It pays off once you need checkout customisation, B2B, multiple markets or higher automation. We can model the case with your current numbers."],
      ["Do you build B2B and wholesale on Shopify?", "Yes. We set up B2B catalogues, company accounts, tiered pricing and payment terms using native Shopify B2B."],
      ["Can you automate our operations?", "We use Shopify Flow and API integrations to automate fulfilment, tagging, fraud checks and other repeat operations."],
    ],
  },
  {
    category: "Support & Growth",
    items: [
      ["Do you offer ongoing support after launch?", "Yes. We provide ongoing maintenance, optimization and support through monthly retainers sized to your roadmap."],
      ["Do you run A/B tests?", "Yes. We run structured experiments on key templates and report on lift, not just traffic."],
      ["Can you train our team?", "Yes. Every project ends with handover documentation and a walkthrough so your team can run the store confidently."],
      ["Who owns the code and the store?", "You do. All code, assets and accounts belong to you from day one."],
    ],
  },
];

const INTERESTS = [
  ["Shopify Design", "Store Design"],
  ["Shopify Development", "Development"],
  ["Shopify Plus", "Shopify Plus"],
  ["Shopify Migration", "Migration"],
  ["Shopify Apps & Integrations", "Apps & Integrations"],
  ["Shopify CRO & Growth", "CRO & Growth"],
];

/* ------------------------------------------------------------ Shared classes */

const CONTAINER = "relative mx-auto w-full max-w-[1720px] px-5 max-[639px]:px-[15px] max-xl:gap-[20px]  max-sm:gap-[15px]";
const SECTION = "relative scroll-mt-[90px] py-[120px] max-[1399px]:py-[100px] max-[1279px]:py-[90px] max-[992px]:py-[70px] max-[767px]:py-[50px]";
const H2 = "glb_sc-hd font-['Instrument_Sans'] font-bold text-[52px] leading-[62px] capitalize max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]";
const TEXT = "font-['DM_Sans'] font-normal text-[20px] leading-[160%] opacity-80 m-0 max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]";
const GRAD_TEXT = "bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent";
const BTN = " px-8 py-3 rounded-full font-medium text-[18px] transition-all duration-300 max-xl:px-[15px] max-lg:py-[8px] max-md:text-[16px] max-md:leading-[24px] max-md:py-[9.5px] max-sm:py-[8px] cursor-pointer";

const BTN_PRIMARY = `${BTN} cursor-pointer bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white hover:bg-gradient-to-b`;

const BTN_OUTLINE = `${BTN} cursor-pointer  border border-[#217EB9] bg-white text-[#217EB9] hover:bg-[#217EB9] hover:text-white`;
const BTN_WHITE = `${BTN} cursor-pointer  bg-white text-[#217EB9] hover:bg-[#E6F5FF]`;
const BTN_GHOST = `${BTN} cursor-pointer  border border-white text-white hover:bg-white hover:text-[#217EB9]`;
const DARK_OVERLAY = "before:pointer-events-none before:absolute before:inset-0 before:content-['']";

// const Arrow = () => (
//   <span aria-hidden="true" className="transition-transform duration-300 group-hover/btn:translate-x-1">
//     →
//   </span>
// );

/* -------------------------------------------------------------------- Icons */

const ICON_PATHS = {
  store: <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></>,
  growth: <><path d="m22 7-8.5 8.5-5-5L2 17" /><path d="M16 7h6v6" /></>,
  launch: <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></>,
  code: <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>,
  speed: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
  design: <><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" /></>,
  palette: <><circle cx="13.5" cy="6.5" r="1" /><circle cx="17.5" cy="10.5" r="1" /><circle cx="8.5" cy="7.5" r="1" /><circle cx="6.5" cy="12.5" r="1" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z" /></>,
  mobile: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></>,
  conversion: <><path d="m9 9 5 12 1.8-5.2L21 14Z" /><path d="M7.2 2.2 8 5.1" /><path d="m5.1 8-2.9-.8" /><path d="M14 4.1 12 6" /><path d="m6 12-1.9 2" /></>,
  layers: <><path d="m12 2 9 5-9 5-9-5 9-5z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>,
  migrate: <><path d="m16 3 4 4-4 4" /><path d="M20 7H4" /><path d="m8 21-4-4 4-4" /><path d="M4 17h16" /></>,
  plug: <><path d="M12 22v-5" /><path d="M9 8V2" /><path d="M15 8V2" /><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
  phone: <path d="M21.5 16.9v2.6a1.7 1.7 0 0 1-1.9 1.7 17 17 0 0 1-7.4-2.6 16.7 16.7 0 0 1-5.1-5.1A17 17 0 0 1 4.5 6a1.7 1.7 0 0 1 1.7-1.9h2.6a1.7 1.7 0 0 1 1.7 1.5c.1.9.3 1.7.6 2.5a1.7 1.7 0 0 1-.4 1.8l-1 1a13.6 13.6 0 0 0 5.1 5.1l1-1a1.7 1.7 0 0 1 1.8-.4c.8.3 1.6.5 2.5.6a1.7 1.7 0 0 1 1.4 1.7Z" />,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {ICON_PATHS[name as keyof typeof ICON_PATHS]}
    </svg>
  );
}

const ShopifyBag = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M8.6 9.2 6 27.4 21.2 30.5 26 9.2 21.6 8.8C21 5.4 18.9 2.6 16 2.6S11 5.4 10.4 8.8Z" fill="#95BF47" />
    <path d="M21.6 8.8 26 9.2 21.2 30.5 19.8 9Z" fill="#5E8E3E" />
    <path d="M17.9 13.9c-.7-.4-1.6-.6-2.5-.6-2 0-3.2 1.2-3.2 2.6 0 2.6 4.3 2.4 4.3 4.3 0 .7-.6 1.2-1.5 1.2-1.2 0-2.4-.7-2.4-.7l-.6 2c.7.5 1.9.9 3.1.9 2.2 0 3.6-1.2 3.6-3.1 0-2.8-4.3-2.9-4.3-4.3 0-.5.5-1 1.4-1 .9 0 1.7.4 1.7.4Z" fill="#fff" />
  </svg>
);

/* ------------------------------------------------------------------ Helpers */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* Fades [data-reveal] elements in as they scroll into view */
function useReveal(rootRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    const els = root?.querySelectorAll("[data-reveal]") ?? [];
    if (typeof IntersectionObserver === "undefined" || prefersReducedMotion()) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    root?.classList.add("reveal-ready");
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root?.classList.remove("reveal-ready");
    };
  }, [rootRef]);
}

/* Infinite horizontal marquee: content is rendered twice and slides by one copy */
function Marquee({ children, duration = 40, reverse = false, groupClassName = "", className = "" }: { children: ReactNode; duration?: number; reverse?: boolean; groupClassName?: string; className?: string }) {
  return (
    <div className={`tdsl-fade-x overflow-hidden max-sm:mt-[15px] ${className}`}>
      <div className={`tdsl-marquee flex w-max ${reverse ? "tdsl-marquee-rev" : ""}`} style={{ "--dur": `${duration}s` } as AnimationStyle}>
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1 || undefined} className={`flex shrink-0 max-sm:gap-[15px] ${groupClassName}`}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

function SecHead({ id, title, intro, dark = false }: HeadingProps & { intro: string }) {
  return (
    <div data-reveal className="mb-[52px] flex items-center justify-between gap-[30px] max-[1399px]:mb-[30px] max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-4 max-sm:mb-[15px] ">
      <h2 id={id} className={`${H2} max-w-[766px] ${dark ? "text-white" : "text-[#111]"}`}>{title}</h2>
      <p className={`${TEXT} w-[554px] shrink-0 border-l-2 border-[#217EB9] pl-4 max-[1399px]:w-[calc(50%-15px)] max-[767px]:w-full ${dark ? "text-white" : "text-[#111]"}`}>{intro}</p>
    </div>
  );
}

function CenterHead({ id, title, text, dark = false, children }: HeadingProps & { text: string; children?: ReactNode }) {
  return (
    <div data-reveal className="mx-auto mb-11 max-w-[760px] text-center max-[1399px]:mb-[20px]">
      <h2 id={id} className={`${H2} ${dark ? "text-white" : "text-[#111]"}`}>{title}</h2>
      {text && <p className={`${TEXT} mt-3.5 ${dark ? "text-white" : "text-[#111]"}`}>{text}</p>}
      {children}
    </div>
  );
}

/* =================================================================== Hero */

function Rotator({ index, sweepKey }: { index: number; sweepKey: number }) {
  const measureRef = useRef<HTMLSpanElement>(null);
  const [widths, setWidths] = useState<number[]>([]);

  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    const measure = () => setWidths(Array.from(el.children, (c) => c.getBoundingClientRect().width));
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    document.fonts?.ready?.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    return () => { ro?.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  const word = HERO_WORDS[index].word;
  return (
    <span
      className="relative inline-block whitespace-nowrap text-left align-bottom transition-[width] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
      style={widths[index] ? { width: widths[index] } : undefined}
    >
      <span key={word} className="inline-block">
        {word.split("").map((ch, i) => (
          <span key={i} className={`tdsl-char inline-block ${GRAD_TEXT}`} style={{ "--i": i } as AnimationStyle}>
            {ch}
          </span>
        ))}
      </span>
      {sweepKey > 0 && (
        <span key={sweepKey} className="tdsl-sweep pointer-events-none absolute inset-x-[-0.06em] top-[0.12em] bottom-[0.08em] rounded-[0.14em] bg-gradient-to-r from-[#047AF9] to-[#00C3D3]" />
      )}
      {/* hidden copies, only used to measure each word's width */}
      <span ref={measureRef} aria-hidden="true" className="pointer-events-none invisible absolute left-0 top-0 flex">
        {HERO_WORDS.map((w) => (
          <span key={w.word} className="whitespace-nowrap">{w.word}</span>
        ))}
      </span>
    </span>
  );
}

function HeroColumn({ images, side, duration }: { images: string[]; side: "left" | "right"; duration: number }) {
  return (
    <div
      aria-hidden="true"
      className={`tdsl-fade-y absolute top-0 bottom-[150px] z-0 w-[20%] max-w-[360px] max-[1279px]:hidden ${side === "left" ? "left-[2%]" : "right-[2%]"}`}
      style={{ "--dur": `${duration}s` } as AnimationStyle}
    >
      <div className={`flex flex-col gap-5 ${side === "left" ? "tdsl-col-up" : "tdsl-col-down"}`}>
        {[...images, ...images].map((src, i) => (
          <img onError={imageFallback} key={i} src={src} alt="" className="h-auto w-full rounded-2xl bg-[#eef5fa] shadow-[0_20px_40px_-24px_rgba(16,49,89,0.35)]" />
        ))}
      </div>
    </div>
  );
}

const PULSES = [[-5, 3.2, 0], [-2, 2.6, 1.1], [1, 3.6, 0.4], [3, 2.8, 1.9], [-8, 3.4, 2.6], [6, 3, 1.4], [0, 4, 3.2]];

function Hero({ onStart }: StartProps) {
  const [index, setIndex] = useState(0);
  const [sweepKey, setSweepKey] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let swap: ReturnType<typeof setTimeout> | undefined;
    const tick = () => {
      setSweepKey((k) => k + 1);
      swap = setTimeout(() => setIndex((i) => (i + 1) % HERO_WORDS.length), 260);
    };
    let timer = setInterval(tick, HERO_WORD_DELAY);
    const onVisibility = () => {
      clearInterval(timer);
      if (!document.hidden) timer = setInterval(tick, HERO_WORD_DELAY);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section id="top" aria-labelledby="hero-title" className="tdsl-hero relative scroll-mt-[90px] overflow-hidden">
      <HeroColumn images={COLUMN_LEFT} side="left" duration={70} />
      <HeroColumn images={COLUMN_RIGHT} side="right" duration={78} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_36%_60%_at_50%_40%,rgba(245,250,253,0.85)_45%,rgba(245,250,253,0)_100%)]" />

      <div className="relative z-[5] mx-auto flex max-w-[1000px] flex-col items-center px-5 pt-[100px] text-center max-[767px]:pt-14 max-[639px]:px-[15px] max-[992px]:pt-[70px]">
        <div data-reveal className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
          <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sn:leading-[14px]">
            Shopify Development by Techno Deviser
          </span>
        </div>
        <h1
          id="hero-title"
          data-reveal
          style={{ "--delay": ".08s" } as AnimationStyle}
          className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px] mt-[20px] max-sm:mt-[15px]"
        >
          <span className="block">We build</span>
          <span className="block">
            Shopify <span aria-hidden="true"><Rotator index={index} sweepKey={sweepKey} /></span>
            <span className="sr-only">experiences</span>
          </span>
          <span className="block">that sell.</span>
        </h1>
        <p data-reveal style={{ "--delay": ".16s" } as AnimationStyle} className={`${TEXT} mt-[22px] max-sm:mt-[15px] max-w-[640px] text-[#111]`}>
          Custom Shopify and Shopify Plus stores, migrations, integrations and CRO, built by Techno Deviser’s AI-powered development team.
        </p>
        <div data-reveal style={{ "--delay": ".24s" } as AnimationStyle} className="mt-[34px] flex flex-wrap justify-center gap-4 max-[639px]:gap-2.5 max-sm:mt-[15px]">
          <button type="button" onClick={onStart} aria-haspopup="dialog" className={BTN_PRIMARY}>
            Start Your Project 
          </button>
          <a href="#featured" className={BTN_OUTLINE}>View Selected Work</a>
        </div>
      </div>

      {/* Launch floor: perspective grid, light pulses and three icons on a horizon line */}
      <div aria-hidden="true" className="relative z-[2] mt-[76px] h-[280px] max-[1201px]:mt-[60px] max-xl:h-[120px] max-[639px]:mt-16 max-lg:h-[90px]">
        <div className="absolute inset-x-0 top-0 z-[3] flex -translate-y-1/2 justify-center gap-[clamp(28px,7vw,110px)] before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-px before:w-[min(820px,92%)] before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[linear-gradient(90deg,rgba(33,126,185,0),rgba(33,126,185,0.55)_22%,rgba(4,122,249,0.7)_50%,rgba(33,126,185,0.55)_78%,rgba(33,126,185,0))] before:shadow-[0_0_8px_rgba(4,122,249,0.35)] before:content-['']">
          {HERO_WORDS[index].icons.map((name, n) => (
            <span
              key={n}
              style={{ "--i": n } as AnimationStyle}
              className="tdsl-step-glow relative z-[1] grid h-[52px] w-[52px] place-items-center rounded-full border border-[rgba(33,126,185,0.2)] bg-white text-[#217EB9] max-[767px]:h-[46px] max-[767px]:w-[46px] max-[639px]:h-10 max-[639px]:w-10"
            >
              <span key={`${index}-${name}`} className={sweepKey > 0 ? "tdsl-flip" : ""} style={{ "--i": n } as AnimationStyle}>
                <Icon name={name} size={22} className="max-[767px]:h-5 max-[767px]:w-5 max-[639px]:h-[18px] max-[639px]:w-[18px]" />
              </span>
            </span>
          ))}
        </div>
        <div className="tdsl-fade-floor absolute inset-0 overflow-hidden [perspective-origin:50%_0%] [perspective:520px]">
          <div className="tdsl-floor">
            {PULSES.map(([x, t, d], i) => (
              <span key={i} className="tdsl-pulse" style={{ "--x": x, "--t": `${t}s`, "--d": `${d}s` } as AnimationStyle} />
            ))}
          </div>
        </div>
      </div>

      {/* Partner badges */}
      <div aria-label="Platform partners" className="relative z-[3] -mt-10 pb-[50px] max-[767px]:-mt-5 max-sm:pb-[40px]">
        <Marquee duration={30} groupClassName="items-center gap-[70px] pr-[70px] max-[767px]:gap-10 max-[767px]:pr-10">
          {PARTNERS.map(([src, alt]) => (
            <img onError={imageFallback} key={alt} src={src} alt={alt} className="h-[92px] w-auto max-[767px]:h-[70px]" />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ============================================================ Case studies */

function CaseCard({ item, index, variant }: { item: (typeof CASES)[number]; index: number; variant: "lead" | "side" }) {
  const lead = variant === "lead";
  return (
    <article
      data-reveal
      style={{ "--delay": `${index * 0.08}s` } as AnimationStyle}
      className={`group relative flex overflow-hidden rounded-2xl border border-[rgba(33,126,185,0.25)] bg-white/[0.04] backdrop-blur-[16px] max-sm:rounded-[10px] transition-all duration-300 hover:-translate-y-1 hover:border-[#217EB9] hover:shadow-[0_24px_50px_-24px_rgba(4,122,249,0.55)] ${
        lead ? "row-span-2 flex-col max-[1279px]:row-span-1" : "flex-row max-[767px]:flex-col"
      }`}
    >
      <Link
        to={`${CASE_STUDIES_URL}/${item.slug}`}
        aria-label={`View the ${item.title} case study`}
        className="absolute inset-0 z-[4] rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#00C3D3]"
      />
      
      <div
        className={`relative overflow-hidden bg-[#0b1622] ${
          lead ? "min-h-0 flex-1 max-[1279px]:aspect-video max-[1279px]:flex-none" : "w-[42%] shrink-0 max-[767px]:aspect-video max-[767px]:w-full"
        }`}
      >
        <span className="absolute top-3.5 left-3.5 z-[2] rounded-full bg-[#217EB9] px-3 py-[3px] font-instrument text-[13px] font-semibold text-white">
          {String(index + 1).padStart(2, "0")}
        </span>
        <img onError={imageFallback} src={item.img} alt={item.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] group-hover:scale-105" />
        <span className="flex justify-center items-center absolute inset-0 z-[1] bg-[rgba(4,30,56,0.45)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 z-999" >
          <img src={inarrow} alt="Arrow" className="w-[40px] h-auto" /></span>
        
       
      </div>
      <div className={`flex flex-col gap-1.5 px-[22px] pt-[18px] pb-5 max-sm:p-[15px] ${lead ? "" : "justify-center"}`}>
        <span className="font-dm text-[14px] text-[#6cc4ff]">{item.industry}</span>
        <h3 className={`font-instrument font-semibold text-white transition-colors group-hover:text-[#6cc4ff] ${lead ? "text-[22px] leading-[30px]" : "text-[20px] leading-[28px]"}`}>
          {item.title}
        </h3>
        <p className="line-clamp-2 font-dm text-[15px] leading-[23px] text-white/80">{item.desc}</p>
        <ul className="mt-1.5 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <li key={t} className="rounded-full bg-white/10 px-3 py-[3px] font-dm text-[13px] text-white">{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CaseStudies() {
  return (
    <section id="featured" aria-labelledby="featured-title" className="relative scroll-mt-[90px] bg-cover bg-center bg-no-repeat py-[90px] text-white max-[991px]:py-[70px] max-[767px]:py-[50px]" style={{ backgroundImage: `url(${portfolioBg}), linear-gradient(135deg,#071a2b,#16527b)` }}>
      <div className={CONTAINER}>
        <SecHead dark id="featured-title" title="Shopify Stores Built For Growth" intro="Recent e-commerce projects where strategy, design and technology came together to create shopping experiences that perform." />
        <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] grid-rows-[repeat(2,250px)] gap-5 max-[1279px]:grid-cols-1 max-[1279px]:grid-rows-none max-sm:gap-4">
          {CASES.map((item, i) => (
            <CaseCard key={item.slug} item={item} index={i} variant={i === 0 ? "lead" : "side"} />
          ))}
        </div>
        <div data-reveal className="mt-9 text-center flex justify-center max-sm:mt-[20px]">
          <Link to={CASE_STUDIES_URL} className={BTN_PRIMARY}>
            View All Case Studies 
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ CTA band */

function CtaBand({ onStart }: StartProps) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-[radial-gradient(circle_at_85%_0%,rgba(0,195,211,0.35),transparent_45%),linear-gradient(#217EB9,#217EB9)] py-[70px] text-white max-[768px]:py-[50px]">
      <div data-reveal className={`${CONTAINER} flex items-center justify-between gap-10 max-[1279px]:flex-col max-[1279px]:items-start`}>
        <div>
          <h2 id="cta-title" className={`${H2} text-white`}>Have A Shopify Project In Mind?</h2>
          <p className={`${TEXT} mt-3 max-w-[760px] text-white/90`}>
            Tell us where your store is today. We’ll come back with a clear plan, timeline and the numbers we would aim to move.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3.5 max-sm:gap-[15px]">
          <button type="button" onClick={onStart} aria-haspopup="dialog" className={BTN_WHITE}>
            Start Your Project 
          </button>
          <Link to={`mailto:${CONTACT.email}`} className={BTN_GHOST}> {CONTACT.email}  </Link>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ Services */

function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={`${SECTION} bg-white`}>
      <div className={CONTAINER}>
        <SecHead id="services-title" title="We Build Better Shopify Stores" intro="Launching, migrating, redesigning or scaling on Shopify Plus: a full suite of Shopify services built to grow your business, wherever you are in your ecommerce journey." />
        <div className="border-t border-[rgba(17,17,17,0.1)]">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              data-reveal
              className="group relative grid grid-cols-[90px_minmax(0,0.9fr)_minmax(0,1.4fr)_260px] items-center gap-10 border-b border-[rgba(17,17,17,0.1)] px-6 py-8 transition-colors duration-[400ms] before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:origin-top before:scale-y-0 before:bg-gradient-to-b before:from-[#047AF9] before:to-[#00C3D3] before:transition-transform before:duration-[400ms] before:content-[''] hover:bg-[#f3f9fd] hover:before:scale-y-100 max-[1399px]:grid-cols-[70px_minmax(0,0.9fr)_minmax(0,1.4fr)_200px] max-[1399px]:gap-7 max-[1279px]:grid-cols-[60px_minmax(0,1fr)_200px] max-[1279px]:gap-x-7 max-[1279px]:gap-y-5 max-[767px]:grid-cols-1 max-[767px]:gap-4 max-[767px]:px-0 max-[767px]:py-[26px] max-lg:p-[20px] max-lg:gap-[20px] max-sm:gap-[15px]"
            >
              <span aria-hidden="true" className="font-instrument text-[44px] leading-none font-bold text-transparent transition-colors duration-300 [-webkit-text-stroke:1px_rgba(33,126,185,0.55)] group-hover:text-[#217EB9] group-hover:[-webkit-text-stroke-color:#217EB9] max-[1279px]:col-start-1 max-[1279px]:row-span-2 max-[1279px]:row-start-1 max-[1279px]:self-start max-[767px]:col-start-auto max-[767px]:row-span-1 max-[767px]:row-start-auto max-[767px]:text-[32px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-4 max-[1279px]:col-start-2 max-[1279px]:row-start-1 max-[767px]:col-start-auto max-[767px]:row-start-auto">
                <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[#E6F5FF] text-[#217EB9] transition-colors duration-300 group-hover:bg-[#217EB9] group-hover:text-white">
                  <Icon name={s.icon} />
                </span>
                <h3 className="font-instrument text-[28px] leading-9 font-semibold text-[#111] max-[1399px]:text-[24px] max-[1399px]:leading-8 max-[767px]:text-[20px] max-[767px]:leading-[28px]">{s.title}</h3>
              </div>
              <div className="max-[1279px]:col-start-2 max-[1279px]:row-start-2 max-[767px]:col-start-auto max-[767px]:row-start-auto">
                <p className="font-dm text-[17px] leading-[27px] text-[#111]/75">{s.desc}</p>
                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="rounded-full bg-[rgba(33,126,185,0.06)] px-3.5 py-[5px] font-dm text-[14px] text-[#217EB9]">{p}</li>
                  ))}
                </ul>
              </div>
              <div className="aspect-[16/11] overflow-hidden rounded-xl max-[1279px]:col-start-3 max-[1279px]:row-span-2 max-[1279px]:row-start-1 max-[767px]:col-start-auto max-[767px]:row-span-1 max-[767px]:row-start-auto">
                <img onError={imageFallback} src={s.img} alt="" loading="lazy" className="h-full w-full object-cover grayscale-[0.35] transition-all duration-[600ms] group-hover:scale-[1.07] group-hover:grayscale-0" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== Why us */

function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className={`${SECTION} ${DARK_OVERLAY} bg-cover bg-center text-white before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px]`} style={{ backgroundImage: `url(${goalBg}), linear-gradient(135deg,#09273f,#217eb9)` }}>
      <div className={`${CONTAINER} z-[1]`}>
        <SecHead dark id="why-title" title="Why Brands Choose Our Shopify Team" intro="Building a successful Shopify store takes more than development. We combine strategy, creativity and AI-assisted technology to build ecommerce experiences made for growth." />
        <div className="grid grid-cols-4 gap-10 max-[1399px]:gap-[30px] max-[1279px]:grid-cols-2 max-[767px]:gap-4 max-[639px]:grid-cols-1">
          {WHY.map(([icon, title, text], i) => (
            <div key={title} data-reveal style={{ "--delay": `${i * 0.08}s` } as AnimationStyle} className="flex flex-col gap-5 rounded-2xl bg-[rgba(33,126,185,0.5)] p-8 backdrop-blur-[16px] max-[1399px]:p-[22px] max-sm:rounded-[10px] max-sm:p-[15px] max-sm:gap-[15px]">
              <img onError={imageFallback} src={icon} alt="" className="h-[72px] w-[72px] max-[1399px]:h-[60px] max-[1399px]:w-[60px] max-[767px]:h-10 max-[767px]:w-10" />
              <div>
                <h3 className="font-instrument text-[24px] leading-[34px] font-semibold text-white max-[639px]:text-[19px] max-[639px]:leading-[26px]">{title}</h3>
                <p className="mt-2 font-dm text-[18px] leading-[27px] text-white opacity-70 max-[639px]:text-[16px] max-[639px]:leading-6">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================ Industries (expanding panels) */

function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className={`${SECTION} bg-white`}>
      <div className={CONTAINER}>
        <CenterHead id="industries-title" title="Shopify Solutions For Every Industry" text="Our Shopify solutions support brands across industries with unique customer needs." />
        <div data-reveal aria-label="Industries" className="group/row flex gap-1.5 overflow-hidden rounded-2xl bg-[#0b1622] max-[1279px]:flex-wrap max-[1279px]:bg-transparent">
          {INDUSTRIES.map(([img, title, text]) => (
            <div
              key={title}
              tabIndex={0}
              className="cursor-pointer group/p relative h-[clamp(380px,40vw,560px)] min-w-[120px] flex-1 overflow-hidden bg-[#0b1622] text-white outline-none transition-[flex,opacity,filter] duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] after:pointer-events-none after:absolute after:inset-0 after:z-[2] after:opacity-0 after:shadow-[inset_0_0_0_2px_#217EB9] after:transition-opacity after:duration-300 after:content-[''] xl:group-hover/row:flex-[0.95] xl:group-hover/row:opacity-45 xl:group-hover/row:grayscale-[0.8] xl:hover:!flex-[3.2] xl:hover:opacity-100! xl:hover:grayscale-0! xl:hover:after:opacity-100 xl:focus-visible:!flex-[3.2] xl:focus-visible:opacity-100! xl:focus-visible:grayscale-0! xl:focus-visible:after:opacity-100 max-[1279px]:h-[300px] max-[1279px]:basis-[calc(33.33%-6px)] max-[1279px]:rounded-xl max-[767px]:h-[260px] max-[767px]:basis-[calc(50%-6px)] max-[639px]:h-[220px] max-[639px]:basis-full"
            >
              <img onError={imageFallback} src={img} alt="" loading="lazy" className="absolute inset-y-0 left-1/2 h-full w-[760px] max-w-none -translate-x-1/2 object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/p:scale-[1.06] max-[1279px]:w-full" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.1)_0%,rgba(17,17,17,0.35)_52%,rgba(17,17,17,0.92)_100%)]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] px-6 py-[26px] max-[639px]:px-5 max-[639px]:py-5">
                <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-500 xl:group-hover/p:max-h-[220px] xl:group-hover/p:opacity-100 xl:group-focus-visible/p:max-h-[220px] xl:group-focus-visible/p:opacity-100 max-[1279px]:max-h-[220px] max-[1279px]:opacity-100">
                  <p className="max-w-[34ch] pb-3.5 font-dm text-[16px] leading-[25px] text-white/90">{text}</p>
                </div>
                <h3 className="font-instrument text-[clamp(17px,1.4vw,24px)] leading-[1.25] font-semibold max-[1279px]:text-[20px]">{title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======================================================= Process timeline */

/* Rings light up and the connector fills as the visitor scrolls through */
function useProcessProgress(count: number) {
  const listRef = useRef<HTMLOListElement>(null);
  const [state, setState] = useState<{ reached: number; lines: boolean[] }>({ reached: 0, lines: Array(count).fill(true) });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const nodes = Array.from(list.querySelectorAll("[data-node]"));
      if (!nodes.length) return;
      const vh = window.innerHeight;
      const first = nodes[0].getBoundingClientRect().top;
      const last = nodes[nodes.length - 1].getBoundingClientRect().top;
      const startY = vh * 0.88;
      const endY = vh * 0.22;
      const travelled = Math.min(1, Math.max(0, (startY - first) / Math.max(1, startY - endY + (last - first))));
      const reached = travelled * (nodes.length + 0.5);
      // hide the connector after the last step of each row
      const lines = nodes.map((n, i) => {
        const next = nodes[i + 1];
        return !!next && Math.abs(next.getBoundingClientRect().top - n.getBoundingClientRect().top) <= 2;
      });
      setState((prev) =>
        prev.reached === reached && prev.lines.every((v, i) => v === lines[i]) ? prev : { reached, lines }
      );
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  return [listRef, state] as const;
}

function Process() {
  const [listRef, { reached, lines }] = useProcessProgress(PROCESS.length);
  const isActive = (i: number) => reached >= i + 0.5;
  const allDone = isActive(PROCESS.length - 1);

  return (
    <section id="process" aria-labelledby="process-title" className={`${SECTION} overflow-hidden bg-cover bg-center bg-no-repeat`} style={{ backgroundImage: `url(${ellipseBg}), linear-gradient(135deg,#ffffff,#edf7ff)` }}>
      <div className={CONTAINER}>
        <CenterHead id="process-title" title="Our Shopify Development Process" text="A proven process that turns your ecommerce idea into a successful Shopify store." />
        <ol ref={listRef} aria-label="Our process, 6 steps" className="grid grid-cols-6 max-[1279px]:grid-cols-3 max-[1279px]:gap-y-[30px] max-[767px]:grid-cols-2 max-[639px]:grid-cols-2 max-[768px]:gap-y-[20px]">
          {PROCESS.map(([title, desc], i) => {
            const active = isActive(i);
            const newest = active && !isActive(i + 1);
            const fill = Math.min(100, Math.max(0, (reached - i - 0.5) * 100));
            return (
              <li key={title} className="group relative pr-[18px] max-[1279px]:pr-[10px]">
                <div data-node className="flex items-center">
                  <span
                    className={`relative z-[1] grid h-[58px] w-[58px] max-lg:h-[40px] max-lg:w-[40px]  flex-none place-items-center rounded-full border-2 font-instrument text-[18px] font-semibold transition-all duration-[400ms] group-hover:-translate-y-[3px] ${
                      active
                        ? "border-transparent bg-[radial-gradient(circle_at_35%_30%,#3d9bff_0%,#047af9_55%,#0a63c9_100%)] text-white shadow-[0_0_0_6px_rgba(33,126,185,0.14),0_10px_26px_-6px_rgba(4,122,249,0.6)]"
                        : "border-[#cfe1ee] bg-white text-[#111]/45"
                    }`}
                  >
                    {i + 1}
                    {newest && <span aria-hidden="true" className="tdsl-ripple absolute -inset-0.5 rounded-full border-2 border-[#047AF9]" />}
                  </span>
                  <span aria-hidden="true" className="relative -ml-1 h-0.5 flex-1 bg-[#cfe1ee] max-[639px]:hidden max-[1279px]:hidden" style={{ visibility: lines[i] ? "visible" : "hidden" }}>
                    <span className="absolute inset-y-0 left-0 rounded-sm bg-gradient-to-r from-[#047AF9] to-[#00C3D3] shadow-[0_0_10px_rgba(4,122,249,0.5)] transition-[width] duration-500" style={{ width: `${fill}%` }} />
                  </span>
                </div>
                <h3 className={`mt-[22px] font-instrument text-[22px] leading-[30px] font-semibold transition-colors duration-500 max-sm:mt-[15px] group-hover:text-[#217EB9] ${active ? "text-[#111]" : "text-[#111]/55"}`}>{title}</h3>
                <p className={`mt-2 max-w-[24ch] max-[1279px]:max-w-[800px] max-sm:max-w-full pb-[26px] max-lg:pb-[0] font-dm text-[16px] leading-[25px] text-[#111]/75 transition-opacity duration-500  ${active ? "" : "opacity-60"}`}>{desc}</p>
              </li>
            );
          })}
        </ol>
        <div
          data-reveal
          className={`hidden mx-auto mt-4 flex w-fit flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full border bg-white px-6 py-3.5 text-center font-dm text-[16px] text-[#111]/75 transition-all duration-500 max-[639px]:rounded-2xl ${
            allDone ? "border-[#217EB9] shadow-[0_18px_40px_-20px_rgba(33,126,185,0.6)]" : "border-[rgba(33,126,185,0.2)]"
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] shadow-[0_0_0_4px_rgba(33,126,185,0.14)]" />
          Expert Shopify team delivering <strong className="font-semibold text-[#111]">strategy, design and development.</strong>
        </div>
      </div>
    </section>
  );
}

/* ============================================== Growth engine (ticker) */

function GrowthEngine({ onStart }: StartProps) {
  return (
    <section aria-labelledby="growth-title" className={`${SECTION} bg-[radial-gradient(120%_90%_at_50%_100%,#0d3a5c_0%,#071a2b_62%)] text-white`}>
      <div className={`${CONTAINER} grid grid-cols-2 items-center gap-14 max-[767px]:grid-cols-1 max-[767px]:gap-5`}>
        <div data-reveal>
          <h2 id="growth-title" className={`${H2} max-w-[14ch] text-white`}>
            Turn Your Shopify Store Into A <span className={GRAD_TEXT}>Growth Engine</span>
          </h2>
          <p className={`${TEXT} mt-[18px] max-w-[520px] text-white/80`}>
            We find and fix what is holding your store back, then keep improving it against the metrics that matter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5 max-md:mt-[20px] max-sm:mt-[15px]">
            <button type="button" onClick={onStart} aria-haspopup="dialog" className={BTN_PRIMARY}>
              Get Started 
            </button>
            <a href="#services" className={BTN_GHOST}>See What We Fix</a>
          </div>
        </div>
        <div aria-label="Common store problems we solve" className="tdsl-fade-ticker relative h-[clamp(280px,30vw,420px)] overflow-hidden [container-type:inline-size]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-[84px] -translate-y-1/2 bg-[radial-gradient(60%_100%_at_50%_50%,rgba(0,195,211,0.25),rgba(0,195,211,0)_70%)]" />
          <div className="tdsl-col-up flex flex-col gap-[clamp(10px,1.4vw,20px)] " style={{ "--dur": "26s" } as AnimationStyle}>
            {[...PAINS, ...PAINS].map((p, i) => (
              <span key={i} aria-hidden={i >= PAINS.length || undefined} className="block max-sm:text-[24px] max-sm:leading-[32px] whitespace-nowrap font-instrument text-[min(clamp(28px,3.4vw,52px),7.8cqi)] leading-[1.16] font-semibold tracking-[-0.03em] text-white/80">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ Shopify Plus */

function ShopifyPlus({ onStart }: StartProps) {
  return (
    <section id="plus" aria-labelledby="plus-title" className={`${SECTION} bg-[#f6fafd]`}>
      <div className={`${CONTAINER} grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-20 max-[1399px]:gap-[60px] max-[1279px]:grid-cols-1 max-[1279px]:gap-12`}>
        <div data-reveal>
          <h2 id="plus-title" className={`${H2} mb-[22px] text-[#111]`}>High-Growth Brands Trust Us As Their Shopify Plus Partner</h2>
          <p className={`${TEXT} text-[#111]`}>
            We work with enterprise merchants on new builds, cross-platform migrations and ongoing managed support, taking on the technical, operational and experience side of a programme together.
          </p>
          <p className={`${TEXT} mt-4 text-[#111]`}>
            As a Shopify Plus partner we support B2C and B2B brands scaling their storefronts, customizing the platform and building for sustainable growth, with AI-assisted workflows that shorten time to launch.
          </p>
          <div className="mt-[34px] flex flex-wrap gap-3.5 max-md:mt-[20px] max-sm:mt-[15px]">
            <button type="button" onClick={onStart} aria-haspopup="dialog" className={BTN_PRIMARY}>
              Work With Our Shopify Plus Experts 
            </button>
            <a href="#featured" className={BTN_OUTLINE}>Success Stories</a>
          </div>
        </div>
        <div data-reveal className="relative rounded-3xl border border-[rgba(33,126,185,0.15)] bg-[radial-gradient(circle_at_80%_10%,rgba(0,195,211,0.22),transparent_55%),linear-gradient(135deg,#e6f5ff,#f3f9fd)] px-[50px] py-[60px] max-[1201px]:p-[20px] max-[767px]:p-[15px] max-sm:rounded-[10px]">
          <img onError={imageFallback} src={plusPartner} alt="Shopify Plus Partner" width={532} height={366} loading="lazy" className="h-auto w-full drop-shadow-[0_30px_40px_rgba(16,49,89,0.22)]" />
        </div>
      </div>
    </section>
  );
}

/* ================================================================== Ready */

function Ready({ onStart }: StartProps) {
  return (
    <section aria-labelledby="ready-title" className={`${SECTION} ${DARK_OVERLAY} bg-cover bg-center text-white before:bg-[rgba(17,17,17,0.4)] before:backdrop-blur-[12px]`} style={{ backgroundImage: `url(${whyBg}), linear-gradient(135deg,#09273f,#17476d)` }}>
      <div data-reveal className={`${CONTAINER} z-[1] text-center`}>
        <h2 id="ready-title" className={`${H2} mx-auto max-w-[920px] text-white`}>Ready To Turn Your Shopify Store Into A Growth Engine?</h2>
        <p className={`${TEXT} mx-auto mt-4 max-w-[680px] text-white`}>Share your goals and we’ll map out the right Shopify solution, scope and next steps.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3.5 max-md:mt-[20px] max-sm:mt-[15px]">
          <button type="button" onClick={onStart} aria-haspopup="dialog" className={BTN_PRIMARY}>
            Start Your Shopify Project
          </button>
          <Link to={CONTACT.phoneHref} className={BTN_GHOST}>
            Call {CONTACT.phone}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ Migrate */

function Migrate({ onStart }: StartProps) {
  return (
    <section id="migrate" aria-labelledby="migrate-title" className={`${SECTION} bg-[#f9f9f9]`}>
      <div className={`${CONTAINER} grid grid-cols-2 items-center gap-20 max-[1399px]:gap-[60px] max-[1279px]:grid-cols-1 max-[1279px]:gap-12`}>
        <div data-reveal>
          <h2 id="migrate-title" className={`${H2} text-[#111]`}>Migrate To Shopify, Keep Your SEO</h2>
          <p className={`${TEXT} mt-[18px] mb-[30px] max-sm:mt-[15px] max-sm:mb-[20px] text-[#111]`}>
            End-to-end migration from any platform: products, customers, order history and URLs, executed without affecting your search rankings.
          </p>
          <button type="button" onClick={onStart} aria-haspopup="dialog" className={BTN_PRIMARY}>
            Plan Your Migration 
          </button>
        </div>
        <div data-reveal className="rounded-2xl border border-[rgba(33,126,185,0.15)] bg-white p-10 shadow-[0_30px_60px_-40px_rgba(16,49,89,0.45)] max-[767px]:p-[15px] max-sm:rounded-[10px]">
          <ul className="grid grid-cols-3 gap-3 max-[767px]:grid-cols-2">
            {PLATFORMS.map(([mark, name, color]) => (
              <li key={name} className="flex items-center gap-3 rounded-xl bg-[rgba(33,126,185,0.05)] p-3.5 font-instrument font-medium max-[639px]:p-2.5 max-[639px]:text-[14px]">
                <b className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px]" style={{ color, background: `color-mix(in srgb, ${color} 14%, #fff)` }}>{mark}</b>
                {name}
              </li>
            ))}
          </ul>
          <div className="relative my-[26px] text-center before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-dashed before:border-[rgba(33,126,185,0.2)] before:content-['']">
            <span className="relative inline-block rounded-full bg-[#E6F5FF] px-4 py-1.5 font-instrument text-[14px] font-semibold text-[#217EB9]">Migrates to ↓</span>
          </div>
          <div className="flex items-center gap-4 bg-[linear-gradient(135deg,#f4fbe9,#e7f4d4)] p-[15px] rounded-[10px]">
            <ShopifyBag />
            <strong className="font-instrument text-[18px] text-[#111]">Shopify · Shopify Plus</strong>
          </div>
          <p className="mt-[18px] flex items-center gap-2.5 font-dm text-[#111]">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#217EB9] text-[13px] font-bold text-white">✓</span>
            Rankings &amp; URL structure preserved
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ Testimonials */

function QuoteCard({ avatar, name, role, quote }: { avatar: string; name: string; role: string; quote: string }) {
  return (
    <figure className="m-0 flex w-[min(430px,82vw)] flex-col gap-[18px] rounded-2xl border border-[rgba(33,126,185,0.15)] bg-white p-7 shadow-[0_20px_40px_-34px_rgba(16,49,89,0.5)] max-[767px]:p-[15px] max-sm:rounded-[10px] max-sm:gap-[15px]">
      <div className="tracking-[2px] text-[20px] leading-[20px] text-[#f5a623]" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote className="m-0 font-dm text-[17px] leading-[27px] text-[#111]/80 max-[639px]:text-[16px] max-[639px]:leading-[25px]">{quote}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 max-sm:mt-[15px]">
        <span aria-hidden="true" className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[#217EB9] font-instrument font-semibold text-white">{avatar}</span>
        <span>
          <strong className="block font-instrument text-[17px] text-[#111]">{name}</strong>
          <span className="block font-dm text-[14px] text-[#111]/60">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Testimonials() {
  const row1 = [...TESTIMONIALS, ...TESTIMONIALS];
  const row2 = [...TESTIMONIALS].reverse().concat([...TESTIMONIALS].reverse());
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={`${SECTION} bg-white`}>
      <div className={CONTAINER}>
        <CenterHead id="testimonials-title" title={<>What Our <span className={GRAD_TEXT}>Clients Say</span></>} text="Businesses worldwide rely on Techno Deviser to build better digital and ecommerce experiences.">
          <div className="mt-[18px] flex items-center justify-center gap-2.5 font-dm text-[16px] text-[#111]">
            <b aria-hidden="true" className="text-[18px] tracking-[2px] text-[#f5a623]">★★★★★</b> Rated 5 stars by our clients
          </div>
        </CenterHead>
      </div>
      <Marquee duration={52} groupClassName="items-stretch gap-5 pr-5">
        {row1.map(([a, n, r, q], i) => <QuoteCard key={i} avatar={a} name={n} role={r} quote={q} />)}
      </Marquee>
      <Marquee duration={58} reverse className="mt-5" groupClassName="items-stretch gap-5 pr-5">
        {row2.map(([a, n, r, q], i) => <QuoteCard key={i} avatar={a} name={n} role={r} quote={q} />)}
      </Marquee>
    </section>
  );
}

/* ============================================================ Integrations */

function Integrations({ onStart }: StartProps) {
  return (
    <section id="integrations" aria-labelledby="integrations-title" className={`${SECTION} bg-[#f6fafd]`}>
      <div className={CONTAINER}>
        <CenterHead id="integrations-title" title="Connected With Your Ecommerce Ecosystem" text="We integrate Shopify with the tools that improve your marketing, operations and customer experience." />
      </div>
      <Marquee duration={44} groupClassName="items-stretch gap-5 pr-5">
        {INTEGRATIONS.map(([mark, name, kind, color]) => (
          <div key={name} className="flex items-center gap-3.5 whitespace-nowrap rounded-xl border border-[rgba(33,126,185,0.15)] bg-white py-4 pr-[26px] pl-4">
            <b className="grid h-12 w-12 place-items-center rounded-xl font-instrument text-[17px]" style={{ color, background: `color-mix(in srgb, ${color} 12%, #fff)` }}>{mark}</b>
            <span>
              <strong className="block font-instrument text-[18px] text-[#111]">{name}</strong>
              <span className="block font-dm text-[14px] text-[#111]/60">{kind}</span>
            </span>
          </div>
        ))}
      </Marquee>
      <p data-reveal className={`${CONTAINER} mt-10 text-center font-dm text-[18px] text-[#111]`}>
        ERP, OMS, PIM and 100+ more apps connected to your store.{" "}
        <button type="button" onClick={onStart} aria-haspopup="dialog" className="font-semibold text-[#217EB9] cursor-pointer">Discuss an integration →</button>
      </p>
    </section>
  );
}

/* ===================================================================== FAQ */

function Faq() {
  const [cat, setCat] = useState(0);
  const [open, setOpen] = useState<string | null>("0-0");

  return (
    <section id="faq" aria-labelledby="faq-title" className={`${SECTION} bg-cover bg-center bg-no-repeat`} style={{ backgroundImage: `url(${ellipseBg}), linear-gradient(135deg,#ffffff,#edf7ff)` }}>
      <div className={`${CONTAINER} grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-20 max-[1399px]:gap-[60px] max-[1279px]:grid-cols-1 max-[1279px]:gap-12`}>
        <div data-reveal className="sticky top-[110px] max-[1279px]:static">
          <h2 id="faq-title" className={`${H2} text-[#111]`}>Frequently Asked Questions</h2>
          <div role="tablist" aria-label="FAQ categories" className="mt-8 grid gap-2.5 max-[767px]:grid-cols-2 max-sm:mt-[15px]">
            {FAQ.map((group, i) => (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={cat === i}
                onClick={() => {
                  setCat(i);
                  setOpen(`${i}-0`);
                }}
                className={`cursor-pointer w-full rounded border-l-2 px-5 py-2.5 text-left font-dm text-[20px] leading-8 transition-colors duration-300 max-[767px]:px-3 max-[767px]:text-[16px] max-[767px]:leading-6 ${
                  cat === i ? "border-[#217EB9] bg-[rgba(33,126,185,0.12)] text-[#217EB9]" : "border-transparent text-[#111] hover:bg-[rgba(33,126,185,0.08)]"
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4">
          {FAQ.flatMap((group, groupIndex) => group.items.map(([q, a], j) => {
            const key = `${groupIndex}-${j}`;
            const isOpen = open === key;
            return (
              <div key={key} hidden={cat !== groupIndex} className={`rounded-xl transition-colors duration-300 ${isOpen ? "bg-white shadow-[0_0_0_1px_rgba(33,126,185,0.2),0_20px_40px_-30px_rgba(16,49,89,0.45)]" : "bg-[rgba(33,126,185,0.05)]"}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : key)}
                    className="cursor-pointer flex w-full items-center justify-between gap-5 px-[26px] py-[22px] text-left font-instrument text-[20px] leading-7 font-semibold text-[#111] max-[767px]:px-[15px] max-[767px]:py-[15px] max-[767px]:text-[18px] max-sm:rounded-[10px]"
                  >
                    <span>{q}</span>
                    <span aria-hidden="true" className={`relative h-[34px] w-[34px] shrink-0 rounded-full bg-[#217EB9] transition-transform duration-300 max-sm:h-[30px] max-sm:w-[30px] ${isOpen ? "rotate-180" : ""}`}>
                      <span className="absolute top-1/2 left-1/2 h-0.5 w-3 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-white" />
                      <span className={`absolute top-1/2 left-1/2 h-0.5 w-3 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-white transition-transform duration-300 ${isOpen ? "" : "rotate-90"}`} />
                    </span>
                  </button>
                </h3>
                <div className={`grid transition-[grid-template-rows] duration-[450ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-[26px] pb-6 font-dm text-[18px] leading-7 text-[#111]/75 max-[767px]:px-[15px] max-[767px]:pb-[15px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-sm:pt-[0]">{a}</p>
                  </div>
                </div>
              </div>
            );
          }))}
        </div>
      </div>
    </section>
  );
}

/* =============================================================== Lead form */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_MAX = 100;
const normalizeWhitespace = (value: string) => value.replace(/\s+/g, " ").trim();

/**
 * final = false -> typing ke time (min-length ka error nahi dikhayega)
 * final = true  -> blur / submit ke time (full validation)
 */
function validateName(raw: string, final = false): string | undefined {
  const name = raw.trim();

  if (!name) return final ? "Please enter your name." : undefined;

  if (raw !== raw.trimStart()) return "Name cannot start with a space.";

  if (/\d/.test(name)) return "Name cannot contain numbers.";

  if (/[^\p{L}\p{M} '’.-]/u.test(name)) {
    return "Only letters, spaces, hyphen (-), apostrophe (') and dot (.) are allowed.";
  }


  if (/[’.-]{2,}/.test(name)) {
    return "Please don't use consecutive special characters.";
  }

  if (name.length > NAME_MAX) {
    return `Name cannot be longer than ${NAME_MAX} characters.`;
  }

  if (final) {
    if (/^[ '’.-]|[ '’.-]$/.test(name)) {
      return "Name must start and end with a letter.";
    }
    if (name.replace(/[^\p{L}\p{M}]/gu, "").length < 2) {
      return "Name must contain at least 2 letters.";
    }
  }

  return undefined;
}

function LeadForm({ idPrefix, inputRef }: { idPrefix: string; inputRef?: Ref<HTMLInputElement> }) {
  const [values, setValues] = useState<LeadValues>({ name: "", email: "", phone: "", message: "" });
  const [countryCode, setCountryCode] = useState("IN");
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<LeadStatus | null>(null);
  const [sending, setSending] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as keyof LeadValues;
    const raw = e.target.value;
    const hasInvalidPhoneCharacters = name === "phone" && /[^0-9]/.test(raw);

    let value = raw;
    let error = "";

    if (name === "phone") {
      value = raw.replace(/[^0-9]/g, "");
      error = hasInvalidPhoneCharacters ? "Please enter numbers only." : "";
    } else if (name === "name") {
      if (raw !== raw.trimStart()) {
        // Pehla space type nahi hone dena
        value = raw.trimStart();
        error = "Name cannot start with a space.";
      } else {
        error = validateName(raw, false) ?? "";
      }
    } else if (name === "message") {
      const message = normalizeWhitespace(value);
      error = message.length > 0 && message.length < 10
        ? "Message must contain at least 10 characters."
        : "";
    }
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: error }));
  };

  const onNameBlur = () => {
    const cleaned = values.name.trim();
    setValues((v) => ({ ...v, name: cleaned }));
    setErrors((previous) => ({ ...previous, name: validateName(cleaned, true) ?? "" }));
  };
  const toggleInterest = (value: string) =>
    setInterests((list) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]));

  const validate = (d: LeadValues) => {
    const err: LeadErrors = {};
     const nameError = validateName(d.name, true);
    if (nameError) err.name = nameError;
    if (!d.email) err.email = "Email is required.";
    else if (!EMAIL_RE.test(d.email)) err.email = "Please enter a valid email address.";
    if (!d.phone) err.phone = "Phone number is required.";
    if (!d.message) err.message = "Message is required.";
    else if (d.message.length < 10) err.message = "Message must contain at least 10 characters.";
    return err;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d: LeadValues = {
      name: normalizeWhitespace(values.name),
      email: values.email.trim(),
      phone: values.phone.trim(),
      message: normalizeWhitespace(values.message),
    };
    const err = validate(d);
    setErrors(err);
    if (Object.keys(err).length) {
      const field = e.currentTarget.elements.namedItem(Object.keys(err)[0]);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests: interests.length ? interests : ["Shopify Development"],
          ...d,
          phone: internationalPhone(countryCode, d.phone),
        }),
      });
      if (!(res.headers.get("content-type") || "").includes("application/json")) throw new Error("backend");
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(body?.message || "failed");
      setValues({ name: "", email: "", phone: "", message: "" });
      setCountryCode("IN");
      setInterests([]);
      setStatus({ type: "success", msg: "Thank you! Your message has been sent. Our team will get back to you shortly." });
    } catch (error) {
      const generic = ["backend", "failed", "Failed to fetch", "Load failed"];
      const errorMessage = error instanceof Error ? error.message : "";
      setStatus({
        type: "error",
        msg: errorMessage && !generic.includes(errorMessage) ? errorMessage : `We couldn’t send your message right now. Please email ${CONTACT.email} or call ${CONTACT.phone}.`,
      });
    } finally {
      setSending(false);
    }
  };

  const fieldClass = (name: keyof LeadValues) =>
    `w-full rounded-lg border bg-white px-5 py-4 font-dm text-[14px] text-[#111] outline-none transition-colors placeholder:text-[#333] focus:border-[#3578F1] ${
      errors[name] ? "border-[#e11d48]" : "border-[#BFD9EB]"
    }`;
  const fieldError = (name: keyof LeadValues) => errors[name] && <p className="mt-1.5 font-dm text-[13px] text-[#e11d48]">{errors[name]}</p>;

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-[18px]">
      <p className="font-instrument text-[20px] font-semibold text-[#111]">
        What do you need help with? <span className="font-dm text-[14px] font-normal text-[#111]/60">(select all that apply)</span>
      </p>
      <div className="-mt-1.5 flex flex-wrap gap-2.5">
        {INTERESTS.map(([value, label]) => {
          const checked = interests.includes(value);
          return (
            <label
              key={value}
              className={`relative inline-flex cursor-pointer select-none items-center gap-2 rounded-full border px-4 py-[9px] transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#047AF9] max-[767px]:px-3 max-[767px]:py-2 ${
                checked ? "border-[#217EB9] bg-[#217EB9] text-white" : "border-[#BFD9EB] bg-white text-[#111] hover:border-[#217EB9]"
              }`}
            >
              <input type="checkbox" name="interests" value={value} checked={checked} onChange={() => toggleInterest(value)} className="pointer-events-none absolute opacity-0" />
              {/* tick shown only on selected options */}
              {checked && (
                <i aria-hidden="true" className="tdsl-tick relative block h-[18px] w-[18px] flex-none rounded-full bg-white after:absolute after:top-[3px] after:left-[6px] after:h-[9px] after:w-[5px] after:rotate-45 after:border-r-2 after:border-b-2 after:border-solid after:border-[#217EB9] after:content-['']" />
              )}
              <span className="font-dm text-[15px] leading-5">{label}</span>
            </label>
          );
        })}
      </div>
      <div className="grid grid-cols-2 gap-4 max-[767px]:grid-cols-1">
        <div>
          <label htmlFor={`${idPrefix}-name`} className="sr-only">Name</label>
          <input ref={inputRef} id={`${idPrefix}-name`} name="name" type="text" autoComplete="name" placeholder="Name" value={values.name} onChange={onChange} onBlur={onNameBlur} maxLength={NAME_MAX} aria-invalid={!!errors.name} className={fieldClass("name")} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor={`${idPrefix}-email`} className="sr-only">Email</label>
          <input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" placeholder="Email" value={values.email} onChange={onChange} aria-invalid={!!errors.email} className={fieldClass("email")} />
          {fieldError("email")}
        </div>
      </div>
      <div>
        <CountryPhoneInput
          countryCode={countryCode}
          onCountryChange={setCountryCode}
          phoneValue={values.phone}
          onPhoneChange={onChange}
          invalid={!!errors.phone}
          showLabel={false}
        />
        {fieldError("phone")}
      </div>
      <div>
        <label htmlFor={`${idPrefix}-message`} className="sr-only">Message</label>
        <textarea id={`${idPrefix}-message`} name="message" placeholder="Tell us about your store and goals" value={values.message} onChange={onChange} aria-invalid={!!errors.message} className={`${fieldClass("message")} h-[120px] resize-none`} />
        {fieldError("message")}
      </div>
      <button type="submit" disabled={sending} className={`${BTN_PRIMARY} self-start disabled:pointer-events-none disabled:opacity-70`}>
        {sending ? "Sending…" : "Submit"}
      </button>
      {status && (
        <p role="status" className={`rounded-lg px-4 py-3 font-dm text-[15px] ${status.type === "success" ? "bg-[#e7f8ee] text-[#15803d]" : "bg-[#fff1f2] text-[#be123c]"}`}>
          {status.msg}
        </p>
      )}
    </form>
  );
}

/* ================================================================= Contact */

function Contact() {
  const details: [string, string, ReactNode][] = [
    ["mail", "Email", <a key="e" href={`mailto:${CONTACT.email}`} className="hover:underline">{CONTACT.email}</a>],
    ["phone", "Call", <a key="p" href={CONTACT.phoneHref} className="hover:underline">{CONTACT.phone}</a>],
    ["pin", "Address", <address key="a" className="not-italic">{CONTACT.address}</address>],
  ];
  const steps = [
    ["We review your brief", "Our Shopify team looks at your store, goals and requirements."],
    ["Discovery call", "A short call to understand your business and answer questions."],
    ["Clear proposal", "Scope, timeline and cost, agreed before any work starts."],
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className={`${SECTION} ${DARK_OVERLAY} bg-cover bg-center text-white before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[12px]`} style={{ backgroundImage: `url(${formBg}), linear-gradient(135deg,#07233b,#217eb9)` }}>
      <div className={`${CONTAINER} z-[1]`}>
        <CenterHead dark id="contact-title" title="Let’s Talk About Your Shopify Project" text="Share your goals, current store URL and what you want to build or improve. We’ll review the details and plan the next steps with you." />
        <div data-reveal className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] overflow-hidden rounded-2xl bg-white text-[#111] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)] max-[1279px]:grid-cols-1">
          <aside className="bg-[radial-gradient(circle_at_100%_0%,rgba(0,195,211,0.35),transparent_50%),linear-gradient(160deg,#217eb9,#0b4f7c)] p-11 text-white max-[767px]:px-[15px] max-[767px]:py-[15px]">
            <h3 className="font-instrument text-[28px] leading-9 font-semibold">What happens next?</h3>
            <ol className="mt-[26px] grid gap-5 max-sm:mt-[15px] max-sm:gap-[15px]">
              {steps.map(([title, text], i) => (
                <li key={title} className="flex gap-4 max-sm:gap-[10px]">
                  <b className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full border border-white/40 bg-white/[0.18] font-instrument text-[16px] max-sm:w-[40px] max-sm:h-[40px]">{i + 1}</b>
                  <div>
                    <strong className="block font-instrument text-[19px] leading-[26px] font-semibold">{title}</strong>
                    <span className="mt-1 block font-dm text-[16px] leading-6 opacity-80">{text}</span>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-[34px] grid gap-[18px] border-t border-white/25 pt-7 max-sm:mt-[15px]">
              {details.map(([icon, label, value]) => (
                <li key={label} className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#217EB9]"><Icon name={icon} size={18} /></span>
                  <div className="font-dm text-[16px] leading-6">
                    <small className="block font-instrument text-[13px] leading-[1.5] opacity-75">{label}</small>
                    {value}
                  </div>
                </li>
              ))}
            </ul>
          </aside>
          <div className="p-11 max-[767px]:px-[15px] max-[767px]:py-[15px]">
            <LeadForm idPrefix="contact" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== Modal */

function ProjectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 80);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const f = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, textarea")).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      role={open ? "dialog" : undefined}
      aria-modal={open ? "true" : undefined}
      aria-labelledby="pm-title"
      aria-hidden={!open}
      className={`fixed inset-0 z-[99999] grid place-items-center p-5 transition-[opacity,visibility] duration-300 max-[767px]:items-end max-[767px]:p-0 ${open ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      <div onClick={onClose} className="absolute inset-0 bg-[rgba(17,17,17,0.55)] backdrop-blur-[6px]" />
      <div ref={dialogRef} className={`relative max-h-[calc(100vh-40px)] w-full max-w-[760px] overflow-y-auto rounded-2xl bg-white transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] max-[767px]:max-h-[92vh] max-[767px]:rounded-b-none ${open ? "" : "translate-y-6 scale-[0.98]"}`}>
        <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer absolute top-3.5 right-3.5 z-[2] grid h-10 w-10 place-items-center rounded-full bg-[rgba(33,126,185,0.08)] text-[#217EB9] transition-colors hover:bg-[#217EB9] hover:text-white">
          <Icon name="close" size={18} />
        </button>
        <div className="px-10 pt-9 max-[767px]:px-[22px] max-[767px]:pt-7">
          <h2 id="pm-title" className="pr-10 font-instrument text-[52px] leading-[62px] font-bold text-[#111] max-[1279px]:text-[30px] max-[1279px]:leading-[38px]">Start Your Shopify Project</h2>
          <p className="mt-2.5 font-dm text-[17px] leading-[27px] text-[#111]/75">Tell us what you need and our Shopify team will get back to you with a plan.</p>
        </div>
        <div className="px-10 pt-[26px] pb-10 max-[767px]:px-[22px] max-[767px]:pt-5 max-[767px]:pb-[26px]">
          <LeadForm idPrefix="modal" inputRef={firstFieldRef} />
        </div>
      </div>
    </div>
  );
}

const Shopify = () => {
    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    useReveal(rootRef);
  
    const openModal = (e: MouseEvent<HTMLButtonElement>) => {
      triggerRef.current = e?.currentTarget ?? null;
      setModalOpen(true);
    };
    const closeModal = useRef(() => {
      setModalOpen(false);
      triggerRef.current?.focus();
    }).current;
  return (
    <>
      <Header />
      <div ref={rootRef} className="tdsl overflow-x-clip bg-white font-instrument text-[#111] antialiased">
      <style>{STYLES}</style>
      <main>
        <Hero onStart={openModal} />
        <CaseStudies />
        <CtaBand onStart={openModal} />
        <Services />
        <WhyUs />
        <Industries />
        <Process />
        <GrowthEngine onStart={openModal} />
        <ShopifyPlus onStart={openModal} />
        <Ready onStart={openModal} />
        <Migrate onStart={openModal} />
        <Testimonials />
        <Integrations onStart={openModal} />
        <Faq />
        <Contact />
      </main>
      <ProjectModal open={modalOpen} onClose={closeModal} />
    </div>
      
 
      <Footer />
    </>
  );
};

export default Shopify;
