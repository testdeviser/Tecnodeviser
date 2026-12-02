import HowItWorks from "../components/Configurator/HowItWorks";
import PricingSection from "../components/Configurator/PricingSection";
import IndustriesSection from "../components/Configurator/IndustriesSection";

// Landing page: /2d-3d-product-configurator (desktop build in progress).
// Header, Hero, Trusted Businesses and 2D vs 3D sections are removed from the page for now;
// their components remain in components/Configurator if they are needed again.

export default function ProductConfigurator() {
  return (
    <div className="min-h-screen bg-[#FBF8F5]">
      <main>
        <PricingSection />
        <HowItWorks />
        <IndustriesSection />
      </main>
    </div>
  );
}
