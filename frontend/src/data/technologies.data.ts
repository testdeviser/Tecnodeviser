import tech1 from "../assets/images/tech-1.svg";
import tech2 from "../assets/images/tech2.svg";
import tech3 from "../assets/images/tech3.svg";
import tech4 from "../assets/images/tech4.svg";
import tech5 from "../assets/images/tech5.svg";
import tech6 from "../assets/images/tech6.svg";
import tech7 from "../assets/images/tech7.svg";
import tech8 from "../assets/images/tech8.svg";
import tech9 from "../assets/images/tech9.svg";

export type TechnologyContent = {
  name: string;
  slug: string;
  icon: string;
  summary: string;
  heroTitle: string;
  heroDescription: string;
  stack: string;
  services: { title: string; description: string }[];
  industries: string[];
  faqs: { question: string; answer: string }[];
};

export const technologies: TechnologyContent[] = [
  {
    "name": "Shopify",
    "slug": "shopify-development-services",
    "icon": tech1,
    "summary": "Launch fast, secure, and conversion-focused eCommerce stores with Shopify. We build storefronts, integrate apps, and optimize the experience to help businesses sell more.",
    "heroTitle": "Launch a Shopify Store Built for Growth",
    "heroDescription": "Custom storefronts, product catalogues, checkout flows, and integrations that support your retail business.",
    "stack": "Liquid, Shopify themes, storefront APIs, and custom app integrations.",
    "services": [
      {
        "title": "Custom Shopify Storefronts",
        "description": "Create a branded shopping experience with responsive themes and intuitive product discovery."
      },
      {
        "title": "Shopify Store Setup",
        "description": "Organize products, collections, shipping, and payment settings for a smooth store launch."
      },
      {
        "title": "Theme Development & Customization",
        "description": "Adapt Liquid templates and storefront sections to match your brand and merchandising needs."
      },
      {
        "title": "Shopify App Integrations",
        "description": "Connect inventory, fulfilment, email marketing, and customer support tools."
      },
      {
        "title": "Headless Commerce",
        "description": "Build a custom frontend connected to Shopify commerce services through storefront APIs."
      },
      {
        "title": "Store Migration & Optimization",
        "description": "Move your catalogue and customer data with a planned migration and improve storefront usability."
      }
    ],
    "industries": [
      "Shopify storefronts for healthcare retail products with clear product information and ordering workflows.",
      "Shopify retail stores with collections, merchandising, cart flows, and fulfilment integrations.",
      "Shopify payment and order reporting integrations for retail finance and reconciliation workflows.",
      "Shopify shipping, inventory, and fulfilment integrations for connected order operations.",
      "Shopify storefronts for educational products and learning materials with organized catalogues.",
      "Shopify stores for home and property-related products with curated collections and enquiry options."
    ],
    "faqs": [
      {
        "question": "How much does Shopify development cost?",
        "answer": "The scope, integrations, design requirements, and ongoing support determine the cost. Share your requirements so we can prepare a project estimate."
      },
      {
        "question": "How do I hire Shopify developers?",
        "answer": "Share your project goals, timeline, and required skills. We can propose a Shopify team or an engagement model suited to your needs."
      },
      {
        "question": "Can you customize an existing Shopify theme?",
        "answer": "Yes. We can adapt your theme layout, sections, navigation, and product pages to suit your brand while testing the shopping journey."
      },
      {
        "question": "Can you integrate Shopify with my inventory system?",
        "answer": "We assess your inventory and fulfilment tools, then use supported apps or custom integrations to synchronize the required data."
      },
      {
        "question": "Do you provide ongoing Shopify support?",
        "answer": "Yes. Support can include bug fixes, dependency updates, monitoring, performance improvements, and planned feature enhancements."
      }
    ]
  },
  {
    "name": "WordPress",
    "slug": "wordpress-development-services",
    "icon": tech2,
    "summary": "Create easy-to-manage and SEO-friendly websites with WordPress. From websites and blogs to themes and plugins, WordPress offers a solution for growing your online presence.",
    "heroTitle": "Create a WordPress Website Your Team Can Manage",
    "heroDescription": "Flexible websites, tailored publishing workflows, and WooCommerce stores built around your content and customers.",
    "stack": "WordPress themes, custom plugins, Gutenberg blocks, and WooCommerce.",
    "services": [
      {
        "title": "Custom WordPress Websites",
        "description": "Build responsive business websites with clear navigation and straightforward content management."
      },
      {
        "title": "Theme Development",
        "description": "Create or customize themes with reusable layouts that reflect your visual identity."
      },
      {
        "title": "Plugin Development & Integration",
        "description": "Extend your site with custom functionality and carefully selected plugin integrations."
      },
      {
        "title": "WooCommerce Development",
        "description": "Build product catalogues, shopping journeys, and payment integrations for your online store."
      },
      {
        "title": "Content Management Workflows",
        "description": "Give editors reusable blocks, useful content types, and appropriate publishing permissions."
      },
      {
        "title": "Migration & Maintenance",
        "description": "Move existing content, preserve important URLs, and maintain themes, plugins, and backups."
      }
    ],
    "industries": [
      "WordPress healthcare websites with service content and appointment enquiries, with sensitive data handled through suitable integrations.",
      "WooCommerce storefronts with product management, payments, and order processing.",
      "WordPress financial services websites with clear product information and enquiry journeys.",
      "WordPress logistics websites with service information and connected shipment enquiry tools.",
      "WordPress learning websites with course content, publishing workflows, and learning platform integrations.",
      "WordPress property websites with managed listings, search filters, and agent enquiries."
    ],
    "faqs": [
      {
        "question": "How much does WordPress development cost?",
        "answer": "The scope, integrations, design requirements, and ongoing support determine the cost. Share your requirements so we can prepare a project estimate."
      },
      {
        "question": "How do I hire WordPress developers?",
        "answer": "Share your project goals, timeline, and required skills. We can propose a WordPress team or an engagement model suited to your needs."
      },
      {
        "question": "Will my team be able to update the website?",
        "answer": "Yes. We configure an editor experience with reusable blocks and content types, and provide handover guidance for everyday updates."
      },
      {
        "question": "Can you build an online store with WordPress?",
        "answer": "Yes. We use WooCommerce to develop product catalogues, checkout flows, shipping configuration, and payment integrations."
      },
      {
        "question": "Do you provide ongoing WordPress support?",
        "answer": "Yes. Support can include bug fixes, dependency updates, monitoring, performance improvements, and planned feature enhancements."
      }
    ]
  },
  {
    "name": "React",
    "slug": "react-development-services",
    "icon": tech3,
    "summary": "Create fast, interactive, and responsive user experiences with React. Our team builds modern web applications with reusable components, smooth performance, and scalable architecture.",
    "heroTitle": "Build Interactive React Applications That Scale",
    "heroDescription": "Responsive interfaces, reusable components, and connected web applications designed for your users and workflows.",
    "stack": "React, TypeScript, reusable component systems, and API integrations.",
    "services": [
      {
        "title": "Custom React Applications",
        "description": "Develop interactive web applications shaped around your product requirements and user journeys."
      },
      {
        "title": "Component & Design Systems",
        "description": "Create reusable components with consistent states, accessibility, and responsive behavior."
      },
      {
        "title": "Dashboards & Business Portals",
        "description": "Turn complex workflows into clear dashboards, reporting tools, and customer portals."
      },
      {
        "title": "API Integration & State Management",
        "description": "Connect interfaces to backend services and handle loading, errors, and application state."
      },
      {
        "title": "Performance & Accessibility",
        "description": "Improve rendering, asset loading, keyboard navigation, and usability across devices."
      },
      {
        "title": "React Migration & Maintenance",
        "description": "Modernize legacy interfaces incrementally and maintain your application as requirements evolve."
      }
    ],
    "industries": [
      "React patient portals and appointment interfaces with role-based access and carefully planned handling of sensitive data.",
      "React retail experiences with product discovery, order workflows, and connected customer services.",
      "React financial dashboards and customer workflows with access controls and integrated reporting.",
      "React logistics interfaces that connect shipment updates, delivery workflows, and operational data.",
      "React learning experiences with course content, learner accounts, and progress tracking.",
      "React property experiences with searchable listings, enquiry workflows, and content management."
    ],
    "faqs": [
      {
        "question": "How much does React development cost?",
        "answer": "The scope, integrations, design requirements, and ongoing support determine the cost. Share your requirements so we can prepare a project estimate."
      },
      {
        "question": "How do I hire React developers?",
        "answer": "Share your project goals, timeline, and required skills. We can propose a React team or an engagement model suited to your needs."
      },
      {
        "question": "Can React work with my existing backend?",
        "answer": "Yes. React interfaces can connect to existing APIs. We review authentication, data formats, and backend capabilities before integration."
      },
      {
        "question": "Can you modernize an existing React application?",
        "answer": "Yes. We review components, dependencies, performance, and accessibility, then plan incremental improvements alongside existing features."
      },
      {
        "question": "Do you provide ongoing React support?",
        "answer": "Yes. Support can include bug fixes, dependency updates, monitoring, performance improvements, and planned feature enhancements."
      }
    ]
  },
  {
    "name": "PHP",
    "slug": "php-development-services",
    "icon": tech4,
    "summary": "Build secure, scalable, and high-performing web applications with PHP. We create custom websites, backend systems, APIs, and business solutions tailored to your requirements.",
    "heroTitle": "Build Smarter PHP Applications with AI-Powered Development",
    "heroDescription": "Transform your business ideas into secure, scalable, and intelligent web applications with our PHP development expertise combined with AI capabilities. We build high-performance solutions that automate processes, enhance user experiences, and help businesses grow faster.",
    "stack": "Laravel, CodeIgniter, Symfony, CakePHP, and Zend.",
    "services": [
      {
        "title": "Custom PHP Web Development",
        "description": "Build unique, workflow-driven web apps with custom PHP web development."
      },
      {
        "title": "Enterprise PHP Solutions",
        "description": "Reliable, secure systems for large-scale businesses with compliance-ready architecture."
      },
      {
        "title": "PHP E-commerce Development",
        "description": "High-converting online stores with PHP e-commerce development on Magento, WooCommerce, or custom platforms."
      },
      {
        "title": "PHP API Development & Integration",
        "description": "Connect CRMs, ERPs, and third-party services seamlessly."
      },
      {
        "title": "PHP CMS Development",
        "description": "Tailored WordPress, Drupal, Joomla, or custom CMS solutions."
      },
      {
        "title": "PHP Migration & Upgradation Services",
        "description": "Upgrade legacy systems to modern PHP frameworks with zero downtime."
      }
    ],
    "industries": [
      "AI-powered healthcare platforms, HIPAA-compliant portals, and intelligent telemedicine solutions built with secure PHP technologies.",
      "AI-driven e-commerce platforms with smart recommendations, automation, and scalable PHP solutions to enhance customer experiences.",
      "Secure financial platforms with AI-powered analytics, automated workflows, and enterprise PHP solutions for modern banking needs.",
      "Intelligent logistics platforms with AI-based tracking, predictive insights, and real-time PHP-powered management systems.",
      "AI-enabled learning platforms, digital classrooms, and scalable PHP applications designed for personalized education experiences.",
      "Smart property platforms with AI-powered search, automation, and custom PHP solutions for seamless real estate management."
    ],
    "faqs": [
      {
        "question": "How much does it cost to develop a PHP website?",
        "answer": "Costs vary by complexity—basic sites start around USD 5k, enterprise systems can exceed USD 50k"
      },
      {
        "question": "How do I hire dedicated PHP developers?",
        "answer": "You can hire dedicated PHP developers by sharing your project requirements, required skills, timeline, and team size. We can then match you with experienced developers who fit your project needs."
      },
      {
        "question": "Do you work with all PHP frameworks?",
        "answer": "Yes, we work with popular PHP frameworks including Laravel, Symfony, CodeIgniter, Yii, and other PHP-based technologies."
      },
      {
        "question": "Can you migrate my existing website to PHP?",
        "answer": "Yes, we can migrate your existing website or application to PHP while preserving your data, functionality, and user experience, with minimal disruption"
      },
      {
        "question": "Do you offer PHP maintenance services?",
        "answer": "Yes, we offer ongoing PHP maintenance and support, including bug fixes, security updates, performance optimization, feature enhancements, and regular monitoring."
      }
    ]
  },
  {
    "name": "Python",
    "slug": "python-development-services",
    "icon": tech5,
    "summary": "Build data-driven applications with Python. From web development and automation to AI, machine learning, and data solutions, Python helps turn ideas into powerful digital products.",
    "heroTitle": "Turn Data and Ideas into Powerful Python Applications",
    "heroDescription": "Web services, automation tools, and data applications that reduce manual work and connect your business systems.",
    "stack": "Django, Flask, FastAPI, and Python data processing tools.",
    "services": [
      {
        "title": "Python Web Applications",
        "description": "Build business applications with structured workflows, permissions, and maintainable backend code."
      },
      {
        "title": "API Development",
        "description": "Create documented services that connect frontend applications, mobile products, and third-party tools."
      },
      {
        "title": "Workflow Automation",
        "description": "Automate repetitive tasks, scheduled jobs, and data transfers between business systems."
      },
      {
        "title": "Data Processing & Reporting",
        "description": "Validate, transform, and organize business data into useful reports and analytics workflows."
      },
      {
        "title": "AI & Machine Learning Integration",
        "description": "Connect models and AI services to your application with evaluation and human review where needed."
      },
      {
        "title": "Modernization & Support",
        "description": "Refactor existing Python services, improve tests, and maintain deployment and operational workflows."
      }
    ],
    "industries": [
      "Python patient portals and appointment interfaces with role-based access and carefully planned handling of sensitive data.",
      "Python retail experiences with product discovery, order workflows, and connected customer services.",
      "Python financial dashboards and customer workflows with access controls and integrated reporting.",
      "Python logistics interfaces that connect shipment updates, delivery workflows, and operational data.",
      "Python learning experiences with course content, learner accounts, and progress tracking.",
      "Python property experiences with searchable listings, enquiry workflows, and content management."
    ],
    "faqs": [
      {
        "question": "How much does Python development cost?",
        "answer": "The scope, integrations, design requirements, and ongoing support determine the cost. Share your requirements so we can prepare a project estimate."
      },
      {
        "question": "How do I hire Python developers?",
        "answer": "Share your project goals, timeline, and required skills. We can propose a Python team or an engagement model suited to your needs."
      },
      {
        "question": "Can Python automate our existing business processes?",
        "answer": "Yes. We identify repetitive tasks, data sources, and exception handling requirements, then develop automation with logging and monitoring."
      },
      {
        "question": "Can you add AI features to a Python application?",
        "answer": "Yes. We can integrate suitable models or AI services and evaluate their output against your use case, data requirements, and quality expectations."
      },
      {
        "question": "Do you provide ongoing Python support?",
        "answer": "Yes. Support can include bug fixes, dependency updates, monitoring, performance improvements, and planned feature enhancements."
      }
    ]
  },
  {
    "name": "Node.js",
    "slug": "nodejs-development-services",
    "icon": tech6,
    "summary": "Build backend solutions with Node.js. Its event-driven architecture makes it an option for applications requiring real-time functionality, data exchange, and scalable API infrastructure.",
    "heroTitle": "Build Connected Applications with Node.js",
    "heroDescription": "Backend services, APIs, and real-time features that keep your applications and business systems connected.",
    "stack": "Node.js, Express, NestJS, TypeScript, and WebSocket integrations.",
    "services": [
      {
        "title": "Custom Node.js Backends",
        "description": "Develop backend services with clear business logic, authentication, and structured data access."
      },
      {
        "title": "REST API Development",
        "description": "Build documented APIs for web apps, mobile clients, and third-party integrations."
      },
      {
        "title": "Real-Time Applications",
        "description": "Add messaging, notifications, and live updates using event-driven communication."
      },
      {
        "title": "Service Integrations",
        "description": "Connect payment services, CRMs, and other tools with validation and error handling."
      },
      {
        "title": "Background Jobs & Queues",
        "description": "Move suitable work into background jobs with retries, monitoring, and predictable processing."
      },
      {
        "title": "Backend Modernization",
        "description": "Improve existing Node.js systems with dependency updates, tests, and deployment refinements."
      }
    ],
    "industries": [
      "Node.js patient portals and appointment interfaces with role-based access and carefully planned handling of sensitive data.",
      "Node.js retail experiences with product discovery, order workflows, and connected customer services.",
      "Node.js financial dashboards and customer workflows with access controls and integrated reporting.",
      "Node.js logistics interfaces that connect shipment updates, delivery workflows, and operational data.",
      "Node.js learning experiences with course content, learner accounts, and progress tracking.",
      "Node.js property experiences with searchable listings, enquiry workflows, and content management."
    ],
    "faqs": [
      {
        "question": "How much does Node.js development cost?",
        "answer": "The scope, integrations, design requirements, and ongoing support determine the cost. Share your requirements so we can prepare a project estimate."
      },
      {
        "question": "How do I hire Node.js developers?",
        "answer": "Share your project goals, timeline, and required skills. We can propose a Node.js team or an engagement model suited to your needs."
      },
      {
        "question": "Can you build real-time features with Node.js?",
        "answer": "Yes. We develop features such as live notifications and messaging, choosing communication and persistence tools to match the application."
      },
      {
        "question": "Can Node.js support our frontend and mobile applications?",
        "answer": "Yes. We can build shared APIs with authentication, validation, and documented data contracts for multiple clients."
      },
      {
        "question": "Do you provide ongoing Node.js support?",
        "answer": "Yes. Support can include bug fixes, dependency updates, monitoring, performance improvements, and planned feature enhancements."
      }
    ]
  },
  {
    "name": "Next.js",
    "slug": "nextjs-development-services",
    "icon": tech7,
    "summary": "Build fast, SEO-friendly, and scalable web applications with Next.js. Its React framework supports server-side rendering, optimized performance, and features for creating experiences.",
    "heroTitle": "Deliver Fast, Discoverable Experiences with Next.js",
    "heroDescription": "React-based websites and applications with rendering strategies chosen for your content, users, and business goals.",
    "stack": "Next.js, React, TypeScript, CMS integrations, and deployment platforms.",
    "services": [
      {
        "title": "Custom Next.js Applications",
        "description": "Build responsive websites and applications with reusable React components and organized routing."
      },
      {
        "title": "Content & Marketing Websites",
        "description": "Deliver content-focused pages with metadata, structured navigation, and CMS publishing workflows."
      },
      {
        "title": "Rendering & Performance",
        "description": "Choose appropriate server rendering, static generation, and caching for each part of your application."
      },
      {
        "title": "Full-Stack Integrations",
        "description": "Connect server-side workflows, authentication, databases, and external services."
      },
      {
        "title": "Headless Commerce & CMS",
        "description": "Build custom storefronts and content experiences connected to existing commerce and publishing systems."
      },
      {
        "title": "Migration & Deployment",
        "description": "Move existing applications with a route and data migration plan, then configure deployment and monitoring."
      }
    ],
    "industries": [
      "Next.js patient portals and appointment interfaces with role-based access and carefully planned handling of sensitive data.",
      "Next.js retail experiences with product discovery, order workflows, and connected customer services.",
      "Next.js financial dashboards and customer workflows with access controls and integrated reporting.",
      "Next.js logistics interfaces that connect shipment updates, delivery workflows, and operational data.",
      "Next.js learning experiences with course content, learner accounts, and progress tracking.",
      "Next.js property experiences with searchable listings, enquiry workflows, and content management."
    ],
    "faqs": [
      {
        "question": "How much does Next.js development cost?",
        "answer": "The scope, integrations, design requirements, and ongoing support determine the cost. Share your requirements so we can prepare a project estimate."
      },
      {
        "question": "How do I hire Next.js developers?",
        "answer": "Share your project goals, timeline, and required skills. We can propose a Next.js team or an engagement model suited to your needs."
      },
      {
        "question": "Can Next.js help with search visibility?",
        "answer": "We implement metadata, crawlable content, appropriate rendering, and performance improvements. Search rankings also depend on content and other factors."
      },
      {
        "question": "Can you connect Next.js to our CMS?",
        "answer": "Yes. We integrate your CMS content, previews, and publishing workflow and choose how published changes reach the website."
      },
      {
        "question": "Do you provide ongoing Next.js support?",
        "answer": "Yes. Support can include bug fixes, dependency updates, monitoring, performance improvements, and planned feature enhancements."
      }
    ]
  },
  {
    "name": "Laravel",
    "slug": "laravel-development-services",
    "icon": tech8,
    "summary": "Build high-performance web applications with Laravel. Its clean architecture and powerful features make it ideal for custom platforms, APIs, portals, and business solutions.",
    "heroTitle": "Build Reliable Business Platforms with Laravel",
    "heroDescription": "Custom applications, portals, and APIs with organized backend workflows and room for future growth.",
    "stack": "Laravel, Eloquent, Blade, queues, and PHP ecosystem integrations.",
    "services": [
      {
        "title": "Custom Laravel Applications",
        "description": "Build business platforms with maintainable application structure and clear domain workflows."
      },
      {
        "title": "Customer & Business Portals",
        "description": "Create portals with roles, permissions, account management, and tailored reporting."
      },
      {
        "title": "Laravel API Development",
        "description": "Develop APIs with authentication, validation, and consistent responses for connected applications."
      },
      {
        "title": "Commerce & Payment Integrations",
        "description": "Connect catalogues, order processing, payment services, and business systems."
      },
      {
        "title": "Queues & Workflow Automation",
        "description": "Manage background tasks, notifications, and scheduled processes with monitoring and retries."
      },
      {
        "title": "Laravel Upgrades & Support",
        "description": "Plan framework upgrades, improve application tests, and maintain reliable operational workflows."
      }
    ],
    "industries": [
      "Laravel patient portals and appointment interfaces with role-based access and carefully planned handling of sensitive data.",
      "Laravel retail experiences with product discovery, order workflows, and connected customer services.",
      "Laravel financial dashboards and customer workflows with access controls and integrated reporting.",
      "Laravel logistics interfaces that connect shipment updates, delivery workflows, and operational data.",
      "Laravel learning experiences with course content, learner accounts, and progress tracking.",
      "Laravel property experiences with searchable listings, enquiry workflows, and content management."
    ],
    "faqs": [
      {
        "question": "How much does Laravel development cost?",
        "answer": "The scope, integrations, design requirements, and ongoing support determine the cost. Share your requirements so we can prepare a project estimate."
      },
      {
        "question": "How do I hire Laravel developers?",
        "answer": "Share your project goals, timeline, and required skills. We can propose a Laravel team or an engagement model suited to your needs."
      },
      {
        "question": "Can you upgrade an existing Laravel application?",
        "answer": "Yes. We review its framework version, dependencies, custom code, and tests, then plan and validate a staged upgrade."
      },
      {
        "question": "Can Laravel connect to our other business tools?",
        "answer": "Yes. We build integrations with supported APIs for payments, CRMs, inventory systems, and other business services."
      },
      {
        "question": "Do you provide ongoing Laravel support?",
        "answer": "Yes. Support can include bug fixes, dependency updates, monitoring, performance improvements, and planned feature enhancements."
      }
    ]
  },
  {
    "name": "JavaScript",
    "slug": "javascript-development-services",
    "icon": tech9,
    "summary": "Interactive websites, application interfaces, and connected features that bring your digital experience to life.",
    "heroTitle": "Create Engaging Digital Products with JavaScript",
    "heroDescription": "Interactive websites, application interfaces, and connected features that bring your digital experience to life.",
    "stack": "JavaScript, TypeScript, browser APIs, and frontend frameworks.",
    "services": [
      {
        "title": "Custom JavaScript Development",
        "description": "Build interactive website features and application interfaces tailored to your user journeys."
      },
      {
        "title": "Frontend Application Development",
        "description": "Create reusable UI modules with clear navigation, state handling, and responsive layouts."
      },
      {
        "title": "API & Service Integration",
        "description": "Connect browser interfaces to business services with loading states and helpful error handling."
      },
      {
        "title": "Interactive User Experiences",
        "description": "Add forms, live search, dashboards, and visual interactions that support real user needs."
      },
      {
        "title": "Performance & Accessibility",
        "description": "Improve script loading, interaction responsiveness, keyboard support, and cross-browser behavior."
      },
      {
        "title": "Modernization & Maintenance",
        "description": "Refactor legacy scripts, introduce useful tests, and maintain integrations as your product grows."
      }
    ],
    "industries": [
      "JavaScript patient portals and appointment interfaces with role-based access and carefully planned handling of sensitive data.",
      "JavaScript retail experiences with product discovery, order workflows, and connected customer services.",
      "JavaScript financial dashboards and customer workflows with access controls and integrated reporting.",
      "JavaScript logistics interfaces that connect shipment updates, delivery workflows, and operational data.",
      "JavaScript learning experiences with course content, learner accounts, and progress tracking.",
      "JavaScript property experiences with searchable listings, enquiry workflows, and content management."
    ],
    "faqs": [
      {
        "question": "How much does JavaScript development cost?",
        "answer": "The scope, integrations, design requirements, and ongoing support determine the cost. Share your requirements so we can prepare a project estimate."
      },
      {
        "question": "How do I hire JavaScript developers?",
        "answer": "Share your project goals, timeline, and required skills. We can propose a JavaScript team or an engagement model suited to your needs."
      },
      {
        "question": "Can you improve an existing JavaScript website?",
        "answer": "Yes. We review the code, interaction patterns, performance, and accessibility, then implement targeted improvements."
      },
      {
        "question": "Do you use JavaScript or TypeScript?",
        "answer": "We choose based on your project. TypeScript can help teams maintain larger applications, while JavaScript remains suitable for many smaller integrations."
      },
      {
        "question": "Do you provide ongoing JavaScript support?",
        "answer": "Yes. Support can include bug fixes, dependency updates, monitoring, performance improvements, and planned feature enhancements."
      }
    ]
  }
];
