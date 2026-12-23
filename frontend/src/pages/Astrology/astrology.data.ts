import type { IconName } from "./icons.tsx";

/**
 * The wording of /products/astrology, based on the live product at LIVE_SITE (checked 18 December 2026).
 *
 * Not seen there, so confirm before the page goes live: the mobile apps, the admin panel features and the
 * commission setting. Plans, prices and plan features are not here: they load from the license admin.
 */
export const LIVE_SITE = "https://astrology.tdcatalog.com/";

// The QR codes in public/astrology hold the same addresses as `url`; make new ones if an address changes.
// The mobile app has no store link yet, so its code opens the live website on the phone.
// `login` is shown to every visitor: only ever put a demo account here.
export const parts: Array<{
  who: string; title: string; link: string; linkLabel?: string; live?: boolean;
  scan: { url: string; image: string; title: string; text: string };
  login?: Array<{ label: string; value: string }>; note?: string;
}> = [
  {
    who: "Customers", title: "Mobile app", link: "",
    scan: { url: LIVE_SITE, image: "/astrology/qr-astrology-web.svg", title: "Try it on your phone", text: "Opens the live website" },
    note: "Want to see the app itself? Ask our team for a demo.",
  },
  {
    who: "You, the owner", title: "Admin panel", link: `${LIVE_SITE}admin/login`, linkLabel: "Open Admin Demo",
    scan: { url: `${LIVE_SITE}admin/login`, image: "/astrology/qr-astrology-admin.svg", title: "Admin panel", text: "Scan to open on your phone" },
    login: [{ label: "Email", value: "demoadmin@astrology.com" }, { label: "Password", value: "123456" }],
  },
  {
    who: "Everyone", title: "Customer website", link: LIVE_SITE, linkLabel: "Open Live Website", live: true,
    scan: { url: LIVE_SITE, image: "/astrology/qr-astrology-web.svg", title: "Website", text: "Scan to open on your phone" },
    login: [{ label: "Mobile Number", value: "9494949494" }, { label: "OTP", value: "111111" }],
  },
];

// ring and angle place each chip on the three rings so that no two touch
export const services: Array<{ name: string; text: string; icon: IconName; ring: 1 | 2 | 3; deg: number }> = [
  { name: "Horoscope", text: "All 12 signs", icon: "sun", ring: 2, deg: 288 },
  { name: "Kundli", text: "Free birth chart", icon: "kundli", ring: 2, deg: 234 },
  { name: "Matching", text: "For marriage", icon: "rings", ring: 2, deg: 354 },
  { name: "Puja", text: "Online booking", icon: "puja", ring: 3, deg: 208 },
  { name: "Reports", text: "By astrologers", icon: "doc", ring: 3, deg: 334 },
  { name: "Panchang", text: "Daily timings", icon: "calendar", ring: 3, deg: 312 },
  { name: "Shop", text: "Gemstones & more", icon: "cart", ring: 1, deg: 218 },
  { name: "Blog", text: "Articles & videos", icon: "book", ring: 1, deg: 186 },
];

export const features: Array<{ tone: string; title: string; text: string; items: Array<{ icon: IconName; title: string; text: string }> }> = [
  {
    tone: "use", title: "For customers", text: "What people use on the website and in the app.",
    items: [
      { icon: "video", title: "Chat, audio & video", text: "Three ways to consult, each with its own per-minute price." },
      { icon: "sun", title: "Horoscope", text: "Daily, weekly and yearly readings for all twelve signs." },
      { icon: "kundli", title: "Free Janam Kundli", text: "A birth chart from name, date, time and place of birth." },
      { icon: "rings", title: "Kundli matching", text: "Gun Milan for couples who are planning to marry." },
      { icon: "calendar", title: "Panchang", text: "Sunrise, moonrise, tithi, nakshatra, karan and yog." },
      { icon: "puja", title: "Puja booking", text: "Customers choose a puja category and book online." },
    ],
  },
  {
    tone: "trust", title: "For astrologers", text: "So good astrologers stay and earn with you.",
    items: [
      { icon: "user", title: "Own sign-up & login", text: "Astrologers register online and get their own section." },
      { icon: "toggle", title: "Weekly availability", text: "Customers see when each astrologer is free." },
      { icon: "star", title: "Ratings & reviews", text: "Profiles show reviews, sessions, languages and skills." },
      { icon: "gift", title: "Gifts & followers", text: "Customers can follow an astrologer and send a gift." },
    ],
  },
  {
    tone: "grow", title: "Grow your way", text: "More reasons to visit, and more ways to sell.",
    items: [
      { icon: "cart", title: "Online shop", text: "Sell Rudraksha, gemstones, idols and other products." },
      { icon: "doc", title: "Detailed reports", text: "Customers order a written report from an astrologer." },
      { icon: "book", title: "Blog, news & videos", text: "Publish content that brings in new visitors." },
      { icon: "globe", title: "Five languages", text: "English, Hindi, Gujarati, Marathi and Turkish." },
    ],
  },
  {
    tone: "admin", title: "In your admin panel", text: "Everything you need to run the business.",
    items: [
      { icon: "user", title: "Astrologers", text: "Review, approve or pause each profile." },
      { icon: "percent", title: "Rates & commission", text: "Set what customers pay and the share you keep." },
      { icon: "wallet", title: "Wallet & payouts", text: "Track recharges and pay your astrologers." },
      { icon: "puja", title: "Puja & shop", text: "Add pujas and products, and follow every order." },
      { icon: "sun", title: "Content", text: "Update horoscopes, blog posts, news and banners." },
      { icon: "chart", title: "Reports", text: "See sessions, sales and your busiest hours." },
    ],
  },
];

export const revenue: Array<{ icon: IconName; chip: string; title: string; text: string }> = [
  { icon: "video", chip: "Per minute", title: "Consultations", text: "Keep a share of every paid chat, audio and video call." },
  { icon: "doc", chip: "Per report", title: "Detailed reports", text: "Customers pay an astrologer for a written report." },
  { icon: "puja", chip: "Booking", title: "Puja bookings", text: "Take bookings for Ganesh, Saraswati and other pujas." },
  { icon: "cart", chip: "Shop", title: "Product sales", text: "Sell Rudraksha, gemstones and gifts in your own shop." },
  { icon: "gift", chip: "Gifts", title: "Gifts to astrologers", text: "Customers thank an astrologer with a paid gift." },
  { icon: "wallet", chip: "Wallet", title: "Wallet recharges", text: "Customers add balance first, then spend it on sessions." },
];

export const support: Array<{ icon: IconName; title: string; text: string; link: string; to: string }> = [
  { icon: "headset", title: "Technical support", text: "Help with setup, configuration, troubleshooting and updates.", link: "Contact support", to: "/products/contact" },
  { icon: "doc", title: "Help & answers", text: "Answers to common questions about buying, licences and setup.", link: "Visit support", to: "/products/support" },
  { icon: "wrench", title: "Installation service", text: "Ask our team to install and configure the platform for you.", link: "Request installation", to: "/products/contact" },
  { icon: "code", title: "Custom development", text: "Need something extra? We build features around your business.", link: "Discuss your idea", to: "/products/contact" },
];

export const faqs = [
  { q: "Can I see it working before I buy?", a: "Yes. The customer website is live at astrology.tdcatalog.com. For the astrologer and admin sides, ask our team for a demo." },
  { q: "How do customers talk to astrologers?", a: "By chat, audio call or video call. Each astrologer's profile shows the price per minute for all three." },
  { q: "How do customers pay?", a: "They recharge their wallet and the balance is used for sessions. If the balance is too low, the site asks them to recharge." },
  { q: "Which languages does it support?", a: "The website offers English, Hindi, Gujarati, Marathi and Turkish." },
  { q: "Can I add my own astrologers?", a: "Yes. Astrologers register on your website and have their own login." },
  { q: "Will the platform carry my brand?", a: "Yes. It is set up with your name and logo, so customers see your business." },
  { q: "How long does a plan last?", a: "Each plan's licence is for 365 days. Contact our team if you need a different period." },
];
