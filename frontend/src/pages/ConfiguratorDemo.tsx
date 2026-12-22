import "./storeStyles";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import ConfiguratorHeader from "../components/Configurator/ConfiguratorHeader";
import ConfiguratorFooter from "../components/Configurator/ConfiguratorFooter";
import { DEMO_EMBED_URL } from "../components/Configurator/configurator.data";

/** Message the WordPress demo page may post to tell this page its content height. */
const DEMO_HEIGHT_MESSAGE = "dpcon-demo-height";
const DEMO_ORIGIN = new URL(DEMO_EMBED_URL).origin;

// Live demo: /products/smart-product-configurator/demo
// Same header and footer as the landing page; the WordPress demo product runs in the iframe.

export default function ConfiguratorDemo() {
  const [loaded, setLoaded] = useState(false);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== DEMO_ORIGIN || event.data?.type !== DEMO_HEIGHT_MESSAGE) return;
      const next = Number(event.data.height);
      if (Number.isFinite(next) && next > 200 && next < 5000) setHeight(Math.ceil(next));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF8F5] font-['Golos_Text']">
      <ConfiguratorHeader bordered />
      <main className="w-full">
        <h1 className="sr-only">Smart Product Configurator live demo</h1>
        <div className="relative w-full bg-white">
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[12px] text-[15px] text-[#667085]" aria-hidden="true">
              <Loader2 className="h-[28px] w-[28px] animate-spin text-[#D9631E]" />
              Loading the demo…
            </div>
          )}
          {/* Heights fit the WordPress demo at each of its layouts (phone, tablet, desktop), so the
              frame never needs its own scrollbar. If the demo page posts its height (see
              DEMO_HEIGHT_MESSAGE), that exact height is used instead. */}
          <iframe
            src={DEMO_EMBED_URL}
            title="Smart Product Configurator live demo: 3D lounge chair"
            onLoad={() => setLoaded(true)}
            allow="fullscreen; xr-spatial-tracking; clipboard-write"
            allowFullScreen
            scrolling="no"
            style={height ? { height } : undefined}
            className="relative block h-[1200px] w-full overflow-hidden border-0 min-[768px]:h-[1400px] min-[1025px]:h-[840px]"
          />
        </div>
      </main>
      <ConfiguratorFooter />
    </div>
  );
}
