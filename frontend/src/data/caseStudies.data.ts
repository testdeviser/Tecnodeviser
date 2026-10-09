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
  projectImg12,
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
  liveLink: string;

  // 4 New Dynamic Sections
  approachTitle?: string;
  approachDescription?: string;
  approachPoints?: (string | CaseStudyPoint)[];
  approachImage?: string;

  businessValueTitle?: string;
  businessValueDescription?: string;
  businessValuePoints?: (string | CaseStudyPoint)[];
  businessValueImage?: string;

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
    image: projectImg1,
    heroImage: projectImg1,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
    ctaButtonLink: "/contact",
  },
  {
    id: "Clarisound",
    industry: "Healthcare & Hearing Care",
    title: "Clarisound",
    subtitle: "Accessible Hearing-Care Architecture, Patient Pathways & Responsive Presentation",
    description:
      "A hearing-care website turning specialist services into approachable information. Patients can discover hearing assessments, hearing-aid fittings, clinic locations, and aftercare with clarity and confidence.",
    metaTitle: "Clarisound Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Clarisound case study covering ui/ux design, responsive and a clearer digital customer journey.",
    focusKeyword: "healthcare website development case study",
    overviewText: [
      "Clarisound is a Malaysian hearing-care provider offering assessments, hearing-aid fitting, aftercare, tinnitus support and access to hearing-care locations. Visitors may arrive with very different levels of knowledge or urgency.",
      "Our contribution focused on turning specialist services into approachable information. We worked across the page hierarchy, responsive presentation and content structure to make it easier to learn about hearing health and identify a next step.",
    ],
    highlights: [
      "More understandable patient journeys across core service areas",
      "Clearer routes to assessments, online tests and contact options",
      "An organized information structure to support ongoing healthcare content",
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
        title: "UI/UX Design",
        description:
          "Approachable layouts and calming visuals that demystify specialist hearing-care services and put patient comfort first.",
      },
      {
        icon: solutionIcon2,
        title: "Responsive Presentation",
        description:
          "Fluid, touch-friendly browsing ensuring effortless readability and clinic navigation across desktop, tablet and mobile devices.",
      },
      {
        icon: solutionIcon3,
        title: "Web Development",
        description:
          "Fast, reliable healthcare web development linking educational content seamlessly with location finders and appointment booking.",
      },
      {
        icon: solutionIcon4,
        title: "SEO-Friendly Architecture",
        description:
          "Structured service topics and clinic information optimized for patients and relevant organic search queries.",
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
    ctaButtonLink: "/contact",
  },
  {
    id: "Verive",
    industry: "Sustainable B2B Packaging",
    title: "Verive",
    subtitle: "Reusable & Disposable Packaging Showcase, Brand Storytelling & Sourcing Pathways",
    description:
      "A sustainability-led B2B website presenting reusable and disposable food packaging, circular solutions and European distribution pathways. Its structure connects product context with brand commitments and business buyer needs.",
    metaTitle: "Verive B2B Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Verive case study covering product showcase, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "sustainable packaging website design case study",
    overviewText: [
      "Verive introduces reusable and disposable food packaging for business buyers, along with circular solutions such as Verive 360. The brand connects its offer to renewable or recycled materials and a European distribution network.",
      "Our work aimed to make both sides of the proposition visible: what products buyers can source and why the brand’s sustainability commitments matter. We structured the digital experience around categories, product context and routes to local distributors.",
    ],
    highlights: [
      "Easier discovery across reusable and disposable categories",
      "Clearer connection between product offer and brand commitments",
      "More direct routes toward distributor or supplier enquiries",
    ],
    services: [
      "Product Showcase",
      "Brand Storytelling",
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
          "Structured product catalog clearly segmenting reusable and disposable food packaging formats with detailed specifications.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "Credible communication of circular solutions, renewable materials and sustainability commitments alongside commercial offerings.",
      },
      {
        icon: solutionIcon3,
        title: "UI/UX Design",
        description:
          "Intuitive navigation facilitating rapid discovery from broad category exploration to precise distributor inquiry forms.",
      },
      {
        icon: solutionIcon4,
        title: "SEO-Friendly Structure",
        description:
          "Search-optimized product taxonomy and content hierarchy built for high organic visibility across European B2B packaging terms.",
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
    ctaButtonLink: "/contact",
  },
  {
    id: "Jupite-Consultants",
    industry: "Study Abroad & Overseas Education",
    title: "Jupiter Consultants",
    subtitle: "Study Abroad Lead Generation, Destination Content & Performance Advertising Journeys",
    description:
      "An overseas education consultancy website connecting prospective students with destination insights, university admissions, and visa guidance through unified search and lead funnels.",
    metaTitle: "Jupiter Consultants Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Jupiter Consultants case study covering lead generation, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "study abroad lead generation case study",
    overviewText: [
      "Jupiter Consultants supports students exploring overseas education, university applications, destination choices and visa-related guidance. Prospective students often research multiple countries and need reassurance before speaking to an adviser.",
      "Techno Deviser’s role extended beyond presenting the consultancy online. We aligned destination-led content, trust-building messaging and paid-marketing capabilities around clearer enquiry opportunities for students considering the next step.",
    ],
    highlights: [
      "Clearer student journeys from destination research to enquiry",
      "Aligned search content and campaign messaging",
      "Stronger opportunities to communicate the consultancy’s services and credibility",
    ],
    services: [
      "Lead Generation",
      "Brand Storytelling",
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
    image: projectImg4,
    heroImage: projectImg4,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
          "Streamlined enquiry capture and booking points integrated throughout destination and visa advisory pages.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "Authentic student narratives, step-by-step guidance and reassuring proof points building confidence in counseling services.",
      },
      {
        icon: solutionIcon3,
        title: "SEO Content Structure",
        description:
          "Country- and course-specific information architecture designed for high organic visibility among prospective applicants.",
      },
      {
        icon: solutionIcon4,
        title: "Google Ads & Meta Ads",
        description:
          "Targeted campaigns addressing student intent, driving qualified leads to tailored destination landing pages.",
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
    ctaButtonLink: "/contact",
  },
   {
    id: "AstroManch",
    industry: "Astrology & Consultation Platform",
    title: "AstroManch",
    subtitle: "Astrology App Development, Cross-Channel Marketing & Consultation Pathways",
    description:
      "A digital astrology platform bringing together expert consultations, horoscope content, Kundli matching, and mobile app journeys into a unified brand experience.",
    metaTitle: "AstroManch App & Marketing Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's AstroManch case study covering brand storytelling, google adwords and a clearer digital customer journey.",
    focusKeyword: "astrology app development and digital marketing case study",
    overviewText: [
      "AstroManch offers access to astrologer consultations, horoscope content, Kundli matching, numerology and mobile app pathways. Visitors may arrive looking for a quick daily answer or a longer expert consultation.",
      "Our work connected multiple touchpoints around a consistent brand experience. Rather than treating the app, website and promotion as separate activities, the focus was on helping people find the relevant service and understand how to take the next step.",
    ],
    highlights: [
      "Consistent service messaging across digital touchpoints",
      "Clearer paths from astrology content toward consultations",
      "A foundation for coordinated marketing and returning-user engagement",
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
    image: projectImg5,
    heroImage: projectImg5,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
        title: "Brand Storytelling",
        description:
          "Approachable, culturally resonant communication framing astrologer expertise and consultation formats.",
      },
      {
        icon: solutionIcon2,
        title: "App Development",
        description:
          "Intuitive mobile application for instant chat, live calling, horoscope discovery and secure wallet top-ups.",
      },
      {
        icon: solutionIcon3,
        title: "Google & Meta Advertising",
        description:
          "Targeted acquisition campaigns connecting daily interest to consultation offerings with transparent value.",
      },
      {
        icon: solutionIcon4,
        title: "Lead Generation & Email",
        description:
          "Coordinated retention journeys with personalized horoscopes and timely reminders that sustain repeat consultations.",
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
    ctaButtonLink: "/contact",
  },
     {
    id: "Flytpath-Aviation",
    industry: "Aviation Simulation & Technology",
    title: "Flytpath Aviation",
    subtitle: "Full-Motion Simulation Platform, 3D Product Storytelling & Responsive Technical Presentation",
    description:
      "Flytpath Aviation presents full-motion simulator technology for realistic pilot training, including a Cirrus-focused platform. Its digital experience translates technical flight simulation features into clear commercial training benefits.",
    metaTitle: "Flytpath Aviation 3D Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Flytpath Aviation case study covering ui/ux design, responsive web development and a clearer digital customer journey.",
    focusKeyword: "aviation simulator website development case study",
    overviewText: [
      "Flytpath Aviation presents full-motion simulator technology for realistic pilot training, including a Cirrus-focused platform. Its audience includes aviation professionals, training organizations and people assessing simulation capabilities.",
      "Our digital work focused on communicating technical depth without losing clarity. Visual explanations, carefully structured information and responsive layouts create a more approachable introduction to a specialist technology offer.",
    ],
    highlights: [
      "A clearer visual explanation of advanced aviation technology",
      "Structured technical content for professional stakeholders",
      "A consistent path from product discovery to business enquiry",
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
    image: projectImg6,
    heroImage: projectImg6,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
        title: "UI/UX Design",
        description:
          "Sophisticated dark aesthetic with technical schematics crafted for high-level flight training evaluators.",
      },
      {
        icon: solutionIcon2,
        title: "3D Design & Animation",
        description:
          "Interactive 3D simulation showcases demonstrating cockpit dynamics, full-motion degrees of freedom and cockpit fidelity.",
      },
      {
        icon: solutionIcon3,
        title: "Responsive Web Development",
        description:
          "High-performance rendering and responsive navigation ensuring flawless playback across all viewport sizes.",
      },
      {
        icon: solutionIcon4,
        title: "Product Storytelling",
        description:
          "Clear content architecture translating complex avionics into compelling commercial training advantages.",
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
    ctaButtonLink: "/contact",
  },
     {
    id: "Epic-Outdoor-Kitchens",
    industry: "Home & Outdoor Living",
    title: "Epic Outdoor Kitchens",
    subtitle: "Luxury Kitchen Pod Showcase, Lifestyle Visual UI/UX & Tailored Quote Pathways",
    description:
      "A premium product website introducing ready-to-use outdoor kitchen pods through lifestyle imagery, product features, customization options, and a quote request process.",
    metaTitle: "Epic Outdoor Kitchens Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Epic Outdoor Kitchens case study covering product website, visual ui/ux and a clearer digital customer journey.",
    focusKeyword: "outdoor kitchen website design case study",
    overviewText: [
      "Epic Outdoor Kitchens introduces customers to a range of premium kitchen pods designed for entertaining and outdoor spaces. Visitors can explore models, images, customization options and a quote request process.",
      "Our scope combined a product-focused website with a lifestyle-oriented experience platform and SEO-friendly architecture. The design needed to make an aspirational purchase feel understandable and help visitors move from ideas to practical specifications.",
    ],
    highlights: [
      "A connected path from inspiration to product enquiry",
      "Clearer access to models and customization information",
      "A focused platform for communicating a premium product offer",
    ],
    services: [
      "Product Website",
      "Visual UI/UX",
      "Destination & Experience Platform",
      "SEO-Friendly Architecture",
    ],
    tools: [
      { icon: figmaIcon,     label: "Figma" },
      { icon: reactIcon,     label: "React Js" },
      { icon: webflowIcon,   label: "Webflow" },
      { icon: wordpressIcon, label: "Wordpress" },
    ],
    image: projectImg7,
    heroImage: projectImg7,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
          "Dynamic catalog displaying pod dimensions, modular configurations, premium materials and outdoor appliance options.",
      },
      {
        icon: solutionIcon2,
        title: "Visual UI/UX",
        description:
          "Rich visual hierarchy and interactive galleries showcasing outdoor living spaces in stunning high fidelity.",
      },
      {
        icon: solutionIcon3,
        title: "Experience Platform",
        description:
          "Streamlined specification and quote request tool guiding buyers from aspirational concepts to custom quotes.",
      },
      {
        icon: solutionIcon4,
        title: "SEO-Friendly Architecture",
        description:
          "Topic-organized layouts built to capture searches around premium outdoor cooking and bespoke pod design.",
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
    ctaButtonLink: "/contact",
  },
  {
    id: "nume",
    industry: "Beauty & Hair Care E-Commerce",
    title: "NuMe",
    subtitle: "Beauty E-Commerce, Product Discovery & Collection Navigation",
    description:
      "NuMe offers curling wands, flat irons, blow dryers and related hair products. Shoppers can search by styling goal, tool type, or hair need with seamless collection exploration.",
    metaTitle: "NuMe Beauty E-Commerce Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's NuMe case study covering beauty e-commerce, product discovery and a clearer digital customer journey.",
    focusKeyword: "beauty ecommerce website development case study",
    overviewText: [
      "NuMe offers curling wands, flat irons, blow dryers and related hair products. Shoppers may be searching by styling goal, tool type, hair need or a product they already recognize.",
      "Our focus was the interaction between catalog structure and buying decisions. The website needs to make categories useful, clarify product choices and connect shopping with educational information.",
    ],
    highlights: [
      "More understandable pathways across styling-tool collections",
      "Clearer product selection support for different customer needs",
      "A consistent shopping journey for mobile and desktop users",
    ],
    services: [
      "Beauty E-Commerce",
      "Product Discovery",
      "Collection Navigation",
      "Shopping Experience",
    ],
    tools: [
      { icon: figmaIcon,   label: "Figma" },
      { icon: shopifyIcon, label: "Shopify" },
      { icon: reactIcon,   label: "React Js" },
    ],
    image: projectImg12,
    heroImage: projectImg12,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
    challengeSubtitle:
      "Beauty shoppers encounter many similar-looking tools. The site needed to make those differences understandable while keeping collections appealing and easy to explore.",
    challenges: [
      "Organize curling, straightening, drying and hair-care categories intuitively.",
      "Make product comparison easier across tools with different features.",
      "Connect beauty content and product education with relevant collections.",
      "Present a polished commerce experience consistent with the brand.",
      "Maintain shopping usability on mobile devices.",
      "Help visitors move from product exploration to a suitable purchase choice.",
    ],
    approachTitle: "Our Approach",
    approachDescription:
      "We mapped the journey around styling needs instead of forcing every visitor to know a product name in advance.",
    approachPoints: [
      {
        strong: "Discover.",
        text: "Help customers enter through relevant tool and care categories.",
      },
      {
        strong: "Compare.",
        text: "Make product information useful to shoppers choosing between styling options.",
      },
      {
        strong: "Shop.",
        text: "Maintain predictable browsing and product action patterns throughout the store.",
      },
    ],
    solutionSubtitle:
      "Techno Deviser connected the approved project capabilities to four focused areas of the digital experience:",
    solutions: [
      {
        icon: solutionIcon1,
        title: "Beauty E-Commerce",
        description:
          "Modern, high-converting digital storefront designed to showcase premium hair styling tools and accessories.",
      },
      {
        icon: solutionIcon2,
        title: "Product Discovery",
        description:
          "Intent-based filtering allowing shoppers to search by hair type, heat setting, technology and styling outcome.",
      },
      {
        icon: solutionIcon3,
        title: "Collection Navigation",
        description:
          "Visual collection grids connecting beauty tutorials directly to compatible wands, irons and dryers.",
      },
      {
        icon: solutionIcon4,
        title: "Shopping Experience",
        description:
          "Mobile-first shopping funnel with intuitive cart interaction, cross-sell recommendations and friction-free checkout.",
      },
    ],
    businessValueTitle: "Business Value",
    businessValueDescription:
      "The project supports a clearer online buying experience across a diverse beauty catalog. Customers have more direct routes toward relevant collections and information, while the store has a better foundation for merchandising.",
    businessValuePoints: [
      "More understandable pathways across styling-tool collections",
      "Clearer product selection support for different customer needs",
      "A consistent shopping journey for mobile and desktop users",
    ],
    faqs: [
      {
        question: "What was Techno Deviser’s role on NuMe?",
        answer:
          "The submitted capabilities cover beauty e-commerce, product discovery, collection navigation and the shopping experience.",
      },
      {
        question: "What does product discovery mean for a hair-tool store?",
        answer:
          "It means helping shoppers find appropriate styling tools through relevant categories, product information and intuitive browsing.",
      },
      {
        question: "How does collection navigation affect shopping?",
        answer:
          "Clear collections make it easier to compare curling, straightening, drying and care products without unnecessary searching.",
      },
      {
        question: "Does the site only sell styling tools?",
        answer:
          "The public store includes professional styling tools alongside hair-related products and accessories.",
      },
      {
        question: "Why is product education valuable in beauty commerce?",
        answer:
          "Customers may not know which tool suits their hair or styling goal. Clear information can help them assess options.",
      },
      {
        question: "Can Techno Deviser help another beauty retailer?",
        answer:
          "Yes. We can discuss collection structure, product-led UX and shopping journeys tailored to your range.",
      },
    ],
    ctaTitle: "Ready to Make Your Online Store Easier to Shop?",
    ctaDescription:
      "Ask Techno Deviser how a stronger catalog experience, clearer product discovery and customer-first navigation could support your e-commerce business.",
    ctaButtonText: "Discuss Your Project With Techno Deviser",
    ctaButtonLink: "/contact",
  },
  {
    id: "Live-Ultimate",
    industry: "Wellness & Nutrition E-Commerce",
    title: "Live Ultimate",
    subtitle: "Wellness Brand Storytelling, Multi-Channel Acquisition & Integrated Shopping UX",
    description:
      "A wellness brand website combining clean-ingredient education, brand philosophy, paid advertising, and online shopping into a coherent customer journey.",
    metaTitle: "Live Ultimate Digital Marketing Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Live Ultimate case study covering brand storytelling, google adwords and a clearer digital customer journey.",
    focusKeyword: "wellness digital marketing and e-commerce case study",
    overviewText: [
      "Live Ultimate offers a wellness product range with ingredient information, education content, customer stories and online shopping. Visitors may need to understand both the brand’s philosophy and its individual products before considering a purchase.",
      "Our work linked brand communication and customer acquisition to the shopping journey. Instead of treating awareness campaigns, email touchpoints and the online store separately, the focus was on maintaining a consistent story from first impression to product consideration.",
    ],
    highlights: [
      "A more connected brand-to-shop customer journey",
      "Better alignment between acquisition messages and product content",
      "Clearer opportunities for informed and repeat engagement",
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
    image: projectImg8,
    heroImage: projectImg8,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
          "Authentic narrative centered on natural sourcing, uncompromised ingredients and mindful daily health routines.",
      },
      {
        icon: solutionIcon2,
        title: "Google & Meta Advertising",
        description:
          "Audience-targeted campaigns focusing on clean-label nutrition benefits and connecting directly to relevant product pages.",
      },
      {
        icon: solutionIcon3,
        title: "Email Marketing",
        description:
          "Automated nurture sequences educating subscribers on product benefits, seasonal wellness tips and exclusive offers.",
      },
      {
        icon: solutionIcon4,
        title: "Shopping UX",
        description:
          "Transparent, mobile-optimized product pages highlighting verified benefits, transparent ingredients and seamless re-ordering.",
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
    ctaButtonLink: "/contact",
  },
  {
    id: "Bladnoch-Distillery",
    industry: "Heritage Whisky & Premium Retail",
    title: "Bladnoch Distillery",
    subtitle: "Scottish Heritage Storytelling, Premium Whisky E-Commerce & Visitor Experiences",
    description:
      "Bladnoch is a Scottish distillery with a heritage dating to 1817. Its website presents single malt whisky expressions, luxury gifting, and distillery tour experiences in a cohesive brand journey.",
    metaTitle: "Bladnoch Distillery Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's Bladnoch Distillery case study covering premium e-commerce, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "luxury distillery ecommerce website development",
    overviewText: [
      "Bladnoch is a Scottish distillery with a heritage dating to 1817. Its website presents whisky expressions, gifting and information for visitors exploring the distillery and its experiences.",
      "Our contribution focused on helping the digital experience carry both the prestige of the brand and the practical needs of an online customer. Product discovery, editorial brand content and visitor information needed to feel like parts of one journey.",
    ],
    highlights: [
      "A coherent relationship between heritage content and product collections",
      "Clearer pathways for gifting and distillery information",
      "A responsive premium presentation for browsing and enquiry",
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
    image: projectImg9,
    heroImage: projectImg9,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
          "Bespoke digital store showcasing rare single malts, cask expressions and luxury gifting with elevated craftsmanship.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "Editorial narrative celebrating over two centuries of Lowland distillation heritage, cask selection and tasting profiles.",
      },
      {
        icon: solutionIcon3,
        title: "UI/UX Design",
        description:
          "Refined aesthetic blending artisanal typography with smooth transitions and intuitive age-verification gateways.",
      },
      {
        icon: solutionIcon4,
        title: "Responsive Web Development",
        description:
          "High-performance architecture integrating visitor center tours, tasting bookings and global shipping options.",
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
    ctaButtonLink: "/contact",
  },
  {
    id: "SPARK",
    industry: "Business Education & Community",
    title: "SPARK",
    subtitle: "CEO Community Frameworks, Endgame Planning & Membership Pathway Architecture",
    description:
      "SPARK supports women entrepreneurs with frameworks for business growth, access to the CEO Hub, endgame planning and grant resources through an empowering, responsive digital platform.",
    metaTitle: "SPARK Community Website Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's SPARK case study covering ui/ux design, responsive and a clearer digital customer journey.",
    focusKeyword: "community platform and coaching website development",
    overviewText: [
      "SPARK supports women entrepreneurs with frameworks for business growth, access to the CEO Hub, endgame planning and information about grants. Visitors may be discovering the brand for the first time or already comparing membership and learning opportunities.",
      "Our digital scope concentrated on clarity: explain the mission, separate the key offers and make next steps visible. We used responsive presentation, content hierarchy and practical page journeys to help visitors find the right programme or resource.",
    ],
    highlights: [
      "A clearer introduction to the brand mission and programmes",
      "More accessible routes to membership, resources and grants",
      "An organized website foundation for future content and programmes",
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
    image: projectImg10,
    heroImage: projectImg10,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
          "Empowering, accessible visual hierarchy emphasizing executive leadership, mentorship and supportive community.",
      },
      {
        icon: solutionIcon2,
        title: "Responsive Experience",
        description:
          "Consistent, readable layouts enabling busy founders to access learning modules and forum updates on mobile.",
      },
      {
        icon: solutionIcon3,
        title: "Web Development",
        description:
          "Robust web architecture integrating membership tiers, event calendar management and secure onboarding.",
      },
      {
        icon: solutionIcon4,
        title: "SEO-Friendly Architecture",
        description:
          "Structured content framework highlighting coaching grants, executive roundtables and business growth tools.",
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
    ctaButtonLink: "/contact",
  },
  {
    id: "The-Kids",
    industry: "Creative Casting & Talent",
    title: "The Kids",
    subtitle: "Talent Discovery Platform, Dual-Audience Navigation & Family Registration Journeys",
    description:
      "A Dutch casting agency website connecting production teams with young talent through searchable profiles, filters, and digital casting cards, alongside family registration pathways.",
    metaTitle: "The Kids Casting Agency Case Study | Techno Deviser",
    metaDescription: "Explore Techno Deviser's The Kids case study covering lead generation, brand storytelling and a clearer digital customer journey.",
    focusKeyword: "talent agency website development and casting portal",
    overviewText: [
      "The Kids helps production and brand teams discover young talent through searchable profiles, filters, favourites and downloadable casting cards. Parents can also explore talent registration routes.",
      "Our focus was making the agency’s offer easier to understand and supporting qualified enquiries from distinct audiences. Casting teams need efficient talent discovery, while parents need clear guidance about the process, safety and participation.",
    ],
    highlights: [
      "More distinct paths for professional enquiries and family information",
      "Clearer presentation of the agency’s specialist offering",
      "A framework for consistent discovery and lead-generation messaging",
    ],
    services: [
      "Lead Generation",
      "Brand Storytelling",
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
    image: projectImg11,
    heroImage: projectImg11,
    overviewImage: projectImg2,
    challengeImage: projectImg3,
    liveLink: "#",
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
          "Separate inquiry funnels for agency booking directors seeking talent and parents seeking representation.",
      },
      {
        icon: solutionIcon2,
        title: "Brand Storytelling",
        description:
          "Warm, professional identity that highlights safe working practices, safeguarding policies and success stories.",
      },
      {
        icon: solutionIcon3,
        title: "SEO Content Structure",
        description:
          "Optimized landing themes for modeling, acting and commercial casting categories with structured meta data.",
      },
      {
        icon: solutionIcon4,
        title: "Google & Meta Advertising",
        description:
          "Compliant paid campaigns targeting casting directors, creative producers and prospective talent families.",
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
    ctaButtonLink: "/contact",
  },
];
