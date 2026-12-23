import type { IconName } from "./icons.tsx";

/**
 * The wording of /products/tdnews, based on the live product at LIVE_SITE and its app screens (checked 23 December 2026).
 *
 * Not seen there, so confirm before the page goes live: the admin panel features (written from the options the
 * product has, not from its screens) and the ad types in the app. Plans and prices load from the license admin.
 */
export const LIVE_SITE = "https://news.tdcatalog.com/en";
export const ADMIN_SITE = "https://news-admin.tdcatalog.com/login";

// The QR codes in public/td-news hold the same addresses as `url`; make new ones if an address changes.
// The mobile app has no store link yet, so its code opens the live website on the phone.
export const parts: Array<{
  who: string; title: string; link: string; linkLabel?: string; live?: boolean;
  scan: { url: string; image: string; title: string; text: string }; note: string;
}> = [
  {
    who: "Readers", title: "Mobile app", link: "",
    scan: { url: LIVE_SITE, image: "/td-news/qr-td-news-web.svg", title: "Try it on your phone", text: "Opens the live website" },
    note: "Want to see the app itself? Ask our team for a demo.",
  },
  {
    who: "You, the owner", title: "Admin panel", link: ADMIN_SITE, linkLabel: "Open Admin Panel",
    scan: { url: ADMIN_SITE, image: "/td-news/qr-td-news-admin.svg", title: "Admin panel", text: "Scan to open on your phone" },
    note: "Ask our team for a demo login.",
  },
  {
    who: "Everyone", title: "News website", link: LIVE_SITE, linkLabel: "Open Live Website", live: true,
    scan: { url: LIVE_SITE, image: "/td-news/qr-td-news-web.svg", title: "Website", text: "Scan to open on your phone" },
    note: "No login needed to read.",
  },
];

// The live site's own categories. Ring and angle place each chip on the three rings so that no two touch
export const categories: Array<{ name: string; text: string; icon: IconName; ring: 1 | 2 | 3; deg: number }> = [
  { name: "Technology", text: "AI, 5G & more", icon: "chip", ring: 2, deg: 288 },
  { name: "Business", text: "Markets & money", icon: "briefcase", ring: 2, deg: 234 },
  { name: "Sports", text: "Every game", icon: "ball", ring: 2, deg: 354 },
  { name: "City", text: "Local stories", icon: "building", ring: 3, deg: 208 },
  { name: "Health", text: "Life & wellness", icon: "heart", ring: 3, deg: 334 },
  { name: "Science", text: "New discoveries", icon: "atom", ring: 3, deg: 312 },
  { name: "Politics", text: "What's changing", icon: "globe", ring: 1, deg: 218 },
  { name: "Entertainment", text: "Films & shows", icon: "film", ring: 1, deg: 186 },
];

export const features: Array<{ tone: string; title: string; text: string; items: Array<{ icon: IconName; title: string; text: string }> }> = [
  {
    tone: "use", title: "For readers", text: "What people use on the website and in the app.",
    items: [
      { icon: "news", title: "News by category", text: "Technology, business, sports, health and more, each in its own section." },
      { icon: "live", title: "Breaking news", text: "Urgent stories get their own page, and a moving ticker in the app." },
      { icon: "play", title: "Videos & live news", text: "A video section and a live section, next to the written stories." },
      { icon: "doc", title: "eNews paper", text: "Publish full newspaper editions that readers open online." },
      { icon: "rss", title: "RSS feed", text: "A separate section for stories from RSS feeds." },
      { icon: "bookmark", title: "Save for later", text: "Readers bookmark a story and come back to it." },
    ],
  },
  {
    tone: "trust", title: "Easy to read", text: "So people stay longer on every story.",
    items: [
      { icon: "text", title: "Text size", text: "Readers make the text bigger or smaller." },
      { icon: "sound", title: "Speak Loud", text: "The app reads the story aloud." },
      { icon: "moon", title: "Light & dark mode", text: "One switch at the top of the website." },
      { icon: "globe", title: "More than one language", text: "The live website runs in English and French." },
    ],
  },
  {
    tone: "grow", title: "Bring readers back", text: "More reasons to open your news every day.",
    items: [
      { icon: "bell", title: "Notifications", text: "Readers can turn on alerts for major news." },
      { icon: "chat", title: "Likes & comments", text: "Readers react to a story and join the discussion." },
      { icon: "share", title: "Easy sharing", text: "Every story can be shared from its own page." },
      { icon: "cloud", title: "Local weather", text: "Today's weather on the app's home screen." },
    ],
  },
  {
    tone: "admin", title: "In your admin panel", text: "Everything you need to run your newsroom.",
    items: [
      { icon: "news", title: "News", text: "Write, edit and publish stories with pictures." },
      { icon: "tag", title: "Categories", text: "Create the sections your readers will browse." },
      { icon: "live", title: "Breaking & live", text: "Add breaking stories, videos and live streams." },
      { icon: "ad", title: "Ad spaces", text: "Place sponsored banners on the website." },
      { icon: "calendar", title: "Expiry dates", text: "Old stories can be removed automatically." },
      { icon: "toggle", title: "On & off switches", text: "Choose if comments, weather, RSS and live news are shown." },
    ],
  },
];

export const revenue: Array<{ icon: IconName; chip: string; title: string; text: string }> = [
  { icon: "ad", chip: "Website", title: "Homepage banners", text: "Sell sponsored banner space between your news sections." },
  { icon: "news", chip: "Website", title: "Story page banners", text: "Show a sponsor's banner above the story people came to read." },
  { icon: "phone", chip: "App", title: "In-app banners", text: "Small ads that stay on screen while people read." },
  { icon: "doc", chip: "App", title: "Native ads", text: "Ads that match the look of your news list." },
  { icon: "play", chip: "App", title: "Full-screen ads", text: "Interstitial ads shown between screens." },
  { icon: "gift", chip: "App", title: "Rewarded videos", text: "Short video ads that readers choose to watch." },
];

export const support: Array<{ icon: IconName; title: string; text: string; link: string; to: string }> = [
  { icon: "headset", title: "Technical support", text: "Help with setup, configuration, troubleshooting and updates.", link: "Contact support", to: "/products/contact" },
  { icon: "doc", title: "Help & answers", text: "Answers to common questions about buying, licences and setup.", link: "Visit support", to: "/products/support" },
  { icon: "wrench", title: "Installation service", text: "Ask our team to install and configure the platform for you.", link: "Request installation", to: "/products/contact" },
  { icon: "code", title: "Custom development", text: "Need something extra? We build features around your business.", link: "Discuss your idea", to: "/products/contact" },
];

export const faqs = [
  { q: "Can I see it working before I buy?", a: "Yes. The news website is live at news.tdcatalog.com. For the app and the admin panel, ask our team for a demo." },
  { q: "What kind of news can I publish?", a: "Any kind. The live website has City, Technology, Science, Business, Religion, Health, Entertainment, Sports, Politics and Education sections, plus breaking news, videos, live news and eNews papers." },
  { q: "Do readers need an account?", a: "No. Anyone can open the website and read. There is a login for readers who want an account." },
  { q: "How does a news platform earn money?", a: "Mostly from ads. The website has banner spaces for sponsors, and the app has options for Google and Unity ads." },
  { q: "Which languages does it support?", a: "The live website runs in English and French. Ask our team about the languages you need." },
  { q: "Will the platform carry my brand?", a: "Yes. It is set up with your name and logo, so readers see your news brand." },
];
