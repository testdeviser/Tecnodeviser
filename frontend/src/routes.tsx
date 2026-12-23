import { Navigate, Route } from "react-router-dom";
import { lazyPage } from "./lazyPage";
// import CheckoutAuth from "./pages/CheckoutAuth"; // Restore to re-enable the separate checkout page.
import CheckoutRedirect from "./pages/CheckoutRedirect";
import { technologies } from "./data/technologies.data";
// import PPCExecutive from "./pages/PPCExecutive";
import CompareRedirect from "./components/CompareRedirect/CompareRedirect";
import NotFound from "./pages/NotFound";
// import Blog from "./pages/Blog";

// Every page is a separate download (see lazyPage.tsx). To add one, copy a line below and add its <Route>.
const Home = lazyPage("src/pages/Home.tsx", () => import("./pages/Home"));
const About = lazyPage("src/pages/About.tsx", () => import("./pages/About"));
const CaseStudies = lazyPage("src/pages/CaseStudies.tsx", () => import("./pages/CaseStudies"));
const SingleCaseStudy = lazyPage("src/pages/SingleCaseStudy.tsx", () => import("./pages/SingleCaseStudy"));
const Services = lazyPage("src/pages/Services.tsx", () => import("./pages/Services"));
const SingleService = lazyPage("src/pages/SingleService.tsx", () => import("./pages/SingleService"));
const Products = lazyPage("src/pages/Products.tsx", () => import("./pages/Products"));
const ProductDetail = lazyPage("src/pages/ProductDetail.tsx", () => import("./pages/ProductDetail"));
const ProductComparison = lazyPage("src/pages/ProductComparison.tsx", () => import("./pages/ProductComparison"));
const AstrologyPage = lazyPage("src/pages/Astrology/AstrologyPage.tsx", () => import("./pages/Astrology/AstrologyPage"));
const TDNewsPage = lazyPage("src/pages/TDNews/TDNewsPage.tsx", () => import("./pages/TDNews/TDNewsPage"));
const BuySellNew = lazyPage("src/pages/BuySellNew/BuySellNew.tsx", () => import("./pages/BuySellNew/BuySellNew"));
const StoreFaq = lazyPage("src/pages/StoreFaq.tsx", () => import("./pages/StoreFaq"));
const StoreInstallation = lazyPage("src/pages/StoreInstallation.tsx", () => import("./pages/StoreInstallation"));
const BuySell = lazyPage("src/pages/BuySell.tsx", () => import("./pages/BuySell"));
const Contact = lazyPage("src/pages/Contact.tsx", () => import("./pages/Contact"));
const StoreContact = lazyPage("src/pages/StoreContact.tsx", () => import("./pages/StoreContact"));
const CustomerDashboard = lazyPage("src/pages/CustomerDashboard.tsx", () => import("./pages/CustomerDashboard"));
const CustomerLogin = lazyPage("src/pages/CustomerLogin.tsx", () => import("./pages/CustomerLogin"));
const ResetPassword = lazyPage("src/pages/ResetPassword.tsx", () => import("./pages/ResetPassword"));
const Careers = lazyPage("src/pages/Careers.tsx", () => import("./pages/Careers"));
const TechnoSchool = lazyPage("src/pages/TechnoSchool.tsx", () => import("./pages/TechnoSchool"));
const BlogDetails = lazyPage("src/pages/BlogDetails.tsx", () => import("./pages/BlogDetails"));
const SeoPackages = lazyPage("src/pages/SeoPackages.tsx", () => import("./pages/SeoPackages"));
const TermsandConditions = lazyPage("src/pages/TermsandConditions.tsx", () => import("./pages/TermsandConditions"));
const RefundPolicy = lazyPage("src/pages/RefundPolicy.tsx", () => import("./pages/RefundPolicy"));
const PrivacyPolicy = lazyPage("src/pages/PrivacyPolicy.tsx", () => import("./pages/PrivacyPolicy"));
const PHP = lazyPage("src/pages/PHP.tsx", () => import("./pages/PHP"));
const CompleteSEO = lazyPage("src/pages/CompleteSEO.tsx", () => import("./pages/CompleteSEO"));
const SingleCourse = lazyPage("src/pages/SingleCourse.tsx", () => import("./pages/SingleCourse"));
const SingleCareer = lazyPage("src/pages/SingleCareer.tsx", () => import("./pages/SingleCareer"));
const Testimonial = lazyPage("src/pages/Testimonial.tsx", () => import("./pages/Testimonial"));
const Technologies = lazyPage("src/pages/Technologies.tsx", () => import("./pages/Technologies"));
const Shopify = lazyPage("src/pages/Shopify.tsx", () => import("./pages/Shopify"));
const ProductConfigurator = lazyPage("src/pages/ProductConfigurator.tsx", () => import("./pages/ProductConfigurator"));
const ConfiguratorDemo = lazyPage("src/pages/ConfiguratorDemo.tsx", () => import("./pages/ConfiguratorDemo"));
const ConfiguratorTerms = lazyPage("src/pages/ConfiguratorTerms.tsx", () => import("./pages/ConfiguratorTerms"));
const ConfiguratorRefund = lazyPage("src/pages/ConfiguratorRefund.tsx", () => import("./pages/ConfiguratorRefund"));
const ConfiguratorPrivacy = lazyPage("src/pages/ConfiguratorPrivacy.tsx", () => import("./pages/ConfiguratorPrivacy"));
const ConfiguratorDocs = lazyPage("src/pages/ConfiguratorDocs.tsx", () => import("./pages/ConfiguratorDocs"));
const Cart = lazyPage("src/pages/Cart.tsx", () => import("./pages/Cart"));

export const routes = (
  <>
      <Route
        path="/account/dashboard"
        element={<CustomerDashboard />}
      />
      <Route path="/login" element={<CustomerLogin />} />
      <Route path="/account/login" element={<CustomerLogin />}
      />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/" element={<Home />} />
      <Route path="/about-us" element={<About />} />
      <Route path="/case-studies" element={<CaseStudies />} />
      <Route path="/case-studies/:id" element={<SingleCaseStudy />} />
      <Route path="/our-services" element={<Services />} />
      <Route path="/services/:slug" element={<SingleService />} />

      {/* Products Page */}
      <Route path="/products" element={<Products />} />
      <Route path="/products/contact" element={<StoreContact />} />
      <Route path="/products/support" element={<StoreFaq />} />
      <Route path="/products/faq" element={<Navigate to="/products/support" replace />} />
      <Route path="/products/installation" element={<StoreInstallation />} />
      {/* BuySell has its own page (pages/BuySellNew); the preview URL now points to it */}
      <Route path="/products/buysell" element={<BuySellNew />} />
      <Route path="/products/buysell-new" element={<Navigate to="/products/buysell" replace />} />
      <Route path="/products/astrology" element={<AstrologyPage />} />
      <Route path="/products/tdnews" element={<TDNewsPage />} />
      <Route path="/products/td-news" element={<Navigate to="/products/tdnews" replace />} />
      <Route path="/products/compare" element={<ProductComparison />} />
      <Route path="/products/:slug/compare" element={<CompareRedirect />} />
      <Route path="/products/:slug" element={<ProductDetail />} />
      {/* Separate checkout temporarily disabled; source files are retained.
      <Route path="/checkout/auth" element={<CheckoutAuth />} />
      */}
      <Route path="/checkout/auth" element={<CheckoutRedirect />} />
      <Route path="/checkout" element={<Cart />} />
      <Route path="/cart" element={<CheckoutRedirect />} />
      <Route path="/buysell" element={<BuySell />} />
      <Route path="/contact-us" element={<Contact />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/careers/:slug" element={<SingleCareer />} />
      <Route path="/techno-school" element={<TechnoSchool />} />
      <Route path="/techno-school/:slug" element={<SingleCourse />} />
      <Route path="/blog-details" element={<BlogDetails />} />
      <Route path="/seo-packages" element={<SeoPackages />} />
      <Route path="/terms-and-conditions" element={<TermsandConditions />} />
      <Route path="/refund-policy" element={<RefundPolicy />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/technology/:slug" element={<PHP />} />
      {technologies.map((technology) => (
        <Route key={technology.slug} path={`/${technology.slug}`} element={<PHP key={technology.slug} technology={technology} />} />
      ))}
      <Route path="/complete-seo" element={<CompleteSEO />} />
      <Route path="/ppc-executive" element={<SingleCareer defaultSlug="ppc-executive" />} />
      <Route path="/testimonial" element={<Testimonial />} />
      <Route path="/technologies" element={<Technologies />} />
      <Route path="/shopify" element={<Shopify />} />
      <Route path="/products/smart-product-configurator" element={<ProductConfigurator />} />
      <Route path="/products/smart-product-configurator/demo" element={<ConfiguratorDemo />} />
      <Route path="/products/smart-product-configurator/terms-and-conditions" element={<ConfiguratorTerms />} />
      <Route path="/products/smart-product-configurator/refund-policy" element={<ConfiguratorRefund />} />
      <Route path="/products/smart-product-configurator/privacy-policy" element={<ConfiguratorPrivacy />} />
      <Route path="/products/smart-product-configurator/docs" element={<ConfiguratorDocs />} />
      <Route path="/products/smart-product-configurator/docs/:slug" element={<ConfiguratorDocs />} />
      <Route path="/smart-product-configurator" element={<Navigate to="/products/smart-product-configurator" replace />} />
      <Route path="/products/deviser-product-configurator" element={<Navigate to="/products/smart-product-configurator" replace />} />
      <Route path="/2d-3d-product-configurator" element={<Navigate to="/products/smart-product-configurator" replace />} />
      {/* <Route path="/blog-new" element={<Blog />} /> */}
      <Route path="/blog" element={<Navigate to="/blog/" replace />} />
      <Route path="*" element={<NotFound />} />
  </>
);
