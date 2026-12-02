import { useSyncExternalStore } from "react";

// Shared client/motion checks for the configurator page. Both return the
// server-safe value (false) during prerender and hydration.

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const noopSubscribe = () => () => {};

/** False during prerender and hydration, true once running in the browser. */
export const useIsClient = () => useSyncExternalStore(noopSubscribe, () => true, () => false);

export const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
