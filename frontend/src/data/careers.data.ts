export interface JobOpening {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  jobType: string;
  experience: string;
  shortDescription: string;
  fullDescription: string;
  responsibilities: string[];
  requirements: string[];
  preferredQualifications?: string[];
  link: string;
}

export const jobOpenings: JobOpening[] = [
  {
    id: "ppc-executive",
    slug: "ppc-executive",
    title: "PPC Executive",
    category: "Paid Ads & Growth",
    location: "Mohali, Punjab",
    jobType: "Full-Time",
    experience: "1-3 Years",
    shortDescription:
      "Techno Deviser seeks a PPC Executive to manage and optimize paid campaigns across Google, Meta, and other social media platforms.",
    fullDescription:
      "Techno Deviser is looking for a creative and result-driven PPC Executive to manage and optimize paid campaigns across Google AdWords, Meta (Facebook & Instagram), LinkedIn, and other Social Media Platforms. You will play a key role in driving targeted traffic, generating quality leads, and achieving advertising goals through strategic campaign management.",
    responsibilities: [
      "Plan, execute, and optimize paid advertising campaigns across Google Ads (AdWords), Meta Ads (Facebook & Instagram), LinkedIn Ads, and other relevant platforms.",
      "Monitor daily performance, manage budgets, track conversions, and ensure campaigns meet set KPIs.",
      "Perform keyword research, audience targeting, and remarketing setup.",
      "Coordinate with the design team to develop compelling ad creatives.",
      "Conduct A/B testing on ad creatives, copy, and landing pages to improve campaign performance.",
      "Analyze data and prepare detailed performance reports with insights and optimization suggestions.",
      "Stay updated with platform changes and implement best practices to improve campaign outcomes.",
    ],
    requirements: [
      "Proven hands-on experience with Google AdWords and Meta Ads platforms.",
      "Strong ability to manage end-to-end paid ad campaigns independently.",
      "Proficiency in keyword strategy, audience segmentation, and retargeting techniques.",
      "Skilled in Google Analytics, conversion tracking, and performance monitoring.",
      "Advanced Excel skills and experience with data analysis.",
      "Strong analytical thinking and problem-solving abilities.",
      "Excellent written and verbal communication skills.",
      "Creative mindset with a keen eye for detail and performance-driven approach.",
    ],
    preferredQualifications: [
      "Experience with tools like SEMrush, Ahrefs, or HubSpot.",
      "Previous work on e-commerce or lead generation campaigns.",
    ],
    link: "/careers/ppc-executive",
  },
  {
    id: "software",
    slug: "software",
    title: "Software",
    category: "Software Engineering",
    location: "Mohali, Punjab",
    jobType: "Full-Time",
    experience: "1-3 Years",
    shortDescription:
      "Techno Deviser seeks a Software Developer to build scalable, robust web applications and digital solutions.",
    fullDescription:
      "Techno Deviser is looking for a talented and passionate Software Developer to design, build, and maintain efficient, scalable, and secure applications. You will collaborate with cross-functional teams to deliver high-quality software solutions that solve real business challenges.",
    responsibilities: [
      "Develop, test, and maintain robust web applications and software solutions.",
      "Collaborate with product managers, UI/UX designers, and backend developers to implement end-to-end features.",
      "Write clean, modular, maintainable, and well-documented code.",
      "Troubleshoot, debug, and upgrade existing systems and applications.",
      "Implement security best practices and ensure optimal software performance.",
      "Participate in code reviews, sprint planning, and architectural discussions.",
    ],
    requirements: [
      "Proven experience in modern web software development (JavaScript/TypeScript, React, Node.js, or related stacks).",
      "Solid understanding of RESTful APIs, database design (SQL/NoSQL), and version control with Git.",
      "Familiarity with modern software development life cycles (Agile/Scrum).",
      "Strong problem-solving, debugging, and analytical skills.",
      "Good understanding of software design principles, data structures, and algorithms.",
      "Strong communication skills and enthusiasm for teamwork.",
    ],
    preferredQualifications: [
      "Experience with cloud services (AWS / Google Cloud / Vercel).",
      "Familiarity with CI/CD pipelines and automated testing.",
    ],
    link: "/careers/software",
  },
  {
    id: "shopify-developer",
    slug: "shopify-developer",
    title: "Shopify Developer",
    category: "E-Commerce Development",
    location: "Mohali, Punjab",
    jobType: "Full-Time",
    experience: "1-5 Years",
    shortDescription:
      "Techno Deviser seeks a skilled Shopify Developer to develop, customize, and optimize Shopify stores.",
    fullDescription:
      "The position of skilled Shopify Developer currently exists at Techno Deviser. Candidate must develop Shopify stores and apply store customizations as well as optimization to deliver superior user experiences coupled with business success. The role requires you to collaborate directly with design and marketing teams for managing scalable eCommerce solutions. Proficiency in Shopify Liquid combined with knowledge of JavaScript and API integration experience and understanding of React.js or Node.js provides additional advantage in this role.",
    responsibilities: [
      "Your role requires implementation of Shopify Liquid, HTML, CSS, JavaScript and maintenance of Shopify stores, themes alongside apps.",
      "A focus should be set on Shopify website optimization for both performance improvements alongside speed enhancement along with appropriate application of SEO principles.",
      "The implementation of third-party programs and Application Programming Interfaces (APIs) enables better store functionality.",
      "The job requires resolving every Shopify problem that includes finding bugs and addressing performance problems.",
      "Designers should collaborate with me to implement user interface and user experience solutions for eCommerce websites.",
      "Create original components and abilities according to business specifications.",
      "The consultant must maintain awareness of existing Shopify tools and advanced features together with established industry practices.",
    ],
    requirements: [
      "Good Communication Skills",
      "Bachelor’s degree (or equivalent) in Computer Science, IT, or a related field.",
      "1-5 years of experience in Shopify development.",
      "Strong proficiency in Shopify Liquid, HTML, CSS, JavaScript and jQuery.",
      "The candidate has expertise in working with Shopify APIs together with experience developing custom apps and integrating payment gateways.",
      "The preferred candidate holds knowledge of React.js Node.js and headless commerce solutions.",
      "Knowledge of SEO best practices, website performance optimization and Shopify analytics.",
      "The candidate must possess experience using Git version control systems and deployment methods.",
      "The candidate possesses strong problem-solving capabilities along with speed-related work skills.",
    ],
    link: "/careers/shopify-developer",
  },
  {
    id: "web-developer-php-fresher",
    slug: "web-developer-php-fresher",
    title: "Web Developer - PHP Fresher",
    category: "Backend & Web Development",
    location: "Mohali, Punjab",
    jobType: "Full-Time",
    experience: "6 Month Training in Php",
    shortDescription:
      "Kickstart your career with Techno Deviser as a PHP Developer (Fresher) and gain experience through real project work.",
    fullDescription:
      "Kickstart Your Career with Techno Deviser! The PHP Developer (Fresher) position at Techno Deviser has an opening for the right candidate. Individuals who are passionate about web development can find excellent learning possibilities at this company while gaining experience through real project work. As a PHP Developer at Techno Deviser you can develop skills through practical work with PHP and front-end programming methods as well as the Laravel framework. The current position offers prospective developers who want to establish backend development skills to apply immediately.",
    responsibilities: [
      "PHP Developers must work together with front-end developers to unite user-friendly features into program applications.",
      "Create PHP modules that will work efficiently and also enable testing and modular design.",
      "You should develop PHP code that performs quickly but you must also build it for better scalability and performance results.",
      "The role requires core applications and database troubleshooting and maintenance together with testing tasks.",
      "Users should function as part of cross-functional teams to convert business requirements into technical implementation.",
    ],
    requirements: [
      "Good Communication Skill",
      "Bachelor’s degree in Computer Science, IT, or a related field.",
      "A candidate must finish at least 6 months of training specific to PHP programming.",
      "Basic knowledge of PHP frameworks (Laravel, CakePHP, etc.).",
      "Familiarity with JavaScript, Ajax, jQuery, HTML, and other front-end technologies.",
      "Understanding of object-oriented programming concepts.",
      "In addition to being required knowledge expertise with any PHP-based CMS or framework provides an advantage to candidates.",
      "An employee must possess excellent problem-solving abilities along with a learning mindset.",
    ],
    preferredQualifications: [
      "Bachelor’s degree in Computer Science or a related field is necessary.",
      "Must have completed 6 months of PHP training.",
      "Excellent verbal and written communication skills.",
    ],
    link: "/careers/web-developer-php-fresher",
  },
  {
    id: "web-designer-fresher",
    slug: "web-designer-fresher",
    title: "Web Designer - Fresher",
    category: "UI/UX & Web Design",
    location: "Mohali, Punjab",
    jobType: "Full-Time",
    experience: "6 Month Training in Web Designing",
    shortDescription:
      "Techno Deviser is looking for a fresher Web Designer to create visually stunning and user-friendly websites.",
    fullDescription:
      "Kickstart Your Career with Techno Deviser! Are you a creative individual with a passion for web design? Techno Deviser is looking for a fresher Web Designer to join our team! In this role, you will work closely with developers and designers to create visually stunning and user-friendly websites. This is a great opportunity to start your career in web design and gain hands-on experience with real-world projects.",
    responsibilities: [
      "Design engaging and responsive websites using HTML, CSS and JavaScript.",
      "Create wireframes, prototypes and UI/UX designs using Figma, Adobe XD, or Sketch.",
      "Collaborate with developers to implement design elements effectively.",
      "Optimize web pages for speed, usability and SEO best practices.",
      "Ensure consistency in branding, color schemes and typography across all web projects.",
      "Stay updated with the latest trends in web design and user experience.",
    ],
    requirements: [
      "Good Communication Skills",
      "Bachelor’s degree (or equivalent) in Web Design, Graphic Design, or a related field.",
      "Basic knowledge of HTML, CSS, JavaScript and responsive design principles.",
      "Familiarity with Figma, Adobe Photoshop, Illustrator and Adobe XD.",
      "Strong creativity and attention to detail.",
      "Ability to learn quickly and work in a team-oriented environment.",
    ],
    link: "/careers/web-designer-fresher",
  },
];
