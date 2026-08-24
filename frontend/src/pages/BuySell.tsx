import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

/* =========================================================
   IMAGES
   Replace these URLs later with your own BuySell screenshots
========================================================= */

const images = {
  hero:
    "https://placehold.co/900x620/eef7ff/111827?text=BuySell+Marketplace",

  seller:
    "https://placehold.co/800x520/f4f8ff/111827?text=Seller+Marketplace",

  dashboard:
    "https://placehold.co/1000x600/172033/ffffff?text=Admin+Dashboard",

  mobile:
    "https://placehold.co/450x720/f4f8ff/111827?text=Mobile+App",

  storefront:
    "https://placehold.co/850x560/ffffff/111827?text=Marketplace+Store",

  revenue:
    "https://placehold.co/850x560/eef5ff/111827?text=Revenue+Features",
};

/* =========================================================
   ADMIN FEATURES
========================================================= */

const adminFeatures = [
  {
    title: "Dashboard",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Dashboard",
  },
  {
    title: "Manage Sellers",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Manage+Sellers",
  },
  {
    title: "Manage Customers",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Manage+Customers",
  },
  {
    title: "Product Management",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Product+Management",
  },
  {
    title: "Order Management",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Order+Management",
  },
  {
    title: "Payment Management",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Payment+Management",
  },
  {
    title: "Category Management",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Category+Management",
  },
  {
    title: "Manage Commission",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Manage+Commission",
  },
  {
    title: "Reports & Analytics",
    image:
      "https://placehold.co/1000x600/172033/ffffff?text=Reports+%26+Analytics",
  },
];

/* =========================================================
   MARKETPLACE CARDS
========================================================= */

const marketplaceCards = [
  {
    icon: "01",
    title: "Easy Marketplace Setup",
    text: "Launch a powerful online marketplace without dealing with complicated development.",
  },
  {
    icon: "02",
    title: "Multiple Sellers",
    text: "Allow different sellers to register, manage products and receive marketplace orders.",
  },
  {
    icon: "03",
    title: "Powerful Admin",
    text: "Monitor sellers, customers, products, transactions and marketplace activity.",
  },
  {
    icon: "04",
    title: "Responsive Design",
    text: "Deliver an optimized shopping experience across mobile, tablet and desktop.",
  },
];

/* =========================================================
   DEVELOPMENT FEATURES
========================================================= */

const developmentFeatures = [
  "Marketplace Management",
  "Seller Management",
  "Customer Management",
  "Product Management",
  "Category Management",
  "Order Management",
  "Payment Management",
  "Coupons & Discounts",
  "Revenue Reports",
  "Commission Management",
  "Push Notifications",
  "Multi-language Support",
];

/* =========================================================
   BENEFITS
========================================================= */

const benefits = [
  {
    title: "Fast & Secure",
    text: "Optimized architecture designed for performance, security and scalability.",
  },
  {
    title: "User Friendly",
    text: "Simple interface for buyers, sellers and marketplace administrators.",
  },
  {
    title: "Fully Responsive",
    text: "Designed to provide a consistent experience across every screen size.",
  },
  {
    title: "Easy Customization",
    text: "Customize content, branding, categories and marketplace settings.",
  },
  {
    title: "Seller Dashboard",
    text: "Give vendors the tools required to manage their online business.",
  },
  {
    title: "Smart Analytics",
    text: "Track sales, orders, customers, commissions and marketplace performance.",
  },
];

/* =========================================================
   TECHNOLOGIES
========================================================= */

const logos = [
  "Laravel",
  "React",
  "Node.js",
  "AWS",
  "Stripe",
  "PayPal",
  "Firebase",
  "MySQL",
  "Shopify",
  "WooCommerce",
  "Flutter",
  "Docker",
  "Google",
  "Cloudflare",
  "Vercel",
  "MongoDB",
  "Redis",
  "Razorpay",
];

/* =========================================================
   TESTIMONIALS
========================================================= */

const testimonials = [
  {
    name: "Michael Brown",
    company: "Marketplace Owner",
    text: "The platform gave us everything needed to launch our marketplace quickly. The administration system is especially easy to manage.",
  },
  {
    name: "James Wilson",
    company: "Business Founder",
    text: "A professional solution with a clean seller dashboard and smooth customer experience. The responsive layout works very well.",
  },
  {
    name: "David Smith",
    company: "Startup Founder",
    text: "The marketplace features saved us significant development time and allowed our team to focus on growing the business.",
  },
];

/* =========================================================
   FAQ
========================================================= */

const faqs = [
  {
    question: "What is an OLX clone marketplace?",
    answer:
      "An OLX clone is a marketplace platform inspired by classified and multi-vendor marketplace functionality. Users can browse products while sellers can manage their listings and orders.",
  },
  {
    question: "Can I customize the BuySell marketplace?",
    answer:
      "Yes. Branding, sections, categories, seller functionality, payment methods and marketplace features can be customized according to your project requirements.",
  },
  {
    question: "Does BuySell support multiple sellers?",
    answer:
      "Yes. Multiple sellers can register, create listings, manage products, receive orders and manage their marketplace activities.",
  },
  {
    question: "Is the marketplace mobile responsive?",
    answer:
      "Yes. The complete frontend is responsive and optimized for desktop, tablet and mobile devices.",
  },
  {
    question: "Can payment gateways be integrated?",
    answer:
      "Yes. Payment gateways such as Stripe, PayPal, Razorpay and other providers can be integrated.",
  },
];

/* =========================================================
   STATISTICS
========================================================= */

const stats = [
  {
    value: 75,
    decimal: 0,
    suffix: "K+",
    label: "Active Users",
  },
  {
    value: 20,
    decimal: 0,
    suffix: "+",
    label: "Marketplace Modules",
  },
  {
    value: 99.9,
    decimal: 1,
    suffix: "%",
    label: "Platform Uptime",
  },
  {
    value: 24,
    decimal: 0,
    suffix: "/7",
    label: "Business Support",
  },
];

/* =========================================================
   SECTION HEADING
========================================================= */

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  dark = false,
}: SectionHeadingProps) => {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-extrabold uppercase tracking-[0.2em] ${
            dark ? "text-blue-300" : "text-blue-600"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`text-3xl font-black leading-tight md:text-4xl ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-sm leading-7 ${
            dark ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

/* =========================================================
   ICON BOX
========================================================= */

const IconBox = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-black text-blue-600">
      {children}
    </div>
  );
};

/* =========================================================
   SCROLL REVEAL
========================================================= */

const Reveal = ({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) => {
  const elementRef = useRef<HTMLDivElement | null>(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={`transition-all duration-700 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0"
      }`}
    >
      {children}
    </div>
  );
};

/* =========================================================
   COUNTER
========================================================= */

interface CounterProps {
  end: number;
  decimal?: number;
  suffix?: string;
}

const Counter = ({
  end,
  decimal = 0,
  suffix = "",
}: CounterProps) => {
  const counterRef = useRef<HTMLSpanElement | null>(null);

  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.5,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 1400;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) {
        startTime = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      setCount(end * progress);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [started, end]);

  return (
    <span ref={counterRef}>
      {count.toFixed(decimal)}
      {suffix}
    </span>
  );
};

/* =========================================================
   MAIN BUYSELL PAGE
========================================================= */

const BuySell = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const [activeAdminFeature, setActiveAdminFeature] =
    useState(0);

  const [testimonialIndex, setTestimonialIndex] =
    useState(0);

  /* =========================
     SMOOTH SCROLL
  ========================= */

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (!element) return;

    const headerOffset = 90;

    const position =
      element.getBoundingClientRect().top +
      window.scrollY -
      headerOffset;

    window.scrollTo({
      top: position,
      behavior: "smooth",
    });
  };

  /* =========================
     TESTIMONIAL AUTOPLAY
  ========================= */

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTestimonialIndex((current) => {
        if (current >= testimonials.length - 1) {
          return 0;
        }

        return current + 1;
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const previousTestimonial = () => {
    setTestimonialIndex((current) => {
      if (current === 0) {
        return testimonials.length - 1;
      }

      return current - 1;
    });
  };

  const nextTestimonial = () => {
    setTestimonialIndex((current) => {
      if (current >= testimonials.length - 1) {
        return 0;
      }

      return current + 1;
    });
  };

  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white text-slate-900">

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-slate-50">
          <div className="absolute -left-40 top-10 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

          <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-lime-200/30 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-24">

            <Reveal>
              <div>
                <span className="mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-extrabold text-blue-600 shadow-sm">
                  MULTI-VENDOR MARKETPLACE
                </span>

                <h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[58px]">
                  Launch Your OLX Like Marketplace in{" "}
                  <span className="text-blue-600">
                    2026
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                  Launch your own scalable marketplace where
                  buyers and sellers can connect, list products,
                  manage orders and grow their online business.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      scrollToSection("features")
                    }
                    className="rounded-full bg-lime-400 px-7 py-3.5 text-sm font-extrabold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg"
                  >
                    Get Started
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection("demo")}
                    className="rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-900 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-600 hover:shadow-lg"
                  >
                    Live Demo
                  </button>
                </div>

                <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold text-slate-500">
                  <span>✓ Mobile Responsive</span>
                  <span>✓ Multi Seller</span>
                  <span>✓ Secure Platform</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="relative">
                <div className="absolute -left-8 top-12 h-32 w-32 rounded-full bg-blue-300/30 blur-3xl" />

                <img
                  src={images.hero}
                  alt="BuySell marketplace application"
                  className="relative w-full rounded-[30px] shadow-2xl shadow-blue-900/10"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* =====================================================
            DARK STRIP
        ===================================================== */}

        <section className="bg-[#101827]">
          <div className="mx-auto max-w-7xl px-5 py-10 text-center md:px-8">
            <p className="text-lg font-bold text-white md:text-xl">
              Build, Launch and Grow Your Online Marketplace
              Business
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-x-9 gap-y-4 text-xs font-medium text-slate-300">
              <span>● Powerful Admin</span>
              <span>● Seller Dashboard</span>
              <span>● Secure Payments</span>
              <span>● Scalable Architecture</span>
            </div>
          </div>
        </section>

        {/* =====================================================
            SELLER SECTION
        ===================================================== */}

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <Reveal>
              <div className="grid overflow-hidden rounded-[30px] border border-blue-100 bg-blue-50/60 lg:grid-cols-2">

                <div className="flex flex-col justify-center p-8 md:p-10 lg:p-14">
                  <span className="mb-4 w-fit rounded-full bg-white px-4 py-2 text-xs font-bold text-blue-600 shadow-sm">
                    Marketplace Solution
                  </span>

                  <h2 className="text-3xl font-black leading-tight md:text-4xl">
                    The Perfect Place For Your Online Seller
                    Business
                  </h2>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600">
                    Give sellers a powerful platform to manage
                    products, receive orders, track payments and
                    communicate with marketplace customers.
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToSection("features")
                    }
                    className="mt-7 w-fit rounded-full bg-lime-400 px-7 py-3 text-sm font-extrabold text-slate-950 transition hover:-translate-y-1 hover:bg-lime-300"
                  >
                    Explore Features
                  </button>
                </div>

                <div className="flex items-end justify-center px-6 pt-8 lg:px-10">
                  <img
                    src={images.seller}
                    alt="Seller marketplace"
                    className="w-full rounded-t-3xl shadow-xl"
                  />
                </div>
              </div>
            </Reveal>

            {/* COUNTERS */}

            <div className="-mt-1 grid overflow-hidden rounded-b-3xl border border-t-0 border-blue-100 bg-white sm:grid-cols-2 md:grid-cols-4">

              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-b border-slate-100 p-6 text-center last:border-0 sm:border-r md:border-b-0"
                >
                  <p className="text-2xl font-black text-slate-900">
                    <Counter
                      end={stat.value}
                      decimal={stat.decimal}
                      suffix={stat.suffix}
                    />
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* =====================================================
            ADMIN FEATURES
        ===================================================== */}

        <section
          id="features"
          className="scroll-mt-24 bg-slate-50 py-20"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <Reveal>
              <SectionHeading
                eyebrow="Admin Control"
                title="Never Miss 100+ Crucial Marketplace Admin Features"
                description="Control your entire marketplace business through one powerful administration panel."
              />
            </Reveal>

            <div className="grid items-center gap-10 lg:grid-cols-[0.72fr_1.28fr]">

              <Reveal>
                <div className="space-y-3">

                  {adminFeatures.map(
                    (feature, index) => {
                      const active =
                        activeAdminFeature === index;

                      return (
                        <button
                          type="button"
                          key={feature.title}
                          onClick={() =>
                            setActiveAdminFeature(index)
                          }
                          className={`group flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                            active
                              ? "border-blue-600 bg-blue-600 text-white shadow-xl shadow-blue-600/15"
                              : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:shadow-md"
                          }`}
                        >
                          <div className="flex items-center gap-3">

                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black ${
                                active
                                  ? "bg-white/15 text-white"
                                  : "bg-blue-50 text-blue-600"
                              }`}
                            >
                              {String(index + 1).padStart(
                                2,
                                "0"
                              )}
                            </span>

                            <span className="text-sm font-bold">
                              {feature.title}
                            </span>
                          </div>

                          <span
                            className={`transition-transform duration-300 ${
                              active
                                ? "translate-x-1"
                                : "group-hover:translate-x-1"
                            }`}
                          >
                            →
                          </span>
                        </button>
                      );
                    }
                  )}

                </div>
              </Reveal>

              <Reveal delay={150}>
                <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-2xl shadow-slate-900/10">

                  <img
                    key={
                      adminFeatures[
                        activeAdminFeature
                      ].image
                    }
                    src={
                      adminFeatures[
                        activeAdminFeature
                      ].image
                    }
                    alt={
                      adminFeatures[
                        activeAdminFeature
                      ].title
                    }
                    className="w-full rounded-2xl"
                  />

                </div>
              </Reveal>

            </div>
          </div>
        </section>

        {/* =====================================================
            DARK ADMIN SECTION
        ===================================================== */}

        <section className="bg-[#101827] py-20">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">

            <Reveal>
              <img
                src={images.dashboard}
                alt="Admin dashboard"
                className="w-full rounded-3xl border border-white/10 shadow-2xl"
              />
            </Reveal>

            <Reveal delay={150}>
              <div>

                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-300">
                  Complete Control
                </span>

                <h2 className="mt-3 text-3xl font-black leading-tight text-white md:text-4xl">
                  Create Your Own OLX Style Marketplace
                  Platform
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  Manage every part of your marketplace
                  through an intuitive, secure and
                  feature-rich administration dashboard.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">

                  {[
                    "Manage marketplace users",
                    "Track orders and revenue",
                    "Monitor seller performance",
                    "Configure marketplace settings",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex gap-3"
                    >
                      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-500 text-xs font-black text-white">
                        ✓
                      </div>

                      <p className="text-sm font-semibold leading-6 text-slate-200">
                        {item}
                      </p>
                    </div>
                  ))}

                </div>
              </div>
            </Reveal>

          </div>
        </section>

        {/* =====================================================
            WHAT YOU GET
        ===================================================== */}

        <section className="py-20">

          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <Reveal>
              <SectionHeading
                title="What Will You Get With This OLX Clone?"
                description="Everything required to launch and manage a modern online marketplace."
              />
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {marketplaceCards.map(
                (card, index) => (
                  <Reveal
                    key={card.title}
                    delay={index * 80}
                  >
                    <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">

                      <IconBox>{card.icon}</IconBox>

                      <h3 className="mt-5 font-black text-slate-900">
                        {card.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {card.text}
                      </p>

                    </div>
                  </Reveal>
                )
              )}

            </div>
          </div>
        </section>

        {/* =====================================================
            DEVELOPMENT SECTION
        ===================================================== */}

        <section className="bg-[#f5f8ff] py-20">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">

            <Reveal>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600">
                  Marketplace Development
                </span>

                <h2 className="mt-3 max-w-xl text-3xl font-black leading-tight md:text-4xl">
                  Develop Your OLX Marketplace For Your
                  Online Business
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">
                  Build a complete buying and selling
                  ecosystem with the functionality required
                  to operate a modern marketplace.
                </p>

                <div className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">

                  {developmentFeatures.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-black text-white">
                        ✓
                      </span>

                      {feature}
                    </div>
                  ))}

                </div>

                <button
                  type="button"
                  onClick={() =>
                    scrollToSection("contact")
                  }
                  className="mt-8 rounded-full bg-lime-400 px-7 py-3.5 text-sm font-extrabold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg"
                >
                  Request A Demo
                </button>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="flex justify-center">
                <img
                  src={images.mobile}
                  alt="Marketplace mobile application"
                  className="max-h-[600px] w-auto rounded-3xl shadow-xl"
                />
              </div>
            </Reveal>

          </div>
        </section>

        {/* =====================================================
            BENEFITS
        ===================================================== */}

        <section className="py-20">

          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <Reveal>
              <SectionHeading
                eyebrow="Marketplace Technology"
                title="Built To Deliver A Better Marketplace Experience"
                description="Powerful functionality designed for buyers, sellers and marketplace administrators."
              />
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {benefits.map((benefit, index) => (
                <Reveal
                  key={benefit.title}
                  delay={index * 60}
                >
                  <div className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">

                    <IconBox>{index + 1}</IconBox>

                    <div>
                      <h3 className="font-black">
                        {benefit.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {benefit.text}
                      </p>
                    </div>

                  </div>
                </Reveal>
              ))}

            </div>
          </div>
        </section>

        {/* =====================================================
            MOBILE APP
        ===================================================== */}

        <section className="bg-[#fff7df] py-20">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">

            <Reveal>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
                  Mobile Marketplace
                </span>

                <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">
                  OLX Marketplace Mobile App For Buyers &
                  Sellers
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">
                  Help customers shop and sellers manage
                  business activities directly through a
                  mobile-first marketplace experience.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">

                  <button
                    type="button"
                    className="rounded-xl bg-slate-900 px-5 py-3 text-left text-white transition hover:-translate-y-1"
                  >
                    <p className="text-[10px] text-slate-400">
                      Available on
                    </p>

                    <p className="text-sm font-bold">
                      Google Play
                    </p>
                  </button>

                  <button
                    type="button"
                    className="rounded-xl bg-slate-900 px-5 py-3 text-left text-white transition hover:-translate-y-1"
                  >
                    <p className="text-[10px] text-slate-400">
                      Download on the
                    </p>

                    <p className="text-sm font-bold">
                      App Store
                    </p>
                  </button>

                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="relative flex justify-center">

                <div className="absolute right-2 top-8 z-10 rotate-6 rounded-2xl bg-yellow-400 p-5 shadow-xl md:right-16">
                  <p className="text-xs font-black uppercase">
                    Special Offer
                  </p>

                  <p className="text-2xl font-black">
                    20% OFF
                  </p>
                </div>

                <img
                  src={images.mobile}
                  alt="BuySell mobile application"
                  className="max-h-[520px] rounded-3xl"
                />

              </div>
            </Reveal>

          </div>
        </section>

        {/* =====================================================
            STOREFRONT
        ===================================================== */}

        <section
          id="demo"
          className="scroll-mt-24 py-20"
        >

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">

            <Reveal>
              <div>

                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600">
                  Complete Storefront
                </span>

                <h2 className="mt-3 text-3xl font-black md:text-4xl">
                  Build A Feature Rich Online Store
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  Create an attractive shopping experience
                  where users can browse marketplace
                  products, search categories and connect
                  with sellers.
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">

                  {[
                    "Advanced Search",
                    "Product Categories",
                    "Seller Profiles",
                    "Product Details",
                    "Secure Checkout",
                    "Order Tracking",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="flex gap-3"
                    >
                      <IconBox>{index + 1}</IconBox>

                      <div>
                        <h3 className="text-sm font-black">
                          {item}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Built to simplify marketplace
                          shopping.
                        </p>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <img
                src={images.storefront}
                alt="Marketplace online store"
                className="w-full rounded-3xl border border-slate-200 shadow-2xl shadow-slate-900/10"
              />
            </Reveal>

          </div>
        </section>

        {/* =====================================================
            REVENUE
        ===================================================== */}

        <section className="bg-[#f7f9fc] py-20">

          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <Reveal>
              <SectionHeading
                title="How To Maximize Revenue From Your Classified App?"
                description="Use multiple marketplace monetization methods to build a sustainable online business."
              />
            </Reveal>

            <div className="grid items-center gap-12 lg:grid-cols-2">

              <div className="grid gap-5 sm:grid-cols-2">

                {[
                  [
                    "Commission",
                    "Earn commission from every successful sale.",
                  ],
                  [
                    "Featured Listings",
                    "Charge sellers to promote selected products.",
                  ],
                  [
                    "Seller Plans",
                    "Create subscription packages for vendors.",
                  ],
                  [
                    "Advertising",
                    "Generate revenue through marketplace advertisements.",
                  ],
                  [
                    "Premium Sellers",
                    "Provide enhanced features through paid accounts.",
                  ],
                  [
                    "Transaction Fees",
                    "Configure marketplace transaction charges.",
                  ],
                ].map(([title, text], index) => (
                  <Reveal
                    key={title}
                    delay={index * 60}
                  >
                    <div className="h-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">

                      <IconBox>{index + 1}</IconBox>

                      <h3 className="mt-4 font-black">
                        {title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {text}
                      </p>

                    </div>
                  </Reveal>
                ))}

              </div>

              <Reveal delay={100}>
                <img
                  src={images.revenue}
                  alt="Marketplace revenue"
                  className="w-full rounded-3xl shadow-xl"
                />
              </Reveal>

            </div>
          </div>
        </section>

        {/* =====================================================
            TECHNOLOGY LOGOS
        ===================================================== */}

        <section className="py-20">

          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <Reveal>
              <SectionHeading
                title="Technologies That Power Modern Marketplaces"
                description="Scalable technologies and reliable third-party integrations for your marketplace."
              />
            </Reveal>

            <div className="buysell-marquee overflow-hidden">

              <div className="buysell-marquee-track flex w-max gap-4">

                {[...logos, ...logos].map(
                  (logo, index) => (
                    <div
                      key={`${logo}-${index}`}
                      className="flex h-20 w-40 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-center text-sm font-black text-slate-600 shadow-sm"
                    >
                      {logo}
                    </div>
                  )
                )}

              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            TESTIMONIALS
        ===================================================== */}

        <section className="bg-[#101827] py-20">

          <div className="mx-auto max-w-7xl px-5 md:px-8">

            <Reveal>
              <SectionHeading
                dark
                title="Success Stories From Our Clients"
                description="Businesses use marketplace technology to launch, manage and scale their online selling platforms."
              />
            </Reveal>

            <Reveal>
              <div className="mx-auto max-w-2xl">

                <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 md:p-9">

                  <div className="text-yellow-400">
                    ★★★★★
                  </div>

                  <p className="mt-5 text-base leading-8 text-slate-300">
                    “
                    {
                      testimonials[
                        testimonialIndex
                      ].text
                    }
                    ”
                  </p>

                  <div className="mt-7 flex items-center gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 font-black text-white">
                      {testimonials[
                        testimonialIndex
                      ].name.charAt(0)}
                    </div>

                    <div>
                      <p className="text-sm font-black text-white">
                        {
                          testimonials[
                            testimonialIndex
                          ].name
                        }
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {
                          testimonials[
                            testimonialIndex
                          ].company
                        }
                      </p>
                    </div>

                  </div>
                </div>

                {/* SLIDER CONTROLS */}

                <div className="mt-7 flex items-center justify-center gap-3">

                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={previousTestimonial}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-black text-slate-900 transition hover:bg-lime-400"
                  >
                    ←
                  </button>

                  {testimonials.map((_, index) => (
                    <button
                      type="button"
                      aria-label={`Testimonial ${
                        index + 1
                      }`}
                      key={index}
                      onClick={() =>
                        setTestimonialIndex(index)
                      }
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        testimonialIndex === index
                          ? "w-7 bg-lime-400"
                          : "w-2.5 bg-slate-500 hover:bg-slate-300"
                      }`}
                    />
                  ))}

                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={nextTestimonial}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-black text-slate-900 transition hover:bg-lime-400"
                  >
                    →
                  </button>

                </div>
              </div>
            </Reveal>

          </div>
        </section>

        {/* =====================================================
            FAQ
        ===================================================== */}

        <section className="py-20">

          <div className="mx-auto max-w-4xl px-5 md:px-8">

            <Reveal>
              <SectionHeading
                title="Frequently Asked Questions"
                description="Find answers to common questions about the BuySell marketplace platform."
              />
            </Reveal>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

              {faqs.map((faq, index) => {
                const open = activeFaq === index;

                return (
                  <div
                    key={faq.question}
                    className="border-b border-slate-200 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFaq(
                          open ? null : index
                        )
                      }
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left md:px-7"
                    >
                      <span className="font-black text-slate-900">
                        {faq.question}
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                          open
                            ? "rotate-180 bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-800"
                        }`}
                      >
                        {open ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        open
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-6 text-sm leading-7 text-slate-500 md:px-7">
                          {faq.answer}
                        </p>
                      </div>
                    </div>

                  </div>
                );
              })}

            </div>
          </div>
        </section>

        {/* =====================================================
            FINAL CTA
        ===================================================== */}

        <section
          id="contact"
          className="scroll-mt-24 bg-black py-16"
        >

          <div className="mx-auto max-w-4xl px-5 text-center md:px-8">

            <Reveal>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-lime-400">
                Start Your Marketplace
              </span>

              <h2 className="mt-4 text-3xl font-black leading-tight text-white md:text-4xl">
                Ready To Launch Your BuySell Marketplace?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                Build a modern, scalable and feature-rich
                marketplace designed for buyers, sellers
                and growing online businesses.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">

                <a
                  href="/contact"
                  className="inline-flex rounded-full bg-lime-400 px-8 py-3.5 text-sm font-extrabold text-black transition duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg"
                >
                  Get Started Today
                </a>

                <button
                  type="button"
                  onClick={() =>
                    scrollToSection("demo")
                  }
                  className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-extrabold text-white transition hover:border-white hover:bg-white hover:text-black"
                >
                  View Demo
                </button>

              </div>
            </Reveal>

          </div>
        </section>

      </main>

      <Footer />

      {/* =====================================================
          PAGE SPECIFIC CSS
      ===================================================== */}

      <style>{`

        html {
          scroll-behavior: smooth;
        }

        @keyframes buysellMarquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .buysell-marquee-track {
          animation: buysellMarquee 35s linear infinite;
        }

        .buysell-marquee:hover .buysell-marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .buysell-marquee-track {
            animation: none;
          }
        }

      `}</style>

    </>
  );
};

export default BuySell;