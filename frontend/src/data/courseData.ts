import type {
  CourseFact,
  CourseBenefit,
  SyllabusModule,
  WhyChooseItem,
  FaqItem,
} from './types';

export const COURSE_DETAILS = {
  name: "Complete SEO course",
  badgeText: "AUDIENCE • LEARN • GROW",
  tagline: "Master the Art and Science of Search Engine Optimization",
  descriptions: [
    "If you want to increase the ranking of your website and achieve outstanding results in search engines, SEO is a crucial component of your marketing strategy. SEO, or Search Engine Optimization, is one of the most successful and effective digital marketing tactics. It involves a combination of on-site, off-site, and technical techniques that work together to improve your site's visibility and drive organic traffic.",
    "Techno Deviser provides a dynamic and comprehensive SEO course designed to equip you with the skills and knowledge necessary to excel in the digital landscape. Our course covers all aspects of SEO, providing practical experience and real-world insights to ensure you can apply what you learn effectively. You'll delve into keyword research, content optimization, link building, and site architecture, gaining a holistic understanding of how to enhance your website's performance.",
    "Additionally, our training emphasizes the importance of staying updated with the latest industry trends and algorithm changes. You'll learn how to adapt your strategies to remain competitive and achieve sustainable growth. By the end of the course, you'll be well-prepared to implement effective SEO techniques that boost your site's rankings and contribute to your overall business success. Whether you're a beginner or looking to refine your existing skills, our SEO course is tailored to meet your needs and help you achieve your goals."
  ],
  fee: "20,000 ₹",
  duration: "3 months",
  frequency: "5 lessons per week",
  hours: "Flexible (Monday - Friday 10:00 - 14:00)",
  level: "Beginner to Advanced",
  location: "Techno School, SAS Nagar (Mohali), Punjab",
  phone: "+91 86994 49777",
  email: "info@technodeviser.com"
};

export const COURSE_FACTS: CourseFact[] = [
  {
    id: "fee",
    label: "Course Fee",
    value: "20,000 ₹",
    subtext: "Inclusive of all modules & tools",
    iconName: "CreditCard"
  },
  {
    id: "duration",
    label: "Duration",
    value: "3 Months",
    subtext: "Comprehensive curriculum",
    iconName: "Clock"
  },
  {
    id: "frequency",
    label: "Frequency",
    value: "5 Lessons / Week",
    subtext: "Intensive regular sessions",
    iconName: "Calendar"
  },
  {
    id: "hours",
    label: "Hours",
    value: "10:00 - 14:00",
    subtext: "Flexible Mon - Fri schedule",
    iconName: "Clock3"
  },
  {
    id: "level",
    label: "Level",
    value: "Beginner",
    subtext: "No coding prerequisite required",
    iconName: "GraduationCap"
  }
];

export const WHAT_YOU_GET: CourseBenefit[] = [
  {
    id: "basics",
    title: "Knowledge of SEO Basics",
    description: "Gain a solid understanding of the fundamental principles and concepts of SEO. This includes keyword research, on-page optimization, off-page optimization, content creation and optimization, and technical SEO.",
    tag: "Core Fundamentals"
  },
  {
    id: "monitoring",
    title: "Monitoring and Analysis",
    description: "Learn how to monitor SEO performance and analyze website traffic, keyword rankings, and more using tools like Google Analytics, Google Search Console, and third-party SEO software.",
    tag: "Data & Insights"
  },
  {
    id: "local-seo",
    title: "Local SEO Strategies",
    description: "For businesses targeting local customers, our course includes sections on effective local SEO techniques to boost visibility in local search results.",
    tag: "Local Growth"
  },
  {
    id: "case-studies",
    title: "Practical Performance and Case Studies",
    description: "Engage in hands-on exercises and analyze real-life case studies to enhance your learning. See how SEO strategies are applied in various scenarios to drive success.",
    tag: "Real-World Experience"
  },
  {
    id: "summary",
    title: "Summary & Business Impact",
    description: "The Complete SEO Course at Techno Deviser equips participants with the knowledge, skills, and tools necessary to enhance website visibility, drive organic traffic, and achieve business objectives.",
    tag: "Career Ready"
  }
];

export const PREREQUISITES = [
  {
    id: 1,
    title: "General knowledge of English",
    description: "Basic reading and comprehension skills to understand search engine guidelines, documentation, and technical terminologies."
  },
  {
    id: 2,
    title: "Ability to create engaging content",
    description: "An interest in writing, drafting persuasive messaging, and crafting content that answers users' search intent effectively."
  },
  {
    id: 3,
    title: "Desire to promote websites",
    description: "Curiosity about how websites rank on Google, enthusiasm for digital growth, and a passion for data-driven results."
  }
];

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 1,
    moduleNumber: "Module 01",
    title: "Introduction",
    duration: "Week 1",
    topics: [
      "What are search engines?",
      "How do search engines work?",
      "What is SERP layout?",
      "Test task"
    ],
    testAssignment: "Initial SERP Breakdown & Search Engine Working Mechanism Test"
  },
  {
    id: 2,
    moduleNumber: "Module 02",
    title: "What is SEO",
    duration: "Week 2",
    topics: [
      "What is SEO",
      "Why SEO for websites",
      "What is Organic Traffic",
      "Organic vs Paid Traffic",
      "Test Assignment"
    ],
    testAssignment: "Traffic Differentiation Analysis & Value Proposition Paper"
  },
  {
    id: 3,
    moduleNumber: "Module 03",
    title: "Crawling, Indexing, and Ranking",
    duration: "Week 3 - 4",
    topics: [
      "What is the crawling process",
      "What are bots and spiders",
      "How does page indexing work",
      "What is ranking and how to classify a web page",
      "Test Assignment"
    ],
    testAssignment: "Bot Simulation & Indexation Diagnostics Project"
  },
  {
    id: 4,
    moduleNumber: "Module 04",
    title: "On-site SEO Components",
    duration: "Week 5 - 6",
    topics: [
      "What is keyword research and how to perform it",
      "What is keyword mapping",
      "What are On-site elements",
      "How to conduct competitor analysis",
      "How to properly optimize content",
      "What is Website architecture",
      "How to define an effective On-Site SEO strategy for a specific type of business",
      "Test Assignment"
    ],
    testAssignment: "Comprehensive On-Page Strategy & Keyword Mapping Document"
  },
  {
    id: 5,
    moduleNumber: "Module 05",
    title: "Technical SEO",
    duration: "Week 7 - 8",
    topics: [
      "HTTP and HTTPS protocols",
      "URL structure and canonical tags",
      "Robots.txt and XML sitemaps",
      "Schema markup and structured data",
      "Meta Tags & open graph",
      "Site Speed and Core Web Vitals (LCP, FID, CLS)",
      "Directives and index control",
      "Status Codes (200, 301, 302, 404, 500)",
      "How to perform a technical audit",
      "Test Assignment"
    ],
    testAssignment: "Complete Live Technical Audit with Screaming Frog / Lighthouse"
  },
  {
    id: 6,
    moduleNumber: "Module 06",
    title: "Off-site SEO and Link Building",
    duration: "Week 9 - 10",
    topics: [
      "Anchor Texts & anchor ratios",
      "External Links vs internal links",
      "Bad (Spammy) Links & disavow tools",
      "Link Analysis and metrics (DA, DR, UR)",
      "Building Links through outreach",
      "Link Building Strategies (Guest posting, broken links, resource pages)",
      "Test"
    ],
    testAssignment: "Backlink Profile Audit & Outreach Campaign Blueprint"
  },
  {
    id: 7,
    moduleNumber: "Module 07",
    title: "Local SEO",
    duration: "Week 11",
    topics: [
      "What is Local SEO",
      "What is E-E-A-T and Search Quality Guidelines",
      "How to optimize a website for Local SEO",
      "Keyword research for Local SEO and geo-intent",
      "What are citations and NAP consistency",
      "What is Google Business Profile (GMB)",
      "Online reviews and reputation management",
      "Geo-targeted optimization and local landing pages",
      "Test Assignment"
    ],
    testAssignment: "Google Business Profile Setup & Local Citation Audit"
  },
  {
    id: 8,
    moduleNumber: "Module 08",
    title: "Reporting",
    duration: "Week 12",
    topics: [
      "Introduction to reporting tools (Looker Studio, GA4, GSC)",
      "Data analysis for SEO reporting",
      "Setting KPIs, tracking organic conversions, and presenting ROI to clients",
      "Final Capstone Project & Certification Evaluation"
    ],
    testAssignment: "Executive SEO Client Dashboard & 90-Day Organic Growth Report"
  }
];

export const LECTURER_INFO = {
  name: "Senior SEO Specialist",
  title: "Lecturer",
  role: "Lead SEO Strategist & Technical Mentor",
  experience: "8+ Years of Industry Experience",
  image: "/assets/images/Trainer.png",
  avatarImage: "/assets/images/Frame-738001998.png",
  bio: "Our lead lecturer is a practicing Senior SEO Specialist who has managed complex organic campaigns across enterprise SaaS, e-commerce, and high-growth startups. With deep expertise in technical architecture, Core Web Vitals, and algorithmic recovery, they bring live client cases into the classroom so students learn the realities of modern search marketing.",
  highlights: [
    "Over 8 years managing real search optimization campaigns",
    "Proven track record ranking multi-million visitor web platforms",
    "Hands-on mentorship with 1-on-1 code and content audits",
    "Direct guidance preparing students for job interviews and client freelancing"
  ]
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 1,
    title: "Internship Opportunities for Top Students",
    description: "Top-performing graduates receive direct placement opportunities into paid or live client internships within Techno Deviser's agency teams.",
    iconSrc: `${import.meta.env.BASE_URL}images/item-img-1.svg`
  },
  {
    id: 2,
    title: "Real Project Experience",
    description: "Work on live website audits, genuine client challenges, and practical implementations instead of abstract textbook theory.",
    iconSrc: `${import.meta.env.BASE_URL}images/item-img-2.svg`
  },
  {
    id: 3,
    title: "Small Group Sizes",
    description: "We strictly limit batches to small cohorts (up to 15 students) to guarantee personalized attention and dedicated feedback from instructors.",
    iconSrc: `${import.meta.env.BASE_URL}images/item-img-3.svg`
  },
  {
    id: 4,
    title: "Expert Lecturers",
    description: "Learn directly from senior industry practitioners who actively lead client SEO strategies every day in the competitive digital market.",
    iconSrc: `${import.meta.env.BASE_URL}images/item-img-4.svg`
  },
  {
    id: 5,
    title: "Comfortable Learning Environment",
    description: "Modern, high-tech air-conditioned labs equipped with high-speed internet, collaborative workspaces, and direct access to instructors.",
    iconSrc: `${import.meta.env.BASE_URL}images/item-img-5.svg`
  },
  {
    id: 6,
    title: "Certificate of Completion",
    description: "Earn a recognized professional certificate from Techno School validated by industry projects and portfolio demonstrations.",
    iconSrc: `${import.meta.env.BASE_URL}images/item-img-6.svg`
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "Who can enroll in the Complete SEO Course?",
    answer: "This course is open to anyone passionate about digital marketing and website growth—including complete beginners, marketing students, entrepreneurs, website developers, and copywriters looking to master search engine optimization."
  },
  {
    id: 2,
    question: "Do I need prior coding or technical skills?",
    answer: "No prior coding skills are required. The course starts from fundamental SEO concepts and teaches technical SEO principles step-by-step using visual examples, live browser tools, and guided assignments."
  },
  {
    id: 3,
    question: "Are internship opportunities guaranteed for students?",
    answer: "Internship opportunities are offered to top-performing students who actively complete class tasks, demonstrate strong audit capabilities, and excel in the final capstone evaluation."
  },
  {
    id: 4,
    question: "Which SEO tools will I learn to use?",
    answer: "You will receive hands-on training with Google Search Console, Google Analytics (GA4), Screaming Frog SEO Spider, Ahrefs/SEMrush workflows, Schema builders, Looker Studio, and AI search tools."
  },
  {
    id: 5,
    question: "What are the course timings and batch schedule?",
    answer: "Classes run Monday through Friday with flexible timing windows between 10:00 AM and 2:00 PM to accommodate students and working professionals. The total duration is 3 months."
  },
  {
    id: 6,
    question: "Will I receive a certificate upon finishing the program?",
    answer: "Yes, upon successfully completing the course assignments and final capstone presentation, you will receive an official Certificate of Completion from Techno School."
  }
];

export const INTEREST_OPTIONS = [
  "Complete SEO Course",
  "Technical SEO Audit",
  "Local SEO & GBP",
  "On-Page Optimization",
  "Link Building & Outreach",
  "Manual QA / Testing",
  "Other"
];
