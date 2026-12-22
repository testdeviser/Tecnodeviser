import { lazy, useState } from "react";
import type { ComponentType } from "react";
import { createRoutesFromElements, matchRoutes } from "react-router-dom";
import type { ReactElement, ReactNode } from "react";

// Each page is its own download, so a visitor only gets the code of the page they open.
// The page being opened is loaded *before* it is rendered (preloadRoute), both by the
// prerender script and in the browser, so the prerendered HTML is kept and nothing flashes.

type Preloadable = {
  preload: () => Promise<unknown>;
  /** Source file, used by scripts/prerender.mjs to find the page's built file. */
  source: string;
};

/** `source` must be the same file the loader imports; the build fails if it doesn't exist. */
export function lazyPage<Props extends object>(source: string, loader: () => Promise<{ default: ComponentType<Props> }>) {
  let loaded: ComponentType<Props> | undefined;
  const preload = () =>
    loader().then((module) => {
      loaded = module.default;
      return module;
    });
  const Lazy = lazy(preload) as unknown as ComponentType<Props>;

  function LazyPage(props: Props) {
    // Chosen once per visit, so a page never remounts (and loses its state) after loading.
    const [Page] = useState<ComponentType<Props>>(() => loaded ?? Lazy);
    return <Page {...props} />;
  }
  return Object.assign(LazyPage, { preload, source } satisfies Preloadable);
}

/** The lazy pages that a path shows. */
export function pagesFor(routes: ReactNode, pathname: string): Preloadable[] {
  return (matchRoutes(createRoutesFromElements(routes), pathname) ?? [])
    .map(({ route }) => (route.element as ReactElement | undefined)?.type as unknown as Partial<Preloadable> | undefined)
    .filter((page): page is Preloadable => typeof page?.preload === "function");
}

/** Loads the code of the page at this path. */
export const preloadRoute = (routes: ReactNode, pathname: string) =>
  Promise.all(pagesFor(routes, pathname).map((page) => page.preload()));
