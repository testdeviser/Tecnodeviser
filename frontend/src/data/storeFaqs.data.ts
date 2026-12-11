// FAQ content for the store FAQ page (/products/faq).
//
// General groups apply to every product in the store. Product groups hold
// questions about one product; to add a product, append an entry to
// `productFaqGroups` with its store slug (the part after /products/).
// Plan prices and contents come from the products API, so answers point to
// the product page instead of repeating prices that may change.

export interface FaqItem {
  q: string;
  a: string;
  /** Optional link shown under the answer. */
  link?: { label: string; to: string };
}

export interface FaqGroup {
  id: string;
  title: string;
  description: string;
  items: FaqItem[];
  /** Set for product groups: links the group to its product page. */
  productPath?: string;
}

export const generalFaqGroups: FaqGroup[] = [
  {
    id: "general",
    title: "General",
    description: "About the Techno Deviser product store.",
    items: [
      {
        q: "What does the Techno Deviser product store offer?",
        a: "Ready-to-launch apps, websites and admin panels built by Techno Deviser. Each product comes in packages, so you can pick the platforms and services that suit your business and launch faster than building from scratch.",
      },
      {
        q: "Can I try a product before I buy it?",
        a: "Yes. Product pages include a live demo section with links to the available web, mobile and admin panel demos, along with demo login details where they are needed.",
      },
      {
        q: "How do I choose the right plan?",
        a: "Open the product page and go to Pricing to compare every package side by side. If you are still unsure, contact our sales team and we will help you pick the plan that fits your requirements and budget.",
        link: { label: "Contact our team", to: "/products/contact" },
      },
      {
        q: "Can you customise a product for my business?",
        a: "Yes. Branding is included in selected plans, and our team can also take on custom features or changes as a separate project. Tell us what you need through the contact page and we will share the scope and a quote.",
      },
    ],
  },
  {
    id: "orders-payments",
    title: "Orders & Payments",
    description: "Buying a plan, checkout and refunds.",
    items: [
      {
        q: "How do I buy a product?",
        a: "Choose a plan on the product page, then select Add to Cart or Buy Now. You can review your order at checkout, sign in or create an account, and complete the payment.",
      },
      {
        q: "Do I need an account to purchase?",
        a: "Yes. You sign in or create an account during checkout. Your account links the purchase to you, and you can use My Account to view your orders and plan details afterwards.",
      },
      {
        q: "Which currency are prices shown in?",
        a: "Store prices are shown in Indian Rupees (INR).",
      },
      {
        q: "Can I get a refund?",
        a: "Refunds are handled under our Refund Policy, which explains when a refund can be requested and how it is processed. Please read it before you buy, and contact us if you have questions about your order.",
        link: { label: "Read the Refund Policy", to: "/refund-policy" },
      },
    ],
  },
  {
    id: "licensing",
    title: "Licensing & Source Code",
    description: "What you receive and how you can use it.",
    items: [
      {
        q: "Is the source code included?",
        a: "Full source code is included with the plans that list it in the product's plan comparison. Check the comparison table on the product page to see which packages include it.",
      },
      {
        q: "How long does a plan last?",
        a: "Each plan shows its duration on the product page, in the plan comparison and in the plan box next to Add to Cart.",
      },
      {
        q: "Where can I read the licence terms?",
        a: "Our License Terms page explains how you may use the products you buy. You can find it in the Terms & Policies section of the footer.",
      },
    ],
  },
  {
    id: "installation-support",
    title: "Installation & Support",
    description: "Getting set up and getting help.",
    items: [
      {
        q: "Do you help with installation?",
        a: "Yes. We offer installation and setup support to help you get live quickly. What is included depends on your plan, so confirm the details with our team before you order if you need full setup.",
      },
      {
        q: "Is hosting or a domain included?",
        a: "Hosting, domain and third-party service costs are not part of the product price unless your agreed package says so. We can advise you on suitable hosting for your product.",
      },
      {
        q: "Is there documentation?",
        a: "Yes. Product pages include a Support & Documentation section with guides covering setup, configuration and day-to-day management.",
      },
      {
        q: "How do I contact support?",
        a: "Use the Contact Us page in the store, or the support links on the product page. Include your order details and a short description of the issue so we can help you faster.",
        link: { label: "Contact support", to: "/products/contact" },
      },
    ],
  },
];

export const productFaqGroups: FaqGroup[] = [
  {
    id: "buysell",
    title: "TDBuySell",
    description: "Buy & sell marketplace software.",
    productPath: "/products/buysell",
    items: [
      {
        q: "What is TDBuySell?",
        a: "TDBuySell is ready-made software for launching your own branded buy-and-sell (classified) marketplace. Buyers browse and discover listings, sellers post and manage them, and you run the marketplace from an admin dashboard.",
      },
      {
        q: "Which platforms does TDBuySell support?",
        a: "TDBuySell includes a marketplace website, Android app, iPhone app and admin dashboard. The platforms you receive depend on the package you choose, so check the plan comparison on the product page.",
      },
      {
        q: "What technology is TDBuySell built with?",
        a: "The Android and iOS apps are built with Flutter, the backend with Laravel and MySQL, and the website with Next.js. It also uses Firebase, and AdMob for in-app advertising.",
      },
      {
        q: "Which payment gateways are supported?",
        a: "TDBuySell supports 9+ payment options, including Stripe, PhonePe, Razorpay, Paystack, Flutterwave, bank transfer, cheque and cash. More payment methods are planned.",
      },
      {
        q: "How can I earn money from my marketplace?",
        a: "TDBuySell supports in-app purchases and ad monetization through AdMob. Ask our team for the full list of monetization options in your package.",
      },
      {
        q: "Can sellers create and manage their own listings?",
        a: "Yes. Sellers can add listings with images, descriptions and prices, manage them from their account area and keep a seller profile. Buyers can browse categories, view listing details and connect with sellers.",
      },
      {
        q: "Can I add my own branding?",
        a: "Yes. You can set up your own branding, categories and marketplace settings. Custom logo and banner design is included in the Premium and Super plans, and complete branding with app graphics is included in the Super plan.",
      },
      {
        q: "Is there a demo I can try?",
        a: "Yes. The TDBuySell page has demos for the customer Android app, iOS app, website and admin panel, with demo login details for the admin panel and the app.",
        link: { label: "Open the TDBuySell demo", to: "/products/buysell" },
      },
    ],
  },
];

export const allFaqGroups: FaqGroup[] = [...generalFaqGroups, ...productFaqGroups];
