import {
  image1, image2, image3, image4, image5, image6, image7, image8, image9,
  imgMask1, imgMask2, imgMask3, imgMask4, imgMask5, imgMask6, imgMask7, imgMask8,
} from "../assets/images/home.images";

export type ServiceTab = {
  label: string;
  slug: string;
  homeCard: {
    title: string;
    image: string;
    mask: string;
    order: number;
  };
  icon: string;
  heading: string;
  heroDescription: string;
  heroSubDescription: string;
  heroCta: string;
  descriptions: string[];
  offersLeft: string[];
  offersRight: string[];
  offerDescriptions?: string[];
  whyTitle: string;
  whyParagraphs: string[];
  whyImage: string;
  featuresTitle: string;
  featuresLeft: string[];
  featuresRight: string[];
  featuresImage: string;
  capabilitiesTitle: string;
  capabilitiesDescription: string;
  capabilities: { icon: string; title: string; description: string }[];
};

export const serviceTabs: ServiceTab[] = [
  // ─── 1. Website Design & Development ─────────────────────────────────────
  {
    label: "Website Design & Development",
    slug: "website-design-development",
    homeCard: {
      title: "Future-Ready Website Design & Development",
      image: image1,
      mask: imgMask1,
      order: 1,
    },
    icon: "/images/tab-1.svg",
    heading: "Website Design & Development",
    heroSubDescription:
    "Tailored solutions designed to meet your business goals, engage your audience, and drive long-term growth.",
    heroDescription:
      "Your website is more than a digital presence—it's your most valuable business asset. At TechnoDeviser, we design and develop intelligent, high-performance websites that combine stunning design, seamless user experiences, and AI-powered innovation to help businesses attract customers, generate leads, and accelerate growth.",
    heroCta: "Let's build a website that works as hard as you do.",
    descriptions: [
      "Your website is often the first impression customers have of your business, making it one of your most valuable digital assets. We design and develop modern, responsive, and high-performing websites that strengthen your brand, build trust, generate leads, and deliver seamless user experiences across every device.",
      "From strategy and UI/UX design to custom development and launch, every website is tailored to your business goals. Whether it's a corporate website, eCommerce store, landing page, or custom web application, we create scalable, engaging digital experiences designed to convert visitors into customers.",
      "Built with performance, scalability, accessibility, security, and SEO best practices in mind, our websites are powered by modern technologies and AI-assisted workflows to accelerate development, improve efficiency, and ensure your business is ready for long-term growth.",
    ],
    offersLeft: [
      "Corporate Website Development",
      "Business Website Development",
      "Landing Page Development",
      "Custom Web Applications",
      "CMS Development",
      "WordPress Development",
    ],
    offersRight: [
      "Shopify Development",
      "Webflow Development",
      "Ecommerce Website Development",
      "Website Redesign",
      "UI/UX Website Design",
      "Website Maintenance",
    ],
    offerDescriptions: [
      "Establish a strong digital presence with a professionally designed corporate website. We create responsive, visually appealing websites that showcase your brand, communicate your expertise, and build credibility with clients and stakeholders.",
      "Grow your business with a custom website designed to attract, engage, and convert potential customers. Our business websites combine modern design, seamless navigation, mobile responsiveness, and SEO-friendly development to support your goals.",
      "Turn more visitors into leads with conversion-focused landing pages. We design fast-loading, visually engaging pages with compelling content, clear calls to action, and intuitive layouts that maximize your marketing campaign performance.",
      "Streamline your operations with powerful custom web applications tailored to your business requirements. From interactive dashboards to customer portals and workflow automation, we develop secure, scalable solutions that improve efficiency and productivity.",
      "Take complete control of your website content with a flexible content management system. We develop user-friendly, scalable CMS solutions that simplify content updates, streamline publishing, and support your evolving business needs.",
      "Build a powerful digital presence with custom WordPress development services. We create responsive, SEO-friendly WordPress websites with tailored themes, intuitive content management, optimized performance, and functionality designed around your business objectives.",
      "Launch and grow your online store with professional Shopify development services. We build visually engaging, conversion-focused Shopify stores featuring custom themes, seamless navigation, secure checkout experiences, and integrations that support ecommerce growth.",
      "Bring your brand to life with modern, visually impressive Webflow websites. We combine creative design, responsive layouts, smooth animations, and intuitive content management to deliver engaging digital experiences across devices.",
      "Transform your business into a successful online shopping destination with custom ecommerce website development. We create scalable online stores featuring intuitive product navigation, secure payment integration, streamlined checkout, and conversion-focused shopping experiences.",
      "Give your outdated website a modern transformation with our professional website redesign services. We improve visual appeal, navigation, mobile responsiveness, and user experience to strengthen your brand presence and increase conversions.",
      "Create meaningful digital experiences with professional UI/UX website design services. We focus on intuitive interfaces, thoughtful user journeys, accessible layouts, and engaging visual elements that make your website easier to use and navigate.",
      "Keep your website secure, updated, and performing at its best with reliable maintenance services. We handle regular updates, backups, security monitoring, bug fixes, and performance optimization to ensure a smooth experience for visitors.",
    ],
    whyTitle: "Why Modern Businesses Need AI-Powered Websites",
    whyParagraphs: [
      "Today's customers expect more than attractive designs. They expect websites that load instantly, personalize experiences, answer questions in real time, and guide them effortlessly toward taking action.",
       "By integrating AI into research, design, development, testing, and optimization, we create websites that are smarter, faster, and more effective. AI-powered workflows also reduce development time while maintaining exceptional quality, allowing your business to launch faster and adapt quickly to changing customer needs. Modern websites that prioritize performance, mobile responsiveness, accessibility, and user experience consistently deliver better engagement and higher conversions.",
    ],
    whyImage: "/images/ser-1.png",
    featuresTitle: "Everything Your Website Needs to Succeed",
    featuresLeft: [
      "Custom UI/UX Design",
      "Mobile-First Responsive Development",
      "AI-Powered Features & Automation",
      "SEO-Friendly Architecture",
      "Lightning-Fast Performance",
      "CMS Integration",
    ],
    featuresRight: [
      "API & Third-Party Integrations",
      "Analytics & Conversion Tracking",
      "Accessibility Best Practices",
      "Ongoing Maintenance & Support",
      "Future-Ready Scalable Architecture",
      "Secure Development Practices",
    ],
    featuresImage: "/images/ser-2.png",
    capabilitiesTitle: "AI-Powered Website Capabilities",
    capabilitiesDescription:
      "Enhance your website with AI-powered features that automate tasks, personalise experiences, and improve customer engagement.",
    capabilities: [
      {
        icon: "/images/solution-icon1.svg",
        title: "AI Chatbots",
        description:
          "Provide instant customer support, answer common questions, and engage visitors 24/7.",
      },
      {
        icon: "/images/solution-icon2.svg",
        title: "Smart Search",
        description:
          "Deliver relevant search results, personalised content, and product recommendations.",
      },
      {
        icon: "/images/solution-icon3.svg",
        title: "AI Content",
        description:
          "Generate pages, blogs, and product descriptions faster while maintaining brand consistency.",
      },
      {
        icon: "/images/solution-icon4.svg",
        title: "Automation & Insights",
        description:
          "Automate workflows, manage leads, and gain AI-powered insights to improve performance.",
      },
    ],
  },
  // {
  //   label: "Mobile App Development",
  //   slug: "mobile-app-development",
  //   icon: "/images/tab-1.svg",
  //   heading: "Mobile App Development",
  //   heroDescription:
  //     "Improving Your Business through Exceptional Apps",
  //   heroCta: "Let's build a website that works as hard as you do.",
  //   descriptions: [
  //     "Your website is often the first impression customers have of your business, making it one of your most valuable digital assets. We design and develop modern, responsive, and high-performing websites that strengthen your brand, build trust, generate leads, and deliver seamless user experiences across every device.",
  //     "From strategy and UI/UX design to custom development and launch, every website is tailored to your business goals. Whether it's a corporate website, eCommerce store, landing page, or custom web application, we create scalable, engaging digital experiences designed to convert visitors into customers.",
  //     "Built with performance, scalability, accessibility, security, and SEO best practices in mind, our websites are powered by modern technologies and AI-assisted workflows to accelerate development, improve efficiency, and ensure your business is ready for long-term growth.",
  //   ],
  //   offersLeft: [
  //     "Corporate Website Development",
  //     "Business Websites",
  //     "Landing Pages",
  //     "Custom Web Applications",
  //     "CMS Development",
  //   ],
  //   offersRight: [
  //     "WordPress Development",
  //     "Shopify Development",
  //     "Webflow Development",
  //     "Website Redesign",
  //     "Website Maintenance",
  //   ],
  //   whyTitle: "Why Choose Us for Your App Development?",
  //   whyParagraphs: [
  //     "We work in flexible and fast cycles, keeping you in the loop and ensuring the final product suits your needs. We have skilled professionals who know how to turn your ideas into successful apps. Our designs are all about creating the best possible experience for your users.",
  //   ],
  //   whyImage: "/images/robot_img-lt.png",
  //   featuresTitle: "Everything Your Website Needs to Succeed",
  //   featuresLeft: [
  //     "Custom UI/UX Design",
  //     "Mobile-First Responsive Development",
  //     "AI-Powered Features & Automation",
  //     "SEO-Friendly Architecture",
  //     "Lightning-Fast Performance",
  //     "CMS Integration",
  //   ],
  //   featuresRight: [
  //     "API & Third-Party Integrations",
  //     "Analytics & Conversion Tracking",
  //     "Accessibility Best Practices",
  //     "Ongoing Maintenance & Support",
  //     "Future-Ready Scalable Architecture",
  //     "Secure Development Practices",
  //   ],
  //   featuresImage: "/images/Future Powered.png",
  //   capabilitiesTitle: "AI-Powered Website Capabilities",
  //   capabilitiesDescription:
  //     "Enhance your website with AI-powered features that automate tasks, personalise experiences, and improve customer engagement.",
  //   capabilities: [
  //     {
  //       icon: "/images/solution-icon1.svg",
  //       title: "AI Chatbots",
  //       description:
  //         "Provide instant customer support, answer common questions, and engage visitors 24/7.",
  //     },
  //     {
  //       icon: "/images/solution-icon2.svg",
  //       title: "Smart Search",
  //       description:
  //         "Deliver relevant search results, personalised content, and product recommendations.",
  //     },
  //     {
  //       icon: "/images/solution-icon3.svg",
  //       title: "AI Content",
  //       description:
  //         "Generate pages, blogs, and product descriptions faster while maintaining brand consistency.",
  //     },
  //     {
  //       icon: "/images/solution-icon4.svg",
  //       title: "Automation & Insights",
  //       description:
  //         "Automate workflows, manage leads, and gain AI-powered insights to improve performance.",
  //     },
  //   ],
  // },
  // ─── 2. UI/UX & Graphics Design ──────────────────────────────────────────
  {
    label: "UI/UX & Graphics Design",
    slug: "ui-ux-graphics-design",
    homeCard: {
      title: "UI/UX & Graphics",
      image: image2,
      mask: imgMask2,
      order: 2,
    },
    icon: "/images/tab-1.svg",
    heading: "UI/UX & Graphics Design",
    heroSubDescription:
  "Build powerful mobile experiences that connect with your customers, simplify operations, and support business growth.",
    heroDescription:
      "Great design is more than aesthetics — it's how people feel when they interact with your brand. We craft intuitive, visually compelling interfaces that guide users effortlessly, reduce friction, and turn browsers into buyers.",
    heroCta: "Let's design experiences your users will love.",
    descriptions: [
      "Great design is more than aesthetics—it's how users feel when they interact with your brand. We craft intuitive, visually compelling interfaces that guide users effortlessly, reduce friction, and turn browsers into buyers.",
      "Our design process begins with deep user research, competitive analysis, and wireframing before a single pixel is placed. Every decision is grounded in UX principles and your brand identity.",
      "From mobile apps to enterprise dashboards, we deliver pixel-perfect designs that are accessible, responsive, and built to perform across all devices and screen sizes.",
    ],
    offersLeft: [
      "UI/UX Design",
      "Wireframing & Prototyping",
      "Mobile App Design",
      "Dashboard & Admin Design",
      "User Research & Testing",
      "Design Systems & Components",
    ],
    offersRight: [
      "Brand Identity Design",
      "Logo Design",
      "Marketing Collateral",
      "Social Media Graphics",
      "Presentation Design",
      "Motion Graphics & Animation",
    ],
    offerDescriptions: [
      "Create intuitive digital experiences that make every interaction feel effortless. Our UI/UX design services combine clear navigation, thoughtful layouts, accessible interfaces, and user-focused journeys to help businesses engage visitors and improve conversions.",
      "Visualize your website or application before development begins. We transform ideas into structured wireframes and interactive prototypes, helping you validate user flows, refine page layouts, and identify usability improvements early in the design process.",
      "Deliver seamless mobile experiences with user-focused app design services. We create visually appealing interfaces, intuitive navigation, and engaging interactions that simplify complex features, improve usability, and keep users connected with your mobile application.",
      "Transform complex data into clear, easy-to-manage digital interfaces. We design intuitive dashboards and admin panels with organized layouts, interactive visualizations, and user-friendly navigation that help businesses monitor performance, manage operations, and improve productivity.",
      "Make smarter design decisions by understanding your audience's needs and behavior. Our user research and usability testing services identify pain points, evaluate interactions, and uncover opportunities to improve accessibility, engagement, and overall user satisfaction.",
      "Build consistent digital experiences with scalable design systems and reusable UI components. We establish typography, color palettes, interface patterns, and design guidelines that streamline collaboration, maintain brand consistency, and simplify future product updates.",
      "Build a distinctive brand identity that connects with your target audience. We develop cohesive visual identities through strategic color palettes, typography, graphic styles, and brand guidelines that communicate your values and establish a recognizable business presence.",
      "Make a memorable first impression with a professionally designed logo that reflects your brand's personality. We create distinctive, versatile logo designs that communicate your business identity and maintain visual consistency across digital platforms and printed materials.",
      "Strengthen your marketing communication with professionally designed promotional materials. From brochures and flyers to business profiles and digital assets, we create visually engaging marketing collateral that reinforces your brand identity and communicates your message effectively.",
      "Capture attention and strengthen brand recognition with creative social media graphics. We design engaging posts, carousels, stories, and promotional visuals tailored to your audience, helping your business maintain a consistent and professional presence across social platforms.",
      "Communicate your ideas with confidence through visually compelling business presentations. We design professional pitch decks, corporate presentations, and sales materials with clear layouts, engaging graphics, and consistent branding that make complex information easier to understand.",
      "Bring your brand stories to life with engaging motion graphics and animation. We create animated visuals, transitions, and interactive design elements that communicate complex ideas, capture audience attention, and enhance digital marketing and brand experiences.",
    ],
    whyTitle: "Why Great Design Is a Business Advantage",
    whyParagraphs: [
      "In a crowded digital marketplace, first impressions happen in milliseconds. Poor design signals a lack of professionalism, erodes trust, and sends potential customers straight to a competitor.",
      "Investing in thoughtful UI/UX design means investing in every interaction your customers have with your brand. Our AI-assisted design process uncovers user behaviour patterns, validates ideas quickly, and helps us make smarter decisions — resulting in interfaces that not only look exceptional but perform measurably better across every key metric.",
    ],
    whyImage: "/images/ser-3.png",
    featuresTitle: "Everything Your Design Project Needs to Succeed",
    featuresLeft: [
      "User Research & Persona Development",
      "Wireframing & Interactive Prototyping",
      "Mobile-First UI Design",
      "Brand-Aligned Visual Systems",
      "Accessibility-Compliant Interfaces",
      "Design Handoff & Developer Specs",
    ],
    featuresRight: [
      "Responsive Layouts for All Devices",
      "Design System & Component Libraries",
      "Usability Testing & Iteration",
      "Motion & Micro-Interaction Design",
      "Print & Marketing Collateral",
      "Ongoing Design Support",
    ],
    featuresImage: "/images/ser-4.png",
    capabilitiesTitle: "AI-Powered Design Capabilities",
    capabilitiesDescription:
      "Accelerate your design workflow with AI tools that validate ideas faster, surface user insights, and ensure every interface decision is grounded in data.",
    capabilities: [
      {
        icon: "/images/solution-icon1.svg",
        title: "AI Wireframing",
        description:
          "Generate rapid wireframe variants based on user flows, reducing ideation time from days to hours.",
      },
      {
        icon: "/images/solution-icon2.svg",
        title: "Heatmap Analysis",
        description:
          "Use AI-driven heatmaps and scroll maps to validate UX decisions before a single line of code is written.",
      },
      {
        icon: "/images/solution-icon3.svg",
        title: "Design Personalisation",
        description:
          "Deliver adaptive interfaces that adjust layouts and content based on user behaviour and preferences.",
      },
      {
        icon: "/images/solution-icon4.svg",
        title: "Accessibility Automation",
        description:
          "Automatically flag and resolve contrast, focus, and screen reader issues throughout the design process.",
      },
    ],
  },

  // ─── 3. SEO & Digital Growth ──────────────────────────────────────────────
  {
    label: "SEO & Digital Growth",
    slug: "seo-digital-growth",
    homeCard: {
      title: "SEO & Digital Growth",
      image: image3,
      mask: imgMask3,
      order: 3,
    },
    icon: "/images/tab-1.svg",
    heading: "SEO & Digital Growth",
    heroSubDescription:
  "Build powerful mobile experiences that connect with your customers, simplify operations, and support business growth.",
    heroDescription:
      "Visibility drives growth. We help your business climb search rankings, attract qualified traffic, and convert more visitors with a comprehensive SEO and digital growth strategy built entirely around your goals.",
    heroCta: "Let's grow your organic presence together.",
    descriptions: [
      "Visibility drives growth. We help your business climb search rankings, attract qualified traffic, and convert more visitors with a comprehensive SEO and digital growth strategy built around your goals.",
      "Our AI-powered keyword research, technical audits, and content strategies are designed to sustainably grow your organic presence—while reducing your reliance on paid channels over time.",
      "We track every metric that matters, continuously refining your strategy with real data so that every effort compounds into long-term, measurable results.",
    ],

      offersLeft: [
        "Technical SEO Audits",
        "Keyword Research & Strategy",
        "On-Page Optimisation",
        "Link Building",
        "Local SEO",
        "Content Marketing",
      ],

      offersRight: [
        "Conversion Rate Optimisation",
        "Analytics & Reporting",
        "Competitor Analysis",
        "E-commerce SEO",
        "AI Search Optimization (AEO & GEO)",
        "SEO Migration & Recovery",
      ],

    whyTitle: "Why SEO Is Still the Highest-ROI Digital Channel",
    whyParagraphs: [
      "Paid ads stop the moment you stop paying. SEO compounds — every piece of optimised content, every quality backlink, and every technical improvement continues working for you around the clock, long after it's published.",
      "Businesses that invest in SEO consistently outperform their competitors in organic visibility, lead quality, and cost-per-acquisition. Our AI-powered approach accelerates results by identifying the highest-value opportunities faster, helping you build lasting authority in your market while your paid spend goes further.",
    ],
    whyImage: "/images/ser-5.png",
    featuresTitle: "Everything Your SEO Strategy Needs to Succeed",
    featuresLeft: [
      "Full Technical SEO Audit",
      "AI-Powered Keyword Research",
      "On-Page Content Optimisation",
      "Schema Markup & Structured Data",
      "Core Web Vitals Optimisation",
      "Local & Map Pack SEO",
    ],
    featuresRight: [
      "High-Authority Link Building",
      "Competitor Gap Analysis",
      "Content Strategy & Creation",
      "E-commerce SEO",
      "Analytics & Monthly Reporting",
      "Conversion Rate Optimisation",
    ],

    offerDescriptions: [
      "Identify and resolve technical issues affecting your website's search performance. We analyze crawlability, indexing, site architecture, Core Web Vitals, structured data, redirects, and canonical tags to improve search engine accessibility and overall website health.",
      "Reach the right audience with a keyword strategy built around search intent and business goals. We identify valuable search terms, analyze keyword opportunities, and develop targeted strategies that attract relevant organic traffic and potential customers.",
      "Improve your website's search visibility with comprehensive on-page SEO services. We optimize meta titles, descriptions, headings, content structure, internal linking, and image attributes to strengthen keyword relevance, enhance user experience, and support organic rankings.",
      "Build your website's authority with ethical, quality-focused link-building strategies. We identify relevant backlink opportunities, develop link-worthy content, and conduct targeted outreach to earn credible links that strengthen your online reputation and support sustainable organic growth.",
      "Connect with nearby customers through targeted local SEO services. We optimize Google Business Profiles, local landing pages, business listings, and location-specific keywords to improve your visibility in local search results and Google Maps.",
      "Attract, educate, and engage your audience with strategic content marketing services. We create informative blog posts, service pages, industry guides, and SEO-focused resources that address customer needs, demonstrate expertise, and encourage meaningful engagement.",
      "Turn more website visitors into valuable leads and customers with conversion rate optimisation. We analyze user behavior, improve landing pages, refine calls to action, and optimize conversion paths to maximize the value of your existing traffic.",
      "Make informed marketing decisions with accurate analytics and performance reporting. We monitor organic traffic, keyword visibility, user engagement, conversions, and other important metrics using analytics tools to measure progress and identify new growth opportunities.",
      "Stay competitive with detailed SEO competitor analysis. We evaluate competing websites, keyword strategies, backlink profiles, content performance, and search visibility to identify market gaps, uncover new opportunities, and develop a stronger organic growth strategy.",
      "Increase your online store's search visibility with tailored ecommerce SEO services. We optimize product pages, category structures, technical SEO, internal linking, and product schema to help shoppers discover relevant products and improve organic sales opportunities.",
      "Prepare your business for AI-powered search with answer engine and generative engine optimization strategies. We improve content clarity, topical authority, structured information, and brand credibility to support discoverability across AI search experiences and traditional search engines.",
      "Protect your organic visibility during website redesigns, domain changes, and platform migrations. We plan SEO-friendly redirects, validate technical configurations, monitor search performance, and identify traffic-loss issues to minimize disruption and support long-term recovery."
    ],

    featuresImage: "/images/ser-2.png",
    capabilitiesTitle: "AI-Powered SEO Capabilities",
    capabilitiesDescription:
      "Leverage machine learning and AI-driven analysis to identify ranking opportunities faster, optimise content smarter, and outperform competitors in search.",
    capabilities: [
      {
        icon: "/images/solution-icon1.svg",
        title: "AI Keyword Intelligence",
        description:
          "Uncover high-value, low-competition keywords and topic clusters that manual research consistently misses.",
      },
      {
        icon: "/images/solution-icon2.svg",
        title: "Content Optimisation",
        description:
          "AI scoring and recommendations ensure every page is structured to rank and convert effectively.",
      },
      {
        icon: "/images/solution-icon3.svg",
        title: "Technical Auditing",
        description:
          "Automated crawls detect issues across Core Web Vitals, indexability, and structured data in real time.",
      },
      {
        icon: "/images/solution-icon4.svg",
        title: "Predictive Ranking",
        description:
          "Machine learning models forecast ranking movements and flag opportunities before competitors act on them.",
      },
    ],
  },

  // ─── 4. AI Social Media Marketing ────────────────────────────────────────
  {
    label: "AI Social Media Marketing",
    slug: "ai-social-media-marketing",
    homeCard: {
      title: "AI Social Media Marketing",
      image: image4,
      mask: imgMask4,
      order: 4,
    },
    icon: "/images/tab-1.svg",
    heading: "AI Social Media Marketing",
    heroSubDescription:
  "Build powerful mobile experiences that connect with your customers, simplify operations, and support business growth.",
    heroDescription:
      "Social media is your most direct channel to your audience. We combine creative strategy with AI-powered tools to build meaningful engagement, grow your following, and drive real business outcomes — consistently.",
    heroCta: "Let's build a social presence that converts.",
    descriptions: [
      "Social media is your most direct channel to your audience. We combine creative strategy with AI-powered tools to build meaningful engagement, grow your following, and drive real business outcomes.",
      "Our team crafts platform-specific content strategies, schedules posts at optimal times, and uses audience intelligence to ensure every piece of content reaches the right people at the right moment.",
      "From organic growth to viral campaigns, we manage your social presence with a focus on building genuine community and brand loyalty that converts.",
    ],
    offersLeft: [
      "Social Media Strategy",
      "Content Creation & Scheduling",
      "Community Management",
      "Influencer Outreach",
      "Social Media Audits",
      "AI-Powered Targeting",
    ],
    offersRight: [
      "Campaign Management",
      "Performance Analytics",
      "Platform Setup & Optimisation",
      "Trend Monitoring",
      "Short-Form Video & Reels Marketing",
      "Social Commerce & Lead Generation",
    ],
    offerDescriptions: [
      "Build a stronger online presence with a data-driven social media marketing strategy. We analyze your audience, competitors, and platform performance to develop targeted content plans that strengthen brand awareness, encourage engagement, and support measurable business growth.",
      "Keep your audience engaged with creative, consistent, and platform-specific social media content. We develop compelling posts, captions, graphics, and content calendars while using AI-assisted insights to refine publishing schedules and improve audience engagement.",
      "Build meaningful relationships with your audience through proactive social media community management. We help manage comments, messages, and brand interactions while monitoring audience feedback to strengthen customer connections, encourage conversations, and maintain a positive online presence.",
      "Expand your brand's reach through strategic influencer marketing and creator collaborations. We identify relevant influencers, evaluate audience alignment, coordinate partnership opportunities, and develop campaigns that introduce your products or services to engaged communities.",
      "Discover opportunities to improve your social media performance with a comprehensive account audit. We evaluate profile optimization, content quality, audience engagement, competitor activity, and existing strategies to identify weaknesses and create actionable recommendations for growth.",
      "Reach more relevant audiences with AI-assisted research and data-driven targeting strategies. We analyze audience interests, engagement patterns, and campaign insights to refine audience segments, personalize messaging, and improve the effectiveness of social media advertising campaigns.",
      "Execute effective social media campaigns with strategic planning, creative development, and ongoing optimization. We coordinate organic and paid campaigns across relevant platforms, monitor performance, test messaging, and refine strategies to support your marketing objectives.",
      "Understand what drives your social media success with detailed performance analytics and reporting. We track audience growth, engagement, reach, website traffic, and conversions to evaluate campaign effectiveness, identify improvement opportunities, and guide future marketing decisions.",
      "Establish a professional brand presence across major social media platforms. We optimize business profiles, account information, visual branding, and essential platform settings to improve discoverability, maintain consistency, and create a seamless experience for potential customers.",
      "Stay relevant with proactive social media trend monitoring and audience intelligence. We analyze emerging content formats, industry conversations, trending topics, and competitor activity to identify timely opportunities for engaging content and stronger brand visibility.",
      "Capture attention with engaging short-form video content designed for Instagram Reels, TikTok, Facebook, and YouTube Shorts. We develop creative concepts, video strategies, and platform-specific content that strengthens brand storytelling, encourages engagement, and expands audience reach.",
      "Turn social media engagement into valuable business opportunities with targeted social commerce and lead-generation strategies. We optimize customer journeys, develop conversion-focused campaigns, and connect social platforms with product discovery, enquiries, and purchasing opportunities.",
    ],
    whyTitle: "Why AI-Powered Social Media Marketing Outperforms Traditional Approaches",
    whyParagraphs: [
      "Social media algorithms constantly evolve, audiences shift, and content formats that worked last quarter may underperform today. Businesses relying on guesswork and manual effort fall behind those using data and automation.",
      "AI-powered social media marketing means every post, every targeting decision, and every campaign is backed by real behavioural insights. We use machine learning to identify your best-performing content types, optimal posting windows, and highest-value audience segments — so your brand consistently reaches the right people with the right message at exactly the right moment.",
    ],
    whyImage: "/images/ser-6.png",
    featuresTitle: "Everything Your Social Media Marketing Needs to Succeed",
    featuresLeft: [
      "AI-Driven Audience Targeting",
      "Platform-Specific Content Strategy",
      "Automated Post Scheduling",
      "Influencer Identification & Outreach",
      "Community Management",
      "Social Listening & Trend Monitoring",
    ],
    featuresRight: [
      "Paid Social Campaign Management",
      "A/B Testing for Creatives & Copy",
      "Real-Time Performance Analytics",
      "Cross-Platform Campaign Coordination",
      "Brand Voice Development",
      "Monthly Strategy Reviews",
    ],
    featuresImage: "/images/ser-7.png",
    capabilitiesTitle: "AI-Powered Social Media Capabilities",
    capabilitiesDescription:
      "Put AI at the centre of your social media strategy to create smarter content, reach better audiences, and generate measurable results at scale.",
    capabilities: [
      {
        icon: "/images/solution-icon1.svg",
        title: "AI Content Generation",
        description:
          "Produce on-brand captions, hashtags, and creative briefs at scale without sacrificing quality or authenticity.",
      },
      {
        icon: "/images/solution-icon2.svg",
        title: "Audience Intelligence",
        description:
          "AI analyses follower behaviour and engagement patterns to pinpoint your highest-value audience segments.",
      },
      {
        icon: "/images/solution-icon3.svg",
        title: "Optimal Scheduling",
        description:
          "Machine learning determines the best times to post for each platform and audience segment automatically.",
      },
      {
        icon: "/images/solution-icon4.svg",
        title: "Sentiment Monitoring",
        description:
          "Real-time AI tracking surfaces brand mentions, sentiment shifts, and viral trends before they escalate.",
      },
    ],
  },

  // ─── 5. Web Hosting & Maintenance ────────────────────────────────────────
  {
    label: "Web Hosting & Maintenance",
    slug: "web-hosting-maintenance",
    homeCard: {
      title: "Web Hosting & Maintenance",
      image: image6,
      mask: imgMask6,
      order: 6,
    },
    icon: "/images/tab-1.svg",
    heading: "Web Hosting & Maintenance",
    heroSubDescription:
  "Build powerful mobile experiences that connect with your customers, simplify operations, and support business growth.",
    heroDescription:
      "Your website needs a reliable home and a proactive team behind it. We provide secure, fast, and scalable hosting solutions backed by 24/7 monitoring, regular maintenance, and expert support — so you can focus on running your business.",
    heroCta: "Let's keep your website fast, secure, and always online.",
    descriptions: [
      "Your website needs a reliable home and a proactive team to keep it running at peak performance. We provide secure, fast, and scalable hosting solutions backed by 24/7 monitoring and expert support.",
      "Our maintenance plans cover everything from security patches and plugin updates to performance optimisation and regular backups—so you never have to worry about downtime or vulnerabilities.",
      "Whether you need managed hosting for a WordPress site or a high-availability cloud environment for a custom application, we tailor the infrastructure to your exact needs.",
    ],
    offersLeft: [
      "Managed Web Hosting",
      "Cloud Hosting (AWS / GCP)",
      "Domain Management",
      "SSL Certificate Management",
      "Daily Backups",
      "Uptime Monitoring",
    ],
    offersRight: [
      "Security Patching",
      "CMS & Plugin Updates",
      "Performance Optimisation",
      "Website Migration & Deployment",
      "Disaster Recovery & Restoration",
      "Emergency Support",
    ],
    offerDescriptions: [
      "Keep your website running smoothly with secure and reliable managed web hosting services. We handle server configuration, resource monitoring, hosting maintenance, and technical support to deliver stable website performance while reducing your infrastructure management responsibilities.",
      "Scale your digital infrastructure with flexible cloud hosting solutions powered by AWS and Google Cloud. We configure and manage cloud environments with optimized resources, security controls, and scalable architecture to support your website's changing performance requirements.",
      "Simplify your online operations with professional domain and DNS management. We assist with domain renewals, DNS configuration, domain transfers, and technical troubleshooting to maintain accurate domain settings and support uninterrupted website accessibility.",
      "Protect your website and customer information with professional SSL certificate management. We handle certificate installation, configuration, renewal monitoring, and troubleshooting to maintain encrypted connections, support browser trust, and reduce certificate-related website interruptions.",
      "Safeguard your website files, databases, and essential business information with automated daily backups. We establish reliable backup schedules, verify backup integrity, and maintain recovery procedures to help restore your website after unexpected technical issues or data loss.",
      "Stay informed about your website's availability with proactive uptime monitoring services. We monitor website accessibility, track server performance, investigate downtime alerts, and identify potential issues to support reliable access and minimize unnecessary service disruptions.",
      "Strengthen your website's protection with regular security patches and vulnerability management. We review security updates, address known software weaknesses, and apply appropriate fixes to reduce exposure to cyber threats while maintaining website stability.",
      "Keep your website secure and compatible with professional CMS and plugin maintenance. We manage software updates, check plugin compatibility, address update-related issues, and review essential website functionality to maintain a dependable user experience.",
      "Improve website speed and responsiveness with targeted performance optimisation services. We analyze loading times, optimize caching, review image delivery, and refine server configurations to improve Core Web Vitals and create smoother browsing experiences.",
      "Move your website to a new hosting environment with carefully planned migration services. We handle website files, databases, server configuration, deployment checks, and DNS coordination while working to minimize downtime and protect existing functionality.",
      "Prepare your business for unexpected website failures with structured disaster recovery solutions. We develop restoration procedures, validate backup availability, troubleshoot critical incidents, and help recover website functionality following data corruption, security breaches, or infrastructure failures.",
      "Resolve urgent website issues with responsive emergency technical support. Our team investigates website outages, server errors, security incidents, and unexpected malfunctions to identify the cause, restore essential functionality, and reduce operational disruption.",
    ],
    whyTitle: "Why Reliable Hosting & Maintenance Is a Business-Critical Investment",
    whyParagraphs: [
      "A slow or unavailable website costs you more than lost traffic — it costs you credibility. Research consistently shows that even a one-second delay in page load time can reduce conversions by up to 7%, and unplanned downtime can permanently damage customer trust.",
      "Professional hosting and ongoing maintenance ensure your site remains fast, secure, and available 24/7. Regular updates, proactive security monitoring, and performance tuning don't just prevent problems — they actively improve your search rankings, user experience, and bottom line.",
    ],
    whyImage: "/images/ser-1.png",
    featuresTitle: "Everything Your Hosting & Maintenance Plan Needs to Succeed",
    featuresLeft: [
      "Managed Cloud Hosting (AWS / GCP)",
      "99.9% Uptime SLA",
      "Daily Automated Backups",
      "SSL Certificate Management",
      "CDN & Global Performance Optimisation",
      "Staging Environment Setup",
    ],
    featuresRight: [
      "24/7 Uptime Monitoring & Alerts",
      "Security Patching & Hardening",
      "CMS & Plugin Updates",
      "Domain & DNS Management",
      "Monthly Performance Reports",
      "Emergency Response Support",
    ],
    featuresImage: "/images/ser-4.png",
    capabilitiesTitle: "AI-Powered Hosting & Maintenance Capabilities",
    capabilitiesDescription:
      "Move beyond reactive maintenance with AI-driven monitoring and automation that detects, diagnoses, and resolves issues before they affect your users.",
    capabilities: [
      {
        icon: "/images/solution-icon1.svg",
        title: "Predictive Monitoring",
        description:
          "AI detects anomalies in traffic, uptime, and server performance before they become outages.",
      },
      {
        icon: "/images/solution-icon2.svg",
        title: "Automated Updates",
        description:
          "Smart scheduling ensures CMS, plugins, and dependencies are updated safely without disrupting live traffic.",
      },
      {
        icon: "/images/solution-icon3.svg",
        title: "Security Intelligence",
        description:
          "AI-powered threat detection identifies vulnerabilities and malicious patterns in real time.",
      },
      {
        icon: "/images/solution-icon4.svg",
        title: "Performance Optimisation",
        description:
          "Continuous AI analysis of load times, caching, and CDN configuration to keep your site running at peak speed.",
      },
    ],
  },

  // ─── 6. Social Media Management ──────────────────────────────────────────
  {
    label: "Social Media Management",
    slug: "social-media-management",
    homeCard: {
      title: "Social Media Management",
      image: image7,
      mask: imgMask7,
      order: 7,
    },
    icon: "/images/tab-1.svg",
    heading: "Social Media Management",
    heroSubDescription:
  "Build powerful mobile experiences that connect with your customers, simplify operations, and support business growth.",
    heroDescription:
      "Consistent, high-quality social media takes time and expertise. We handle every aspect of your social channels — from content planning and creation to publishing and community engagement — so your brand shows up at its best, every day.",
    heroCta: "Let's make your brand impossible to scroll past.",
    descriptions: [
      "Consistent, high-quality social media presence takes time and expertise. We handle every aspect of your social channels—from content planning and creation to publishing and community engagement.",
      "Using AI-assisted tools, we identify the best content formats, posting times, and messaging angles for each platform, ensuring your brand always shows up at its best.",
      "Our monthly reports give you full visibility into growth, engagement, and ROI, with actionable insights to continuously sharpen your strategy.",
    ],
    offersLeft: [
      "Multi-Platform Management",
      "Content Calendar Planning",
      "Copywriting & Visuals",
      "Hashtag & Trend Research",
      "Audience Engagement",
      "Profile Optimisation",
    ],
    offersRight: [
      "Competitor Benchmarking",
      "Story & Reel Production",
      "Monthly Reporting",
      "Brand Voice Development",
      "Social Listening & Brand Monitoring",
      "User-Generated Content Management",
    ],
    offerDescriptions: [
      "Maintain a consistent and professional presence across your social media channels. We manage content publishing, account activity, and platform-specific communication strategies to strengthen brand visibility, improve audience engagement, and keep your business active online.",
      "Stay organized with strategically developed social media content calendars. We plan engaging posts, promotional campaigns, seasonal content, and publishing schedules that align with your brand messaging, audience interests, and long-term marketing objectives.",
      "Capture your audience's attention with compelling social media copywriting and professional visual content. We create engaging captions, branded graphics, and platform-specific creatives that communicate your message clearly and maintain a recognizable brand identity.",
      "Keep your content relevant with targeted hashtag research and social media trend analysis. We identify industry conversations, emerging content formats, and audience interests to improve content discoverability and develop timely, engaging social media posts.",
      "Build stronger customer relationships through active social media audience engagement. We manage comments, monitor conversations, respond to routine enquiries, and encourage meaningful interactions that strengthen brand trust and support a positive online community.",
      "Create a stronger first impression with professionally optimized social media profiles. We refine account bios, profile images, business details, links, and calls to action to improve brand consistency, discoverability, and the overall user experience.",
      "Understand your competitive landscape with detailed social media competitor analysis. We evaluate competitors' content strategies, posting patterns, audience engagement, and creative approaches to uncover opportunities for differentiation and improve your social media performance.",
      "Bring your brand to life with engaging Instagram Stories, Reels, and short-form video content. We develop creative concepts, video scripts, visual storytelling, and platform-ready content that captures attention and encourages audience interaction.",
      "Track your social media performance with clear, actionable monthly reports. We evaluate audience growth, reach, engagement, content performance, and relevant website activity to measure progress, identify opportunities, and guide ongoing strategy improvements.",
      "Create a distinctive brand personality with a consistent social media communication style. We develop tone-of-voice guidelines, messaging frameworks, and content standards that reflect your brand values and maintain authenticity across different social platforms.",
      "Stay connected to important conversations about your business with proactive social listening and brand monitoring. We track relevant mentions, audience feedback, and industry discussions to identify emerging opportunities, address concerns, and support brand reputation.",
      "Build authenticity through customer-created content and community contributions. We identify relevant user-generated posts, coordinate content permissions, organize approved submissions, and incorporate authentic customer experiences into your social media strategy to strengthen audience trust.",
    ],
    whyTitle: "Why Consistent Social Media Management Drives Long-Term Brand Growth",
    whyParagraphs: [
      "Inconsistent posting, generic content, and slow community responses quietly erode brand trust. Audiences notice when a brand goes quiet or fails to engage — and they move on to competitors who show up reliably.",
      "A professionally managed social media presence builds compounding brand equity. Every piece of high-quality content, every timely reply, and every strategic campaign strengthens your audience relationship and extends your organic reach. We handle the complexity so your brand always shows up professionally, consistently, and authentically.",
    ],
    whyImage: "/images/ser-3.png",
    featuresTitle: "Everything Your Social Media Management Needs to Succeed",
    featuresLeft: [
      "Multi-Platform Account Management",
      "Monthly Content Calendar Planning",
      "Professional Copywriting & Visuals",
      "Story & Short-Form Video Production",
      "Hashtag & Trend Research",
      "Audience Engagement & Replies",
    ],
    featuresRight: [
      "Profile Setup & Optimisation",
      "Competitor Benchmarking",
      "Paid Boost Management",
      "Influencer Collaboration Support",
      "Monthly Analytics Reporting",
      "Brand Voice & Tone Guidelines",
    ],
    featuresImage: "/images/ser-2.png",
    capabilitiesTitle: "AI-Powered Social Management Capabilities",
    capabilitiesDescription:
      "Run a smarter social media operation with AI tools that handle the heavy lifting — from content creation to community management and performance analysis.",
    capabilities: [
      {
        icon: "/images/solution-icon1.svg",
        title: "Smart Content Planning",
        description:
          "AI analyses top-performing content across your industry to inform your calendar and creative direction.",
      },
      {
        icon: "/images/solution-icon2.svg",
        title: "Auto-Engagement",
        description:
          "Intelligent response suggestions help your team reply faster and maintain consistent brand voice at scale.",
      },
      {
        icon: "/images/solution-icon3.svg",
        title: "Performance Forecasting",
        description:
          "Predictive analytics show which content formats and topics will drive the most engagement before publishing.",
      },
      {
        icon: "/images/solution-icon4.svg",
        title: "Competitor Benchmarking",
        description:
          "Automated competitive analysis tracks rivals' social activity and surfaces gaps you can capitalise on.",
      },
    ],
  },

  // ─── 7. Data Analysis & Business Consulting ───────────────────────────────
  {
    label: "Data Analysis & Business Consulting",
    slug: "data-analysis-business-consulting",
    homeCard: {
      title: "Data Analysis & Business Consulting",
      image: image8,
      mask: imgMask8,
      order: 8,
    },
    icon: "/images/tab-1.svg",
    heading: "Data Analysis & Business Consulting",
    heroSubDescription:
  "Build powerful mobile experiences that connect with your customers, simplify operations, and support business growth.",
    heroDescription:
      "Data is only valuable when it drives action. We help you collect, structure, and analyse the right data to uncover insights that lead to smarter business decisions, stronger strategies, and faster growth.",
    heroCta: "Let's turn your data into your competitive advantage.",
    descriptions: [
      "Data is only valuable when it drives action. We help you collect, structure, and analyse the right data to uncover insights that lead to smarter business decisions and faster growth.",
      "Our consulting engagements go beyond reporting—we work alongside your team to interpret findings, identify opportunities, and build the processes that turn intelligence into competitive advantage.",
      "From setting up analytics infrastructure to delivering boardroom-ready strategic reports, we bridge the gap between raw data and clear direction.",
    ],
    offersLeft: [
      "Analytics Infrastructure Setup",
      "Google Analytics 4 (GA4) Setup",
      "KPI Framework Design",
      "Custom Dashboard Creation",
      "Data Visualisation",
      "Reporting & Insights",
    ],
    offersRight: [
      "Market Research & Analysis",
      "Competitor Intelligence",
      "Funnel & Cohort Analysis",
      "Business Strategy Consulting",
      "Growth Roadmapping",
      "Forecasting & Scenario Planning",
    ],
    offerDescriptions: [
      "Build a reliable foundation for smarter business decisions with structured analytics infrastructure. We connect data sources, configure tracking systems, define important events, and establish data quality checks to help your team access accurate, consistent, and actionable information.",
      "Understand how visitors interact with your website through professional Google Analytics 4 implementation. We configure event tracking, key actions, conversion measurement, and reporting to deliver meaningful insights into user behaviour and digital marketing performance.",
      "Measure what matters with a structured key performance indicator framework. We identify business-critical metrics, establish meaningful performance benchmarks, and develop tracking systems that help teams evaluate progress, identify improvement opportunities, and stay aligned with strategic objectives.",
      "Make complex business information easier to understand with interactive, customized dashboards. We combine relevant data sources, highlight essential performance metrics, and create intuitive reporting interfaces that help your team monitor progress and make informed decisions.",
      "Transform complex datasets into meaningful visual stories with professional data visualisation services. We develop interactive charts, graphs, and visual reports that reveal trends, simplify performance analysis, and make important business information easier to interpret and communicate.",
      "Make confident decisions with comprehensive business reporting and actionable performance insights. We consolidate important metrics, evaluate business trends, and develop clear reports that highlight performance changes, emerging opportunities, and recommendations for continuous improvement.",
      "Discover valuable business opportunities with comprehensive market research and industry analysis. We evaluate customer behaviour, market demand, emerging trends, and industry developments to provide actionable insights that support informed investments, competitive positioning, and strategic planning.",
      "Strengthen your competitive position with detailed competitor intelligence and market benchmarking. We analyze competing businesses, digital strategies, market positioning, and performance indicators to uncover strategic gaps, identify opportunities, and support more effective business decisions.",
      "Understand customer journeys and identify opportunities to improve conversions and retention. We analyze conversion funnels, customer segments, and behavioural patterns to uncover friction points, evaluate engagement trends, and develop data-backed recommendations for improving customer experiences.",
      "Turn business challenges into strategic growth opportunities with data-informed consulting services. We evaluate operational performance, market conditions, and business objectives to develop practical recommendations that improve decision-making, resource allocation, and long-term business planning.",
      "Create a clear path toward sustainable business expansion with strategic growth roadmapping. We identify improvement opportunities, prioritize high-impact initiatives, establish realistic milestones, and develop measurable action plans aligned with your company's objectives and available resources.",
      "Plan for future business opportunities with structured forecasting and scenario analysis. We evaluate historical performance, market conditions, and key business assumptions to estimate potential outcomes, compare strategic options, and support more informed planning decisions.",
    ],
    whyTitle: "Why Data-Driven Businesses Consistently Outperform Their Competition",
    whyParagraphs: [
      "Most businesses are sitting on a goldmine of untapped data. Without the right tools, frameworks, and expertise to interpret it, that data generates reports that gather dust rather than strategies that drive growth.",
      "Companies that embed data analysis into their decision-making grow faster, waste less budget, and spot opportunities before competitors do. Our consulting approach bridges the gap between raw numbers and clear business direction — combining analytical rigour with strategic thinking to deliver insights you can actually act on.",
    ],
    whyImage: "/images/ser-3.png",
    featuresTitle: "Everything Your Data & Consulting Engagement Needs to Succeed",
    featuresLeft: [
      "Analytics Infrastructure Setup",
      "Google Analytics 4 & Tag Manager",
      "Custom KPI Framework Design",
      "Interactive Dashboard Creation",
      "Data Visualisation & Storytelling",
      "Cohort & Funnel Analysis",
    ],
    featuresRight: [
      "Market Research & Competitor Intelligence",
      "Business Growth Roadmapping",
      "Forecasting & Predictive Modelling",
      "Workshop Facilitation & Strategy Sessions",
      "Executive Reporting",
      "Ongoing Advisory Support",
    ],
    featuresImage: "/images/ser-4.png",
    capabilitiesTitle: "AI-Powered Analytics & Consulting Capabilities",
    capabilitiesDescription:
      "Go beyond static reports with AI-driven analytics that surface patterns, predict outcomes, and translate data into clear strategic actions.",
    capabilities: [
      {
        icon: "/images/solution-icon1.svg",
        title: "Predictive Analytics",
        description:
          "Machine learning models forecast revenue trends, churn risk, and growth opportunities based on your historical data.",
      },
      {
        icon: "/images/solution-icon2.svg",
        title: "Automated Reporting",
        description:
          "AI-generated dashboards and narrative reports surface the metrics that matter without manual data wrangling.",
      },
      {
        icon: "/images/solution-icon3.svg",
        title: "Anomaly Detection",
        description:
          "Real-time alerts flag unusual patterns in your data the moment they appear, enabling immediate action.",
      },
      {
        icon: "/images/solution-icon4.svg",
        title: "Strategic Scenario Modelling",
        description:
          "AI-powered simulations test strategic decisions against multiple market scenarios before you commit resources.",
      },
    ],
  },

  // ─── 8. Pay-Per-Click (PPC) Advertising ──────────────────────────────────
  {
    label: "Pay-Per-Click (PPC) Advertising",
    slug: "pay-per-click-advertising",
    homeCard: {
      title: "Pay-Per-Click (PPC) Advertising",
      image: image5,
      mask: imgMask5,
      order: 5,
    },
    icon: "/images/tab-1.svg",
    heading: "Pay-Per-Click (PPC) Advertising",
    heroSubDescription:
  "Build powerful mobile experiences that connect with your customers, simplify operations, and support business growth.",
    heroDescription:
      "PPC done right delivers immediate, measurable results. We design and manage high-performing paid campaigns across Google, Meta, LinkedIn, and more — ensuring every pound of your budget is spent on reaching the right people at the right moment.",
    heroCta: "Let's put your brand in front of the right audience today.",
    descriptions: [
      "PPC done right delivers immediate, measurable results. We design and manage high-performing paid campaigns across Google, Meta, LinkedIn, and more—ensuring every pound of your budget works as hard as possible.",
      "Our AI-powered bidding strategies, audience segmentation, and continuous A/B testing ensure your ads reach the most relevant users and convert at the lowest possible cost.",
      "With transparent reporting and ongoing optimisation, you always know exactly what your campaigns are achieving and how we're improving them.",
    ],
    offersLeft: [
      "Google Ads Management",
      "Meta (Facebook & Instagram) Ads",
      "LinkedIn Advertising",
      "YouTube & Video Advertising",
      "Display & Banner Ads",
      "Remarketing Campaigns",
    ],
    offersRight: [
      "Keyword & Audience Research",
      "Ad Copywriting & Creatives",
      "Landing Page Optimisation",
      "Bid Strategy Management",
      "Conversion Tracking & Attribution",
      "Campaign Reporting",
    ],
    offerDescriptions: [
      "Reach customers actively searching for your products or services with professionally managed Google Ads campaigns. We handle campaign setup, keyword targeting, ad optimization, budget allocation, and performance monitoring to help attract qualified traffic and generate valuable conversions.",
      "Connect with your target audience through strategic Facebook and Instagram advertising campaigns. We create engaging ad creatives, develop audience segments, manage campaign budgets, and optimize performance to increase brand awareness, website traffic, leads, and sales opportunities.",
      "Reach decision-makers and professional audiences with targeted LinkedIn advertising services. We develop B2B campaigns, refine professional audience targeting, create compelling ad messaging, and optimize lead-generation strategies to connect your business with relevant prospects.",
      "Engage potential customers through compelling YouTube and video advertising campaigns. We develop video ad strategies, select relevant audiences, manage campaign placements, and evaluate viewer engagement to strengthen brand awareness and support your digital marketing objectives.",
      "Increase your brand's visibility with creative display and banner advertising campaigns. We design engaging visual advertisements, identify relevant placement opportunities, and optimize audience targeting to strengthen brand recognition and attract potential customers across advertising networks.",
      "Reconnect with potential customers who have previously interacted with your website or advertisements. Our remarketing strategies deliver relevant messages to eligible audiences, helping reinforce brand awareness, encourage return visits, and recover missed conversion opportunities.",
      "Improve advertising efficiency with detailed keyword and audience research. We analyze search intent, competitor activity, audience demographics, and customer interests to identify valuable targeting opportunities, reduce irrelevant traffic, and develop more effective PPC campaign strategies.",
      "Capture attention and encourage action with compelling PPC ad copy and professional creatives. We develop persuasive headlines, engaging descriptions, and visually appealing advertisements tailored to your audience, brand identity, and campaign objectives.",
      "Convert more advertising visitors into leads and customers with conversion-focused landing page optimisation. We improve messaging, page structure, mobile usability, loading performance, and calls to action to create smoother user journeys and stronger conversion opportunities.",
      "Make better use of your advertising budget with data-driven bid strategy management. We evaluate campaign objectives, conversion data, bidding options, and performance trends to refine bidding decisions and improve overall campaign efficiency.",
      "Measure the impact of your advertising campaigns with accurate conversion tracking and attribution solutions. We configure relevant tracking events, validate conversion data, and analyze customer journeys to help identify valuable marketing channels and improve advertising decisions.",
      "Understand your advertising performance with transparent PPC campaign reporting and actionable insights. We monitor impressions, clicks, conversion rates, cost per acquisition, and return on ad spend where measurable, helping you evaluate performance and make informed marketing decisions.",
    ],
    whyTitle: "Why AI-Managed PPC Campaigns Deliver Stronger Returns",
    whyParagraphs: [
      "Traditional PPC management is reactive — budgets get wasted on underperforming keywords, targeting drifts, and creative fatigue goes unnoticed until results drop. In competitive markets, that inefficiency compounds quickly.",
      "AI-powered PPC management flips that dynamic. Continuous bid optimisation, real-time audience signals, and automated A/B testing mean your campaigns are always improving — not just being monitored. The result is lower cost-per-click, higher quality scores, and more conversions from the same budget, month after month.",
    ],
    whyImage: "/images/ser-5.png",
    featuresTitle: "Everything Your PPC Campaigns Need to Succeed",
    featuresLeft: [
      "Google Search & Display Ads",
      "Meta (Facebook & Instagram) Ads",
      "LinkedIn & YouTube Advertising",
      "AI-Powered Bid Strategy Management",
      "Audience Segmentation & Targeting",
      "Dynamic Remarketing Campaigns",
    ],
    featuresRight: [
      "Ad Copywriting & Creative Design",
      "Landing Page Optimisation",
      "Continuous A/B Testing",
      "Negative Keyword Management",
      "Cross-Channel Attribution Reporting",
      "Monthly Budget & Performance Reviews",
    ],
    featuresImage: "/images/ser-6.png",
    capabilitiesTitle: "AI-Powered PPC Capabilities",
    capabilitiesDescription:
      "Let AI handle the complexity of paid media — from bid management to creative testing — so your budget works harder and your campaigns keep improving.",
    capabilities: [
      {
        icon: "/images/solution-icon1.svg",
        title: "Smart Bidding",
        description:
          "AI adjusts bids in real time based on conversion probability, device, location, and audience signals.",
      },
      {
        icon: "/images/solution-icon2.svg",
        title: "Audience Prediction",
        description:
          "Machine learning identifies the highest-converting audience segments and allocates budget accordingly.",
      },
      {
        icon: "/images/solution-icon3.svg",
        title: "Creative Optimisation",
        description:
          "Automated A/B testing surfaces the best-performing ad copy and visuals and scales them instantly.",
      },
      {
        icon: "/images/solution-icon4.svg",
        title: "Fraud Detection",
        description:
          "AI-powered click-fraud monitoring protects your budget from invalid traffic and competitor click abuse.",
      },
    ],
  },


{
  // ─── Mobile App Development ─────────────────────────────
  label: "Mobile App Development",
  slug: "mobile-app-development",

  homeCard: {
    title: "Mobile App Development",
    image: image9,
    mask: imgMask1,
    order: 9,
  },

  icon: "/images/tab-1.svg",
  heading: "Mobile App Development",
  heroSubDescription:
  "From innovative startups to established enterprises, we build mobile applications tailored to your business objectives, user expectations, and future growth.",

  // ─── Hero Section ──────────────────────────────────────
  heroDescription:
    "Your next big business opportunity could start with a mobile app. At Techno Deviser, we design and develop powerful, intuitive, and scalable mobile applications for iOS and Android. From customer-facing apps to custom business solutions, we combine creative design, modern technology, and AI-driven innovation to transform your ideas into meaningful digital experiences.",

  heroCta: "Let's Build Your App",

  descriptions: [
    "Let's build an app your customers will love to use.",

    "Mobile applications have transformed how customers shop, communicate, book services, and interact with businesses. A well-designed mobile app creates more convenient customer experiences, strengthens brand engagement, and opens new opportunities for business growth.",

    "However, successful mobile applications require more than attractive interfaces. Users expect fast performance, intuitive navigation, reliable functionality, and secure access to their information.",

    "At Techno Deviser, we combine user-centered design, modern development practices, and intelligent automation to create mobile applications that address real business needs. From AI-powered personalization to seamless integrations, our approach focuses on delivering practical features that improve usability and support long-term growth.",
  ],

  // ─── 12 Custom Mobile App Development Solutions ────────
  offersLeft: [
    "iOS App Development",
    "Android App Development",
    "Cross-Platform App Development",
    "Custom Business Mobile Apps",
    "E-Commerce & Shopping Apps",
    "On-Demand Service Apps",
  ],

  offersRight: [
    "Booking & Appointment Apps",
    "Healthcare & Wellness Apps",
    "Education & eLearning Apps",
    "AI-Enhanced Mobile Apps",
    "MVP & Startup App Development",
    "Mobile App Modernization & Maintenance",
  ],

  offerDescriptions: [
    "Create intuitive, high-performing mobile applications designed specifically for Apple's iOS ecosystem. We focus on smooth navigation, responsive interfaces, reliable functionality, and user experiences that feel natural on iPhone and iPad. Whether you're launching a new product or expanding your digital services, our iOS development solutions are designed around your business goals.",

    "Reach Android users with feature-rich mobile applications built for usability, performance, and compatibility. Our development approach considers different screen sizes, devices, and user needs to deliver consistent experiences. From customer applications to specialized business tools, we create Android solutions that support engagement, efficiency, and sustainable growth.",

    "Build applications for iOS and Android with a shared development approach that improves efficiency and simplifies ongoing maintenance. Cross-platform development allows businesses to reach users across multiple operating systems while maintaining a consistent interface and core functionality. We help identify the right architecture for your product requirements, budget, and future plans.",

    "Improve internal operations with mobile applications tailored to your business processes. From employee management and task tracking to customer relationship workflows and reporting, custom business apps help teams access essential information and complete tasks more efficiently. Our solutions are designed to integrate with your operations and adapt as your organization grows.",

    "Turn mobile shopping into a convenient, engaging customer experience. We create eCommerce applications with intuitive product discovery, organized catalogs, shopping carts, secure payment integrations, and order management capabilities. Whether you operate an established online store or are launching a new retail brand, our solutions are designed to simplify purchasing and encourage repeat engagement.",

    "Connect customers with services through intuitive mobile experiences. We develop on-demand applications for businesses offering deliveries, home services, transportation, and other appointment-based or immediate services. Depending on your requirements, features can include service requests, real-time status updates, location integrations, payment processing, and communication between customers and providers.",

    "Simplify reservations and scheduling with mobile applications built around convenience. We develop booking solutions that help customers view availability, schedule appointments, receive confirmations, and manage upcoming reservations. For businesses, integrated scheduling tools and automated notifications can reduce manual administration while creating a smoother customer experience.",

    "Create accessible digital experiences for healthcare and wellness services. We develop applications for appointment scheduling, wellness tracking, patient engagement, and communication workflows. Our approach prioritizes intuitive interfaces, appropriate data protection, and reliable functionality, with privacy and regulatory requirements evaluated according to the application's intended use.",

    "Make learning more accessible through engaging mobile education platforms. We build applications that support digital lessons, course management, progress tracking, quizzes, and interactive learning experiences. Whether for educational institutions, training providers, or independent learning platforms, our solutions help deliver structured content and improve access to educational resources.",

    "Introduce intelligent features that make your application more useful and responsive. From conversational assistants and personalized recommendations to smart search and workflow automation, we integrate AI capabilities where they provide practical value. Every feature is planned around your audience, data requirements, and business objectives rather than technology trends alone.",

    "Bring your app concept to market with a focused minimum viable product (MVP). We help startups prioritize essential features, validate product assumptions, and develop a functional first release without unnecessary complexity. Our iterative approach creates opportunities to gather user feedback, refine the experience, and plan future improvements based on real customer needs.",

    "Keep your mobile application secure, reliable, and ready for evolving user expectations. We support existing applications through performance improvements, interface updates, bug fixes, compatibility updates, and functionality enhancements. Whether your app needs a visual refresh or technical improvements, our approach focuses on extending its value while minimizing disruption to users.",
  ],

  // ─── Why Modern Businesses Need Smarter Mobile Apps ────
  whyTitle: "Why Modern Businesses Need Smarter Mobile Apps",

  whyParagraphs: [
    "Mobile applications have transformed how customers shop, communicate, book services, and interact with businesses. A well-designed mobile app creates more convenient customer experiences, strengthens brand engagement, and opens new opportunities for business growth.",

    "However, successful mobile applications require more than attractive interfaces. Users expect fast performance, intuitive navigation, reliable functionality, and secure access to their information.",

    "At Techno Deviser, we combine user-centered design, modern development practices, and intelligent automation to create mobile applications that address real business needs. From AI-powered personalization to seamless integrations, our approach focuses on delivering practical features that improve usability and support long-term growth.",
  ],

  whyImage: "/images/robot_img-lt.png",

  // ─── Mobile App Features ───────────────────────────────
  featuresTitle: "Everything Your Mobile App Needs to Succeed",

  featuresLeft: [
    "Custom Mobile App UI/UX Design",
    "iOS & Android Compatibility",
    "Fast & Responsive Performance",
    "Secure Authentication & Data Protection",
    "Push Notifications & User Engagement",
    "Payment Gateway Integration",
  ],

  featuresRight: [
    "API & Third-Party Integrations",
    "Offline Functionality Where Required",
    "In-App Analytics & User Tracking",
    "Accessibility & Usability Best Practices",
    "App Testing & Store Deployment Support",
    "Scalable Architecture & Ongoing Maintenance",
  ],

  featuresImage: "/images/ser-4.png",


  // ─── AI-Powered Mobile App Capabilities ────────────────
  capabilitiesTitle: "AI-Powered Mobile App Capabilities",

  capabilitiesDescription:
    "Enhance your mobile application with intelligent features that simplify interactions, personalize experiences, and automate everyday tasks.",

  capabilities: [
    {
      icon: "/images/solution-icon1.svg",
      title: "AI Chatbots & Virtual Assistants",
      description:
        "Help users find information, receive instant answers, and complete common tasks through conversational assistance within your application.",
    },
    {
      icon: "/images/solution-icon2.svg",
      title: "Personalized Recommendations",
      description:
        "Use relevant user preferences and behavior signals to suggest products, content, or services that match individual interests.",
    },
    {
      icon: "/images/solution-icon3.svg",
      title: "Intelligent Search & Discovery",
      description:
        "Make information easier to find with smarter search experiences that help users navigate products, services, and application content.",
    },
    {
      icon: "/images/solution-icon4.svg",
      title: "Smart Automation & Insights",
      description:
        "Simplify repetitive processes, support timely notifications, and turn application data into useful insights for better business decisions.",
    },
  ],

},


];

// Home cards share the service catalog and generate links from each service slug.
export const homeServices = [...serviceTabs]
  .sort((a, b) => a.homeCard.order - b.homeCard.order)
  .map((service) => ({
    slug: service.slug,
    title: service.homeCard.title,
    img: service.homeCard.image,
    mask: service.homeCard.mask,
    link: `/services/${service.slug}`,
  }));
