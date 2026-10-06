import {
  image1, image2, image3, image4, image5, image6, image7, image8,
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
  heroCta: string;
  descriptions: string[];
  offersLeft: string[];
  offersRight: string[];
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
    icon: "/tecno-new/images/tab-1.svg",
    heading: "Website Design & Development",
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
      "Business Websites",
      "Landing Pages",
      "Custom Web Applications",
      "CMS Development",
    ],
    offersRight: [
      "WordPress Development",
      "Shopify Development",
      "Webflow Development",
      "Website Redesign",
      "Website Maintenance",
    ],
    whyTitle: "Why Modern Businesses Need AI-Powered Websites",
    whyParagraphs: [
      "Today's customers expect more than attractive designs. They expect websites that load instantly, personalize experiences, answer questions in real time, and guide them effortlessly toward taking action.",
       "By integrating AI into research, design, development, testing, and optimization, we create websites that are smarter, faster, and more effective. AI-powered workflows also reduce development time while maintaining exceptional quality, allowing your business to launch faster and adapt quickly to changing customer needs. Modern websites that prioritize performance, mobile responsiveness, accessibility, and user experience consistently deliver better engagement and higher conversions.",
    ],
    whyImage: "/tecno-new/images/ser-1.png",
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
    featuresImage: "/tecno-new/images/ser-2.png",
    capabilitiesTitle: "AI-Powered Website Capabilities",
    capabilitiesDescription:
      "Enhance your website with AI-powered features that automate tasks, personalise experiences, and improve customer engagement.",
    capabilities: [
      {
        icon: "/tecno-new/images/solution-icon1.svg",
        title: "AI Chatbots",
        description:
          "Provide instant customer support, answer common questions, and engage visitors 24/7.",
      },
      {
        icon: "/tecno-new/images/solution-icon2.svg",
        title: "Smart Search",
        description:
          "Deliver relevant search results, personalised content, and product recommendations.",
      },
      {
        icon: "/tecno-new/images/solution-icon3.svg",
        title: "AI Content",
        description:
          "Generate pages, blogs, and product descriptions faster while maintaining brand consistency.",
      },
      {
        icon: "/tecno-new/images/solution-icon4.svg",
        title: "Automation & Insights",
        description:
          "Automate workflows, manage leads, and gain AI-powered insights to improve performance.",
      },
    ],
  },
  // {
  //   label: "Mobile App Development",
  //   slug: "mobile-app-development",
  //   icon: "/tecno-new/images/tab-1.svg",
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
  //   whyImage: "/tecno-new/images/robot_img-lt.png",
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
  //   featuresImage: "/tecno-new/images/Future Powered.png",
  //   capabilitiesTitle: "AI-Powered Website Capabilities",
  //   capabilitiesDescription:
  //     "Enhance your website with AI-powered features that automate tasks, personalise experiences, and improve customer engagement.",
  //   capabilities: [
  //     {
  //       icon: "/tecno-new/images/solution-icon1.svg",
  //       title: "AI Chatbots",
  //       description:
  //         "Provide instant customer support, answer common questions, and engage visitors 24/7.",
  //     },
  //     {
  //       icon: "/tecno-new/images/solution-icon2.svg",
  //       title: "Smart Search",
  //       description:
  //         "Deliver relevant search results, personalised content, and product recommendations.",
  //     },
  //     {
  //       icon: "/tecno-new/images/solution-icon3.svg",
  //       title: "AI Content",
  //       description:
  //         "Generate pages, blogs, and product descriptions faster while maintaining brand consistency.",
  //     },
  //     {
  //       icon: "/tecno-new/images/solution-icon4.svg",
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
    icon: "/tecno-new/images/tab-1.svg",
    heading: "UI/UX & Graphics Design",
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
    ],
    offersRight: [
      "Brand Identity Design",
      "Logo Design",
      "Marketing Collateral",
      "Social Media Graphics",
      "Presentation Design",
    ],
    whyTitle: "Why Great Design Is a Business Advantage",
    whyParagraphs: [
      "In a crowded digital marketplace, first impressions happen in milliseconds. Poor design signals a lack of professionalism, erodes trust, and sends potential customers straight to a competitor.",
      "Investing in thoughtful UI/UX design means investing in every interaction your customers have with your brand. Our AI-assisted design process uncovers user behaviour patterns, validates ideas quickly, and helps us make smarter decisions — resulting in interfaces that not only look exceptional but perform measurably better across every key metric.",
    ],
    whyImage: "/tecno-new/images/ser-3.png",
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
    featuresImage: "/tecno-new/images/ser-4.png",
    capabilitiesTitle: "AI-Powered Design Capabilities",
    capabilitiesDescription:
      "Accelerate your design workflow with AI tools that validate ideas faster, surface user insights, and ensure every interface decision is grounded in data.",
    capabilities: [
      {
        icon: "/tecno-new/images/solution-icon1.svg",
        title: "AI Wireframing",
        description:
          "Generate rapid wireframe variants based on user flows, reducing ideation time from days to hours.",
      },
      {
        icon: "/tecno-new/images/solution-icon2.svg",
        title: "Heatmap Analysis",
        description:
          "Use AI-driven heatmaps and scroll maps to validate UX decisions before a single line of code is written.",
      },
      {
        icon: "/tecno-new/images/solution-icon3.svg",
        title: "Design Personalisation",
        description:
          "Deliver adaptive interfaces that adjust layouts and content based on user behaviour and preferences.",
      },
      {
        icon: "/tecno-new/images/solution-icon4.svg",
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
    icon: "/tecno-new/images/tab-1.svg",
    heading: "SEO & Digital Growth",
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
    ],
    offersRight: [
      "Content Marketing",
      "Conversion Rate Optimisation",
      "Analytics & Reporting",
      "Competitor Analysis",
      "E-commerce SEO",
    ],
    whyTitle: "Why SEO Is Still the Highest-ROI Digital Channel",
    whyParagraphs: [
      "Paid ads stop the moment you stop paying. SEO compounds — every piece of optimised content, every quality backlink, and every technical improvement continues working for you around the clock, long after it's published.",
      "Businesses that invest in SEO consistently outperform their competitors in organic visibility, lead quality, and cost-per-acquisition. Our AI-powered approach accelerates results by identifying the highest-value opportunities faster, helping you build lasting authority in your market while your paid spend goes further.",
    ],
    whyImage: "/tecno-new/images/ser-5.png",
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
    featuresImage: "/tecno-new/images/ser-2.png",
    capabilitiesTitle: "AI-Powered SEO Capabilities",
    capabilitiesDescription:
      "Leverage machine learning and AI-driven analysis to identify ranking opportunities faster, optimise content smarter, and outperform competitors in search.",
    capabilities: [
      {
        icon: "/tecno-new/images/solution-icon1.svg",
        title: "AI Keyword Intelligence",
        description:
          "Uncover high-value, low-competition keywords and topic clusters that manual research consistently misses.",
      },
      {
        icon: "/tecno-new/images/solution-icon2.svg",
        title: "Content Optimisation",
        description:
          "AI scoring and recommendations ensure every page is structured to rank and convert effectively.",
      },
      {
        icon: "/tecno-new/images/solution-icon3.svg",
        title: "Technical Auditing",
        description:
          "Automated crawls detect issues across Core Web Vitals, indexability, and structured data in real time.",
      },
      {
        icon: "/tecno-new/images/solution-icon4.svg",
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
    icon: "/tecno-new/images/tab-1.svg",
    heading: "AI Social Media Marketing",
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
    ],
    offersRight: [
      "AI-Powered Targeting",
      "Campaign Management",
      "Performance Analytics",
      "Platform Setup & Optimisation",
      "Trend Monitoring",
    ],
    whyTitle: "Why AI-Powered Social Media Marketing Outperforms Traditional Approaches",
    whyParagraphs: [
      "Social media algorithms constantly evolve, audiences shift, and content formats that worked last quarter may underperform today. Businesses relying on guesswork and manual effort fall behind those using data and automation.",
      "AI-powered social media marketing means every post, every targeting decision, and every campaign is backed by real behavioural insights. We use machine learning to identify your best-performing content types, optimal posting windows, and highest-value audience segments — so your brand consistently reaches the right people with the right message at exactly the right moment.",
    ],
    whyImage: "/tecno-new/images/ser-6.png",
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
    featuresImage: "/tecno-new/images/ser-7.png",
    capabilitiesTitle: "AI-Powered Social Media Capabilities",
    capabilitiesDescription:
      "Put AI at the centre of your social media strategy to create smarter content, reach better audiences, and generate measurable results at scale.",
    capabilities: [
      {
        icon: "/tecno-new/images/solution-icon1.svg",
        title: "AI Content Generation",
        description:
          "Produce on-brand captions, hashtags, and creative briefs at scale without sacrificing quality or authenticity.",
      },
      {
        icon: "/tecno-new/images/solution-icon2.svg",
        title: "Audience Intelligence",
        description:
          "AI analyses follower behaviour and engagement patterns to pinpoint your highest-value audience segments.",
      },
      {
        icon: "/tecno-new/images/solution-icon3.svg",
        title: "Optimal Scheduling",
        description:
          "Machine learning determines the best times to post for each platform and audience segment automatically.",
      },
      {
        icon: "/tecno-new/images/solution-icon4.svg",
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
    icon: "/tecno-new/images/tab-1.svg",
    heading: "Web Hosting & Maintenance",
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
      "SSL Certificate Management",
      "Daily Backups",
      "Uptime Monitoring",
    ],
    offersRight: [
      "Security Patching",
      "CMS & Plugin Updates",
      "Performance Optimisation",
      "Domain Management",
      "Emergency Support",
    ],
    whyTitle: "Why Reliable Hosting & Maintenance Is a Business-Critical Investment",
    whyParagraphs: [
      "A slow or unavailable website costs you more than lost traffic — it costs you credibility. Research consistently shows that even a one-second delay in page load time can reduce conversions by up to 7%, and unplanned downtime can permanently damage customer trust.",
      "Professional hosting and ongoing maintenance ensure your site remains fast, secure, and available 24/7. Regular updates, proactive security monitoring, and performance tuning don't just prevent problems — they actively improve your search rankings, user experience, and bottom line.",
    ],
    whyImage: "/tecno-new/images/ser-1.png",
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
    featuresImage: "/tecno-new/images/ser-4.png",
    capabilitiesTitle: "AI-Powered Hosting & Maintenance Capabilities",
    capabilitiesDescription:
      "Move beyond reactive maintenance with AI-driven monitoring and automation that detects, diagnoses, and resolves issues before they affect your users.",
    capabilities: [
      {
        icon: "/tecno-new/images/solution-icon1.svg",
        title: "Predictive Monitoring",
        description:
          "AI detects anomalies in traffic, uptime, and server performance before they become outages.",
      },
      {
        icon: "/tecno-new/images/solution-icon2.svg",
        title: "Automated Updates",
        description:
          "Smart scheduling ensures CMS, plugins, and dependencies are updated safely without disrupting live traffic.",
      },
      {
        icon: "/tecno-new/images/solution-icon3.svg",
        title: "Security Intelligence",
        description:
          "AI-powered threat detection identifies vulnerabilities and malicious patterns in real time.",
      },
      {
        icon: "/tecno-new/images/solution-icon4.svg",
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
    icon: "/tecno-new/images/tab-1.svg",
    heading: "Social Media Management",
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
    ],
    offersRight: [
      "Profile Optimisation",
      "Competitor Benchmarking",
      "Story & Reel Production",
      "Monthly Reporting",
      "Brand Voice Development",
    ],
    whyTitle: "Why Consistent Social Media Management Drives Long-Term Brand Growth",
    whyParagraphs: [
      "Inconsistent posting, generic content, and slow community responses quietly erode brand trust. Audiences notice when a brand goes quiet or fails to engage — and they move on to competitors who show up reliably.",
      "A professionally managed social media presence builds compounding brand equity. Every piece of high-quality content, every timely reply, and every strategic campaign strengthens your audience relationship and extends your organic reach. We handle the complexity so your brand always shows up professionally, consistently, and authentically.",
    ],
    whyImage: "/tecno-new/images/ser-3.png",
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
    featuresImage: "/tecno-new/images/ser-2.png",
    capabilitiesTitle: "AI-Powered Social Management Capabilities",
    capabilitiesDescription:
      "Run a smarter social media operation with AI tools that handle the heavy lifting — from content creation to community management and performance analysis.",
    capabilities: [
      {
        icon: "/tecno-new/images/solution-icon1.svg",
        title: "Smart Content Planning",
        description:
          "AI analyses top-performing content across your industry to inform your calendar and creative direction.",
      },
      {
        icon: "/tecno-new/images/solution-icon2.svg",
        title: "Auto-Engagement",
        description:
          "Intelligent response suggestions help your team reply faster and maintain consistent brand voice at scale.",
      },
      {
        icon: "/tecno-new/images/solution-icon3.svg",
        title: "Performance Forecasting",
        description:
          "Predictive analytics show which content formats and topics will drive the most engagement before publishing.",
      },
      {
        icon: "/tecno-new/images/solution-icon4.svg",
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
    icon: "/tecno-new/images/tab-1.svg",
    heading: "Data Analysis & Business Consulting",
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
      "Google Analytics & GA4",
      "Custom Dashboard Creation",
      "Data Visualisation",
      "KPI Framework Design",
    ],
    offersRight: [
      "Business Strategy Consulting",
      "Market Research & Analysis",
      "Growth Roadmapping",
      "Competitor Intelligence",
      "Reporting & Insights",
    ],
    whyTitle: "Why Data-Driven Businesses Consistently Outperform Their Competition",
    whyParagraphs: [
      "Most businesses are sitting on a goldmine of untapped data. Without the right tools, frameworks, and expertise to interpret it, that data generates reports that gather dust rather than strategies that drive growth.",
      "Companies that embed data analysis into their decision-making grow faster, waste less budget, and spot opportunities before competitors do. Our consulting approach bridges the gap between raw numbers and clear business direction — combining analytical rigour with strategic thinking to deliver insights you can actually act on.",
    ],
    whyImage: "/tecno-new/images/ser-3.png",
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
    featuresImage: "/tecno-new/images/ser-4.png",
    capabilitiesTitle: "AI-Powered Analytics & Consulting Capabilities",
    capabilitiesDescription:
      "Go beyond static reports with AI-driven analytics that surface patterns, predict outcomes, and translate data into clear strategic actions.",
    capabilities: [
      {
        icon: "/tecno-new/images/solution-icon1.svg",
        title: "Predictive Analytics",
        description:
          "Machine learning models forecast revenue trends, churn risk, and growth opportunities based on your historical data.",
      },
      {
        icon: "/tecno-new/images/solution-icon2.svg",
        title: "Automated Reporting",
        description:
          "AI-generated dashboards and narrative reports surface the metrics that matter without manual data wrangling.",
      },
      {
        icon: "/tecno-new/images/solution-icon3.svg",
        title: "Anomaly Detection",
        description:
          "Real-time alerts flag unusual patterns in your data the moment they appear, enabling immediate action.",
      },
      {
        icon: "/tecno-new/images/solution-icon4.svg",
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
    icon: "/tecno-new/images/tab-1.svg",
    heading: "Pay-Per-Click (PPC) Advertising",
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
      "Remarketing Campaigns",
      "Display & Banner Ads",
    ],
    offersRight: [
      "Keyword & Audience Research",
      "Ad Copywriting & Creatives",
      "Landing Page Optimisation",
      "Bid Strategy Management",
      "Campaign Reporting",
    ],
    whyTitle: "Why AI-Managed PPC Campaigns Deliver Stronger Returns",
    whyParagraphs: [
      "Traditional PPC management is reactive — budgets get wasted on underperforming keywords, targeting drifts, and creative fatigue goes unnoticed until results drop. In competitive markets, that inefficiency compounds quickly.",
      "AI-powered PPC management flips that dynamic. Continuous bid optimisation, real-time audience signals, and automated A/B testing mean your campaigns are always improving — not just being monitored. The result is lower cost-per-click, higher quality scores, and more conversions from the same budget, month after month.",
    ],
    whyImage: "/tecno-new/images/ser-5.png",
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
    featuresImage: "/tecno-new/images/ser-6.png",
    capabilitiesTitle: "AI-Powered PPC Capabilities",
    capabilitiesDescription:
      "Let AI handle the complexity of paid media — from bid management to creative testing — so your budget works harder and your campaigns keep improving.",
    capabilities: [
      {
        icon: "/tecno-new/images/solution-icon1.svg",
        title: "Smart Bidding",
        description:
          "AI adjusts bids in real time based on conversion probability, device, location, and audience signals.",
      },
      {
        icon: "/tecno-new/images/solution-icon2.svg",
        title: "Audience Prediction",
        description:
          "Machine learning identifies the highest-converting audience segments and allocates budget accordingly.",
      },
      {
        icon: "/tecno-new/images/solution-icon3.svg",
        title: "Creative Optimisation",
        description:
          "Automated A/B testing surfaces the best-performing ad copy and visuals and scales them instantly.",
      },
      {
        icon: "/tecno-new/images/solution-icon4.svg",
        title: "Fraud Detection",
        description:
          "AI-powered click-fraud monitoring protects your budget from invalid traffic and competitor click abuse.",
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
