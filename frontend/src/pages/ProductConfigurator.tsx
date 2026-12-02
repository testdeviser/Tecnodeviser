import ConfiguratorHeader from "../components/Configurator/ConfiguratorHeader";
import ConfiguratorHero from "../components/Configurator/ConfiguratorHero";
import TrustedBusinesses from "../components/Configurator/TrustedBusinesses";
import DimensionsCompare from "../components/Configurator/DimensionsCompare";

// Landing page: /2d-3d-product-configurator (desktop build in progress).
// Remaining blueprint sections (Problem & solution next) are added below the hero in later steps.

export default function ProductConfigurator() {
  return (
    <div className="min-h-screen bg-[#FBF8F5]">
      <ConfiguratorHeader />
      <main>
        <ConfiguratorHero />
        <TrustedBusinesses />
        <DimensionsCompare />
      </main>
    </div>
  );
}
