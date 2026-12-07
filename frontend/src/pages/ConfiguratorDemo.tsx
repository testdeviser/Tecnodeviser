import { useState } from "react";
import { ExternalLink, Loader2 } from "lucide-react";
import ConfiguratorHeader from "../components/Configurator/ConfiguratorHeader";
import ConfiguratorFooter from "../components/Configurator/ConfiguratorFooter";
import { DEMO_EMBED_URL } from "../components/Configurator/configurator.data";

// Live demo: /products/smart-product-configurator/demo
// Same header and footer as the landing page; the WordPress demo product runs in the iframe.

export default function ConfiguratorDemo() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="min-h-screen bg-[#FBF8F5] font-['Golos_Text']">
      <ConfiguratorHeader />
      <main className="mx-auto w-full max-w-[1680px] px-[16px] pb-[56px] pt-[28px] xs:px-[20px] sm:px-[32px] sm:pb-[80px] sm:pt-[40px] lg:px-[48px] xxl:px-[70px]">
        <div className="mb-[22px] flex flex-col gap-[16px] sm:mb-[28px] md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-[8px] rounded-full border border-[#D9631E]/20 bg-[#D9631E]/[0.08] px-[12px] py-[5px] text-[13px] font-semibold uppercase tracking-[0.08em] text-[#C2510F]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#22C55E] shadow-[0_0_0_3px_rgba(34,197,94,0.2)]" aria-hidden="true" />
              Live demo
            </span>
            <h1 className="mb-0 mt-[14px] text-[30px] font-semibold leading-[1.15] text-[#0B1220] sm:text-[40px]">
              Try the Smart Product Configurator
            </h1>
            <p className="mb-0 mt-[10px] max-w-[640px] text-[16px] leading-[1.55] text-[#475467] sm:text-[18px]">
              A real WooCommerce product running the plugin. Change the colour, material, shell and legs, rotate the
              chair in 3D and watch the price update.
            </p>
          </div>
          <a
            href={DEMO_EMBED_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-[8px] self-start rounded-[12px] border border-[#0F172A]/10 bg-white px-[18px] py-[11px] text-[15px] font-semibold text-[#0B1220] no-underline shadow-[0_4px_14px_rgba(15,23,42,0.06)] transition-colors hover:border-[#D9631E]/40 hover:text-[#D9631E] md:self-auto"
          >
            Open in new tab
            <ExternalLink className="h-[16px] w-[16px]" aria-hidden="true" />
          </a>
        </div>

        <div className="relative overflow-hidden rounded-[20px] border border-[#0F172A]/[0.08] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.10)]">
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[12px] text-[15px] text-[#667085]" aria-hidden="true">
              <Loader2 className="h-[28px] w-[28px] animate-spin text-[#D9631E]" />
              Loading the demo…
            </div>
          )}
          <iframe
            src={DEMO_EMBED_URL}
            title="Smart Product Configurator live demo: 3D lounge chair"
            onLoad={() => setLoaded(true)}
            allow="fullscreen; xr-spatial-tracking; clipboard-write"
            allowFullScreen
            className="relative block h-[calc(100svh-140px)] min-h-[620px] w-full border-0 sm:h-[calc(100vh-160px)] sm:min-h-[720px]"
          />
        </div>
      </main>
      <ConfiguratorFooter />
    </div>
  );
}
