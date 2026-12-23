import type { ReactNode } from "react";

// Line icons in the same 24px style as the BuySell page
const ICONS = {
  ad: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m7 15 2.500-6L12 15M7.900 13h3.200M15 9v6h.8a2.200 2.200 0 0 0 2.200-2.200v-1.600A2.200 2.200 0 0 0 15.800 9z" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  atom: <><circle cx="12" cy="12" r="1.500" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" /></>,
  ball: <><circle cx="12" cy="12" r="9" /><path d="m12 8 4 3-1.500 4.500h-5L8 11zM12 3v5M20.500 10.500 16 11M17 19l-2.500-3.500M7 19l2.500-3.500M3.500 10.500 8 11" /></>,
  bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  bookmark: <path d="M6 3.500h12v17l-6-4.500-6 4.500z" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2.500" /><path d="M9 7V4.500h6V7M3 12.500h18" /></>,
  building: <path d="M4 20V6l8-3v17M12 20V9l8 3v8M2.500 20h19M7 9h2M7 13h2M15.500 14.500h1" />,
  calendar: <><rect x="3.500" y="5" width="17" height="15" rx="2.500" /><path d="M3.500 10h17M8 3v4M16 3v4" /></>,
  cart: <><path d="M3 4h2l2.400 11h10.400L20 8H6.200" /><circle cx="9" cy="20" r="1.400" /><circle cx="17" cy="20" r="1.400" /></>,
  chart: <path d="M5 20V11M12 20V4M19 20v-6" />,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>,
  cloud: <path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.500 1.500A3.300 3.300 0 0 1 17.500 18z" />,
  code: <path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16" />,
  doc: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  film: <><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="M8 5v14M16 5v14M3 12h18" /></>,
  gift: <><rect x="3" y="8" width="18" height="5" rx="1" /><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.300 3 14.700 0 18M12 3c-3 3.300-3 14.700 0 18" /></>,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="2" /><rect x="17" y="14" width="4" height="6" rx="2" /></>,
  heart: <path d="M12 20S3.500 14.800 3.500 9A4.500 4.500 0 0 1 12 6.800 4.500 4.500 0 0 1 20.500 9C20.500 14.800 12 20 12 20z" />,
  live: <><circle cx="12" cy="12" r="2.500" /><path d="M7.500 7.500a6.400 6.400 0 0 0 0 9M16.500 7.500a6.400 6.400 0 0 1 0 9M4.500 4.500a10.600 10.600 0 0 0 0 15M19.500 4.500a10.600 10.600 0 0 1 0 15" /></>,
  moon: <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" />,
  news: <><path d="M4 4h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z" /><path d="M17 9h3v9a2 2 0 0 1-2 2M7.500 8h6M7.500 12h6M7.500 16h4" /></>,
  phone: <><rect x="6.500" y="2.500" width="11" height="19" rx="2.500" /><path d="M10.500 18.500h3" /></>,
  play: <><rect x="3" y="5" width="18" height="14" rx="3.500" /><path d="m10 9 5 3-5 3z" /></>,
  rocket: <><path d="M5 15c-1.500 1.500-2 5-2 5s3.500-.5 5-2M9 15l-3-3c2-6 7-9 14-9 0 7-3 12-9 14z" /><circle cx="14.500" cy="9.500" r="1.500" /></>,
  rss: <><path d="M5 11a8 8 0 0 1 8 8M5 5a14 14 0 0 1 14 14" /><circle cx="6" cy="18" r="1.300" /></>,
  share: <><circle cx="6" cy="12" r="2.500" /><circle cx="17.500" cy="6" r="2.500" /><circle cx="17.500" cy="18" r="2.500" /><path d="m8.300 10.900 7-3.700M8.300 13.100l7 3.700" /></>,
  sound: <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />,
  tag: <><path d="M20 12 12 20l-8-8V4h8z" /><circle cx="8.500" cy="8.500" r="1.500" /></>,
  text: <><rect x="3.500" y="3.500" width="17" height="17" rx="4" /><path d="M8.500 9V8h7v1M12 8v8M10.500 16h3" /></>,
  toggle: <><rect x="2.500" y="7" width="19" height="10" rx="5" /><circle cx="16.500" cy="12" r="2.600" /></>,
  wrench: <path d="M14.700 6.300a4 4 0 0 0-5.400 5.400L3 18l3 3 6.300-6.300a4 4 0 0 0 5.400-5.400l-2.600 2.600-2.400-.6-.6-2.400z" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

export const Icon = ({ name }: { name: IconName }) => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    {ICONS[name]}
  </svg>
);

export const WhatsAppDot = () => (
  <span className="wa-dot">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.100l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.700 11.800 11.800 0 0 0 4.500 4c1.700.7 2.300.8 3.200.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  </span>
);
