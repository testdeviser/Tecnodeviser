import {
  projectImg1,
  projectImg2,
  projectImg3,
  projectImg4,
  figmaIcon,
  wordpressIcon,
  webflowIcon,
  reactIcon,
  photoshopIcon,
  shopifyIcon,
  tickIcon,
} from "../assets/images/caseStudies.images";

// Solution icons — reusing the project screenshots as card icons
import solutionIcon1 from "../assets/images/solution-icon1.svg";
import solutionIcon2 from "../assets/images/solution-icon2.svg";
import solutionIcon3 from "../assets/images/solution-icon3.svg";
import solutionIcon4 from "../assets/images/solution-icon4.svg";

export interface Tool {
  icon: string;
  label: string;
}

export interface Solution {
  icon: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  industry: string;
  title: string;
  description: string;
  highlights: string[];
  services: string[];
  tools: Tool[];
  image: string;
  // Single-page extras
  subtitle: string;
  overviewText: string[];
  challengeSubtitle: string;
  challenges: string[];
  solutionSubtitle: string;
  solutions: Solution[];
  heroImage: string;
  overviewImage: string;
  challengeImage: string;
  liveLink: string;
}

// Silence the unused-import warning for tickIcon — it is exported for
// use in component files that need the tick graphic.
export { tickIcon };

export const caseStudies: CaseStudy[] = [
  {
    id: "dairy-block",
    industry: "Hospitality",
    title: "Dairy Block",
    subtitle: "Building a Modern Destination Experience for a Denver Landmark",
    description:
      "Developed a modern website for Dairy Block, showcasing restaurants, retail, events, and local attractions with a user-friendly interface.",
    overviewText: [
      "Dairy Block is a micro-district in Denver's Lower Downtown featuring restaurants, a boutique hotel, retail shops, and event spaces. The brand needed a digital hub that captured the energy of the district while making it easy for visitors to discover everything on offer.",
      "Our goal was to create an immersive, destination-focused website that guides users through the Dairy Block experience — from dining and shopping to events and stays — all with a responsive, fast-loading interface.",
    ],
    highlights: [
      "Modern destination-focused user experience",
      "Immersive visual storytelling",
      "Responsive design across all devices",
    ],
    services: [
      "UI/UX Design",
      "Responsive Web Development",
      "Destination & Experience Platform",
      "SEO-Friendly Architecture",
    ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: wordpressIcon, label: "Wordpress" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: reactIcon,     label: "React Js" },
    ],
    image: projectImg1,
    heroImage: projectImg1,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
    challengeSubtitle:
      "The district hosts dozens of businesses under one brand, so the digital presence needed to unify many voices without overwhelming visitors.",
    challenges: [
      "Presenting multiple venues and categories without overwhelming users.",
      "Creating a cohesive visual identity for a multi-business destination.",
      "Making events, dining, and retail easy to discover at a glance.",
      "Delivering a seamless experience across desktop, tablet, and mobile.",
      "Maintaining fast loading speeds despite rich imagery.",
      "Building a scalable structure capable of supporting future tenants.",
    ],
    solutionSubtitle:
      "Our tailored solutions are designed to solve complex business challenges through innovative technology, seamless user experiences, and scalable digital strategies that drive measurable growth.",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Brand-Focused UX",
        description:
          "We created a modern interface that showcases the district's identity and guides visitors intuitively.",
      },
      {
        icon: solutionIcon2,
        title: "Easy Venue Discovery",
        description:
          "Venues are organised into clear categories with intuitive navigation so users find what they need fast.",
      },
      {
        icon: solutionIcon3,
        title: "High-Performance",
        description:
          "The site is optimised for all devices, ensuring fast loading and a seamless browsing experience.",
      },
      {
        icon: solutionIcon4,
        title: "Future-Ready Platform",
        description:
          "Built with a scalable architecture that supports new tenants, seasonal campaigns, and future growth.",
      },
    ],
  },
  {
    id: "enjoy-plant-foods",
    industry: "Food & Beverage",
    title: "Enjoy! Plant Foods",
    subtitle:
      "Crafting a Fresh Digital Experience for a Modern Plant-Based Brand",
    description:
      "Designed and developed a modern, responsive website for Enjoy! Plant Foods to showcase its plant-based product range, recipes, sustainability initiatives, and brand story.",
    overviewText: [
      "Enjoy! Plant Foods is a Canadian plant-based food brand offering delicious dairy-free alternatives designed for everyday meals. As the brand expanded its product portfolio, recipes, and sustainability initiatives, it needed a modern digital experience that would communicate its values while making product discovery simple and engaging.",
      "Our objective was to create a visually immersive, responsive, and conversion-focused website that reflects the freshness of the brand while delivering a seamless browsing experience across all devices. The result is a platform that strengthens brand identity, improves usability, and encourages visitors to explore products, recipes, and the story behind Enjoy!.",
    ],
    highlights: [
      "Modern, conversion-focused shopping experience",
      "Mobile-first responsive design across all devices",
      "Improved product discovery with intuitive navigation",
    ],
    services: [
      "Product Showcase",
      "Brand Storytelling",
      "UI/UX Design",
      "SEO-Friendly Structure",
      "Accessibility Best Practices",
    ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: wordpressIcon, label: "Wordpress" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: reactIcon,     label: "React Js" },
    ],
    image: projectImg2,
    heroImage: projectImg2,
    overviewImage: projectImg1,
    challengeImage: projectImg3,
    liveLink: "#",
    challengeSubtitle:
      "Although the brand offered high-quality plant-based products, its digital presence needed to better showcase the product range and communicate the lifestyle behind the brand.",
    challenges: [
      "Presenting multiple product categories without overwhelming users.",
      "Creating a modern visual identity that reflects freshness, quality, and sustainability.",
      "Making recipes, product information, and educational content easy to discover.",
      "Delivering a seamless experience across desktop, tablet, and mobile devices.",
      "Maintaining fast loading speeds despite rich imagery and branded content.",
      "Building a scalable structure capable of supporting future products and campaigns.",
    ],
    solutionSubtitle:
      "Our tailored solutions are designed to solve complex business challenges through innovative technology, seamless user experiences, and scalable digital strategies that drive measurable growth.",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Brand-Focused UX",
        description:
          "We created a modern interface that showcases the brand's plant-based identity and guides visitors.",
      },
      {
        icon: solutionIcon2,
        title: "Easy Product Discovery",
        description:
          "Products are organised into categories with easy navigation, allowing users to browse and find what they need.",
      },
      {
        icon: solutionIcon3,
        title: "High-Performance",
        description:
          "The website is optimised for all devices, ensuring fast loading and a seamless browsing experience.",
      },
      {
        icon: solutionIcon4,
        title: "Future-Ready Platform",
        description:
          "Built with a scalable architecture, the website supports new products, seasonal campaigns, and future growth.",
      },
    ],
  },
  {
    id: "cowboy-ebike",
    industry: "E-Commerce",
    title: "Cowboy E-Bike Platform",
    subtitle: "A Premium Digital Experience for a Connected Electric Bike Brand",
    description:
      "Designed a premium e-commerce experience for Cowboy, showcasing connected electric bikes through a modern, visually immersive digital platform reflecting the brand's minimalist identity.",
    overviewText: [
      "Cowboy is a leading connected e-bike brand known for its sleek, minimalist design and smart technology. The brand needed a digital platform that matched its premium aesthetic while making it effortless for customers to explore models, customise their bike, and complete a purchase.",
      "We built a visually immersive, performance-optimised Shopify storefront with a custom UX that mirrors the brand's bold yet clean identity — driving engagement, reducing drop-off, and increasing conversions.",
    ],
    highlights: [
      "Premium, brand-aligned e-commerce experience",
      "Responsive interface across all devices",
      "Seamless product browsing and category navigation",
    ],
    services: [
      "UX Research",
      "User Journey Mapping",
      "Responsive UI Design",
      "Shopify Development",
      "Product Customization",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg3,
    heroImage: projectImg3,
    overviewImage: projectImg4,
    challengeImage: projectImg1,
    liveLink: "#",
    challengeSubtitle:
      "The brand's premium positioning demanded a digital presence that matched its hardware quality — yet the existing site fell short of the immersive experience customers expected.",
    challenges: [
      "Translating a premium hardware brand into a compelling digital experience.",
      "Building a product configurator that feels intuitive and fast.",
      "Handling rich 3D and video assets without sacrificing performance.",
      "Delivering a seamless checkout flow on both mobile and desktop.",
      "Integrating with existing inventory and order-management systems.",
      "Maintaining brand consistency across all pages and breakpoints.",
    ],
    solutionSubtitle:
      "Our tailored solutions are designed to solve complex business challenges through innovative technology, seamless user experiences, and scalable digital strategies that drive measurable growth.",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Immersive Brand UX",
        description:
          "We designed a bold, minimalist interface that mirrors the Cowboy brand and draws users into the product story.",
      },
      {
        icon: solutionIcon2,
        title: "Smart Product Discovery",
        description:
          "A guided configurator makes it easy for customers to find and customise the perfect bike in seconds.",
      },
      {
        icon: solutionIcon3,
        title: "Optimised Performance",
        description:
          "Heavy visual assets are lazy-loaded and compressed, keeping the experience fast on every device.",
      },
      {
        icon: solutionIcon4,
        title: "Scalable Shopify Stack",
        description:
          "Custom Shopify theme with headless-ready architecture supports new models and campaign pages easily.",
      },
    ],
  },
  {
    id: "re-grocery",
    industry: "Retail & eCommerce",
    title: "Re_ Grocery",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "Designed and developed a modern eCommerce experience for a zero-waste grocery brand, making sustainable shopping simple through an intuitive online ordering, pickup, and delivery platform.",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Sustainable, zero-waste shopping experience",
      "Responsive e-commerce interface",
      "Seamless product browsing and category navigation",
    ],
    services: [
      "UI/UX Design",
      "eCommerce Experience",
      "Quality Assurance",
      "Responsive Web Design",
      "API Integration",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg4,
    heroImage: projectImg4,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
    challengeSubtitle:
      "The brand needed to convey its zero-waste mission online while competing with conventional grocery e-commerce platforms that offered a much more familiar shopping experience.",
    challenges: [
      "Communicating a sustainability-first brand identity without sacrificing usability.",
      "Building a product catalogue that handles bulk, refill, and subscription items.",
      "Creating an intuitive checkout that supports pickup and local delivery options.",
      "Ensuring full accessibility and performance on low-bandwidth connections.",
      "Integrating with third-party inventory and logistics APIs.",
      "Maintaining a scalable architecture as the product range grows.",
    ],
    solutionSubtitle:
      "Our tailored solutions are designed to solve complex business challenges through innovative technology, seamless user experiences, and scalable digital strategies that drive measurable growth.",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Purpose-Driven UX",
        description:
          "A clean, earthy design language reinforces the brand's zero-waste values throughout every page.",
      },
      {
        icon: solutionIcon2,
        title: "Flexible Product Catalogue",
        description:
          "Bulk, refill, and subscription products are clearly organised so customers shop with confidence.",
      },
      {
        icon: solutionIcon3,
        title: "High-Performance Store",
        description:
          "Optimised for speed and accessibility on all devices, including low-bandwidth mobile connections.",
      },
      {
        icon: solutionIcon4,
        title: "Scalable Commerce Stack",
        description:
          "API-first architecture connects inventory, logistics, and future fulfilment partners seamlessly.",
      },
    ],
  },
];
