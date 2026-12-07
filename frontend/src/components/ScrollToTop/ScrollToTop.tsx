import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// On a new page, start at the top, unless the URL names a section (e.g. /page#pricing):
// then scroll to that section once it has rendered.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (!id) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      return;
    }
    // Retry briefly: images and lazy sections above the target can shift it while the page settles.
    const timers = [0, 150, 500].map((delay) =>
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" as ScrollBehavior }), delay),
    );
    return () => timers.forEach(window.clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
};

export default ScrollToTop;
