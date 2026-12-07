import { useLocation } from "react-router-dom";
import { CONFIGURATOR_PATH } from "./configurator.data";

/**
 * Header and footer are shared by the landing page and its sub-pages (e.g. the demo).
 * Section links like "#pricing" stay in-page on the landing page and point back to it elsewhere.
 */
export function useSectionHref() {
  const { pathname } = useLocation();
  const onLanding = pathname.replace(/\/$/, "") === CONFIGURATOR_PATH;
  return (href: string) => (href.startsWith("#") && href.length > 1 && !onLanding ? `${CONFIGURATOR_PATH}${href}` : href);
}
