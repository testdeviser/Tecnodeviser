
import "./storeStyles";
import ConfiguratorHeader from "../components/Configurator/ConfiguratorHeader";
import ConfiguratorHero from "../components/Configurator/ConfiguratorHero";
import PlatformsSection from "../components/Configurator/PlatformsSection";
import FeaturesBento from "../components/Configurator/FeaturesBento";
import SolutionsGrid from "../components/Configurator/SolutionsGrid";
import HowItWorks from "../components/Configurator/HowItWorks";
import PricingSection from "../components/Configurator/PricingSection";
import CompareFeatures from "../components/Configurator/CompareFeatures";
import BenefitsSection from "../components/Configurator/BenefitsSection";
import IndustriesSection from "../components/Configurator/IndustriesSection";
import TestimonialsSection from "../components/Configurator/TestimonialsSection";
import FaqSection from "../components/Configurator/FaqSection";
import ConfiguratorFooter from "../components/Configurator/ConfiguratorFooter";

// Landing page: /products/smart-product-configurator (desktop build in progress).
// Remaining blueprint sections are added below in later steps.

// Testimonials are hidden for now (real reviews to be added later); set to true to show them again.
const SHOW_TESTIMONIALS = false;

export default function ProductConfigurator() {
  return (
    <div className="min-h-screen bg-[#FBF8F5]">
      <ConfiguratorHeader />
      <main>
        <ConfiguratorHero />
        <PlatformsSection />
        <FeaturesBento />
        <SolutionsGrid />
        <PricingSection />
        <CompareFeatures />
        <BenefitsSection />
        <HowItWorks />
        <IndustriesSection />
        {SHOW_TESTIMONIALS && <TestimonialsSection />}
        <FaqSection />
      </main>
      <ConfiguratorFooter />
    </div>
 );
}