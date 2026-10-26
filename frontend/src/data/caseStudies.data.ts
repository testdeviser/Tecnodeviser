import {
  caseStudyImages,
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

export interface CaseStudyPoint {
  strong?: string;
  text: string;
}

export interface CaseStudyFaq {
  question: string;
  answer: string;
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
  approachImage: string;
  businessValueImage: string;
  fullImage: string;
  endImages?: readonly string[];
  liveLink: string;

  // 4 New Dynamic Sections
  approachTitle?: string;
  approachDescription?: string;
  approachPoints?: (string | CaseStudyPoint)[];

  businessValueTitle?: string;
  businessValueDescription?: string;
  businessValuePoints?: (string | CaseStudyPoint)[];

  faqs?: CaseStudyFaq[];

  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
  ctaButtonLink?: string;

  // SEO details
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
}

// Silence the unused-import warning for tickIcon — it is exported for
// use in component files that need the tick graphic.
export { tickIcon };

export const caseStudies: CaseStudy[] = [
  {
    id: "Car-Cover-World",
    industry: "Automotive E-Commerce",
    title: "Car Cover World",
    subtitle: "E-Commerce Experience, Brand Storytelling & Vehicle Protection Catalog Navigation",
    description:
      "An automotive retail experience showcasing custom car covers, seat covers, floor mats, sun shades and vehicle protection accessories. Category-led navigation helps shoppers explore products and leading brands across exterior and interior protection.",
    metaTitle: "Car Cover World E-Commerce Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Car Cover World case study covering e-commerce, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "automotive e-commerce website development",
    overviewText: [
      "Car Cover World serves drivers shopping for custom car covers, seat covers, floor mats, sun shades and related accessories. Its catalog brings together major automotive protection brands and products with different fitment and material requirements.",
      "Our work centered on making that variety manageable. Through e-commerce experience planning, UI/UX design, product-led brand content and an SEO-friendly structure, Techno Deviser shaped a buying journey that puts relevant choices within easier reach.",
    ],
    highlights: [
      "Structured browsing for automotive protection categories",
      "Clear pathways to products and popular brands",
      "Shopping journeys built around product discovery",
    ],
    services: [
      "E-Commerce",
      "Brand Storytelling",
      "SEO-Friendly Structure",
      "UI/UX Design",
    ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: wordpressIcon, label: "Wordpress" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: reactIcon,     label: "React Js" },
    ],
    ...caseStudyImages["Car-Cover-World"],
    liveLink: "https://carcoverworld.com/",
    challengeSubtitle:
      "Shoppers need the correct fit, not simply a good-looking product. A broad range of vehicles, brands and protection materials can make selection difficult and create hesitation before checkout.",
    challenges: [
      "Help customers move from broad categories to the right vehicle-specific options.",
      "Present exterior protection and interior accessories without overwhelming shoppers.",
      "Explain fitment, fabric and use-case differences in a readable way.",
      "Maintain a clear brand identity across a large multi-brand catalog.",
      "Make discovery and comparison practical on smaller mobile screens.",
      "Support search-friendly category and product journeys without compromising usability.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We connected the shopping journey to the questions customers ask before buying: What fits my vehicle? What level of protection do I need? Which product should I choose?",
    approachPoints: [
      {
        strong: "Structure.",
        text: "Group products by shopper intent, including exterior protection, interior protection and featured brands.",
      },
      {
        strong: "Explain.",
        text: "Surface useful fitment and product characteristics so visitors can compare relevant options.",
      },
      {
        strong: "Guide.",
        text: "Use concise category pathways and clear product calls to action to reduce unnecessary browsing.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "E-Commerce Journey",
        description:
          "We organized a browsing path from product category to relevant product information and purchase decisions.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "We gave the retailer’s automotive protection focus a consistent voice across high-value shopping pages.",
      },
      {
        icon: solutionIcon3,
        title: "SEO-Friendly Structure",
        description:
          "We aligned category themes and content hierarchy to products shoppers actively look for.",
      },
      {
        icon: solutionIcon4,
        title: "Customer-First UI/UX",
        description:
          "We prioritized scan-friendly menus, comparison context and mobile-friendly shopping paths.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The value of this work is a more purposeful shopping foundation. Customers can navigate automotive protection by need, while the business has clearer category pathways to support future merchandising and organic discovery.",
    businessValuePoints: [
      "Clearer access to exterior and interior protection collections",
      "More helpful product context before a purchasing decision",
      "A flexible shopping structure for a growing product range",
    ],
    faqs: [
      {
        question: "What was Techno Deviser’s role in Car Cover World?",
        answer:
          "Our scope covered e-commerce experience, brand storytelling, SEO-friendly content structure and UI/UX design for the automotive product journey.",
      },
      {
        question: "Why is vehicle-specific shopping important?",
        answer:
          "Vehicle models and sizes affect fitment. Giving shoppers clear categories and compatibility context helps them narrow options with less confusion.",
      },
      {
        question: "How did the project address a large product catalog?",
        answer:
          "We focused on clear product groupings, recognizable brands and paths from broad collections to more relevant products.",
      },
      {
        question: "What does brand storytelling mean in this project?",
        answer:
          "It means presenting vehicle protection needs, product benefits and the retailer’s specialist positioning consistently throughout the shopping experience.",
      },
      {
        question: "How can SEO-friendly structure help this store?",
        answer:
          "Organized categories and descriptive content make product areas easier for visitors and search engines to understand. Results depend on ongoing optimization.",
      },
      {
        question: "Can Techno Deviser support a similar e-commerce project?",
        answer:
          "Yes. We can discuss catalog structure, UX, search readiness and conversion paths for a store with complex product choices.",
      },
    ],
    ctaTitle: "Need an E-Commerce Store That Makes Buying Easier?",
    ctaDescription:
      "Tell Techno Deviser about your product range, customers and selling challenges. We can help you plan a shopping experience that connects product discovery with business goals.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "Clarisound",
    industry: "Healthcare & Hearing Care",
    title: "Clarisound",
    subtitle: "Accessible Hearing-Care Architecture, Patient Pathways & Responsive Presentation",
    description:
    "A hearing-care website that makes professional services, hearing-aid information, clinic locations and patient guidance easier to explore. Visitors can discover assessments, fittings, aftercare and an online hearing test through clearly organized content.",
    metaTitle: "Clarisound Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Clarisound case study covering ui/ux design, responsive and a clearer digital customer journey.",
    focusKeyword: "healthcare website development case study",
    overviewText: [
      "Clarisound is a Malaysian hearing-care provider offering assessments, hearing-aid fitting, aftercare, tinnitus support and access to hearing-care locations. Visitors may arrive with very different levels of knowledge or urgency.",
      "Our contribution focused on turning specialist services into approachable information. We worked across the page hierarchy, responsive presentation and content structure to make it easier to learn about hearing health and identify a next step.",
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
    ...caseStudyImages.Clarisound,
    liveLink: "https://clarisound.com/",
    challengeSubtitle:
      "Hearing-care decisions involve trust, unfamiliar terminology and personal concerns. The website needed to answer common questions while making appointment and location pathways straightforward.",
    challenges: [
      "Make specialist hearing-care services understandable to first-time visitors.",
      "Create useful routes to hearing tests, clinic details and contact information.",
      "Present hearing-aid brands and technology without confusing patients.",
      "Maintain a trustworthy visual tone suitable for a healthcare audience.",
      "Keep reading and navigation comfortable on mobile devices.",
      "Organize service topics for both users and relevant organic search queries.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "Our approach prioritized reassurance, comprehension and action. We used service-led content and familiar navigation patterns rather than expecting patients to understand clinical terminology from the start.",
    approachPoints: [
      {
        strong: "Understand.",
        text: "Map the questions visitors bring to hearing tests, aids, financing and aftercare.",
      },
      {
        strong: "Organize.",
        text: "Connect educational pages with practical service and location routes.",
      },
      {
        strong: "Refine.",
        text: "Apply responsive UI patterns, readable headings and clear contact choices.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Patient-Centered UI/UX",
        description:
          "We made service pathways, hearing-care information and next steps easier to scan and follow.",
      },
      {
        icon: solutionIcon2,
        title: "Responsive Experience",
        description:
          "We emphasized readable sections and practical navigation across desktop, tablet and mobile views.",
      },
      {
        icon: solutionIcon3,
        title: "Web Development",
        description:
          "We organized the content into a coherent website experience for services, brands, tests and locations.",
      },
      {
        icon: solutionIcon4,
        title: "SEO-Friendly Architecture",
        description:
          "We created a clear topic hierarchy around hearing-loss needs and relevant care services.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The resulting experience offers a clearer bridge between education and enquiry. Visitors can understand care options, discover relevant services and reach location or contact information without navigating a confusing medical directory.",
    businessValuePoints: [
      "More understandable patient journeys across core service areas",
      "Clearer routes to assessments, online tests and contact options",
      "An organized information structure to support ongoing healthcare content",
    ],
    faqs: [
      {
        question: "What did Techno Deviser contribute to Clarisound?",
        answer:
          "The project scope includes UI/UX design, responsive design, web development and SEO-friendly website architecture.",
      },
      {
        question: "Who is the website designed for?",
        answer:
          "People exploring hearing loss, hearing-aid choices, professional assessments, fitting support and ongoing hearing care.",
      },
      {
        question: "How does the site make hearing-care services easier to navigate?",
        answer:
          "It groups specialist topics into clear service paths and links them to hearing tests, locations and enquiry options.",
      },
      {
        question: "Why is responsive design important for this audience?",
        answer:
          "Patients and family members may browse from phones or tablets. Responsive layouts help preserve readability and navigation.",
      },
      {
        question: "Can a healthcare site be informative and conversion-focused?",
        answer:
          "Yes. Useful educational content can connect naturally to assessments, location information and contact options without using aggressive sales messaging.",
      },
      {
        question: "Can Techno Deviser build a similar healthcare website?",
        answer:
          "Yes. We can plan accessible service architecture, responsive interfaces and content journeys suited to a healthcare organization.",
      },
    ],
    ctaTitle: "Make Your Healthcare Website Easier to Trust and Use",
    ctaDescription:
      "Share your services and patient journey with Techno Deviser. We can help shape a responsive website that connects education, credibility and enquiries.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "Verive",
    industry: "Sustainability & B2B Packaging",
    title: "Verive",
    subtitle: "Reusable & Disposable Packaging Showcase, Brand Storytelling & Sourcing Pathways",
    description:
      "A sustainability-led B2B website presenting reusable and disposable food packaging, circular solutions and European distribution information. Its content connects product categories with environmental commitments and practical purchasing pathways.",
    metaTitle: "Verive B2B Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Verive case study covering product showcase, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "sustainable packaging website design case study",
    overviewText: [
      "Verive introduces reusable and disposable food packaging for business buyers, along with circular solutions such as Verive 360. The brand connects its offer to renewable or recycled materials and a European distribution network.",
      "Our work aimed to make both sides of the proposition visible: what products buyers can source and why the brand’s sustainability commitments matter. We structured the digital experience around categories, product context and routes to local distributors.",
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
    ...caseStudyImages.Verive,
    liveLink: "https://verive.eu/",
    challengeSubtitle:
      "Business buyers need practical specifications and purchasing paths, while sustainability claims need context. The site had to avoid turning a diverse packaging range into an overly technical catalog.",
    challenges: [
      "Differentiate reusable and disposable packaging clearly.",
      "Explain circular solutions without burying practical product information.",
      "Showcase many packaging formats with consistent navigation.",
      "Communicate brand purpose and sustainability principles credibly.",
      "Help European buyers identify distributor and enquiry pathways.",
      "Create an intuitive search-friendly structure for B2B products.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We treated the website as both a product-discovery tool and a brand education experience. Each section needed to move buyers from an immediate packaging need toward an informed business enquiry.",
    approachPoints: [
      {
        strong: "Frame.",
        text: "Lead with the sustainable-packaging proposition and what it means to business buyers.",
      },
      {
        strong: "Sort.",
        text: "Organize product groups around reusable, disposable and system-based needs.",
      },
      {
        strong: "Connect.",
        text: "Link product discovery with distribution information and clear next steps.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Product Showcase",
        description:
          "We highlighted packaging categories so business buyers can quickly locate relevant formats.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "We connected Verive’s circularity mission with specific product and sourcing information.",
      },
      {
        icon: solutionIcon3,
        title: "UI/UX Design",
        description:
          "We planned clear paths between product discovery, brand commitments and where-to-buy content.",
      },
      {
        icon: solutionIcon4,
        title: "SEO-Friendly Structure",
        description:
          "We used descriptive category organization to support clarity and search relevance.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "This approach gives Verive a platform for explaining a complex B2B proposition with less friction. Buyers can find product families, understand sustainability context and identify how to enquire or source products.",
    businessValuePoints: [
      "Easier discovery across reusable and disposable categories",
      "Clearer connection between product offer and brand commitments",
      "More direct routes toward distributor or supplier enquiries",
    ],
    faqs: [
      {
        question: "What was Techno Deviser’s focus for Verive?",
        answer:
          "Our stated capabilities cover product showcase, brand storytelling, UI/UX design and SEO-friendly website structure.",
      },
      {
        question:
          "What makes a packaging website different from a typical product catalog?",
        answer:
          "B2B buyers often need to understand sustainability claims, sourcing models and product formats alongside core specifications.",
      },
      {
        question: "How were reusable and disposable products presented?",
        answer:
          "The experience separates product families and provides clearer exploration paths for different packaging requirements.",
      },
      {
        question: "Why does brand storytelling matter here?",
        answer:
          "Verive’s sustainability commitments influence buyer consideration. Clear storytelling helps communicate that positioning alongside practical product choices.",
      },
      {
        question: "How does the site support European purchasing enquiries?",
        answer:
          "Distribution information provides a route for buyers to identify where Verive products can be sourced.",
      },
      {
        question: "Can Techno Deviser develop a similar B2B product website?",
        answer:
          "Yes. We can discuss product taxonomy, positioning, UX and enquiry pathways for technical or sustainability-led products.",
      },
    ],
    ctaTitle: "Turn Complex B2B Products Into Clear Digital Journeys",
    ctaDescription:
      "Work with Techno Deviser to organize your product offer, explain your difference and help buyers find the right next step.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "Jupite-Consultants",
    industry: "Education & Study Abroad",
    title: "Jupiter Consultants",
    subtitle: "Study Abroad Lead Generation, Destination Content & Performance Advertising Journeys",
    description:
      "An overseas education website guiding students through study destinations, counselling, admissions and visa assistance. Country-specific content, testimonials, partner information and enquiry routes help prospective students find relevant guidance.",
    metaTitle: "Jupiter Consultants Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Jupiter Consultants case study covering lead generation, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "study abroad lead generation case study",
    overviewText: [
      "Jupiter Consultants supports students exploring overseas education, university applications, destination choices and visa-related guidance. Prospective students often research multiple countries and need reassurance before speaking to an adviser.",
      "Techno Deviser’s role extended beyond presenting the consultancy online. We aligned destination-led content, trust-building messaging and paid-marketing capabilities around clearer enquiry opportunities for students considering the next step.",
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
      { icon: figmaIcon,     label: "Figma" },
      { icon: wordpressIcon, label: "Wordpress" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: reactIcon,     label: "React Js" },
    ],
    ...caseStudyImages["Jupite-Consultants"],
    liveLink: "https://jupiterconsultants.in/",
    challengeSubtitle:
      "The study-abroad journey can involve months of research and high-stakes decisions. The digital challenge was to attract relevant students, answer questions and make it easy to seek counselling.",
    challenges: [
      "Reach students researching different countries, courses and admissions processes.",
      "Explain study-abroad and visa support without overwhelming visitors.",
      "Make counselling enquiries visible throughout destination content.",
      "Build credibility using authentic student journeys and service explanations.",
      "Connect organic content planning with Google Ads and Meta Ads audiences.",
      "Create a more consistent journey from interest to qualified enquiry.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We treated content and advertising as parts of one enquiry journey. A student’s intent should shape the message, the landing-page content and the next step after clicking.",
    approachPoints: [
      {
        strong: "Attract.",
        text: "Plan search-led study-destination content and channel messaging around student questions.",
      },
      {
        strong: "Reassure.",
        text: "Use clear service descriptions, process content and authentic proof points to strengthen confidence.",
      },
      {
        strong: "Convert.",
        text: "Connect interest to counselling calls and enquiry options across relevant service pages.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Lead Generation",
        description:
          "We positioned consultation and enquiry opportunities along high-intent student journeys.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "We emphasized guidance, student support and credibility to differentiate the consultancy.",
      },
      {
        icon: solutionIcon3,
        title: "SEO Content Structure",
        description:
          "We organized destination and service themes around questions prospective students search for.",
      },
      {
        icon: solutionIcon4,
        title: "Google Ads & Meta Ads",
        description:
          "Our paid-media capabilities supported relevant audience targeting and a more connected enquiry journey.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The work supports a more coherent path from search or social discovery to counselling enquiry. Instead of isolating website content from marketing campaigns, the experience gives prospective students useful answers and a clear next action.",
    businessValuePoints: [
      "Clearer student journeys from destination research to enquiry",
      "Aligned search content and campaign messaging",
      "Stronger opportunities to communicate the consultancy’s services and credibility",
    ],
    faqs: [
      {
        question:
          "What services did Techno Deviser provide for Jupiter Consultants?",
        answer:
          "The approved project scope lists lead generation, brand storytelling, SEO content structure, Google Adwords and Meta Ads.",
      },
      {
        question: "Why is destination-specific content important?",
        answer:
          "Students compare countries, institutions and application requirements. Destination-focused pages help answer questions relevant to each search.",
      },
      {
        question: "How do Google Ads and Meta Ads fit this project?",
        answer:
          "They provide paid channels for reaching prospective students and directing interested audiences toward useful information and counselling actions.",
      },
      {
        question: "How does storytelling help an education consultancy?",
        answer:
          "Clear process explanations and genuine student experiences can build confidence during a consequential decision.",
      },
      {
        question: "What counts as a meaningful lead for study abroad services?",
        answer:
          "A useful enquiry includes a genuine request for help with destination, course, admission or visa-related planning rather than an irrelevant contact.",
      },
      {
        question: "Can Techno Deviser support another education business?",
        answer:
          "Yes. We can plan SEO-led content, lead capture, paid-media messaging and a coherent enquiry journey around your services.",
      },
    ],
    ctaTitle: "Want More Relevant Education Enquiries?",
    ctaDescription:
      "Tell Techno Deviser about your study-abroad services, target destinations and audience. We can discuss a joined-up content, advertising and lead-generation strategy.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "AstroManch",
    industry: "Astrology & Digital Consultations",
    title: "AstroManch",
    subtitle: "Astrology App Development, Cross-Channel Marketing & Consultation Pathways",
    description:
      "A digital astrology platform bringing together expert consultations, horoscope content, Kundli services and numerology resources. Visitors can explore astrologer profiles and find different consultation options from a central experience.",
    metaTitle: "AstroManch App & Marketing Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's AstroManch case study covering brand storytelling, google adwords and a clearer digital customer journey.",
    focusKeyword: "astrology app development and digital marketing case study",
    overviewText: [
      "AstroManch offers access to astrologer consultations, horoscope content, Kundli matching, numerology and mobile app pathways. Visitors may arrive looking for a quick daily answer or a longer expert consultation.",
      "Our work connected multiple touchpoints around a consistent brand experience. Rather than treating the app, website and promotion as separate activities, the focus was on helping people find the relevant service and understand how to take the next step.",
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
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Native" },
      { icon: wordpressIcon, label: "Wordpress" },
      { icon: webflowIcon,   label: "Webflow" },
    ],
    ...caseStudyImages.AstroManch,
    liveLink: "https://astromanch.com/",
    challengeSubtitle:
      "A consultation-driven platform must build confidence while making many specialist services easy to navigate. It must also support repeat engagement across channels.",
    challenges: [
      "Present different consultation options and specialist topics clearly.",
      "Support movement between educational content and expert consultations.",
      "Keep brand messaging consistent across website, app and campaigns.",
      "Plan lead-generation touchpoints around relevant customer questions.",
      "Use Google Ads and Meta Ads capabilities without losing message consistency.",
      "Support continued customer engagement through appropriate email communication.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We connected brand positioning with the user journey: discover a topic, understand the service, select a next step and return for relevant guidance.",
    approachPoints: [
      {
        strong: "Position.",
        text: "Use approachable language to explain expertise, services and consultation pathways.",
      },
      {
        strong: "Connect.",
        text: "Align website content with app-oriented access and campaign entry points.",
      },
      {
        strong: "Engage.",
        text: "Build useful follow-up opportunities across lead generation and email marketing.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Brand & Consultation Journey",
        description:
          "We organized storytelling around astrologer expertise, service choices and visitor questions.",
      },
      {
        icon: solutionIcon2,
        title: "App Development",
        description:
          "Our app development capability supported a more connected experience beyond the desktop website.",
      },
      {
        icon: solutionIcon3,
        title: "Google Ads & Meta Ads",
        description:
          "We brought paid-media strategy into the broader path from interest to relevant service discovery.",
      },
      {
        icon: solutionIcon4,
        title: "Lead Generation & Email",
        description:
          "We aligned enquiry opportunities and email engagement with the platform’s consultation-led model.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The project brings brand, product experience and acquisition channels into a more unified story. It supports easier movement between astrology information, platform features and consultation options.",
    businessValuePoints: [
      "Consistent service messaging across digital touchpoints",
      "Clearer paths from astrology content toward consultations",
      "A foundation for coordinated marketing and returning-user engagement",
    ],
    faqs: [
      {
        question: "What was Techno Deviser’s role in AstroManch?",
        answer:
          "The final project brief lists brand storytelling, Google Adwords, Meta Ads, lead generation, email marketing and app development.",
      },
      {
        question:
          "Why does AstroManch need both website and app experiences?",
        answer:
          "People may discover content on the web and prefer continuing on mobile. Connected experiences can reduce friction between discovery and use.",
      },
      {
        question: "What types of services does AstroManch feature?",
        answer:
          "Its public website presents astrologer consultations, horoscope content, Kundli-related tools and numerology.",
      },
      {
        question: "How can digital ads help a consultation platform?",
        answer:
          "Ads can introduce relevant audiences to specific information or consultation offerings, provided the claims and messaging remain accurate.",
      },
      {
        question: "Why include email marketing in the customer journey?",
        answer:
          "Email can help maintain communication and bring interested users back to useful content or services, with appropriate consent.",
      },
      {
        question: "Can Techno Deviser handle multi-channel digital projects?",
        answer:
          "Yes. The scope of this case study shows how app-related work, brand content, acquisition and engagement can be planned as connected capabilities.",
      },
    ],
    ctaTitle: "Planning an App-Driven Service Platform?",
    ctaDescription:
      "Connect with Techno Deviser to discuss how app development, brand communication and digital marketing can support your customer journey.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "Flytpath-Aviation",
    industry: "Aviation Technology",
    title: "Flytpath Aviation",
    subtitle: "Full-Motion Simulation Platform, 3D Product Storytelling & Responsive Technical Presentation",
    description:
      "A technology-focused website introducing full-motion flight simulation for general aviation and Cirrus aircraft training. Detailed content explains immersive training scenarios, simulator capabilities and the value of realistic pilot instruction.",
    metaTitle: "Flytpath Aviation 3D Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Flytpath Aviation case study covering ui/ux design, responsive web development and a clearer digital customer journey.",
    focusKeyword: "aviation simulator website development case study",
    overviewText: [
      "Flytpath Aviation presents full-motion simulator technology for realistic pilot training, including a Cirrus-focused platform. Its audience includes aviation professionals, training organizations and people assessing simulation capabilities.",
      "Our digital work focused on communicating technical depth without losing clarity. Visual explanations, carefully structured information and responsive layouts create a more approachable introduction to a specialist technology offer.",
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
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["Flytpath-Aviation"],
    liveLink: "https://flytpathaviation.com/",
    challengeSubtitle:
      "Advanced aviation simulation is difficult to explain using text alone. The digital experience needed to convey motion, training realism and technical credibility to an expert audience.",
    challenges: [
      "Translate sophisticated flight-simulation features into understandable website content.",
      "Use animation and 3D presentation to support, not distract from, technical explanations.",
      "Differentiate hardware capability, training scenarios and practical value.",
      "Create a credible visual identity for a specialist aviation audience.",
      "Maintain usability and readable content across devices.",
      "Lead interested training partners toward a relevant enquiry.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We used a visual-first yet information-led approach. Technical product storytelling was broken into digestible parts so viewers could understand both what the platform is and why its capabilities matter.",
    approachPoints: [
      {
        strong: "Visualize.",
        text: "Use 3D and animation capabilities to communicate movement, form and training scenarios.",
      },
      {
        strong: "Explain.",
        text: "Build a clear content sequence around simulator capability and learning applications.",
      },
      {
        strong: "Guide.",
        text: "Keep responsive navigation and contact routes straightforward for professional visitors.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Purposeful UI/UX",
        description:
          "We designed a clear information hierarchy for technical features and the aviation training story.",
      },
      {
        icon: solutionIcon2,
        title: "Responsive Web Development",
        description:
          "We brought the experience across device widths without sacrificing access to key technical information.",
      },
      {
        icon: solutionIcon3,
        title: "Animation & 3D Design",
        description:
          "We used visual production capabilities to help express a sophisticated simulation concept.",
      },
      {
        icon: solutionIcon4,
        title: "Product Storytelling",
        description:
          "We framed technical capabilities around the experiences and questions relevant to training customers.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The digital experience provides a stronger presentation framework for a technically demanding offering. It helps visitors move from curiosity to an understanding of the simulator’s purpose and available training applications.",
    businessValuePoints: [
      "A clearer visual explanation of advanced aviation technology",
      "Structured technical content for professional stakeholders",
      "A consistent path from product discovery to business enquiry",
    ],
    faqs: [
      {
        question: "What did Techno Deviser provide for Flytpath Aviation?",
        answer:
          "The project capabilities include UI/UX design, responsive web development, animation, 3D design and product storytelling.",
      },
      {
        question: "Why use 3D design for an aviation website?",
        answer:
          "3D visuals can explain shape, movement and product concepts that are difficult to communicate with text alone.",
      },
      {
        question: "Who is the Flytpath Aviation website intended for?",
        answer:
          "It presents simulator solutions to aviation professionals, training organizations and others evaluating flight-training technology.",
      },
      {
        question: "How does storytelling help a technical product?",
        answer:
          "It connects specifications to practical training scenarios and buyer questions, making the overall value easier to assess.",
      },
      {
        question: "Why does responsive development matter for B2B aviation?",
        answer:
          "Professional audiences may research using different devices. A responsive interface keeps important content accessible.",
      },
      {
        question:
          "Can Techno Deviser develop a similar technical product website?",
        answer:
          "Yes. We can discuss UI/UX, responsive development, animation, 3D presentation and structured product content.",
      },
    ],
    ctaTitle: "Have a Complex Product That Needs a Clearer Story?",
    ctaDescription:
      "Talk to Techno Deviser about combining web development, visual design, animation and 3D storytelling for a technical audience.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "Epic-Outdoor-Kitchens",
    industry: "Home & Outdoor Living",
    title: "Epic Outdoor Kitchens",
    subtitle: "Luxury Kitchen Pod Showcase, Lifestyle Visual UI/UX & Tailored Quote Pathways",
    description:
      "A premium product website introducing ready-to-use outdoor kitchen pods through lifestyle imagery, product features, customization information and a gallery. Quote-led calls to action help visitors move from inspiration to enquiry. ",
    metaTitle: "Epic Outdoor Kitchens Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Epic Outdoor Kitchens case study covering product website, visual ui/ux and a clearer digital customer journey.",
    focusKeyword: "outdoor kitchen website design case study",
    overviewText: [
      "Epic Outdoor Kitchens introduces customers to a range of premium kitchen pods designed for entertaining and outdoor spaces. Visitors can explore models, images, customization options and a quote request process.",
      "Our scope combined a product-focused website with a lifestyle-oriented experience platform and SEO-friendly architecture. The design needed to make an aspirational purchase feel understandable and help visitors move from ideas to practical specifications.",
    ],
    highlights: [
      "Visual product presentations for outdoor kitchen pods ",
      "Customization and gallery-led exploration ",
      "Clear quote-request and contact pathways",
    ],
    services: [
      "Product Website",
      "Visual UI/UX",
      "Destination & Experience",
      " Platform SEO-Friendly Architecture ",
    ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["Epic-Outdoor-Kitchens"],
    liveLink: "https://www.yourepicventures.com/",
    challengeSubtitle:
      "A high-consideration outdoor kitchen purchase begins with inspiration, then moves into product size, configuration, features and pricing conversations. Each stage needs different content.",
    challenges: [
      "Make a premium kitchen-pod concept immediately understandable.",
      "Create inspiring visuals without hiding essential product details.",
      "Help visitors compare model and configuration choices.",
      "Support personalization and quote enquiries without a complex checkout.",
      "Keep the experience effective across desktop and mobile.",
      "Organize key product topics for useful search discovery.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We built the journey around how buyers plan outdoor spaces: explore the idea, compare kitchen pods, understand available choices and request a tailored quote.",
    approachPoints: [
      {
        strong: "Inspire.",
        text: "Use lifestyle presentation and galleries to establish the use case.",
      },
      {
        strong: "Inform.",
        text: "Organize models and customization content so visitors can assess fit.",
      },
      {
        strong: "Invite.",
        text: "Keep quotation and enquiry options connected to the product journey.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Product Website",
        description:
          "We centered the site on the kitchen pod range, product options and relevant buying information.",
      },
      {
        icon: solutionIcon2,
        title: "Visual UI/UX",
        description:
          "We used clean imagery-led sections to make the outdoor-living proposition feel tangible.",
      },
      {
        icon: solutionIcon3,
        title: "Destination & Experience Platform",
        description:
          "We connected product pages with galleries and lifestyle content to support an inspiration-led decision.",
      },
      {
        icon: solutionIcon4,
        title: "SEO-Friendly Architecture",
        description:
          "We organized pages around discoverable product themes and a straightforward navigation hierarchy.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "This approach gives customers a clear journey from visual inspiration to product evaluation and quote request. It also supports the business with a more focused presentation for a high-value, consultative product.",
    businessValuePoints: [
      "A connected path from inspiration to product enquiry",
      "Clearer access to models and customization information",
      "A focused platform for communicating a premium product offer",
    ],
    faqs: [
      {
        question:
          "What was Techno Deviser’s contribution to Epic Outdoor Kitchens?",
        answer:
          "Our scope covered the product website, visual UI/UX, destination and experience platform, and SEO-friendly architecture.",
      },
      {
        question: "Why does this website emphasize lifestyle imagery?",
        answer:
          "Outdoor kitchens are considered purchases. Imagery helps customers visualize how a kitchen pod fits their lifestyle and space.",
      },
      {
        question: "How does the site support customization?",
        answer:
          "It provides product and configuration exploration with access to a personalized quote request.",
      },
      {
        question: "Why is a quote-led journey useful here?",
        answer:
          "Kitchen pod pricing depends on selected features and configuration, so a guided enquiry is more practical than a fixed one-click purchase.",
      },
      {
        question: "How does SEO-friendly architecture help a product website?",
        answer:
          "Descriptive content and clearly organized models make important topics easier to discover and browse.",
      },
      {
        question: "Can Techno Deviser build a similar premium product site?",
        answer:
          "Yes. We can combine product presentation, visual UX, information architecture and enquiry-focused pathways.",
      },
    ],
    ctaTitle: "Showcase Your Product With a Stronger Digital Experience",
    ctaDescription:
      "Bring your product and customer journey to Techno Deviser. We can help turn an inspiring concept into a website that supports real enquiries.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "Live-Ultimate",
    industry: "Wellness & E-Commerce",
    title: "Live Ultimate",
    subtitle: "Wellness Brand Storytelling, Multi-Channel Acquisition & Integrated Shopping UX",
    description:
      "A wellness brand website combining product shopping with ingredient information, brand philosophy and lifestyle content. Its structure helps customers learn about the product range and navigate from education to the online store",
    metaTitle: "Live Ultimate Digital Marketing Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Live Ultimate case study covering brand storytelling, google adwords and a clearer digital customer journey.",
    focusKeyword: "wellness digital marketing and e-commerce case study",
    overviewText: [
      "Live Ultimate offers a wellness product range with ingredient information, education content, customer stories and online shopping. Visitors may need to understand both the brand’s philosophy and its individual products before considering a purchase.",
      "Our work linked brand communication and customer acquisition to the shopping journey. Instead of treating awareness campaigns, email touchpoints and the online store separately, the focus was on maintaining a consistent story from first impression to product consideration.",
    ],
    highlights: [
      "Clear routes between wellness information and shopping",
      "Product and ingredient-focused brand storytelling",
      "Content that explains the brand and its approach",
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
      { icon: reactIcon,   label: "React Js" },
      { icon: webflowIcon, label: "Webflow" },
    ],
    ...caseStudyImages["Live-Ultimate"],
    liveLink: "https://liveultimate.com/",
    challengeSubtitle:
      "Wellness buyers often research ingredients, routines and brand positioning carefully. The digital experience needed to be useful without exaggerating health claims or overwhelming visitors.",
    challenges: [
      "Communicate brand philosophy clearly alongside product information.",
      "Create an understandable path between educational content and the shop.",
      "Maintain consistent messaging across Google Ads, Meta Ads and email marketing.",
      "Support mobile-friendly product consideration and shopping actions.",
      "Balance engaging wellness creative with clear, responsible information.",
      "Encourage continued interest through useful, permission-based follow-up.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We connected three customer moments: discovering the brand, evaluating products and returning for relevant information. Each marketing touchpoint needed to complement the shopping experience.",
    approachPoints: [
      {
        strong: "Tell.",
        text: "Express the wellness proposition consistently through brand and product storytelling.",
      },
      {
        strong: "Reach.",
        text: "Connect Google Ads and Meta Ads messaging to relevant visitor needs.",
      },
      {
        strong: "Nurture.",
        text: "Use email marketing and shopping UX to support informed repeat engagement.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Brand Storytelling",
        description:
          "We brought the product story and brand philosophy into a clear customer-facing narrative.",
      },
      {
        icon: solutionIcon2,
        title: "Google & Meta Advertising",
        description:
          "We aligned paid-channel messaging with product discovery and the broader customer journey.",
      },
      {
        icon: solutionIcon3,
        title: "Email Marketing",
        description:
          "We supported ongoing communication with audiences interested in the brand and its products.",
      },
      {
        icon: solutionIcon4,
        title: "Shopping UX",
        description:
          "We emphasized clear paths from product education toward online shopping actions.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The work supports a cohesive route from wellness discovery to product exploration. It gives the brand a consistent voice across commerce and marketing touchpoints without relying on unsupported health or performance claims.",
    businessValuePoints: [
      "A more connected brand-to-shop customer journey",
      "Better alignment between acquisition messages and product content",
      "Clearer opportunities for informed and repeat engagement",
    ],
    faqs: [
      {
        question:
          "Which Techno Deviser services are included in Live Ultimate?",
        answer:
          "The approved capabilities are brand storytelling, Google Adwords, Meta Ads, email marketing and shopping UX.",
      },
      {
        question: "Why is storytelling important for a wellness store?",
        answer:
          "Customers often want to understand product purpose and brand philosophy before shopping. Clear storytelling makes that context easier to explore.",
      },
      {
        question: "How can paid media support wellness e-commerce?",
        answer:
          "Paid campaigns can introduce interested audiences to relevant product information, while keeping promotional claims accurate.",
      },
      {
        question: "What is the role of email marketing?",
        answer:
          "With appropriate consent, email provides a channel to share product education, updates and useful brand content.",
      },
      {
        question: "How does shopping UX connect to marketing?",
        answer:
          "Visitors arriving from ads or email need a consistent experience that explains relevant products and offers clear next steps.",
      },
      {
        question: "Can Techno Deviser support a similar wellness brand?",
        answer:
          "Yes. We can discuss brand communication, acquisition channels, email engagement and shopping journeys.",
      },
    ],
    ctaTitle: "Build a More Connected E-Commerce Growth Experience",
    ctaDescription:
      "Talk with Techno Deviser about bringing paid campaigns, email communication and better shopping UX together around your brand.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "Bladnoch-Distillery",
    industry: "Premium Retail & Hospitality",
    title: "Bladnoch Distillery",
    subtitle: "Scottish Heritage Storytelling, Premium Whisky E-Commerce & Visitor Experiences",
    description:
      "A premium distillery website combining whisky collections, Scottish heritage, gifting and distillery visits in a single brand experience. The design supports both online product exploration and destination-led storytelling.",
    metaTitle: "Bladnoch Distillery Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Bladnoch Distillery case study covering premium e-commerce, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "luxury distillery ecommerce website development",
    overviewText: [
      "Bladnoch is a Scottish distillery with a heritage dating to 1817. Its website presents whisky expressions, gifting and information for visitors exploring the distillery and its experiences.",
      "Our contribution focused on helping the digital experience carry both the prestige of the brand and the practical needs of an online customer. Product discovery, editorial brand content and visitor information needed to feel like parts of one journey.",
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
      { icon: figmaIcon,     label: "Figma" },
      { icon: shopifyIcon,   label: "Shopify" },
      { icon: reactIcon,     label: "React Js" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["Bladnoch-Distillery"],
    liveLink: "https://www.bladnoch.com/",
    challengeSubtitle:
      "Premium brands need more than an efficient catalog. The site also has to express a distinctive history, guide buyers through collections and make destination information easy to find.",
    challenges: [
      "Communicate the distillery’s heritage without distracting from current products.",
      "Present premium whisky collections with clear shopping paths.",
      "Connect gifting, brand stories and visit information naturally.",
      "Maintain visual consistency across editorial and e-commerce sections.",
      "Provide responsive browsing for customers and potential visitors.",
      "Balance premium presentation with usability and clear calls to action.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We treated the website as an extension of the brand experience, joining editorial narrative with practical journeys for shoppers and visitors.",
    approachPoints: [
      {
        strong: "Express.",
        text: "Use a heritage-led narrative and considered visual hierarchy.",
      },
      {
        strong: "Organize.",
        text: "Bring product collections, gifting and distillery experiences into discoverable pathways.",
      },
      {
        strong: "Adapt.",
        text: "Keep the premium presentation accessible across mobile and desktop screen sizes.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Premium E-Commerce",
        description:
          "We centered clear browsing and product presentation within a refined shopping journey.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "We used heritage and distillery identity to add meaning to the product experience.",
      },
      {
        icon: solutionIcon3,
        title: "UI/UX Design",
        description:
          "We connected product selection, gifting and visitor information through intentional navigation.",
      },
      {
        icon: solutionIcon4,
        title: "Responsive Web Development",
        description:
          "We maintained a consistent brand experience across varying screen sizes and devices.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The resulting digital presentation brings the product range and the distillery story into a more connected experience. It supports both online product exploration and discovery of the physical brand destination.",
    businessValuePoints: [
      "A coherent relationship between heritage content and product collections",
      "Clearer pathways for gifting and distillery information",
      "A responsive premium presentation for browsing and enquiry",
    ],
    faqs: [
      {
        question: "What services did Techno Deviser deliver for Bladnoch?",
        answer:
          "The final brief lists premium e-commerce, brand storytelling, UI/UX design and responsive web development.",
      },
      {
        question: "Why is heritage storytelling important in premium retail?",
        answer:
          "The story behind a brand can influence customer interest and perception, especially when products are closely associated with provenance.",
      },
      {
        question:
          "How does the site connect products with the distillery experience?",
        answer:
          "It presents product collections alongside brand and visit information within the same digital presence.",
      },
      {
        question: "What makes premium e-commerce UX different?",
        answer:
          "It needs a careful balance of refined presentation, useful product detail, accessibility and straightforward shopping actions.",
      },
      {
        question: "Why is mobile responsiveness important?",
        answer:
          "Customers may browse collections or explore visitor information on mobile devices before making a decision.",
      },
      {
        question: "Can Techno Deviser design other premium brand websites?",
        answer:
          "Yes. We can help combine brand storytelling, commerce design and responsive interfaces for considered purchases.",
      },
    ],
    ctaTitle: "Make Your Premium Brand Experience Work Harder Online",
    ctaDescription:
      "Explore how Techno Deviser can join e-commerce, storytelling and refined UX into a digital experience that fits your brand.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "SPARK",
    industry: "Business Education & Community",
    title: "SPARK",
    subtitle: "CEO Community Frameworks, Endgame Planning & Membership Pathway Architecture",
    description:
      "A business education and community website supporting women entrepreneurs through coaching, resources, revenue audits, a CEO membership hub and grant information. The content connects learning opportunities with clear paths to participation.",
    metaTitle: "SPARK Community Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's SPARK case study covering ui/ux design, responsive and a clearer digital customer journey.",
    focusKeyword: "community platform and coaching website development",
    overviewText: [
      "SPARK supports women entrepreneurs with frameworks for business growth, access to the CEO Hub, endgame planning and information about grants. Visitors may be discovering the brand for the first time or already comparing membership and learning opportunities.",
      "Our digital scope concentrated on clarity: explain the mission, separate the key offers and make next steps visible. We used responsive presentation, content hierarchy and practical page journeys to help visitors find the right programme or resource.",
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
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages.SPARK,
    liveLink: "https://sparkbusiness.global/",
    challengeSubtitle:
      "A mission-led education brand may offer several programs and community pathways. Without clear structure, visitors can struggle to understand the differences or know where to begin.",
    challenges: [
      "Present the brand’s mission with confidence and clarity.",
      "Separate endgame planning, CEO Hub, resources and grants into understandable journeys.",
      "Keep participation and registration opportunities easy to locate.",
      "Provide a welcoming, accessible experience across devices.",
      "Organize educational topics for useful organic discovery.",
      "Support expansion as programmes and resources evolve.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We organized the website around the visitor’s question: “Where should I begin?” The experience needs to introduce the mission, explain each pathway and make involvement feel accessible.",
    approachPoints: [
      {
        strong: "Clarify.",
        text: "Present the brand mission and main participation paths early.",
      },
      {
        strong: "Navigate.",
        text: "Group programme information, resources and grants into meaningful sections.",
      },
      {
        strong: "Connect.",
        text: "Bring relevant calls to action closer to the content that helps visitors decide.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "UI/UX Design",
        description:
          "We structured the journey around clarity, welcoming visual language and intuitive programme discovery.",
      },
      {
        icon: solutionIcon2,
        title: "Responsive Design",
        description:
          "We kept educational content and calls to action practical for mobile and desktop visitors.",
      },
      {
        icon: solutionIcon3,
        title: "Web Development",
        description:
          "We brought the brand mission, CEO Hub, resources and grants into a coherent digital platform.",
      },
      {
        icon: solutionIcon4,
        title: "SEO-Friendly Architecture",
        description:
          "We organized the content hierarchy to make programme topics understandable and discoverable",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The work supports a more confident first impression and clearer paths toward participation. Visitors can understand the brand’s purpose, compare available routes and identify the next step that suits their needs.",
    businessValuePoints: [
      "A clearer introduction to the brand mission and programmes",
      "More accessible routes to membership, resources and grants",
      "An organized website foundation for future content and programmes",
    ],
    faqs: [
      {
        question: "What did Techno Deviser deliver for SPARK?",
        answer:
          "The approved scope includes UI/UX design, responsive design, web development and SEO-friendly architecture.",
      },
      {
        question: "Who is the SPARK website designed for?",
        answer:
          "The public website addresses women in business exploring coaching frameworks, CEO community resources and grant information.",
      },
      {
        question: "Why was programme navigation important?",
        answer:
          "Visitors need to distinguish different offers and identify which programme or resource aligns with their goals.",
      },
      {
        question: "How does responsive design help an education community?",
        answer:
          "It supports reading, navigation and participation journeys on the devices community members already use.",
      },
      {
        question: "What role does SEO-friendly architecture play?",
        answer:
          "A clear topic structure helps visitors and search engines distinguish programmes, resources and educational content.",
      },
      {
        question: "Can Techno Deviser help similar community platforms?",
        answer:
          "Yes. We can discuss membership-oriented navigation, programme information, responsive design and content architecture.",
      },
    ],
    ctaTitle: "Build a Clearer Website for Your Community or Programme",
    ctaDescription:
      "Speak with Techno Deviser about a digital platform that explains your mission and guides people toward meaningful participation.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "The-Kids",
    industry: "Creative Casting & Talent",
    title: "The Kids",
    subtitle: "Talent Discovery Platform, Dual-Audience Navigation & Family Registration Journeys",
    description:
      "A Dutch casting agency website connecting brands and production teams with young talent. Searchable profiles, age and height filters, downloadable talent cards, favourites and a parent registration route support casting discovery.",
    metaTitle: "The Kids Casting Agency Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's The Kids case study covering lead generation, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "talent agency website development and casting portal",
    overviewText: [
      "The Kids helps production and brand teams discover young talent through searchable profiles, filters, favourites and downloadable casting cards. Parents can also explore talent registration routes.",
      "Our focus was making the agency’s offer easier to understand and supporting qualified enquiries from distinct audiences. Casting teams need efficient talent discovery, while parents need clear guidance about the process, safety and participation.",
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
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["The-Kids"],
    liveLink: "https://www.thekids.nl/",
    challengeSubtitle:
      "A talent agency serves both people who book talent and families who may register children. Those journeys require different information, language and calls to action.",
    challenges: [
      "Explain the casting agency’s role clearly to brands and production teams.",
      "Guide professionals toward filtered talent discovery and shortlisting.",
      "Offer parents a clear registration and enquiry route.",
      "Build credible storytelling around the agency and its process.",
      "Organize searchable content and audience-specific landing themes.",
      "Align Google Ads and Meta Ads messaging with appropriate adult audiences and privacy considerations.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We developed the experience around two needs: efficient talent discovery for professional buyers and understandable participation guidance for parents or guardians.",
    approachPoints: [
      {
        strong: "Differentiate.",
        text: "Separate casting-buyer journeys from family-facing registration information.",
      },
      {
        strong: "Explain.",
        text: "Communicate the agency proposition and process with a consistent brand voice.",
      },
      {
        strong: "Connect.",
        text: "Link relevant content and paid-channel interest to purposeful enquiries.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Lead Generation",
        description:
          "We emphasized routes for casting enquiries and parent or guardian registration.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "We explained the agency’s specialist role and the process behind its talent offering.",
      },
      {
        icon: solutionIcon3,
        title: "SEO Content Structure",
        description:
          "We supported a clear division between talent discovery, casting information and registration topics.",
      },
      {
        icon: solutionIcon4,
        title: "Google Ads & Meta Ads",
        description:
          "Our paid-media capabilities connected audience intent with relevant pages, with adult-directed and privacy-conscious messaging.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The work supports a more structured route for two distinct audiences. Casting teams can understand the available discovery tools, while parents can identify how to learn about registration and contact the agency.",
    businessValuePoints: [
      "More distinct paths for professional enquiries and family information",
      "Clearer presentation of the agency’s specialist offering",
      "A framework for consistent discovery and lead-generation messaging",
    ],
    faqs: [
      {
        question: "What did Techno Deviser work on for The Kids?",
        answer:
          "The finalized project scope lists lead generation, brand storytelling, SEO content structure, Google Adwords and Meta Ads.",
      },
      {
        question: "Who uses The Kids website?",
        answer:
          "It serves brands and production teams looking for child talent, alongside parents or guardians exploring registration.",
      },
      {
        question: "What talent discovery tools does the website offer?",
        answer:
          "Its public site describes searchable profiles, filters, favourites, PDF shortlists and downloadable casting cards.",
      },
      {
        question: "Why separate casting and family journeys?",
        answer:
          "Professional buyers and parents have different questions and consent considerations. Clear pathways help each audience find relevant information.",
      },
      {
        question:
          "How should advertising be approached for a child talent agency?",
        answer:
          "Campaign messaging should target appropriate adult audiences and respect applicable privacy, consent and advertising requirements.",
      },
      {
        question:
          "Can Techno Deviser help another specialist directory or agency?",
        answer:
          "Yes. We can discuss audience-specific content, lead generation, search structure and relevant paid-marketing strategies.",
      },
    ],
    ctaTitle: "Need a Website That Serves More Than One Audience?",
    ctaDescription:
      "Ask Techno Deviser how clear brand messaging, audience-specific journeys and lead-generation planning can support your service business.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact-us",
  },
  {
    id: "Wrapmeister",
    industry: "Home Improvement & Kitchen Wrapping",
    title: "Wrapmeister",
    subtitle: "Kitchen Wrapping Website Design, Development & Digital Marketing",
    description:
      "Techno Deviser designed and developed Wrapmeister’s website and supported its digital marketing. The experience brings kitchen inspiration, decorative finishes and service information together, guiding homeowners from exploring a new look to requesting samples or a personalised quote.",
    metaTitle: "Wrapmeister Website & Marketing Case Study | Techno Deviser",
    metaDescription: "Explore how Techno Deviser combined website design, development and digital marketing for Wrapmeister’s kitchen-wrapping business.",
    focusKeyword: "kitchen wrapping website design and digital marketing",
  overviewText: [
    "Wrapmeister is a Dutch kitchen-wrapping business helping homeowners refresh their existing kitchens. Its website presents decorative films, completed projects, installation information and routes to sample and quotation requests.",

    "Techno Deviser’s role covered website design, development and digital marketing. We brought the visual presentation and service information into a connected experience, giving visitors space to explore their options while keeping the next step within reach."
  ],
  highlights: [

  ],
  services: [
    "UI/UX Design",
    "Website Development",
    "Digital Marketing",
    "Brand Storytelling",
    "Lead Generation"
  ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["The-Kids"],
    liveLink: "https://www.wrapmeister.nl/",
    challengeSubtitle:
      "Kitchen wrapping is a visual purchase that also requires practical reassurance. Homeowners need to picture the finished result, understand the process and explore suitable materials before discussing their own kitchen.",
    challenges: [
      "Explain kitchen wrapping clearly to first-time visitors.",
      "Organise different finishes into manageable browsing categories.",
      "Balance inspirational photography with practical service information.",
      "Connect material exploration with sample and quote requests.",
      "Present the installation process and common questions clearly.",
      "Bring website presentation and marketing messaging together."
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We shaped the experience around three homeowner decisions: understanding the service, choosing a look and starting a conversation about their kitchen.",
    approachPoints: [
      {
        strong: "Inspire.",
        text: "Use kitchen imagery and project examples to introduce the possibilities of wrapping an existing kitchen."
      },
      {
        strong: "Inform.",
        text: "Connect finish categories with service explanations, installation steps and answers to common questions."
      },
      {
        strong: "Connect.",
        text: "Keep sample requests, quotation options and contact routes close to the information  visitors use to decide."
      }
    ],
     solutionSubtitle:
    "Techno Deviser combined design, development and marketing across four areas of the customer journey.",
    solutions: [
    {
      icon: solutionIcon1,
      title: "Visual Website Design",
      description:
        "We created a presentation centred on kitchen imagery, material choices and readable service sections, keeping the transformation itself at the heart of the experience."
    },
    {
      icon: solutionIcon2,
      title: "Website Development",
      description:
        "We developed the website around connected service, finish and project pages, with routes for visitors to request samples, ask questions or discuss a quotation."
    },
    {
      icon: solutionIcon3,
      title: "Brand Storytelling",
      description:
        "We organised the brand message around refreshing an existing kitchen, supported by explanations of the wrapping process and the choices available to homeowners."
    },
    {
      icon: solutionIcon4,
      title: "Digital Marketing",
      description:
        "Our marketing work supported Wrapmeister’s online presence, with messaging focused on its kitchen-wrapping service and the next steps available through the website."
    }
  ],
    businessValueTitle: "Business Value",
  businessValueDescription:
    "The website gives Wrapmeister a central place to present its service and handle customer interest. Homeowners can move between kitchen inspiration, material options and practical guidance before contacting the team about their requirements.",

  businessValuePoints: [
    "Connected browsing across finishes, projects and service information.",
    "Dedicated routes for sample requests and personalised quotations.",
    "A shared website destination for brand communication and marketing."
  ],
  faqs: [
    {
      question: "What did Techno Deviser deliver for Wrapmeister?",
      answer:
        "Techno Deviser handled website design, development and digital marketing, connecting the brand’s service presentation with material discovery and customer enquiry routes."
    },
    {
      question: "What was the main focus of the website design?",
      answer:
        "The design focused on helping homeowners picture a kitchen transformation while keeping finish options, service details and contact choices easy to find."
    },
    {
      question: "How does the website present different wrapping finishes?",
      answer:
        "Dedicated categories let visitors explore different material looks before viewing individual finishes or requesting samples."
    },
    {
      question: "How does the website support customer enquiries?",
      answer:
        "Sample requests, quotation options and contact routes give visitors different ways to discuss their kitchen and requirements with Wrapmeister."
    },
    {
      question: "How does digital marketing connect with the website?",
      answer:
        "The website provides a destination where interested homeowners can explore the service, review options and take the next step after encountering the brand online."
    },
    {
      question: "Can Techno Deviser create a similar home improvement website?",
      answer:
        "Yes. We can combine website design, development and digital marketing around your services, project portfolio and customer enquiry process."
    }
  ],
  ctaTitle:
    "Turn Home Improvement Inspiration Into Customer Enquiries",

  ctaDescription:
    "Bring your services and project portfolio to Techno Deviser. We’ll help you create a website that showcases your work, explains your process and gives potential customers a clear way to get in touch.",

  ctaButtonText:
    "Discuss Your Project With Techno Deviser",

  ctaButtonLink: "/contact-us"
  },

    
  {
    id: "Mohe-Roots",
    industry: "Food & E-Commerce",
    title: "Mohe Roots",
    subtitle: "Food E-Commerce Design, Custom Blend Shopping & Digital Marketing",
    description:
      "Techno Deviser designed and developed Mohe Roots’ online store and supported its digital marketing. The website connects traditional food storytelling with product shopping, bringing flour, oils, spices and a personalised blend journey into one branded experience.",
    metaTitle: "Mohe Roots E-Commerce Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser’s website design, development and digital marketing work for Mohe Roots, a food brand offering oils, spices and flour.",
    focusKeyword: "food e-commerce website design and development",
  overviewText: [
    "Mohe Roots offers everyday cooking essentials with a focus on traditional processing and Indian food heritage. Its online store brings together flour, oils and spices alongside a “Make Your Own Mix” interface for selecting ingredients and quantities.",

    "Techno Deviser’s role covered website design, development and digital marketing. We connected the brand’s food story with its shopping experience, organising product discovery and presenting custom blend selection as a distinct part of the store."
  ],
  highlights: [
  ],
  services: [
    "UI/UX Design",
    "E-Commerce Development",
    "Brand Storytelling",
    "Digital Marketing",
    "Custom Product Experience"
  ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["The-Kids"],
    liveLink: "https://moheroots.com/",
    challengeSubtitle:
      "Food shoppers need to understand what they are buying, how products differ and which options suit their household. Mohe Roots also needed to present personalised blends without making the shopping journey feel complicated.",
    challenges: [
      "Introduce the brand’s traditional food positioning clearly.",
      "Separate flour, oils and spices into recognisable shopping categories.",
      "Balance brand storytelling with practical product information.",
      "Explain custom blend selection through manageable steps.",
      "Keep product browsing and purchase actions easy to locate.",
      "Connect digital marketing with relevant shopping destinations."
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We organised the experience around familiar food categories and a separate guided journey for customers who want to create their own blend.",
    approachPoints: [
      {
        strong: "Introduce.",
        text: "Bring the brand’s food heritage and processing story into the opening experience, alongside direct routes to shop."
      },
      {
        strong: "Organise.",
        text: "Group everyday essentials into clear categories, helping visitors move from a cooking need to relevant products."
      },
      {
        strong: "Personalise.",
        text: "Present custom blend choices in a sequence that separates pack size, ingredients, quantities and order review."
      }
    ],
     solutionSubtitle:
    "Techno Deviser brought design, development and marketing together across four areas of the online experience.",
    solutions: [
    {
      icon: solutionIcon1,
      title: "Food-Focused UI/UX",
      description:
        "We designed the storefront around food imagery, distinct product categories and readable brand sections, connecting the story behind the products with opportunities to shop."
    },
    {
      icon: solutionIcon2,
      title: "E-Commerce Development",
      description:
        "We developed the store experience around product browsing, item selection and cart access, bringing everyday essentials into a connected online shopping structure."
    },
    {
      icon: solutionIcon3,
      title: "Custom Blend Experience",
      description:
        "We incorporated a dedicated blend-selection interface with stages for choosing pack size, selecting ingredients, setting quantities and reviewing the combination before adding it to the cart."
    },
    {
      icon: solutionIcon4,
      title: "Brand & Digital Marketing",
      description:
        "We supported the brand’s digital marketing and connected its traditional-food positioning with the website’s product and storytelling sections."
    }
  ],
    businessValueTitle: "Business Value",
  businessValueDescription:
    "The website gives Mohe Roots a central destination for presenting its brand, selling everyday essentials and introducing personalised blends. Visitors can explore the food story, browse familiar categories or follow a dedicated route to configure their own mix.",

  businessValuePoints: [
    "Separate shopping pathways for flour, oils and spices.",
    "A structured interface for personalised ingredient selection.",
    "A shared destination for brand communication and digital marketing."
  ],
  faqs: [
    {
      question: "What did Techno Deviser deliver for Mohe Roots?",
      answer:
        "Techno Deviser handled website design, development and digital marketing, combining brand presentation with product shopping and a custom blend interface."
    },
    {
      question: "What products does the website feature?",
      answer:
        "The store features flour, cooking oils and spices, with category-based browsing and individual product information."
    },
    {
      question: "What makes the custom blend experience different?",
      answer:
        "It presents ingredient selection as a guided process, separating pack size, product choices, quantities and review into individual stages."
    },
    {
      question: "How does the design communicate the brand’s identity?",
      answer:
        "Food imagery, processing-related storytelling and product categories connect the shopping experience with Mohe Roots’ emphasis on traditional food preparation."
    },
    {
      question: "How does the website support digital marketing?",
      answer:
        "It provides destinations for product discovery and brand education, giving interested visitors a place to explore the range and continue toward shopping."
    },
    {
      question: "Can Techno Deviser build a similar food e-commerce store?",
      answer:
        "Yes. We can combine store design, development, product customisation and digital marketing around your food range and customer requirements."
    }
  ],
  ctaTitle:
    "Bring Your Food Brand to the Digital Table",

  ctaDescription:
    "Work with Techno Deviser to create an online store that tells your story, presents your products clearly and makes room for the shopping features your customers need.",

  ctaButtonText:
    "Discuss Your Project With Techno Deviser",

  ctaButtonLink: "/contact-us"
  },

        {
    id: "Emparo",
    industry: "Multi-Category Retail & E-Commerce",
    title: "Emparo",
    subtitle: "Multi-Category E-Commerce Design, Development & Digital Marketing",
    description:
      "Techno Deviser designed and developed Emparo’s online shopping experience and supported its digital marketing. The project brought a diverse product catalogue into a connected storefront, balancing category exploration, product information and purchasing actions.",
    metaTitle: "Emparo E-Commerce Case Study | Techno Deviser",
    metaDescription: "Discover Techno Deviser’s website design, development and digital marketing work for Emparo’s multilingual Swiss e-commerce store.",
    focusKeyword: "multi-category e-commerce website design and development",
  overviewText: [
    "Emparo is a Swiss online retailer offering products across categories including electronics, household goods, garden equipment and personal care. Its storefront provides multiple language options alongside search, customer accounts, wish lists and shopping functionality.",

    "Techno Deviser’s role covered website design, development and digital marketing. Our work focused on presenting the breadth of the catalogue through a consistent shopping experience, connecting product discovery with the information customers need before ordering."
  ],
  highlights: [
  ],
  services: [
    "UI/UX Design",
    "E-Commerce Development",
    "Product Catalogue Structure",
    "Brand Presentation",
    "Digital Marketing"
  ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["The-Kids"],
    liveLink: "https://emparo.ch/en/",
    challengeSubtitle:
      "A multi-category retailer serves shoppers with very different needs. The website must accommodate quick searches for specific items while allowing other visitors to explore categories, compare choices and discover relevant offers.",
    challenges: [
   "Organise a varied catalogue into recognisable shopping categories.",
    "Balance featured products, promotions and everyday browsing.",
    "Keep product information consistent across different item types.",
    "Accommodate multiple language options within the storefront.",
    "Make search, account and purchasing actions easy to locate.",
    "Connect digital marketing with relevant products and collections."
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We organised the experience around three shopping behaviours: finding a specific product, exploring a category and evaluating an offer.",
  approachPoints: [
    {
      strong: "Structure.",
      text: "Use clear category groupings and navigation to introduce the product range without overwhelming the opening experience."
    },
    {
      strong: "Present.",
      text: "Give product cards and shopping sections a consistent hierarchy for images, names, prices and purchase actions."
    },
    {
      strong: "Connect.",
      text: "Bring promotional messaging and product destinations together so visitors can continue from initial interest to item exploration."
    }
  ],
     solutionSubtitle:
    "Techno Deviser combined website design, development and marketing across four areas of the retail experience.",
   solutions: [
    {
      icon: solutionIcon1,
      title: "Multi-Category UI/UX",
      description:
        "We designed a consistent storefront for different product categories, balancing catalogue navigation with featured ranges and promotional sections."
    },
    {
      icon: solutionIcon2,
      title: "E-Commerce Development",
      description:
        "We developed the shopping experience around connected product listings, item details and purchasing routes, with access to search and customer account functions."
    },
    {
      icon: solutionIcon3,
      title: "Product Presentation",
      description:
        "We structured product information and shopping actions within repeatable layouts, giving the diverse catalogue a shared visual framework."
    },
    {
      icon: solutionIcon4,
      title: "Digital Marketing",
      description:
        "We supported Emparo’s digital marketing, connecting retail messaging with relevant areas of the online store for continued product discovery."
    }
  ],
    businessValueTitle: "Business Value",
  businessValueDescription:
    "The storefront gives Emparo a central destination for presenting its range and supporting online shopping. Category browsing, product search and promotional sections provide different entry points into the catalogue.",

  businessValuePoints: [
    "A consistent presentation across varied product categories.",
    "Connected routes from product discovery to purchasing actions.",
    "A shared storefront destination for retail promotions and marketing."
  ],
  faqs: [
    {
      question: "What did Techno Deviser deliver for Emparo?",
      answer:
        "Techno Deviser handled website design, development and digital marketing for the brand’s multi-category e-commerce experience."
    },
    {
      question: "What was the main design priority?",
      answer:
        "The priority was to give a diverse catalogue a consistent structure while keeping navigation, product information and shopping actions easy to identify."
    },
    {
      question: "How does the website accommodate different shopping needs?",
      answer:
        "Visitors can use search to look for specific items or browse categories, featured products and offers to explore the range."
    },
    {
      question: "Does Emparo serve customers in multiple languages?",
      answer:
        "The storefront includes English, German, French and Italian language options."
    },
    {
      question: "How does digital marketing connect with the store?",
      answer:
        "The website provides product and category destinations where visitors can explore items after encountering the brand’s marketing."
    },
    {
      question: "Can Techno Deviser build a similar multi-category store?",
      answer:
        "Yes. We can plan and develop an e-commerce experience around your catalogue, customer journeys and digital marketing requirements."
    }
  ],
  ctaTitle:
    "Give Your Product Catalogue a Clearer Shopping Experience",

  ctaDescription:
    "Work with Techno Deviser to bring website design, e-commerce development and digital marketing together around your products and customers.",

  ctaButtonText:
    "Discuss Your Project With Techno Deviser",

  ctaButtonLink: "/contact-us"
  },


  {
    id: "Hafendorfer-Machine",
    industry: "Precision Manufacturing & Metal Fabrication",
    title: "Hafendorfer Machine",
    subtitle: "Manufacturing Website Design, Development & Digital Marketing",
    description:
      "Techno Deviser designed and developed Hafendorfer Machine’s website and supported its digital marketing. The experience presents specialist manufacturing capabilities through service information, industrial imagery and direct routes to discuss production requirements.",
    metaTitle: "Hafendorfer Machine Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser’s website design, development and digital marketing work for Hafendorfer Machine’s manufacturing business.",
    focusKeyword: "manufacturing website design and development",
  overviewText: [
    "Hafendorfer Machine is a Louisville, Kentucky manufacturer offering precision machining, sheet metal fabrication, laser cutting, welding, bending and assembly services. Its business brings multiple manufacturing processes together under one roof.",

    "Techno Deviser’s role covered website design, development and digital marketing. We organised the digital presentation around manufacturing capabilities and buyer enquiries, connecting the company’s technical offering with practical information for prospective customers."
  ],
  highlights: [
  ],
  services: [
    "UI/UX Design",
    "Website Development",
    "Service Content Structure",
    "Brand Storytelling",
    "Digital Marketing"
  ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["The-Kids"],
    liveLink: "https://www.hafendorfer.com/",
    challengeSubtitle:
      "Manufacturing buyers need to assess whether a supplier can handle their requirements before starting a quotation conversation. The website needed to explain individual processes while communicating the value of an integrated manufacturing partner.",
    challenges: [
      "Present a broad range of manufacturing capabilities clearly.",
      "Distinguish machining, fabrication, cutting and finishing services.",
      "Balance technical information with readable page layouts.",
      "Communicate the company’s experience and production approach.",
      "Connect service exploration with quotation enquiries.",
      "Align marketing messaging with relevant manufacturing needs."
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We shaped the experience around how buyers evaluate a manufacturing supplier: identify the process, understand the capabilities and discuss the project.",
  approachPoints: [
    {
      strong: "Define.",
      text: "Separate the core services into recognisable sections so visitors can locate the manufacturing process relevant to their requirements."
    },
    {
      strong: "Explain.",
      text: "Connect capability descriptions with industrial imagery and supporting company information to provide context for supplier evaluation."
    },
    {
      strong: "Guide.",
      text: "Keep quotation and contact options connected to service content, giving interested buyers a direct next step."
    }
  ],
     solutionSubtitle:
    "Techno Deviser combined design, development and marketing across four areas of the industrial website experience.",
  solutions: [
    {
      icon: solutionIcon1,
      title: "Industrial UI/UX Design",
      description:
        "We designed a presentation centred on manufacturing services, workshop imagery and readable content sections, keeping technical capabilities prominent throughout the experience."
    },
    {
      icon: solutionIcon2,
      title: "Website Development",
      description:
        "We developed connected company, service and contact pages, giving visitors routes from an overview of the business to individual manufacturing capabilities and quotation enquiries."
    },
    {
      icon: solutionIcon3,
      title: "Manufacturing Content Structure",
      description:
        "We organised the service presentation around distinct processes while explaining how those capabilities fit within the company’s broader production offering."
    },
    {
      icon: solutionIcon4,
      title: "Digital Marketing",
      description:
        "We supported Hafendorfer Machine’s digital marketing, connecting its manufacturing positioning with website destinations where potential buyers can explore services and contact the team."
    }
  ],
    businessValueTitle: "Business Value",
  businessValueDescription:
    "The website gives Hafendorfer Machine a central platform for presenting its capabilities and supporting supplier enquiries. Buyers can explore relevant processes, learn about the business and begin a conversation about their production requirements.",

  businessValuePoints: [
    "Dedicated presentation of individual manufacturing services.",
    "Connected routes from capability information to quotation requests.",
    "A consistent digital destination for company communication and marketing."
  ],
   faqs: [
    {
      question: "What did Techno Deviser deliver for Hafendorfer Machine?",
      answer:
        "Techno Deviser handled website design, development and digital marketing, bringing the company’s manufacturing services into a connected digital presentation."
    },
    {
      question: "Who is the website designed for?",
      answer:
        "It serves prospective customers researching manufacturing suppliers, including buyers assessing machining, fabrication and related production capabilities."
    },
    {
      question: "How does the website explain different manufacturing services?",
      answer:
        "Separate service sections introduce individual processes, helping visitors identify the capabilities relevant to their components or assemblies."
    },
    {
      question: "Why is service organisation important for an industrial website?",
      answer:
        "Buyers often begin with a specific production requirement. Distinct service information helps them assess relevance before contacting the manufacturer."
    },
    {
      question: "How does the website support business enquiries?",
      answer:
        "Quotation and contact routes connect service exploration with an opportunity to discuss project specifications and production needs."
    },
    {
      question: "Can Techno Deviser create a similar manufacturing website?",
      answer:
        "Yes. We can combine website design, development, technical content organisation and digital marketing around your capabilities and sales process."
    }
  ],
  ctaTitle:
    "Make Your Manufacturing Capabilities Easier to Evaluate",

  ctaDescription:
    "Work with Techno Deviser to create a website that explains your services, presents your expertise and gives potential customers a direct route to discuss their project.",

  ctaButtonText:
    "Discuss Your Project With Techno Deviser",

  ctaButtonLink: "/contact-us"
  },

    {
    id: "WWAbstract",
    industry: "Contemporary Art & Artist Portfolio",
    title: "WWAbstract",
    subtitle: "Artist Website Design, Gallery Development & Digital Marketing",
    description:
      "Techno Deviser designed and developed WWAbstract’s website and supported its digital marketing. The experience brings Warren Wulkan’s paintings, creative perspective and artwork information together, connecting visual exploration with direct artist enquiries.",
    metaTitle: "WWAbstract Art Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser’s website design, development and digital marketing work for WWAbstract, the art portfolio of Warren Wulkan.",
    focusKeyword: "artist portfolio website design and development",
  overviewText: [
    "WWAbstract presents the work of Warren Wulkan, an artist whose paintings explore colour, texture and nature through expressive compositions. The website combines artwork imagery with personal storytelling and information for visitors interested in individual pieces.",

    "Techno Deviser’s role covered website design, development and digital marketing. We shaped the presentation around the artwork, giving the artist’s story a supporting role while connecting gallery browsing with opportunities to ask questions and express interest."
  ],
  highlights: [
  ],
  services: [
    "UI/UX Design",
    "Website Development",
    "Digital Gallery",
    "Artist Storytelling",
    "Digital Marketing"
  ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["The-Kids"],
    liveLink: "https://wwabstract.com/",
    challengeSubtitle:
      "An artist’s website must communicate work that people would ideally experience in person. Visitors need space to explore each painting while finding useful details and understanding the person behind the collection.",
    challenges: [
      "Keep the artwork central to the website’s visual identity.",
      "Present paintings with different dimensions and compositions consistently.",
      "Balance gallery browsing with the artist’s personal story.",
      "Place artwork descriptions and details close to relevant images.",
      "Connect interest in a painting with direct contact.",
      "Support digital marketing without overwhelming the gallery experience."
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We organised the experience around three moments: discovering the work, exploring its details and connecting with the artist.",
    approachPoints: [
      {
        strong: "Showcase.",
        text: "Give paintings visual prominence through considered image placement, restrained supporting elements and space between sections."
      },
      {
        strong: "Contextualise.",
        text: "Connect artwork imagery with descriptions and the artist’s perspective, helping visitors explore beyond their first impression."
      },
      {
        strong: "Connect.",
        text: "Place enquiry opportunities alongside the collection so visitors can move naturally from viewing a painting to asking about it."
      }
    ],
     solutionSubtitle:
    "Techno Deviser brought design, development and marketing together across four areas of the artist’s digital presence.",
    solutions: [
    {
      icon: solutionIcon1,
      title: "Art-Led UI/UX Design",
      description:
        "We designed the website around the paintings, using a restrained interface and readable typography to support the collection without competing for attention."
    },
    {
      icon: solutionIcon2,
      title: "Digital Gallery Development",
      description:
        "We developed the gallery presentation to connect artwork imagery with supporting information and contact routes within a consistent browsing experience."
    },
    {
      icon: solutionIcon3,
      title: "Artist Storytelling",
      description:
        "We brought the artist’s background and creative perspective into the website, adding personal context alongside the visual collection."
    },
    {
      icon: solutionIcon4,
      title: "Digital Marketing",
      description:
        "We supported WWAbstract’s digital marketing, connecting its online communication with a central destination for discovering the artist and exploring the work."
    }
  ],
    businessValueTitle: "Business Value",
  businessValueDescription:
    "The website gives WWAbstract a dedicated platform for presenting the collection and maintaining a direct connection with interested visitors. Artwork, supporting context and contact information sit within one artist-focused experience.",

  businessValuePoints: [
    "A dedicated gallery for exploring the artist’s work.",
    "Connected presentation of paintings and personal storytelling.",
    "Direct routes for artwork questions and purchase enquiries."
  ],
  faqs: [
    {
      question: "What did Techno Deviser deliver for WWAbstract?",
      answer:
        "Techno Deviser handled website design, development and digital marketing, creating a digital presentation centred on the artist and his paintings."
    },
    {
      question: "What was the main priority of the website design?",
      answer:
        "The priority was to give the artwork visual prominence while keeping supporting information, navigation and enquiry options easy to find."
    },
    {
      question: "How does the website present the artist’s identity?",
      answer:
        "Personal background and creative storytelling accompany the collection, helping visitors understand the perspective behind the paintings."
    },
    {
      question: "How does the gallery support artwork exploration?",
      answer:
        "It brings paintings and their supporting details together, allowing visitors to explore the collection and identify pieces they want to learn more about."
    },
    {
      question: "How can visitors enquire about a painting?",
      answer:
        "Contact routes connect artwork interest with direct communication, allowing visitors to ask about availability and other details."
    },
    {
      question: "Can Techno Deviser create a similar artist portfolio?",
      answer:
        "Yes. We can combine gallery design, website development, artist storytelling and digital marketing around your collection and goals."
    }
  ],

  ctaTitle:
    "Give Your Artwork a Thoughtful Digital Home",

  ctaDescription:
    "Work with Techno Deviser to create a website that presents your collection, shares your creative story and helps interested visitors connect with you.",

  ctaButtonText:
    "Discuss Your Project With Techno Deviser",

  ctaButtonLink: "/contact-us"
  },


    {
    id: "Times-News-Group",
    industry: "Regional News & Digital Publishing",
    title: "Times News Group",
    subtitle: "Community News Website Design, Development & Digital Marketing",
    description:
      "Techno Deviser designed and developed Times News Group’s website and supported its digital marketing. The experience connects the publishing group’s regional identity with routes to community news, helping visitors choose the publication relevant to their location.",
    metaTitle: "Times News Group Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser’s website design, development and digital marketing work for Times News Group’s regional community news presence.",
    focusKeyword: "community news website design and development",
  overviewText: [
    "Times News Group brings together regional publications including the Surf Coast Times, Bellarine Times, Geelong Times, Ballarat Times and Bendigo Times. Its main website introduces the publishing network and directs visitors toward their region’s community news.",

    "Techno Deviser’s role covered website design, development and digital marketing. We focused on presenting the group as a connected publishing network while giving individual regional publications a recognisable place within the experience."
  ],
  highlights: [
  ],
  services: [
    "UI/UX Design",
    "Website Development",
    "Regional Publication Navigation",
    "Brand Presentation",
    "Digital Marketing"
  ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    ...caseStudyImages["The-Kids"],
    liveLink: "https://timesnewsgroup.com.au/",
    challengeSubtitle:
      "A regional publishing group needs to communicate its wider identity without making readers search through information unrelated to their community. The central website must introduce the network and help visitors identify their next destination.",
    challenges: [
    "Present multiple regional publications within one group identity.",
    "Make location-based publication choices easy to understand.",
    "Distinguish the group website from individual news destinations.",
    "Balance publication discovery with company contact information.",
    "Provide clear routes for reader and business enquiries.",
    "Maintain consistent brand communication across digital marketing."
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We organised the experience around a straightforward visitor journey: identify the region, find the publication and connect with the appropriate destination.",
    approachPoints: [
      {
        strong: "Orient.",
        text: "Introduce the publishing network while making regional news selection the central purpose of the opening experience."
      },
      {
        strong: "Organise.",
        text: "Present publication choices consistently so visitors can recognise and select the title relevant to their community."
      },
      {
        strong: "Connect.",
        text: "Keep publication destinations, group information and contact routes accessible within a shared website structure."
      }
    ],
     solutionSubtitle:
    "Techno Deviser combined design, development and marketing across four areas of the group’s digital presence.",
    solutions: [
    {
      icon: solutionIcon1,
      title: "Regional Navigation Design",
      description:
        "We designed the experience around publication discovery, giving visitors a clear starting point for choosing news relevant to their region."
    },
    {
      icon: solutionIcon2,
      title: "Website Development",
      description:
        "We developed the central website to connect the group’s publication network with regional destinations, supporting information and contact options."
    },
    {
      icon: solutionIcon3,
      title: "Publishing Brand Presentation",
      description:
        "We brought the individual publication names into a consistent group-level presentation, balancing their local identities with the wider Times News Group brand."
    },
    {
      icon: solutionIcon4,
      title: "Digital Marketing",
      description:
        "We supported the group’s digital marketing, connecting its brand communication with an online destination for publication discovery and enquiries."
    }
  ],
    businessValueTitle: "Business Value",
  businessValueDescription:
    "The website gives Times News Group a central entry point to its publishing network. Visitors can identify regional publications, continue to relevant news destinations and find ways to contact the group.",

  businessValuePoints: [
    "A shared introduction to the regional publication network.",
    "Location-led routes toward relevant community news.",
    "A central destination for group information and enquiries."
  ],
  faqs: [
    {
      question: "What did Techno Deviser deliver for Times News Group?",
      answer:
        "Techno Deviser handled website design, development and digital marketing for the group’s central digital presence."
    },
    {
      question: "What is the main purpose of the group website?",
      answer:
        "It introduces the publication network and helps visitors find community news relevant to their region."
    },
    {
      question: "How does the design support regional publication discovery?",
      answer:
        "The experience centres on regional selection, giving visitors recognisable publication choices within a consistent presentation."
    },
    {
      question: "How does the website balance local and group identities?",
      answer:
        "Individual publication names remain visible while shared layouts and brand elements connect them to the wider publishing group."
    },
    {
      question: "How does the website support enquiries?",
      answer:
        "Group contact information and an enquiry form provide routes for visitors to communicate with the organisation."
    },
    {
      question: "Can Techno Deviser develop a similar publishing website?",
      answer:
        "Yes. We can plan website design, development and digital marketing around your publications, audience groups and content structure."
    }
  ],
  ctaTitle:
    "Connect Your Publications With the Communities They Serve",

  ctaDescription:
    "Work with Techno Deviser to create a digital presence that presents your publishing network clearly and helps readers find their next destination.",

  ctaButtonText:
    "Discuss Your Project With Techno Deviser",

  ctaButtonLink: "/contact-us"
  },
];