import { Routes, Route } from "react-router-dom";
import Seo from "./seo/Seo";
import Home from "./pages/Home";
import About from "./pages/About";
import CaseStudies from "./pages/CaseStudies";
import SingleCaseStudy from "./pages/SingleCaseStudy";
import Services from "./pages/Services";
import SingleService from "./pages/SingleService";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import ProductComparison from "./pages/ProductComparison";
import AstrologyPage from "./pages/Astrology/AstrologyPage";
import BuySellNew from "./pages/BuySellNew/BuySellNew";
import StoreFaq from "./pages/StoreFaq";
import StoreInstallation from "./pages/StoreInstallation";
// import CheckoutAuth from "./pages/CheckoutAuth"; // Restore to re-enable the separate checkout page.
import CheckoutRedirect from "./pages/CheckoutRedirect";
import BuySell from "./pages/BuySell";
import Contact from "./pages/Contact";
import StoreContact from "./pages/StoreContact";
import CustomerDashboard from "./pages/CustomerDashboard";
import CustomerLogin from "./pages/CustomerLogin";
import ResetPassword from "./pages/ResetPassword";
import Careers from "./pages/Careers";
import TechnoSchool from "./pages/TechnoSchool";
import BlogDetails from "./pages/BlogDetails";
import SeoPackages from "./pages/SeoPackages";
import TermsandConditions from "./pages/TermsandConditions";
import RefundPolicy from "./pages/RefundPolicy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import PHP from "./pages/PHP";
import { technologies } from "./data/technologies.data";
import CompleteSEO from "./pages/CompleteSEO";
import SingleCourse from "./pages/SingleCourse";
// import PPCExecutive from "./pages/PPCExecutive";
import SingleCareer from "./pages/SingleCareer";
import Testimonial from "./pages/Testimonial";
import Technologies from "./pages/Technologies";
import Shopify from "./pages/Shopify";
import ProductConfigurator from "./pages/ProductConfigurator";
import ConfiguratorDemo from "./pages/ConfiguratorDemo";
import ConfiguratorDocs from "./pages/ConfiguratorDocs";
import CompareRedirect from "./components/CompareRedirect/CompareRedirect";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import NotFound from "./pages/NotFound";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import { PricingCurrencyProvider } from "./context/PricingCurrencyContext";
// import Blog from "./pages/Blog";
import { Navigate } from "react-router-dom";

function App() {
  return (
    <PricingCurrencyProvider><CartProvider>
      <Seo />
      <ScrollToTop />
      <Routes>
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
        <Route path="/products/smart-product-configurator/docs" element={<ConfiguratorDocs />} />
        <Route path="/products/smart-product-configurator/docs/:slug" element={<ConfiguratorDocs />} />
        <Route path="/smart-product-configurator" element={<Navigate to="/products/smart-product-configurator" replace />} />
        <Route path="/products/deviser-product-configurator" element={<Navigate to="/products/smart-product-configurator" replace />} />
        <Route path="/2d-3d-product-configurator" element={<Navigate to="/products/smart-product-configurator" replace />} />
        {/* <Route path="/blog-new" element={<Blog />} /> */}
        <Route path="/blog" element={<Navigate to="/blog/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </CartProvider></PricingCurrencyProvider>
  );
}

export default App;

