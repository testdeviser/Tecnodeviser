import { useEffect, useState } from "react";
import type { RefObject } from "react";

/**
 * Tracks whether an element is on screen.
 * `seen` stays true after the first time it appears (use it to lazy-mount heavy content);
 * `inView` follows visibility (use it to pause work while off screen).
 */
export function useInView(ref: RefObject<Element | null>, rootMargin = "200px") {
  const [state, setState] = useState({ inView: false, seen: false });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setState((current) => ({
          inView: entry.isIntersecting,
          seen: current.seen || entry.isIntersecting,
        })),
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return state;
}
