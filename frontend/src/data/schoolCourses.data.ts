import learn1 from "../assets/images/learn-1.svg";
import learn2 from "../assets/images/learn-2.svg";
import learn3 from "../assets/images/learn-3.svg";
import learn4 from "../assets/images/learn-4.svg";
import learn5 from "../assets/images/learn-5.svg";
import learn6 from "../assets/images/learn-6.svg";
import learn7 from "../assets/images/learn-7.svg";
import learn8 from "../assets/images/learn-8.svg";
import learn9 from "../assets/images/learn-9.svg";
import learn10 from "../assets/images/learn-10.svg";
import learn11 from "../assets/images/learn-11.svg";
import learn12 from "../assets/images/learn-12.svg";
import learn13 from "../assets/images/learn-13.svg";
import learn14 from "../assets/images/learn-14.svg";
import learn15 from "../assets/images/learn-15.svg";
import learn16 from "../assets/images/learn-16.svg";
import learn17 from "../assets/images/learn-17.svg";
import learn18 from "../assets/images/learn-18.svg";
import learn19 from "../assets/images/learn-19.svg";
import learn20 from "../assets/images/learn-20.svg";
import learn21 from "../assets/images/learn-21.svg";
import learn22 from "../assets/images/learn-22.svg";
import learn23 from "../assets/images/learn-23.svg";
import learn24 from "../assets/images/learn-24.svg";
import learn25 from "../assets/images/learn-25.svg";
import learn26 from "../assets/images/learn-26.svg";
import learn27 from "../assets/images/learn-27.svg";
import learn28 from "../assets/images/learn-28.svg";
import learn29 from "../assets/images/learn-29.svg";
import learn30 from "../assets/images/learn-30.svg";
import learn31 from "../assets/images/learn-31.svg";
import learn32 from "../assets/images/learn-32.svg";
import learn33 from "../assets/images/learn-33.svg";
import learn34 from "../assets/images/learn-34.svg";
import learn35 from "../assets/images/learn-35.svg";
import learn36 from "../assets/images/learn-36.svg";
import learn37 from "../assets/images/learn-37.svg";
import learn38 from "../assets/images/learn-38.svg";
import learn39 from "../assets/images/learn-39.svg";
import learn40 from "../assets/images/learn-40.svg";
import learn41 from "../assets/images/learn-41.svg";
import learn42 from "../assets/images/learn-42.svg";
import learn43 from "../assets/images/learn-43.svg";
import learn44 from "../assets/images/learn-44.svg";
import learn45 from "../assets/images/learn-45.svg";
import sch2 from "../assets/images/sch-2.png";
import sch3 from "../assets/images/sch-3.png";
import sch4 from "../assets/images/sch-4.png";
import sch5 from "../assets/images/sch-5.png";
import sch6 from "../assets/images/sch-6.png";
import sch7 from "../assets/images/sch-7.png";
import sch8 from "../assets/images/sch-8.png";
import sch9 from "../assets/images/sch-9.png";

import type { CourseBenefit, SyllabusModule } from "./types";

// Course cards and detail pages share this catalog. Edit fees and durations here.

export interface SchoolCourse {
  slug: string;
  title: string;
  description: string;
  icons: string[];
  duration: string;
  price: string;
  mode: string;
  link: string;
}

interface CourseCurriculum {
  tagline: string;
  name?: string;
  sourceUrl?: string;
  fee?: string;
  duration?: string;
  frequency?: string;
  level?: string;
  instructor?: string;
  benefitsTitle?: string;
  prerequisitesTitle?: string;
  descriptions?: string[];
  benefits?: CourseBenefit[];
  prerequisites?: { id: number; title: string; description: string }[];
  audience?: string;
  hours?: string;
  images?: string[]; 

  modules: { title: string; topics: string[] }[];
}

export const courseCurricula: Record<string, CourseCurriculum> = {
  // Source: https://technodeviser.com/web-development-course
  "web-development": {
    "name": "Web Development Training in Mohali with Techno Deviser",
    "tagline": "Web Development Course in Mohali",
    "images": [sch2],
    "descriptions": [
      "Are you thinking of starting your own website? Are you living in Mohali and looking for the best institute to get website development training? If your answer is yes, we have the perfect solution for you.",
      "Look no further for the best institute or academy because Techno Deviser is the leading institute that provides comprehensive website development training. Connect with us and avail the best website development course in Mohali offered by our expert trainers.",
      "For more information, feel free to send us your queries through email at info@technodeviser.com."
    ],
    "hours": "Flexible",
    "audience": "Build your web development skills with a basic understanding of English, an interest in building and designing websites, and curiosity about how web technologies work.",
    "benefits": [
      {
        "id": "web-benefit-1",
        "title": "Basic Web Development Skills",
        "description": "Learn the essentials of web development, including HTML, CSS, and JavaScript. Understand how to create and style web pages and make them work on all devices.",
        "tag": "Practical Learning"
      },
      {
        "id": "web-benefit-2",
        "title": "Hands-On Practice",
        "description": "Build and design real websites with practical exercises. Get experience with coding and see how different web development tools and techniques work.",
        "tag": "Practical Learning"
      },
      {
        "id": "web-benefit-3",
        "title": "Advanced Techniques",
        "description": "Explore more complex topics like creating websites with back-end technologies and using databases. Learn about modern web development practices.",
        "tag": "Practical Learning"
      },
      {
        "id": "web-benefit-4",
        "title": "Real-World Projects",
        "description": "Work on actual projects and study examples to see how web development skills are used in real life. Apply what you learn to solve real problems.",
        "tag": "Practical Learning"
      },
      {
        "id": "web-benefit-5",
        "title": "Summary",
        "description": "The Web Development Course at Techno Deviser gives you the skills and experience needed to build and manage websites, solve web development problems, and achieve your goals.",
        "tag": "Practical Learning"
      }
    ],
    "prerequisites": [
      {
        "id": 1,
        "title": "Basic understanding of English",
        "description": ""
      },
      {
        "id": 2,
        "title": "Interest in building and designing websites",
        "description": ""
      },
      {
        "id": 3,
        "title": "Curiosity about how web technologies work",
        "description": ""
      }
    ],
    "modules": [
      {
        "title": "Introduction",
        "topics": [
          "What is web development?",
          "Overview of web development technologies",
          "How websites work",
          "Understanding the client-server model",
          "Test Task"
        ]
      },
      {
        "title": "HTML & CSS",
        "topics": [
          "Introduction to HTML",
          "HTML elements and structure",
          "Introduction to CSS",
          "Styling with CSS",
          "Building layouts with Flexbox and Grid",
          "Responsive design principles",
          "Test Assignment"
        ]
      },
      {
        "title": "JavaScript Basics",
        "topics": [
          "Introduction to JavaScript",
          "Data types and variables",
          "Functions and scope",
          "Events and event handling",
          "DOM manipulation",
          "Introduction to ES6 features",
          "Test Assignment"
        ]
      },
      {
        "title": "Advanced JavaScript",
        "topics": [
          "Asynchronous JavaScript (Callbacks, Promises, Async/Await)",
          "Working with APIs",
          "Error handling",
          "JavaScript design patterns",
          "Modern JavaScript frameworks (overview)",
          "Test Assignment"
        ]
      },
      {
        "title": "Front-end Frameworks",
        "topics": [
          "Introduction to front-end frameworks",
          "React basics",
          "Component-based architecture",
          "State management",
          "Routing in React",
          "Building a simple React application",
          "Test Assignment"
        ]
      },
      {
        "title": "Backend Development",
        "topics": [
          "Introduction to server-side development",
          "Overview of backend technologies",
          "Node.js basics",
          "Express.js for building web applications",
          "Working with databases (SQL and NoSQL)",
          "REST APIs",
          "Authentication and authorization",
          "Test Assignment"
        ]
      },
      {
        "title": "Version Control with Git",
        "topics": [
          "Introduction to version control",
          "Basic Git commands",
          "Branching and merging",
          "Collaboration with Git",
          "Using GitHub for project management",
          "Test Assignment"
        ]
      },
      {
        "title": "Deployment and DevOps",
        "topics": [
          "Introduction to web hosting and deployment",
          "Continuous Integration/Continuous Deployment (CI/CD)",
          "Setting up a server",
          "Deploying a web application",
          "Monitoring and maintaining applications",
          "Test Assignment"
        ]
      },
      {
        "title": "Final Project",
        "topics": [
          "Planning and designing a web application",
          "Implementing front-end and back-end",
          "Integrating features and functionalities",
          "Testing and debugging",
          "Deploying the final project",
          "Project Presentation"
        ]
      },
      {
        "title": "Final Test",
        "topics": [
          "Comprehensive assessment of web development skills and knowledge"
        ]
      }
    ]
  },
  "web-designing": {
    "sourceUrl": "https://technodeviser.com/web-designing-course",
    "name": "Web Designing Course",
     "images": [sch3],
    "tagline": "Web Designing Course",
    "descriptions": [
      "Techno Deviser offers top-notch web designing training in Mohali, focusing on practical, hands-on experience. Our courses are designed to equip students with real-world skills by working on live projects from offshore clients in the USA, UK, France, and Germany. Web designing involves developing webpage layouts, content creation, and optimization, and our Syllabus ensures students master these essential skills.",
      "Our training includes a comprehensive 6 month course, which provides an intensive learning experience. Students who prefer a quicker learning path can opt for our shorter-term courses, designed to deliver expertise in a condensed timeframe. This makes it an ideal option for those who are more creatively inclined and less interested in programming languages like Java or .NET, as web designing primarily focuses on creating static web pages with HTML and CSS, rather than extensive coding. At Techno Deviser, we are committed to helping students build a strong foundation in web design, preparing them for successful careers in this dynamic and creative field."
    ],
    "hours": "Flexible",
    "frequency": "5 lessons per week",
    "level": "Beginner",
    "benefits": [
      {
        "id": "basics",
        "title": "Practical Experience",
        "description": "",
        "tag": ""
      },
      {
        "id": "monitoring",
        "title": "Creative Skills",
        "description": "",
        "tag": ""
      },
      {
        "id": "local-seo",
        "title": "Technical Knowledge",
        "description": "",
        "tag": ""
      },
      {
        "id": "case-studies",
        "title": "Career Readiness",
        "description": "",
        "tag": ""
      }
    ],
    "prerequisites": [
      {
        "id": 1,
        "title": "A Basic Understanding of the IT Industry",
        "description": ""
      },
      {
        "id": 2,
        "title": "Fundamental Computer Skills",
        "description": ""
      },
      {
        "id": 3,
        "title": "Basic Knowledge of English",
        "description": ""
      },
      {
        "id": 4,
        "title": "Curiosity about how web technologies work",
        "description": ""
      }
    ],
    "benefitsTitle": "What You Will Gain",
    "prerequisitesTitle": "Who Should Join in This Course",
    "instructor": "Web Designing Instructor",
    "modules": [
      {
        "title": "Introduction to Web Design and IT Roles",
        "topics": [
          "Overview of the Web Design Industry",
          "Understanding IT Companies and Their Roles",
          "Study of Web Design Roles in IT",
          "Introduction to Different Types of Websites and Platforms",
          "Definition of the Web Designer Role",
          "What Makes a Good Website?",
          "Difference Between Static and Dynamic Websites"
        ]
      },
      {
        "title": "Introduction to Web Components",
        "topics": [
          "Introduction to Web Frontend, Backend, and Design Tools",
          "Overview of Web Development Life Cycle (WDLC)",
          "Understanding Content Management Systems (CMS)"
        ]
      },
      {
        "title": "Basic Design Principles",
        "topics": [
          "Study of Design Principles: Layout, Color, and Typography",
          "Understanding the Role of User Experience (UX) and User Interface (UI) in Web Design"
        ]
      },
      {
        "title": "HTML and CSS Basics",
        "topics": [
          "Introduction to HTML and CSS",
          "Difference Between HTML and CSS",
          "Creating and Styling Basic Web Pages"
        ]
      },
      {
        "title": "Advanced Web Design Techniques",
        "topics": [
          "Study of Responsive Design and Media Queries",
          "Introduction to Web Design Tools and Software",
          "Importance of Web Design Documentation"
        ]
      },
      {
        "title": "Study of Web Design Documentation",
        "topics": [
          "Detailed Study of Design Plans, Strategies, and Wireframes",
          "Overview of Website Requirement Document (WRD) and Its Importance",
          "Practical Experience in Creating Web Design Based on WRD"
        ]
      },
      {
        "title": "Website Optimization",
        "topics": [
          "Effective Techniques for Optimizing Websites",
          "Introduction to SEO for Web Designers",
          "Understanding Website Performance Metrics"
        ]
      },
      {
        "title": "Introduction to JavaScript and Basic Interactivity",
        "topics": [
          "Introduction to JavaScript for Web Designers",
          "Creating Basic Interactions and Animations",
          "Overview of Version Control with Git/GitHub"
        ]
      },
      {
        "title": "Teamwork on a Real Project",
        "topics": [
          "Designing and Developing a Complete Website",
          "Functional and UI Testing of Websites",
          "Collaboration with Developers and Clients in Web Projects"
        ]
      },
      {
        "title": "Career Development and Portfolio Building",
        "topics": [
          "Guide to Creating an Impressive Portfolio for Web Designers",
          "Tips for Crafting a Professional Web Design CV",
          "Preparation for Job Interviews and Client Meetings"
        ]
      }
    ],
    "fee": "35,000 ₹",
    "duration": "6 Months"
  },
  "qa-testing": {
    "sourceUrl": "https://technodeviser.com/qa-testing-course",
    "name": "QA Testing Course",
    "tagline": "QA Testing Course",
     "images": [sch4],
    "descriptions": [
      "Quality Assurance (QA) is crucial to successful software development as it ensures that products meet the highest standards of quality and reliability. At Techno Deviser, we recognize the importance of QA in delivering exceptional software solutions. Our comprehensive QA program encompasses a range of processes, methods, and practices aimed at identifying, preventing, and correcting defects throughout the software development lifecycle.",
      "Our training provides in-depth knowledge and hands-on experience in Manual QA, equipping you with the skills necessary to excel in this field. You will learn how to rigorously test software, develop detailed test cases, and use various testing tools and techniques to ensure that software products are free from defects and perform as intended. With a focus on real-world applications and best practices, our program prepares you to contribute effectively to any software development team.",
      "At Techno Deviser, we understand that QA is not just about finding bugs but also about ensuring that the end product delivers a seamless user experience. Our course emphasizes the importance of both functional and non-functional testing, including performance, usability, and security aspects. By mastering these skills, you will be well-equipped to ensure that software products meet the highest standards and deliver value to users."
    ],
    "hours": "Flexible",
    "frequency": "5 lessons per week",
    "level": "Beginner",
    "benefits": [
      {
        "id": "basics",
        "title": "Essential Theoretical Knowledge",
        "description": "",
        "tag": ""
      },
      {
        "id": "monitoring",
        "title": "Experience in Testing Web and Mobile Applications",
        "description": "",
        "tag": ""
      },
      {
        "id": "local-seo",
        "title": "Skills in Writing Test Cases and Documentation",
        "description": "",
        "tag": ""
      },
      {
        "id": "case-studies",
        "title": "Collaboration on Real Projects",
        "description": "",
        "tag": ""
      }
    ],
    "prerequisites": [
      {
        "id": 1,
        "title": "A Basic Understanding of the IT Industry",
        "description": ""
      },
      {
        "id": 2,
        "title": "Fundamental Computer Skills",
        "description": ""
      },
      {
        "id": 3,
        "title": "Basic Knowledge of English",
        "description": ""
      },
      {
        "id": 4,
        "title": "A Keen Interest in Learning Manual QA",
        "description": ""
      }
    ],
    "benefitsTitle": "What You Will Gain",
    "prerequisitesTitle": "Who Should Join in This Course",
    "instructor": "QA Engineer",
    "modules": [
      {
        "title": "Introduction to Software Testing and IT Roles",
        "topics": [
          "Introduction to IT Companies",
          "Study of IT Roles",
          "Introduction to Different Types of Applications and Platforms",
          "Definition of the QA Engineer Role",
          "What is a \"BUG\" in Software?",
          "Difference Between Manual and Automation Testing"
        ]
      },
      {
        "title": "Introduction to System Components",
        "topics": [
          "Introduction to Frontend, Backend, and APIs",
          "Overview of SDLC (Software Development Life Cycle) and STLC (Software Testing Life Cycle)"
        ]
      },
      {
        "title": "Black Box and White Box Testing",
        "topics": [
          "Study of Black Box and White Box Testing Techniques"
        ]
      },
      {
        "title": "Functional and Non-Functional Testing",
        "topics": [
          "Difference Between Functional and Non-Functional Testing"
        ]
      },
      {
        "title": "Types, Levels, and Techniques of Software Testing",
        "topics": [
          "Study of Different Levels of Testing",
          "Introduction to Various Types and Techniques of Software Testing",
          "Importance of Test Documentation"
        ]
      },
      {
        "title": "Study of Test Documentation",
        "topics": [
          "Detailed Study of Test Plans, Test Strategies, Test Scenarios, Checklists, and Test Cases",
          "Overview of Software Requirement Document (SRS) and Its Importance",
          "Study of Tools for Writing Test Cases",
          "Practical Experience in Writing Test Cases Based on SRS"
        ]
      },
      {
        "title": "Reporting Bugs",
        "topics": [
          "Effective Bug Reporting",
          "Introduction to Jira for Bug Tracking and Project Management"
        ]
      },
      {
        "title": "API and Database Fundamentals",
        "topics": [
          "Types of APIs and HTTP Status Codes",
          "API Testing with Postman",
          "Introduction to Databases",
          "Overview of Version Control with Git/GitHub"
        ]
      },
      {
        "title": "Teamwork on a Real Project",
        "topics": [
          "Testing Web Applications",
          "Functional and UI Testing of Web Applications",
          "Bug Reporting in Jira and Effective Management of Testing Projects",
          "Teamwork and Collaboration in Software Testing"
        ]
      },
      {
        "title": "Career Development and CV Writing",
        "topics": [
          "Guide to Creating a Convincing CV for QA Engineers"
        ]
      }
    ],
    "fee": "20,000 ₹",
    "duration": "3 months"
  },
  "full-stack-development": {
    "sourceUrl": "https://technodeviser.com/full-stack-developer-course",
    "name": "Full Stack Developer Course",
    "tagline": "Full Stack Developer Course",
     "images": [sch5],
    "descriptions": [
      "In today’s fast-paced technology landscape, the demand for skilled full stack developers is on the rise. At Techno Deviser, our comprehensive 6-month course provides the essential skills to excel in both front-end and back-end development. This course is designed for individuals who aspire to become versatile professionals in the tech industry, equipped to tackle every aspect of web development.",
      "Full stack development involves working on all layers of a web application or website. This includes the user interface (UI) and user experience (UX), server-side operations, and database management. A full stack developer has the capability to manage both the client-side and server-side aspects of a project. This means they can create interactive and visually appealing front-ends, while also handling the server logic and database interactions behind the scenes."
    ],
    "hours": "Flexible",
    "frequency": "5 lessons per week",
    "level": "Beginner",
    "benefits": [
      {
        "id": "basics",
        "title": "Basic Web Development Skills",
        "description": "Learn the essentials of web development, including HTML, CSS, and JavaScript. Understand how to create and style web pages and make them work on all devices.",
        "tag": ""
      },
      {
        "id": "monitoring",
        "title": "Hands-On Practice",
        "description": "Build and design real websites with practical exercises. Get experience with coding and see how different web development tools and techniques work.",
        "tag": ""
      },
      {
        "id": "local-seo",
        "title": "Advanced Techniques",
        "description": "Explore more complex topics like creating websites with back-end technologies and using databases. Learn about modern web development practices.",
        "tag": ""
      },
      {
        "id": "case-studies",
        "title": "Real-World Projects",
        "description": "Work on actual projects and study examples to see how web development skills are used in real life. Apply what you learn to solve real problems.",
        "tag": ""
      },
      {
        "id": "summary",
        "title": "Summary",
        "description": "The Web Development Course at Techno Deviser gives you the skills and experience needed to build and manage websites, solve web development problems, and achieve your goals.",
        "tag": ""
      }
    ],
    "prerequisites": [
      {
        "id": 1,
        "title": "Basic understanding of English",
        "description": ""
      },
      {
        "id": 2,
        "title": "Interest in building and designing websites",
        "description": ""
      },
      {
        "id": 3,
        "title": "Curiosity about how web technologies work",
        "description": ""
      }
    ],
    "benefitsTitle": "What will you get?",
    "prerequisitesTitle": "This Course is for You If You Have:",
    "instructor": "Full Stack Developer Course",
    "modules": [
      {
        "title": "Introduction",
        "topics": [
          "What is full stack development?",
          "Overview of full stack development technologies",
          "How websites and applications work",
          "Understanding the client-server model",
          "Test Task"
        ]
      },
      {
        "title": "HTML & CSS",
        "topics": [
          "Introduction to HTML",
          "HTML elements and structure",
          "Introduction to CSS",
          "Styling with CSS",
          "Building layouts with Flexbox and Grid",
          "Responsive design principles",
          "Test Assignment"
        ]
      },
      {
        "title": "JavaScript Basics",
        "topics": [
          "Introduction to JavaScript",
          "Data types and variables",
          "Functions and scope",
          "Events and event handling",
          "DOM manipulation",
          "Introduction to ES6 features",
          "Test Assignment"
        ]
      },
      {
        "title": "Advanced JavaScript",
        "topics": [
          "Asynchronous JavaScript (Callbacks, Promises, Async/Await)",
          "Working with APIs",
          "Error handling",
          "JavaScript design patterns",
          "Modern JavaScript frameworks (overview)",
          "Test Assignment"
        ]
      },
      {
        "title": "Front-End (Client-Side)",
        "topics": [
          "Technologies: HTML, CSS, JavaScript",
          "Frameworks/Libraries: React, Angular, Vue.js",
          "Tools: Webpack, Sass, Bootstrap",
          "Role: Makes sure the user interface is interactive, responsive, and visually appealing."
        ]
      },
      {
        "title": "Back-End (Server-Side)",
        "topics": [
          "Languages: Node.js, Next.js, Nest.js, PHP",
          "Frameworks: Express (Node.js), Laravel (PHP)",
          "Databases: MySQL, PostgreSQL, MongoDB, SQLite",
          "Role: Handles logic, data processing, user authentication, server-side functions."
        ]
      },
      {
        "title": "Version Control with Git",
        "topics": [
          "Introduction to version control",
          "Basic Git commands",
          "Branching and merging",
          "Collaboration with Git",
          "Using GitHub for project management",
          "Test Assignment"
        ]
      },
      {
        "title": "DevOps / Deployment (Bonus Skills)",
        "topics": [
          "Version control (Git)",
          "CI/CD pipelines",
          "Cloud services (AWS, Azure, Google Cloud)",
          "Containerization (Docker)"
        ]
      },
      {
        "title": "Final Project",
        "topics": [
          "Planning and designing a web application",
          "Implementing front-end and back-end",
          "Integrating features and functionalities",
          "Testing and debugging",
          "Deploying the final project",
          "Project Presentation"
        ]
      },
      {
        "title": "Final Test",
        "topics": [
          "Comprehensive assessment of full stack development skills and knowledge"
        ]
      }
    ],
    "fee": "45,000 ₹",
    "duration": "6 months"
  },
  "mobile-app-development": {
    "sourceUrl": "https://technodeviser.com/mobile-app-development-course",
    "name": "Mobile App Development Course",
    "images": [sch6],
    "tagline": "Mobile App Development Course",
    "descriptions": [
      "In the ever-evolving world of technology, the demand for skilled mobile app developers continues to grow. Techno Deviser’s 6-month Mobile App Development Course is designed to equip you with the essential skills needed to build innovative and user-friendly mobile applications. Whether you're looking to start a new career or advance your current skills, this course provides a comprehensive path to becoming a proficient mobile app developer.",
      "Mobile app development is the process of creating applications specifically for mobile devices, such as smartphones and tablets. This involves designing engaging user interfaces (UI) and seamless user experiences (UX), coding the functionality of the app, and ensuring it operates smoothly across various mobile platforms. A mobile app developer works on both the client-side, to enhance the app's usability and the back end, to manage data and integrate with external services.",
      "Our course covers a wide range of topics crucial for mobile app development. You’ll start with the basics of mobile app design and development, including UI/UX principles and core programming languages such as Swift for iOS and Kotlin for Android. Progressing through the course, you'll explore advanced topics like API integration, database management, and app deployment. Hands-on projects will provide you with practical experience, ensuring you’re ready to develop, test, and launch mobile applications effectively."
    ],
    "hours": "Flexible",
    "frequency": "5 lessons per week",
    "level": "Beginner",
    "benefits": [
      {
        "id": "basics",
        "title": "Basic Mobile App Development Skills",
        "description": "Learn the essentials of mobile app development, including the basics of Android and iOS programming languages. Understand how to create, design, and deploy mobile apps for both platforms.",
        "tag": ""
      },
      {
        "id": "monitoring",
        "title": "Hands-On Practice",
        "description": "Build and design mobile apps through practical exercises. Gain experience with coding, app interfaces, and use various development tools and techniques to bring your app ideas to life.",
        "tag": ""
      },
      {
        "id": "local-seo",
        "title": "Advanced Techniques",
        "description": "Explore advanced topics such as integrating back-end services, handling complex UI/UX design, and utilizing databases. Learn about modern practices in mobile app development and advanced functionalities.",
        "tag": ""
      },
      {
        "id": "case-studies",
        "title": "Real-World Projects",
        "description": "Work on actual mobile app projects and analyze real-life examples to see how mobile development skills are applied. Use your knowledge to solve practical problems and create functional, user-friendly applications.",
        "tag": ""
      },
      {
        "id": "summary",
        "title": "Summary",
        "description": "The Mobile App Training at Techno Deviser equips you with the skills and experience needed to develop and manage mobile applications, tackle development challenges, and achieve your app development goals.",
        "tag": ""
      }
    ],
    "prerequisites": [
      {
        "id": 1,
        "title": "Basic Understanding of Programming Concepts",
        "description": ""
      },
      {
        "id": 2,
        "title": "Interest in Building and Designing Mobile Apps",
        "description": ""
      },
      {
        "id": 3,
        "title": "Curiosity About Mobile Technologies",
        "description": ""
      }
    ],
    "benefitsTitle": "What will you get?",
    "prerequisitesTitle": "This course is for you if you have:",
    "instructor": "Mobile App Development Instructor ",
    "modules": [
      {
        "title": "Introduction",
        "topics": [
          "What is mobile app development?",
          "Overview of mobile app development technologies",
          "How mobile apps work on different platforms (iOS, Android)",
          "Understanding the mobile development lifecycle",
          "Test Task"
        ]
      },
      {
        "title": "Mobile App Design Principles",
        "topics": [
          "Introduction to mobile UI/UX design",
          "Key principles of mobile app design",
          "Designing for different screen sizes and orientations",
          "Wireframing and prototyping tools",
          "Responsive design principles for mobile",
          "Test Assignment"
        ]
      },
      {
        "title": "Basics of Mobile App Development",
        "topics": [
          "Introduction to Android development (Kotlin/Java)",
          "Introduction to iOS development (Swift/Objective-C)",
          "Basic components of mobile apps (Activities, Fragments, Views for Android, ViewControllers, and Views for iOS)",
          "Managing app resources and layouts",
          "Test Assignment"
        ]
      },
      {
        "title": "Advanced Mobile App Development",
        "topics": [
          "Handling asynchronous tasks (AsyncTask, LiveData, Coroutine for Android; Async/Await, Combine for iOS)",
          "Working with APIs and network operations",
          "Error handling and debugging techniques",
          "Mobile app architecture patterns (MVVM, MVP)",
          "Test Assignment"
        ]
      },
      {
        "title": "Front-end Mobile Frameworks",
        "topics": [
          "Introduction to cross-platform frameworks (React Native, Flutter)",
          "Basics of React Native (Components, State Management, Navigation)",
          "Basics of Flutter (Widgets, State Management, Navigation)",
          "Building a simple cross-platform mobile app",
          "Test Assignment"
        ]
      },
      {
        "title": "Backend Development for Mobile Apps",
        "topics": [
          "Introduction to backend services for mobile apps",
          "Overview of server-side technologies (Node.js, Firebase, etc.)",
          "Working with databases (SQL and NoSQL) for mobile",
          "Building and integrating RESTful APIs",
          "Authentication and authorization methods for mobile apps",
          "Test Assignment"
        ]
      },
      {
        "title": "Version Control with Git",
        "topics": [
          "Introduction to version control for mobile development",
          "Basic Git commands and workflows",
          "Branching, merging, and collaboration in Git",
          "Using GitHub for version control and project management",
          "Test Assignment"
        ]
      },
      {
        "title": "Deployment and App Store Guidelines",
        "topics": [
          "Introduction to mobile app deployment",
          "Setting up app distribution platforms (Google Play Store, Apple App Store)",
          "Continuous Integration/Continuous Deployment (CI/CD) for mobile apps",
          "Monitoring and maintaining mobile applications post-launch",
          "Test Assignment"
        ]
      },
      {
        "title": "Final Project",
        "topics": [
          "Planning and designing a mobile application",
          "Implementing both front-end and back-end functionalities",
          "Integrating features and testing on real devices",
          "Debugging and finalizing the mobile app",
          "Deploying the final project to app stores",
          "Project Presentation"
        ]
      },
      {
        "title": "Final Test",
        "topics": [
          "Comprehensive assessment of mobile app development skills and knowledge"
        ]
      }
    ],
    "fee": "50,000 ₹",
    "duration": "6 months"
  },
  "complete-ppc": {
    "sourceUrl": "https://technodeviser.com/complete-ppc-course",
    "name": "Complete PPC Course",
     "images": [sch7],
    "tagline": "Develop Abilities to Run Effective Profit-Rich Ads",
    "descriptions": [
      "Your objective includes attracting targeted traffic as well as generating leads and achieving optimal return on investment (ROI) through your paid ads. PPC advertising stands as one of the quickest internet marketing methods to help businesses expand their operations efficiently. Our PPC course offers complete training for new users and experienced practitioners who require practical experience to operate efficient ad campaigns effectively.",
      "Students will discover basic PPC material along with the mechanics of advertisements paid campaigns and their essential role in digital promotional strategies during this lesson. Our instruction covers platform implementation including Facebook and Instagram as well as Google Ads where we will teach you audience targeting methods along with effective keyword selection to optimize advertisement reach.",
      "Our training curriculum focuses on ad creation because efficient ad development requires mastery of both ad texts writing together with strategic design principles and landing page adjustment for conversion growth. You’ll gain expertise in handling bids alongside budget optimization and conversion tracking methods which optimize the profitability of your advertising finances.",
      "As part of our advanced program you will learn about audience segmentation and remarketing to both reach new customers and expand your marketing reach. This PPC training gives business owners along with freelancers along with marketers the opportunity to advance their PPC proficiency through practical guidance along with expert advice alongside specific examples from the real world.",
      "Through this course you will acquire the necessary experience and confidence to create and enhance PPC campaigns which yield genuine performance outcomes. This course serves as your optimal introduction to establish online advertising control and business growth."
    ],
    "hours": "Flexible",
    "frequency": "5 lessons per week",
    "level": "Beginner",
    "benefits": [
      {
        "id": "basics",
        "title": "Understanding PPC Fundamentals",
        "description": "Learn all fundamental PPC skills starting with keyword selection and moving to creating ads and managing bids while optimizing landing page content.",
        "tag": ""
      },
      {
        "id": "monitoring",
        "title": "Monitoring and Analysis",
        "description": "Learning PPC performance monitoring requires analytics tools like Google Ads, Meta Ads Manager and others for examining CTR and conversion rates and CPC.",
        "tag": ""
      },
      {
        "id": "local-seo",
        "title": "Local PPC Strategies",
        "description": "Essential PPC advertising tutorials for local businesses educate them about applying location-specific targeting methods to reshape their local ads and optimization techniques.",
        "tag": ""
      },
      {
        "id": "case-studies",
        "title": "Practical Implementation and Case Studies",
        "description": "Real-world assignments together with case studies create an environment where students attain effective learning by observing successful PPC methods that deliver results.",
        "tag": ""
      },
      {
        "id": "summary",
        "title": "Summary",
        "description": "Learn about launching efficient advertisement campaigns that attract suitable visitors to help businesses fulfil their advertising goals.",
        "tag": ""
      }
    ],
    "prerequisites": [
      {
        "id": 1,
        "title": "General knowledge of English",
        "description": ""
      },
      {
        "id": 2,
        "title": "Ability to create engaging content",
        "description": ""
      },
      {
        "id": 3,
        "title": "Desire to promote websites",
        "description": ""
      }
    ],
    "benefitsTitle": "What will you get?",
    "prerequisitesTitle": "This course is for you if you have:",
    "instructor": "PPC Advertising Instructor",
    "modules": [
      {
        "title": "Introduction to PPC",
        "topics": [
          "What is Pay-Per-Click (PPC) Advertising?",
          "How PPC Works in Digital Marketing",
          "Difference Between PPC, SEO, and Other Digital Ads",
          "Understanding Search Engine & Display Advertising",
          "Overview of PPC Platforms (Google Ads, Meta Ads, Bing Ads)",
          "Test Assignment"
        ]
      },
      {
        "title": "PPC Strategy & Campaign Setup",
        "topics": [
          "Defining PPC Goals & Objectives",
          "Understanding Target Audience & Market Research",
          "Choosing the Right PPC Platforms (Google, Facebook, LinkedIn, etc.)",
          "Budget Planning & Bid Strategies",
          "Setting Up Your First PPC Campaign",
          "Test Assignment"
        ]
      },
      {
        "title": "Keyword Research & Selection",
        "topics": [
          "Importance of Keywords in PPC Campaigns",
          "Tools for Keyword Research (Google Keyword Planner, SEMrush, Ahrefs, etc.)",
          "Types of Keywords (Broad, Phrase, Exact Match, Negative Keywords)",
          "Competitor Keyword Analysis & Gap Identification",
          "Structuring Keyword Lists for Ad Groups",
          "Test Assignment"
        ]
      },
      {
        "title": "Ad Copywriting & Creative Optimization",
        "topics": [
          "Writing Engaging & High-Converting Ad Copy",
          "Crafting Headlines & Descriptions for Better Click-Through Rates (CTR)",
          "A/B Testing Ad Creatives for Performance Improvement",
          "Responsive Search Ads vs. Expanded Text Ads",
          "Best Practices for Image & Video Ads",
          "Test Assignment"
        ]
      },
      {
        "title": "Landing Page Optimization",
        "topics": [
          "Importance of Landing Pages in PPC Success",
          "Best Practices for High-Converting Landing Pages",
          "Call-to-Action (CTA) Strategies & Lead Generation",
          "Mobile-Friendly & UX-Optimized Landing Pages",
          "Using Heatmaps & Analytics for User Behavior Tracking",
          "Test Assignment"
        ]
      },
      {
        "title": "Bid Management & Budget Optimization",
        "topics": [
          "Manual vs. Automated Bidding Strategies",
          "Understanding Cost-Per-Click (CPC) & Quality Score",
          "Smart Bidding Strategies & AI-Powered Optimization",
          "Budget Allocation for Maximum ROI",
          "Bidding on Brand vs. Competitor Keywords",
          "Test Assignment"
        ]
      },
      {
        "title": "Display & Remarketing Ads",
        "topics": [
          "Understanding Display Advertising & Its Role in PPC",
          "Banner Ads, Video Ads, and Native Ads",
          "Google Display Network (GDN) & Facebook Audience Network",
          "Remarketing Strategies to Re-Engage Previous Visitors",
          "Dynamic Remarketing for E-commerce & Service-Based Businesses",
          "Test Assignment"
        ]
      },
      {
        "title": "PPC Analytics & Performance Tracking",
        "topics": [
          "Introduction to Google Ads & Meta Ads Manager",
          "Understanding Key PPC Metrics (CTR, CPC, ROAS, Quality Score)",
          "Conversion Tracking & Performance Monitoring",
          "Tools for Data Analysis & Reporting (Google Analytics, Tag Manager)",
          "Analyzing Competitor PPC Performance & Benchmarking",
          "Test Assignment"
        ]
      },
      {
        "title": "Advanced PPC Strategies",
        "topics": [
          "Dynamic Search Ads (DSA) & Performance Max Campaigns",
          "Audience Targeting & Lookalike Audiences",
          "Local PPC Advertising for Small Businesses",
          "Multi-Channel PPC Strategy (Google, Social, YouTube, Amazon Ads)",
          "Scaling & Automating PPC Campaigns",
          "Campaign Troubleshooting & Budget Recovery Strategies",
          "Test Assignment"
        ]
      },
      {
        "title": "E-commerce & Lead Generation PPC",
        "topics": [
          "PPC for E-commerce: Google Shopping & Product Listing Ads (PLA)",
          "PPC for Lead Generation: High-Converting Funnels",
          "Tracking & Measuring Customer Lifetime Value (CLV)",
          "Seasonal PPC Strategies & Campaign Adjustments",
          "Test Assignment"
        ]
      },
      {
        "title": "Social Media & Video Advertising",
        "topics": [
          "Running PPC Ads on Facebook, Instagram, LinkedIn & Twitter",
          "YouTube Advertising: Skippable & Non-Skippable Video Ads",
          "Influencer Collaborations & PPC Campaign Integrations",
          "Test Assignment"
        ]
      },
      {
        "title": "Final Test & Certification",
        "topics": [
          "Practical PPC Case Studies & Real-World Applications",
          "Final Assessment Based on Live Campaign Performance",
          "Course Completion & Certification"
        ]
      }
    ],
    "fee": "20,000 ₹",
    "duration": "3 months"
  },
  "ui-ux-graphic-design": {
    "sourceUrl": "https://technodeviser.com/graphic-design-course",
    "name": "Graphic Design Course",
     "images": [sch8],
    "tagline": "Develop Abilities to Create Impactful, High-Quality Designs",
    "descriptions": [
      "A properly organized graphic design course trains students to develop important design competencies leading to visually striking output. The study of graphic design produces valuable career opportunities whether you are a beginner or a seasoned professional due to its ability to open doors in digital marketing alongside branding advertising web design and branding.",
      "At Techno Deviser the team delivers a complete graphic design program made to boost students' creative aptitude together with applicable design know-how. All visual communication functions thanks to graphic design because businesses and individuals can share information effectively by creating appealing and engaging visual elements. The training program delivers complete instruction about fundamental design concepts and professional-level design tools together with creative development methods so students create skilled designs that match professional needs.",
      "Design industry success depends on three fundamental elements which include creativity alongside technical skills and visual message understanding. The learning program includes core education about typography along with colour theory, branding basics, logo development and arrangement structure fundamental principles. . The program includes practical instruction in Adobe Photoshop, Adobe Illustrator, Adobe InDesign, CorelDRAW, and Figma alongside Canva, Sketch, and Affinity Designer. Multiple digital tools in the hands of professional creators enable them to produce illustrations and create branding designs along with establishing websites and developing marketing materials.",
      "The professional instructors at our institution lead learners through practical work while developing portfolios for success in the design field. They share expertise in real-life industry operations. The course provides structured learning along with practical exercises that allow students to develop the expertise required for success in graphic design's competitive field. The Techno Deviser graphic design course prepares students to succeed by providing knowledge that leads to achieving any desired career trajectory as a freelancer or employee at a leading creative agency or independent designer."
    ],
    "hours": "Flexible",
    "frequency": "5 lessons per week",
    "level": "Beginner",
    "benefits": [
      {
        "id": "basics",
        "title": "Understanding Graphic Design Fundamentals",
        "description": "Students must learn all design concepts which cover typography, strategies for colour application, arrangement methods and branding techniques.",
        "tag": ""
      },
      {
        "id": "monitoring",
        "title": "Design Software Proficiency",
        "description": "Master tools like Adobe Photoshop, Illustrator, InDesign, CorelDRAW, Figma and Canva for professional-grade designs.",
        "tag": ""
      },
      {
        "id": "local-seo",
        "title": "Creative Branding Strategies",
        "description": "Create visual communications systems by developing logos with brand identities which also produce marketing materials.",
        "tag": ""
      },
      {
        "id": "case-studies",
        "title": "Practical Projects & Portfolio Building",
        "description": "Students should dedicate themselves to actual project work to both improve their abilities and display their exceptional design work through a portfolio.",
        "tag": ""
      },
      {
        "id": "summary",
        "title": "Summary",
        "description": "Visual elements should be created dynamically for brand enhancement purposes while they serve to capture the audience's attention..",
        "tag": ""
      }
    ],
    "prerequisites": [
      {
        "id": 1,
        "title": "Basic knowledge of design",
        "description": ""
      },
      {
        "id": 2,
        "title": "Ability to make attractive visuals",
        "description": ""
      },
      {
        "id": 3,
        "title": "Passion for enhancing brand aesthetics",
        "description": ""
      }
    ],
    "benefitsTitle": "What will you get?",
    "prerequisitesTitle": "This course is for you if you have:",
    "instructor": "Graphic Design Instructor",
    "modules": [
      {
        "title": "Introduction",
        "topics": [
          "What is Graphic Design?",
          "Role of Design in Branding & Marketing",
          "Difference between Print & Digital Design",
          "Overview of Design Tools: Adobe Photoshop Illustrator, InDesign CorelDraw, Figma Canva",
          "Understanding File Formats (JPEG, PNG, SVG, PDF, EPS)",
          "Test Assignment"
        ]
      },
      {
        "title": "Design Theory & Fundamentals",
        "topics": [
          "Typography Basics & Font Selection",
          "Color Theory & Psychology in Design",
          "Layout & Composition Techniques",
          "Visual Hierarchy & Balance in Design",
          "Iconography & Symbolism",
          "Test Assignment"
        ]
      },
      {
        "title": "Branding & Identity Design",
        "topics": [
          "Essentials of Logo Design",
          "Creating Brand Identity",
          "Social Media & Digital Branding Assets",
          "Understanding Brand Guidelines & Consistency",
          "Test Assignment"
        ]
      },
      {
        "title": "Digital & Print Media Design",
        "topics": [
          "Designing for Web, Mobile & Social Media",
          "Print Design Essentials: Posters, Flyers,",
          "Print-Ready Files & Bleed Settings",
          "Responsive & Adaptive Design for Digital Platforms",
          "Test Assignment"
        ]
      },
      {
        "title": "UI/UX & Web Design Basics",
        "topics": [
          "Introduction to UI/UX Design Principles",
          "Wireframing & Prototyping for Websites & Mobile Apps",
          "Designing Interactive Components & Micro interactions",
          "User-Centered Design & Accessibility",
          "Test Assignment"
        ]
      },
      {
        "title": "Image Editing & Retouching",
        "topics": [
          "Photo Editing Techniques",
          "Retouching, Clipping Paths, & Masking",
          "Color Correction & Image Enhancements",
          "Creating High-Quality Visual Effects & Blending Modes",
          "Test Assignment"
        ]
      },
      {
        "title": "Illustration & Vector Art",
        "topics": [
          "Introduction to Vector Graphics",
          "Creating Scalable Graphics, Icons & Illustrations",
          "Freehand Drawing & Digital Painting (Procreate, Adobe Fresco)",
          "Designing Infographics & Visual Storytelling Elements",
          "Test Assignment"
        ]
      },
      {
        "title": "Motion Graphics & Animation Basics",
        "topics": [
          "Introduction to Motion Graphics & Video Editing",
          "Creating Simple Animations for Social Media",
          "Animated GIFs & Interactive Elements",
          "Test Assignment"
        ]
      },
      {
        "title": "Packaging & Product Design",
        "topics": [
          "Fundamentals of Packaging & Label Design",
          "3D Mockups & Presentation Techniques",
          "Designing for Consumer Products & E-commerce",
          "Test Assignment"
        ]
      },
      {
        "title": "Portfolio Development & Industry Best Practices",
        "topics": [
          "Working on Live Projects & Case Studies",
          "Building a Strong Portfolio (Behance, Dribble, Adobe Portfolio)",
          "Freelancing vs. Full-Time Careers in Design",
          "Understanding Client Briefs & Design Trends",
          "Final Test & Certification"
        ]
      }
    ],
    "fee": "20,000 ₹",
    "duration": "3 months"
  },
  "ai-tools-course": {
     "images": [sch9],
    tagline: "Use AI Tools to Improve Everyday Creative and Digital Work",
    modules: [
      { title: "AI Foundations", topics: ["Capabilities and limitations of AI tools", "Write clear prompts and evaluate outputs", "Privacy, accuracy, and responsible use"] },
      { title: "Content and Research", topics: ["Draft and edit content with AI", "Summarise and organise information", "Verify sources and factual claims"] },
      { title: "Creative and Technical Workflows", topics: ["AI-assisted design and visual ideation", "Coding assistance and debugging", "Workflow automation fundamentals"] },
      { title: "Practical Workflow Project", topics: ["Choose tools for a real task", "Build and document an AI-assisted workflow", "Evaluate quality and productivity"] },
    ],
  },
};

export function getCourseModules(curriculum: CourseCurriculum): SyllabusModule[] {
  return curriculum.modules.map((module, index) => ({
    id: index + 1,
    moduleNumber: `Module ${String(index + 1).padStart(2, "0")}`,
    ...module,
  }));
}

export function getCourseBenefits(curriculum: CourseCurriculum): CourseBenefit[] {
  if (curriculum.benefits) return curriculum.benefits;
  return curriculum.modules.map((module, index) => ({
    id: `skill-${index + 1}`,
    title: module.title,
    description: `Learn ${module.topics.map((topic) => topic.charAt(0).toLowerCase() + topic.slice(1)).join(", ")}.`,
    tag: "Practical Learning",
  }));
}

export const courses: SchoolCourse[] = [
  {
    slug: "complete-seo",
    mode: "Offline",
    title: "Complete SEO",
    description:
      "Learn modern SEO strategies to improve search visibility, organic growth, and digital performance—including AI-powered search.",
    icons: [learn1, learn2, learn3, learn4, learn5],
    duration: "3 Months",
    price: "₹20,000",
    link: "/complete-seo",
  },
  {
    slug: "web-development",
    mode: "Offline",
    title: "Web Development",
    description:
      "Learn modern web development fundamentals to build responsive, functional websites and stay relevant in an AI-powered industry.",
    icons: [learn6, learn7, learn8, learn9, learn10],
    duration: "6 Months",
    price: "₹35,000",
    link: "/techno-school/web-development",
  },
  {
    slug: "web-designing",
    mode: "Offline",
    title: "Web Designing",
    description:
      "Learn to create engaging, user-friendly websites by combining visual design, usability, responsive layouts, and modern digital experiences.",
    icons: [learn11, learn12, learn13, learn14, learn15],
    duration: "6 Months",
    price: "₹35,000",
    link: "/techno-school/web-designing",
  },
  {
    slug: "qa-testing",
    mode: "Offline",
    title: "QA Testing",
    description:
      "Develop practical software testing skills to identify issues, improve quality, and deliver reliable digital products.",
    icons: [learn16, learn17, learn18, learn19, learn20],
    duration: "3 Months",
    price: "₹20,000",
    link: "/techno-school/qa-testing",
  },
  {
    slug: "full-stack-development",
    mode: "Offline",
    title: "Full Stack Development",
    description:
      "Learn to build modern web applications from front end to back end while developing practical full-stack skills.",
    icons: [learn21, learn22, learn23, learn24, learn25],
    duration: "6 Months",
    price: "₹45,000",
    link: "/techno-school/full-stack-development",
  },
  {
    slug: "mobile-app-development",
    mode: "Offline",
    title: "Mobile App Development",
    description:
      "Learn how to build modern mobile applications and create digital experiences designed for today's connected, mobile-first users.",
    icons: [learn26, learn27, learn28, learn29, learn30],
    duration: "6 Months",
    price: "₹50,000",
    link: "/techno-school/mobile-app-development",
  },
  {
    slug: "complete-ppc",
    mode: "Offline",
    title: "Complete PPC",
    description:
      "Learn to plan, manage, and optimise paid campaigns while understanding how data, automation, and AI are transforming advertising.",
    icons: [learn31, learn32, learn33, learn34, learn35],
    duration: "3 Months",
    price: "₹20,000",
    link: "/techno-school/complete-ppc",
  },
  {
    slug: "ui-ux-graphic-design",
    mode: "Offline",
    title: "UI/UX & Graphic Design",
    description:
      "Develop creative skills to create compelling digital experiences using modern design principles and industry-standard tools.",
    icons: [learn36, learn37, learn38, learn39, learn40],
    duration: "3 Months",
    price: "₹20,000",
    link: "/techno-school/ui-ux-graphic-design",
  },
  {
    slug: "ai-tools-course",
    mode: "Offline",
    title: "AI Tools Course",
    description:
      "Learn leading AI tools to boost productivity, creativity, content creation, research, design, development, and digital workflows.",
    icons: [learn41, learn42, learn43, learn44, learn45],
    duration: "2 Months",
    price: "₹20,000",
    link: "/techno-school/ai-tools-course",
  },
];

Object.entries(courseCurricula).forEach(([slug, curriculum]) => {
  const matchedCourse = courses.find(
    (course) => course.slug === slug
  );

  if (matchedCourse) {
    curriculum.images ??= matchedCourse.icons;
  }
});
