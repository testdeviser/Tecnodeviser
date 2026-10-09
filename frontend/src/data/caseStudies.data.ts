import {
  projectImg1,
  projectImg2,
  projectImg3,
  projectImg4,
  projectImg5,
  projectImg6,
  projectImg7,
  projectImg8,
  projectImg9,
  projectImg10,
  projectImg11,
  figmaIcon,
  wordpressIcon,
  webflowIcon,
  reactIcon,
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
    id: "Car-Cover-World",
    industry: "Automotive E-Commerce",
    title: "Car Cover World",
    subtitle: "Building a Modern Destination Experience for a Denver Landmark",
    description:
      "An automotive retail experience showcasing custom car covers, seat covers, floor mats, sun shades and vehicle protection accessories. Category-led navigation helps shoppers explore products and leading brands across exterior and interior protection.",
    overviewText: [
      "Dairy Block is a micro-district in Denver's Lower Downtown featuring restaurants, a boutique hotel, retail shops, and event spaces. The brand needed a digital hub that captured the energy of the district while making it easy for visitors to discover everything on offer.",
      "Our goal was to create an immersive, destination-focused website that guides users through the Dairy Block experience — from dining and shopping to events and stays — all with a responsive, fast-loading interface.",
    ],
    highlights: [
      "Structured browsing for automotive protection categories",
      "Clear pathways to products and popular brands",
      "Shopping journeys built around product discovery",
    ],
    services: [
      "E-Commerce",
      "Brand Storytelling ",
      "SEO-Friendly Structure",
      "UI/UX Design",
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
    id: "Clarisound",
    industry: "Healthcare & Hearing Care",
    title: "Clarisound",
    subtitle:
      "Crafting a Fresh Digital Experience for a Modern Plant-Based Brand",
    description:
      "A hearing-care website that makes professional services, hearing-aid information, clinic locations and patient guidance easier to explore. Visitors can discover assessments, fittings, aftercare and an online hearing test through clearly organized content.",
    overviewText: [
      "Enjoy! Plant Foods is a Canadian plant-based food brand offering delicious dairy-free alternatives designed for everyday meals. As the brand expanded its product portfolio, recipes, and sustainability initiatives, it needed a modern digital experience that would communicate its values while making product discovery simple and engaging.",
      "Our objective was to create a visually immersive, responsive, and conversion-focused website that reflects the freshness of the brand while delivering a seamless browsing experience across all devices. The result is a platform that strengthens brand identity, improves usability, and encourages visitors to explore products, recipes, and the story behind Enjoy!.",
    ],
    highlights: [
      "Service-led navigation for hearing-care journeys",
      "Accessible paths to clinic locations and hearing tests",
      "Patient-focused educational and support content",
    ],
    services: [
      "UI/UX Design",
      "Responsive",
      "Web Development",
      "SEO-Friendly Architecture",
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
    id: "Verive",
    industry: "Sustainability & B2B Packaging",
    title: "Verive",
    subtitle: "A Premium Digital Experience for a Connected Electric Bike Brand",
    description:
      "A sustainability-led B2B website presenting reusable and disposable food packaging, circular solutions and European distribution information. Its content connects product categories with environmental commitments and practical purchasing pathways.",
    overviewText: [
      "Cowboy is a leading connected e-bike brand known for its sleek, minimalist design and smart technology. The brand needed a digital platform that matched its premium aesthetic while making it effortless for customers to explore models, customise their bike, and complete a purchase.",
      "We built a visually immersive, performance-optimised Shopify storefront with a custom UX that mirrors the brand's bold yet clean identity — driving engagement, reducing drop-off, and increasing conversions.",
    ],
    highlights: [
      "Clear reusable and disposable product categories",
      "Sustainability and circular-packaging storytelling",
      "Distributor discovery and B2B enquiry paths",
    ],
    services: [
      "Product Showcase",
      "Brand",
      "Storytelling",
      "UI/UX Design",
      "SEO-Friendly Structure",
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
    id: "Jupite-Consultants",
    industry: "Education & Study Abroad",
    title: "Jupiter Consultants",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "An overseas education website guiding students through study destinations, counselling, admissions and visa assistance. Country-specific content, testimonials, partner information and enquiry routes help prospective students find relevant guidance.s",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Destination-based study abroad information",
      "Clear counselling and visa-service pathways",
      "Enquiry-focused content with student trust elements",
    ],
    services: [
      "Lead Generation",
      "Brand",
      "Storytelling",
      "SEO Content Structure",
      "Google Adwords",
      "Meta Ads",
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
   {
    id: "AstroManch",
    industry: "Astrology & Digital Consultations",
    title: "AstroManch",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "A digital astrology platform bringing together expert consultations, horoscope content, Kundli services and numerology resources. Visitors can explore astrologer profiles and find different consultation options from a central experience.",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Discoverable astrologer profiles and specializations",
      "Guided access to consultations and astrology tools",
      "Content journeys across horoscope and Kundli services",
    ],
    services: [
      "Brand Storytelling",
      "Google Adwords",
      "Meta Ads",
      "Lead Generation",
      "Email Marketing",
      "App Development",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg5,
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
     {
    id: "Flytpath-Aviation",
    industry: "Aviation Technology",
    title: "Flytpath Aviation",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "A technology-focused website introducing full-motion flight simulation for general aviation and Cirrus aircraft training. Detailed content explains immersive training scenarios, simulator capabilities and the value of realistic pilot instruction.",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Technical storytelling for advanced flight simulators",
      "Clear explanation of training scenarios and capabilities",
      "Focused enquiry path for aviation professionals",
    ],
    services: [
      "UI/UX Design",
      "Responsive Web Development",
      "Animation",
      "3D Design",
      "Product Storytelling",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg6,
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
     {
    id: "Epic-Outdoor-Kitchens",
    industry: "Home & Outdoor Living",
    title: "Epic Outdoor Kitchens",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "A premium product website introducing ready-to-use outdoor kitchen pods through lifestyle imagery, product features, customization information and a gallery. Quote-led calls to action help visitors move from inspiration to enquiry.",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Visual product presentations for outdoor kitchen pods",
      "Customization and gallery-led exploration",
      "Clear quote-request and contact pathways",
    ],
    services: [
      "Product Website",
      "Visual UI/UX",
      "Destination & Experience",
      "Platform SEO-Friendly Architecture",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg7,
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
       {
    id: "Live-Ultimate",
    industry: "Wellness & E-Commerce",
    title: "Live Ultimate",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "A wellness brand website combining product shopping with ingredient information, brand philosophy and lifestyle content. Its structure helps customers learn about the product range and navigate from education to the online store.",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Clear routes between wellness information and shopping",
      "Product and ingredient-focused brand storytelling",
      "Content that explains the brand and its approach"
    ],
    services: [
      "Brand Storytelling",
      "Google Adwords",
      "Meta Ads",
      "Email Marketing",
      "Shopping UX",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg8,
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
  {
    id: "Bladnoch-Distillery",
    industry: "Premium Retail & Hospitality",
    title: "Bladnoch Distillery",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "A premium distillery website combining whisky collections, Scottish heritage, gifting and distillery visits in a single brand experience. The design supports both online product exploration and destination-led storytelling.",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Premium product collections and gifting journeys",
      "Heritage-led visual and editorial storytelling",
      "Distillery visit and brand discovery pathways",
    ],
    services: [
      "Premium E-Commerce",
      "Brand Storytelling",
      "UI/UX Design",
      "Responsive Web Development",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg9,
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
    {
    id: "SPARK",
    industry: "Business Education & Community",
    title: "SPARK",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "A business education and community website supporting women entrepreneurs through coaching, resources, revenue audits, a CEO membership hub and grant information. The content connects learning opportunities with clear paths to participation.",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Distinct pathways for coaching, membership and resources",
      "Founder-led storytelling and community positioning",
      "Clear registration and programme discovery journeys",
    ],
    services: [
      "UI/UX Design",
      "Responsive",
      "Web Development",
      "SEO-Friendly Architecture",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg10,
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
      {
    id: "The-Kids",
    industry: "Creative Casting & Talent",
    title: "The Kids",
    subtitle: "Making Zero-Waste Grocery Shopping Simple and Accessible Online",
    description:
      "A Dutch casting agency website connecting brands and production teams with young talent. Searchable profiles, age and height filters, downloadable talent cards, favourites and a parent registration route support casting discovery.",
    overviewText: [
      "Re_ Grocery is a zero-waste grocery store committed to making sustainable living simple for everyday shoppers. As the brand expanded its product range and introduced online ordering, it needed a digital platform that communicated its values while delivering a friction-free shopping experience.",
      "We designed and built a full eCommerce solution with intuitive category browsing, a streamlined checkout, and clear sustainability messaging — helping Re_ Grocery reach more customers while staying true to its mission.",
    ],
    highlights: [
      "Searchable talent profiles and practical filters",
      "Shortlisting and downloadable portfolio information",
      "Parent-facing registration and enquiry experience",
    ],
    services: [
      "Lead Generation",
      "Brand",
      "Storytelling",
      "SEO Content Structure",
      "Google Adwords",
      "Meta Ads",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: webflowIcon, label: "Webflow" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg11,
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
