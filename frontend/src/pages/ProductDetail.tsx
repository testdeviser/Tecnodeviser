import "./storeStyles";
import { formatPrice, usePricingCurrency, type PricingCurrency } from "../context/PricingCurrencyContext";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getPlans,
  type SubscriptionPlan,
} from "../api/plans.ts";
import {
  getProject,
  getComparePath,
  getProjectPath,
  getProjectSlug,
  type Project,
} from "../api/projects.ts";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import StoreHeader from "../components/StoreHeader/StoreHeader.tsx";
import { getDisplayErrorMessage } from "../utils/errors.ts";
import { getCustomerSession } from "../api/auth.ts";
import { savePendingCartAction, type CartItem } from "../api/cart.ts";
import { useCart } from "../context/CartContext.tsx";

type DisplayPlan = {
  id: number;
  key: string;
  name: string;
  price: number | null;
  currency: PricingCurrency | null;
  priceLoading: boolean;
  tagline: string;
  durationLabel: string;
  features: string[];
  points: string[];
};

const formatDuration = (days: number) => {
  if (days <= 0) return "No expiry";
  return `${days} ${days === 1 ? "day" : "days"}`;
};

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );

const getUsefulDescription = (product: Project) => {
  const description = product.description?.trim();
  if (!description) return null;

  const normalized = description.toLowerCase();
  if (
    normalized === product.name.trim().toLowerCase() ||
    normalized === product.key_prefix.trim().toLowerCase()
  ) {
    return null;
  }

  return description;
};

const createDisplayPlans = (
  plans: SubscriptionPlan[],
  product: Project,
  currency: PricingCurrency | null,
  priceLoading: boolean,
): DisplayPlan[] =>
  plans.map((plan) => {
    const duration = product.key_prefix === "TDBUYSELL" ? 0 : Number(plan.plan_duration) || 0;
    const durationLabel = formatDuration(duration);
    const rawPrice = currency === "USD" ? plan.plan_price_usd : currency === "INR" ? plan.plan_price : null;
    const price = rawPrice == null || rawPrice === "" ? null : Number(rawPrice);
    const features = [...(plan.features ?? [])]
      .sort(
        (first, second) =>
          (typeof first === "string" ? 0 : (first.sort_order ?? 0)) -
          (typeof second === "string" ? 0 : (second.sort_order ?? 0)),
      )
      .map((feature) =>
        (typeof feature === "string" ? feature : feature.name).trim(),
      )
      .filter(Boolean);

    return {
      id: plan.id,
      key: `plan-${plan.id}`,
      name: plan.plan_name.trim() || "Plan",
      price: price !== null && Number.isFinite(price) ? price : null,
      currency,
      priceLoading,
      durationLabel,
      tagline:
        duration > 0
          ? `${durationLabel} access plan for ${product.name}.`
          : `Access plan for ${product.name} with no expiry.`,
      features,
      points:
        features.length > 0
          ? features
          : [
            `Duration: ${durationLabel}`,
            `Product: ${plan.project.name}`,
            `Item ID: ${plan.project.item_id}`,
          ],
    };
  });

const checkIcon =
  '<span class="mk"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"></path></svg></span>';

const includedMark =
  '<span class="pt-yes" role="img" aria-label="Included"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"></path></svg></span>';
const notIncludedMark =
  '<span class="pt-no" role="img" aria-label="Not included"></span>';

// Comparison table: one column per plan, one row per feature offered by any plan
const buildPriceTable = (plans: DisplayPlan[]) => {
  if (plans.length === 0) {
    return '<table class="price-table"><tbody><tr><th scope="row">No active plans available. Please contact our team for current pricing.</th></tr></tbody></table>';
  }

  const featureRows = [...new Set(plans.flatMap((plan) => plan.features))];
  const head = plans
    .map(
      (plan) =>
        `<th scope="col" class="pt-plan" data-col="${plan.key}" data-pick-plan="${plan.key}" role="button" tabindex="0" aria-label="Select the ${escapeHtml(plan.name)} plan"><span class="pc-name">${escapeHtml(plan.name)}</span><span class="pc-price">${escapeHtml((plan.priceLoading ? "Loading…" : formatPrice(plan.price, plan.currency)))}</span></th>`,
    )
    .join("");
  const durationRow = `<tr><th scope="row">Plan Duration</th>${plans
    .map(
      (plan) =>
        `<td data-col="${plan.key}"><span class="pt-text">${escapeHtml(plan.durationLabel)}</span></td>`,
    )
    .join("")}</tr>`;
  const rows = featureRows
    .map(
      (feature) =>
        `<tr><th scope="row">${escapeHtml(feature)}</th>${plans
          .map(
            (plan) =>
              `<td data-col="${plan.key}">${plan.features.includes(feature) ? includedMark : notIncludedMark}</td>`,
          )
          .join("")}</tr>`,
    )
    .join("");
  const foot = plans
    .map(
      (plan) =>
        `<td data-col="${plan.key}"><button type="button" class="pc-btn" data-pick-plan="${plan.key}" aria-label="Select the ${escapeHtml(plan.name)} plan">Select</button></td>`,
    )
    .join("");

  return `<table class="price-table"><thead><tr><th scope="col" class="pt-corner">Compare packages</th>${head}</tr></thead><tbody>${durationRow}${rows}</tbody><tfoot><tr><td></td>${foot}</tr></tfoot></table>`;
};

const buildApprovedMarkup = (
  template: string,
  product: Project,
  plans: DisplayPlan[],
) => {
  const body = template.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1];
  if (!body) throw new Error("The approved product page template is invalid.");

  const productName = escapeHtml(product.name.trim() || "Product");
  const category = escapeHtml(
    product.category?.trim() || "Classified Marketplace Solution",
  );
  const description = getUsefulDescription(product);
  const rating = Math.min(5, Math.max(0, Number(product.overall_rating) || 0));
  const reviewCount = Math.max(0, Number(product.review_count) || 0);
  const salesCount = Math.max(0, Number(product.sales_count) || 0);

  let markup = body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<footer class="footer">[\s\S]*?<\/footer>/i, "")
    .replaceAll('src="images/', 'src="/product-detail/images/')
    .replaceAll(
      'href="compare.html"',
      `href="${getComparePath(getProjectSlug(product))}"`,
    )
    .replaceAll("BuySell", () => productName)
    .replace("Classified Marketplace Solution", category)
    .replace(
      /<span class="chip stat"><span class="stars">[^<]*<\/span><b>[^<]*<\/b>\([^<]* Reviews\)<\/span>/,
      `<span class="chip stat"><span class="stars">★</span><b>${rating.toFixed(1)}</b>(${reviewCount.toLocaleString("en-IN")} Reviews)</span>`,
    )
    .replace(
      /<span class="chip stat"><b>26<\/b>Sales<\/span>/,
      `<span class="chip stat"><b>${salesCount.toLocaleString("en-IN")}</b>Sales</span>`,
    );

  if (description) {
    markup = markup.replace(
      /(<div class="stack gap-16">\s*<p class="lead">)[\s\S]*?(<\/p>)/,
      (_match, opening: string, closing: string) =>
        `${opening}${escapeHtml(description)}${closing}`,
    );
  }

  if (product.offer_tag?.trim()) {
    markup = markup.replace(
      "Recently Updated",
      escapeHtml(product.offer_tag.trim()),
    );
  }

  const planCards =
    plans.length > 0
      ? plans
        .map(
          (plan) => `
        <div class="pc-col" data-col="${plan.key}" data-pick-plan="${plan.key}" role="button" tabindex="0" aria-label="Select the ${escapeHtml(plan.name)} plan">
          <span class="pc-name">${escapeHtml(plan.name)}</span>
          <span class="pc-price">${escapeHtml((plan.priceLoading ? "Loading…" : formatPrice(plan.price, plan.currency)))}</span>
          <p class="pc-desc">${escapeHtml(plan.tagline)}</p>
          <ul class="pc-list">
            ${plan.points.map((point) => `<li>${checkIcon}<span>${escapeHtml(point)}</span></li>`).join("")}
          </ul>
          <button type="button" class="pc-btn" data-pick-plan="${plan.key}">Choose ${escapeHtml(plan.name)}</button>
        </div>`,
        )
        .join("")
      : '<div class="pc-col"><span class="pc-name">No active plans available</span><p class="pc-desc">Please contact our team for current pricing.</p></div>';

  const planOptions =
    plans.length > 0
      ? plans
        .map(
          (plan) => `
          <button type="button" class="lic-opt" data-plan="${plan.key}">
            <span class="name"><span class="radio"></span>${escapeHtml(plan.name)}</span>
            <span class="price">${escapeHtml((plan.priceLoading ? "Loading…" : formatPrice(plan.price, plan.currency)))}</span>
          </button>`,
        )
        .join("")
      : '<span class="plan-tagline">No active plans available.</span>';

  markup = markup
    .replace(
      /<div class="plan-compare">[\s\S]*?<\/div>\s*(<a href="[^"]+" class="compare-link big">)/,
      (_match, nextLink: string) => `<div class="plan-compare" style="grid-template-columns:repeat(${Math.max(plans.length, 1)},minmax(0,1fr))">${planCards}</div>\n    ${nextLink}`,
    )
    .replace(
      /<div class="lic-options"[^>]*>[\s\S]*?<\/div>\s*(<!-- Selected plan details)/,
      (_match, detailsComment: string) => `<div class="lic-options" role="radiogroup" aria-label="Plan" style="grid-template-columns:repeat(${Math.min(Math.max(plans.length, 1), 2)},minmax(0,1fr))">${planOptions}</div>\n        ${detailsComment}`,
    )
    .replace(/<table class="price-table">[\s\S]*?<\/table>/, () =>
      buildPriceTable(plans),
    )
    .replace(
      /(<section id="pricing"[\s\S]*?<p class="lead">)[\s\S]*?(<\/p>)/,
      (_match, opening: string, closing: string) =>
        `${opening}${plans.length === 0
          ? `There are currently no active plans available for ${productName}.`
          : plans.length === 1
            ? `Review the active plan available for ${productName}.`
            : `Compare the ${plans.length} active plans available for ${productName}.`
        }${closing}`,
    );

  return markup;
};

const safeExternalUrl = (value?: string | null) => {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
};

const ProductDetail = () => {
  const { currency, loading: priceLoading } = usePricingCurrency();
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);
  const selectedPlanKeyRef = useRef<string | null>(null);
  const { items: cartItems, add, setQuantity, remove } = useCart();
  const [product, setProduct] = useState<Project | null>(null);
  const [productPlans, setProductPlans] = useState<SubscriptionPlan[]>([]);
  const [template, setTemplate] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  useLayoutEffect(() => {
    const resources = [
      {
        key: "product-detail-font",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap",
      },
      {
        key: "product-detail-styles",
        href: "/product-detail/css/styles.css",
      },
    ];
    const addedLinks: HTMLLinkElement[] = [];

    resources.forEach(({ key, href }) => {
      if (document.head.querySelector(`link[data-approved-page="${key}"]`)) {
        return;
      }

      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.dataset.approvedPage = key;
      document.head.appendChild(link);
      addedLinks.push(link);
    });

    const compatibilityStyle = document.createElement("style");
    compatibilityStyle.dataset.approvedPage = "product-detail-compatibility";
    compatibilityStyle.textContent =
      ".product-detail-page p { font-family: inherit; }" +
      "header.scrolled { position: relative; box-shadow: none; background-color: transparent; }" +
      ".cart-quantity-controls{display:grid;grid-template-columns:40px minmax(42px,1fr) 40px;height:46px;overflow:hidden;border:1px solid rgba(17,17,17,.18);border-radius:999px;background:#fff}" +
      ".cart-quantity-controls button,.cart-quantity-controls input{height:44px;border:0;background:#fff;color:#111;text-align:center;font:700 16px/1 inherit}" +
      ".cart-quantity-controls button{cursor:pointer;font-size:21px}.cart-quantity-controls button:hover{background:#eef6fb}.cart-quantity-controls button:disabled,.cart-quantity-controls input:disabled{cursor:not-allowed;opacity:.5}" +
      ".cart-quantity-controls input{min-width:0;width:100%;border-left:1px solid rgba(17,17,17,.12);border-right:1px solid rgba(17,17,17,.12);outline:0;-moz-appearance:textfield}" +
      ".cart-quantity-controls input::-webkit-outer-spin-button,.cart-quantity-controls input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}" +
      ".buy-ctas .cart-quantity-controls{width:132px}.license-ctas .cart-quantity-controls{width:100%}";
    document.head.appendChild(compatibilityStyle);

    return () => {
      compatibilityStyle.remove();
      addedLinks.forEach((link) => link.remove());
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError("");
    setProduct(null);
    setProductPlans([]);
    setTemplate("");
    const timeout = window.setTimeout(() => {
      controller.abort();
      setError("Loading the product took too long. Please try again.");
      setIsLoading(false);
    }, 15000);

    Promise.all([
      slug
        ? getProject(slug, controller.signal)
        : Promise.reject(new Error("Product not found.")),
      getPlans(controller.signal),
      fetch("/product-detail/index.html", { signal: controller.signal }).then(
        async (response) => {
          if (!response.ok) {
            throw new Error("Unable to load the approved product page design.");
          }
          return response.text();
        },
      ),
    ])
      .then(([loadedProduct, loadedPlans, approvedTemplate]) => {
        setProduct(loadedProduct);
        setProductPlans(
          loadedPlans.filter(
            (plan) =>
              plan.project.id === loadedProduct.id ||
              plan.project.item_id === loadedProduct.item_id,
          ),
        );
        setTemplate(approvedTemplate);
      })
      .catch((requestError: unknown) => {
        if (
          requestError instanceof DOMException &&
          requestError.name === "AbortError"
        ) {
          return;
        }

        setError(getDisplayErrorMessage(requestError, "Unable to load product."));
      })
      .finally(() => {
        window.clearTimeout(timeout);
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [slug, retryCount]);

  useEffect(() => {
    if (!product || !slug || getProjectSlug(product) === slug) return;
    navigate(`${getProjectPath(product)}${window.location.hash}`, {
      replace: true,
    });
  }, [navigate, product, slug]);

  const plans = useMemo(
    () =>
      product
        ? createDisplayPlans(
          // Cheapest plan first (Basic → Super)
          [...productPlans].sort(
            (first, second) =>
              (Number(first.plan_price) || 0) - (Number(second.plan_price) || 0),
          ),
          product,
          currency,
          priceLoading,
        )
        : [],
    [product, productPlans, currency, priceLoading],
  );

  const markup = useMemo(() => {
    if (!product || !template) return "";
    return buildApprovedMarkup(template, product, plans);
  }, [plans, product, template]);

  useEffect(() => {
    if (!product) return;
    const previousTitle = document.title;
    const nextTitle = `${product.name} | Techno Deviser`;
    document.title = nextTitle;

    return () => {
      if (document.title === nextTitle) document.title = previousTitle;
    };
  }, [product]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !markup || !product) return;

    const cleanups: Array<() => void> = [];
    const listen = (
      target: EventTarget,
      type: string,
      listener: EventListener,
      options?: boolean | AddEventListenerOptions,
    ) => {
      target.addEventListener(type, listener, options);
      cleanups.push(() => target.removeEventListener(type, listener, options));
    };
    const query = <T extends Element>(
      selector: string,
      scope: ParentNode = root,
    ) => scope.querySelector<T>(selector);
    const queryAll = <T extends Element>(
      selector: string,
      scope: ParentNode = root,
    ) => Array.from(scope.querySelectorAll<T>(selector));
    const scrollToId = (sectionId: string, offset = 72) => {
      const element = query<HTMLElement>(`#${sectionId}`);
      if (!element) return;
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - offset,
        behavior: "smooth",
      });
    };
    const scrollToPricing = () => scrollToId("pricing");

    const buySellAppDemos = {
      android: "https://play.google.com/store/apps/details?id=com.tdbysell.com",
      ios: "https://testflight.apple.com/join/hr2EAER4",
    };
    const isBuySell = getProjectSlug(product) === "buysell" || product.key_prefix === "TDBUYSELL";
    const demoQrImages: Record<string, string> = {
      [buySellAppDemos.android]: "/product-detail/images/qr-tdbuysell-android.svg",
      [buySellAppDemos.ios]: "/product-detail/images/qr-tdbuysell-ios.svg",
    };
    const demoUrls = [
      safeExternalUrl(product.google_play_url) || (isBuySell ? buySellAppDemos.android : null),
      safeExternalUrl(product.apple_app_store_url) || (isBuySell ? buySellAppDemos.ios : null),
      "https://buysell.tdcatalog.com/en",
      "https://buysell.tdcatalog.com/admin",
    ];
    queryAll<HTMLAnchorElement>(".demo-grid .demo-card").forEach(
      (card, index) => {
        const url = demoUrls[index];
        if (!url) return;
        card.href = url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        const qrImage = card.querySelector<HTMLImageElement>(".qr-box img");
        if (qrImage && demoQrImages[url]) {
          qrImage.src = demoQrImages[url];
        }
      },
    );

    const nav = query<HTMLElement>("#sectionNav");
    const navSlot = query<HTMLElement>("#navSlot");
    const tabs = nav ? queryAll<HTMLButtonElement>(".tab", nav) : [];
    const sectionIds = [
      "tab-overview",
      "demo",
      "pricing",
      "install",
      "tab-faq",
      "support",
    ];

    tabs.forEach((tab) => {
      listen(tab, "click", () => scrollToId(tab.dataset.target ?? ""));
    });

    const checkoutSelector =
      ".license-ctas .btn-grad, .final-cta .btn-blue, .buy-ctas .btn-grad";
    const desktopQuery = window.matchMedia("(min-width: 1281px)");
    queryAll<HTMLAnchorElement>(".compare-link").forEach((link) => {
      listen(link, "click", (event) => {
        event.preventDefault();
        navigate(getComparePath(getProjectSlug(product)));
      });
    });
    queryAll<HTMLAnchorElement>(
      'a[href^="#"]:not([href="#"]):not([data-scroll])',
    ).forEach((link) => {
      if (link.matches(checkoutSelector)) return;

      listen(link, "click", (event) => {
        const sectionId = link.getAttribute("href")?.slice(1) ?? "";
        if (!sectionId) return;

        event.preventDefault();
        if (sectionId === "pricing") {
          scrollToPricing();
          return;
        }
        scrollToId(sectionId);
      });
    });

    // Phones: when the tab row overflows, show a slim scroll track and edge fades
    const tabRow = nav ? query<HTMLElement>(".tabs", nav) : null;
    if (nav && tabRow) {
      const track = document.createElement("div");
      track.className = "tabs-track";
      track.setAttribute("aria-hidden", "true");
      const thumb = document.createElement("span");
      thumb.className = "tabs-thumb";
      track.append(thumb);
      nav.append(track);
      cleanups.push(() => {
        track.remove();
        nav.classList.remove("can-scroll", "at-start", "at-end");
      });

      const updateTabTrack = () => {
        const max = tabRow.scrollWidth - tabRow.clientWidth;
        nav.classList.toggle("can-scroll", max > 2);
        if (max <= 2) return;
        const ratio = tabRow.clientWidth / tabRow.scrollWidth;
        thumb.style.width = `${ratio * 100}%`;
        thumb.style.left = `${(tabRow.scrollLeft / max) * (1 - ratio) * 100}%`;
        nav.classList.toggle("at-start", tabRow.scrollLeft < 4);
        nav.classList.toggle("at-end", tabRow.scrollLeft > max - 4);
      };
      listen(tabRow, "scroll", updateTabTrack, { passive: true });
      listen(window, "resize", updateTabTrack);
      updateTabTrack();

      // Keep the active tab in view inside the row
      let lastActive: Element | null = null;
      listen(
        window,
        "scroll",
        () => {
          const current = query<HTMLElement>(".tab.is-active", nav);
          if (current === lastActive) return;
          lastActive = current;
          if (!current || !nav.classList.contains("can-scroll")) return;
          tabRow.scrollTo({
            left: current.offsetLeft - (tabRow.clientWidth - current.offsetWidth) / 2,
            behavior: "smooth",
          });
        },
        { passive: true },
      );
    }

    const handleScroll = () => {
      let active = -1;
      sectionIds.forEach((sectionId, index) => {
        const section = query<HTMLElement>(`#${sectionId}`);
        if (section && section.getBoundingClientRect().top < 180) active = index;
      });
      tabs.forEach((tab, index) =>
        tab.classList.toggle("is-active", index === active),
      );
      if (nav && navSlot) {
        nav.classList.toggle("is-stuck", navSlot.getBoundingClientRect().top <= 0);
      }

      const toTop = query<HTMLButtonElement>("#toTop");
      toTop?.classList.toggle("is-visible", window.scrollY > 600);
    };
    listen(window, "scroll", handleScroll, { passive: true });
    handleScroll();

    // Desktop sidebar: sticky below the fixed tab bar like the reference, with
    // no inner scrollbar. When it is taller than the viewport it follows the
    // scroll direction: scrolling down it moves with the page until its bottom
    // is in view, scrolling up it moves back until its top is in view.
    const licenseColEl = query<HTMLElement>("#licenseCol");
    if (licenseColEl) {
      const STICK_TOP = 72;
      const BOTTOM_GAP = 16;
      let lastScrollY = window.scrollY;
      let currentTop = STICK_TOP;
      const minTop = () =>
        Math.min(
          STICK_TOP,
          window.innerHeight - licenseColEl.offsetHeight - BOTTOM_GAP,
        );
      const applyTop = (top: number) => {
        currentTop = Math.min(STICK_TOP, Math.max(minTop(), top));
        licenseColEl.style.setProperty("--license-top", `${currentTop}px`);
      };
      // Where the column sat on screen after the previous scroll event.
      let lastVisualTop = licenseColEl.getBoundingClientRect().top;
      const onLicenseScroll = () => {
        const delta = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        // Move it by the scroll distance, clamped between "bottom in view"
        // and "top just below the tab bar".
        applyTop(lastVisualTop - delta);
        lastVisualTop = licenseColEl.getBoundingClientRect().top;
      };
      const onLicenseResize = () => {
        applyTop(currentTop);
        lastVisualTop = licenseColEl.getBoundingClientRect().top;
      };
      applyTop(STICK_TOP);
      listen(window, "scroll", onLicenseScroll, { passive: true });
      listen(window, "resize", onLicenseResize);
      const licenseObserver = new ResizeObserver(onLicenseResize);
      licenseObserver.observe(licenseColEl);
      cleanups.push(() => licenseObserver.disconnect());
    }

    const existingProductItem = cartItems.find(
      (item) =>
        item.project.id === product.id &&
        plans.some((plan) => plan.id === item.selected_options.plan_id),
    );
    let selectedPlan =
      selectedPlanKeyRef.current && plans.some((plan) => plan.key === selectedPlanKeyRef.current)
        ? selectedPlanKeyRef.current
        : existingProductItem
          ? `plan-${existingProductItem.selected_options.plan_id}`
          : plans[0]?.key ?? null;

    const renderCartActions = () => {
      const selected = plans.find((item) => item.key === selectedPlan);
      const cartItem = selected
        ? cartItems.find(
          (item) =>
            item.project.id === product.id &&
            item.selected_options.plan_id === selected.id,
        )
        : undefined;

      queryAll<HTMLElement>(".license-ctas, .buy-ctas").forEach((actions) => {
        query<HTMLElement>(".cart-quantity-controls", actions)?.remove();
        const addButton = query<HTMLButtonElement>("[data-add-cart]", actions);
        const checkoutButton = query<HTMLAnchorElement>(".btn-grad", actions);
        if (!addButton || !checkoutButton) return;

        checkoutButton.dataset.originalLabel ??=
          checkoutButton.textContent?.trim() || "Buy Now";
        if (!cartItem) {
          addButton.style.removeProperty("display");
          addButton.disabled = false;
          checkoutButton.textContent = checkoutButton.dataset.originalLabel;
          return;
        }

        addButton.style.display = "none";
        checkoutButton.textContent = "Checkout now";
        const controls = document.createElement("div");
        controls.className = "cart-quantity-controls";
        controls.setAttribute("aria-label", `Quantity for ${product.name}`);
        controls.innerHTML = `
          <button type="button" data-cart-decrease="${cartItem.id}" aria-label="${cartItem.quantity === 1 ? "Remove from cart" : "Decrease quantity"}">−</button>
          <input type="number" inputmode="numeric" min="1" max="${cartItem.max_quantity}" value="${cartItem.quantity}" data-cart-quantity="${cartItem.id}" aria-label="Quantity" />
          <button type="button" data-cart-increase="${cartItem.id}" aria-label="Increase quantity" ${cartItem.quantity >= cartItem.max_quantity ? "disabled" : ""}>+</button>`;
        actions.insertBefore(controls, checkoutButton);
      });
    };

    const renderPlan = () => {
      selectedPlanKeyRef.current = selectedPlan;
      queryAll<HTMLButtonElement>(".lic-opt[data-plan]").forEach((button) => {
        const selected = button.dataset.plan === selectedPlan;
        button.classList.toggle("is-on", selected);
        button.setAttribute("role", "radio");
        button.setAttribute("aria-checked", String(selected));
      });
      queryAll<HTMLElement>("#pricing [data-col]").forEach((column) =>
        column.classList.toggle("featured", column.dataset.col === selectedPlan),
      );
      queryAll<HTMLButtonElement>("#pricing .price-table .pc-btn").forEach(
        (button) => {
          button.textContent =
            button.dataset.pickPlan === selectedPlan ? "Selected ✓" : "Select";
        },
      );

      const plan = plans.find((item) => item.key === selectedPlan);
      const tagline = query<HTMLElement>("#planTagline");
      const points = query<HTMLUListElement>("#planPoints");
      const summary = query<HTMLElement>("#totalSummary");
      const amount = query<HTMLElement>("#totalAmount");
      const barPlan = query<HTMLElement>("#barPlan");
      const barPrice = query<HTMLElement>("#barPrice");
      const barNote = query<HTMLElement>("#buyBar .buy-price .s");
      if (!plan) {
        if (tagline) tagline.textContent = "No active plans available.";
        if (summary) summary.textContent = "Contact us for pricing";
        if (amount) amount.textContent = "";
        if (barPlan) barPlan.textContent = "No plans";
        if (barPrice) barPrice.textContent = "";
        if (barNote) barNote.textContent = "Contact us for pricing";
        points?.replaceChildren();
        renderCartActions();
        return;
      }
      if (tagline) tagline.textContent = plan.tagline;
      if (summary) {
        summary.textContent = `${plan.name} plan · ${plan.durationLabel}`;
      }
      if (amount) amount.textContent = (plan.priceLoading ? "Loading…" : formatPrice(plan.price, plan.currency));
      if (barPlan) barPlan.textContent = plan.name;
      if (barPrice) barPrice.textContent = (plan.priceLoading ? "Loading…" : formatPrice(plan.price, plan.currency));
      if (barNote) barNote.textContent = plan.durationLabel;
      if (points) {
        points.replaceChildren();
        plan.points.forEach((point) => {
          const item = document.createElement("li");
          item.innerHTML =
            '<svg class="ok" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"></path></svg>';
          item.append(document.createTextNode(point));
          points.append(item);
        });
      }
      renderCartActions();
    };

    queryAll<HTMLElement>("[data-pick-plan]").forEach((element) => {
      const selectPlan = () => {
        const planKey = element.dataset.pickPlan;
        if (planKey && plans.some((plan) => plan.key === planKey)) {
          selectedPlan = planKey;
          renderPlan();
        }
      };
      listen(element, "click", selectPlan);
      listen(element, "keydown", (event) => {
        const keyboardEvent = event as KeyboardEvent;
        if (keyboardEvent.key === "Enter" || keyboardEvent.key === " ") {
          keyboardEvent.preventDefault();
          selectPlan();
        }
      });
    });
    queryAll<HTMLButtonElement>(".lic-opt[data-plan]").forEach((button) => {
      listen(button, "click", () => {
        const planKey = button.dataset.plan;
        if (planKey && plans.some((plan) => plan.key === planKey)) {
          selectedPlan = planKey;
          renderPlan();
        }
      });
    });
    renderPlan();

    const licenseActions = query<HTMLElement>(".license-ctas");
    const paymentStatus = document.createElement("p");
    paymentStatus.id = "paymentStatus";
    paymentStatus.setAttribute("role", "status");
    paymentStatus.setAttribute("aria-live", "polite");
    paymentStatus.style.cssText =
      "display:none;margin:12px 0 0;font-size:13px;line-height:1.5;font-weight:700;";
    licenseActions?.insertAdjacentElement("afterend", paymentStatus);
    cleanups.push(() => paymentStatus.remove());

    const setPaymentStatus = (
      message: string,
      tone: "info" | "success" | "error" = "info",
    ) => {
      paymentStatus.textContent = message;
      paymentStatus.style.display = message ? "block" : "none";
      paymentStatus.style.color =
        tone === "success" ? "#16803c" : tone === "error" ? "#b42318" : "#34506f";
    };

    const checkoutButtons = queryAll<HTMLAnchorElement>(checkoutSelector);
    const startCheckout = async (event: Event) => {
      event.preventDefault();

      const plan = plans.find((item) => item.key === selectedPlan);
      if (!plan) {
        setPaymentStatus("No active purchase plan is available.", "error");
        scrollToPricing();
        return;
      }

      if (!getCustomerSession()) {
        savePendingCartAction({ project_id: product.id, plan_id: plan.id, quantity: 1, return_to: getProjectPath(product) });
        navigate("/login?returnTo=%2Fcheckout");
        return;
      }

      try {
        setPaymentStatus("Preparing your secure checkout...");
        const existingItem = cartItems.find(
          (item) => item.project.id === product.id && item.selected_options.plan_id === plan.id,
        );
        const cartItem = existingItem ?? (await add(product.id, plan.id, 1)).items.find(
          (item) => item.project.id === product.id && item.selected_options.plan_id === plan.id,
        );

        if (!cartItem) throw new Error("The checkout item could not be prepared.");
        navigate("/checkout");
      } catch (requestError) {
        setPaymentStatus(
          getDisplayErrorMessage(requestError, "Unable to prepare checkout."),
          "error",
        );
      }
    };

    checkoutButtons.forEach((button) => {
      listen(button, "click", (event) => void startCheckout(event));
    });

    let cartRequestPending = false;
    const setCartControlsDisabled = (disabled: boolean) => {
      queryAll<HTMLInputElement | HTMLButtonElement>(
        "[data-add-cart], [data-cart-increase], [data-cart-decrease], [data-cart-quantity]",
      ).forEach((control) => {
        control.disabled = disabled;
      });
    };
    const selectedCartItem = () => {
      const selected = plans.find((item) => item.key === selectedPlan);
      return selected
        ? cartItems.find(
          (item) =>
            item.project.id === product.id &&
            item.selected_options.plan_id === selected.id,
        )
        : undefined;
    };

    const cartButtons = queryAll<HTMLButtonElement>("[data-add-cart]");
    cartButtons.forEach((cartButton) => {
      listen(cartButton, "click", () => {
        if (cartRequestPending) return;
        const plan = plans.find((item) => item.key === selectedPlan);
        if (!plan) {
          setPaymentStatus("Select an available plan before adding this product.", "error");
          return;
        }

        if (!getCustomerSession()) {
          savePendingCartAction({
            project_id: product.id,
            plan_id: plan.id,
            quantity: 1,
            return_to: getProjectPath(product),
          });
          navigate("/login?returnTo=%2Fcheckout");
          return;
        }

        cartRequestPending = true;
        cartRequestPending = true;
        setCartControlsDisabled(true);
        setPaymentStatus("Adding product to your cart…");

        void add(product.id, plan.id)
          .then(() => {
            setPaymentStatus("Product added to your cart successfully.");
          })
          .catch((requestError: unknown) => {
            setPaymentStatus(
              getDisplayErrorMessage(requestError, "Unable to add this product."),
              "error",
            );
          })
          .finally(() => {
            cartRequestPending = false;
            setCartControlsDisabled(false);
          });
      });
    });

    const updateExistingCartItem = async (item: CartItem, nextQuantity: number | null) => {
      if (cartRequestPending) return;
      cartRequestPending = true;
      setCartControlsDisabled(true);
      setPaymentStatus(nextQuantity === null ? "Removing product…" : "Updating quantity…");
      try {
        if (nextQuantity === null) await remove(item.id);
        else await setQuantity(item.id, nextQuantity);
        setPaymentStatus(nextQuantity === null ? "Removed from cart." : "Cart updated.", "success");
      } catch (requestError) {
        setPaymentStatus(
          getDisplayErrorMessage(requestError, "Unable to update your cart."),
          "error",
        );
        renderCartActions();
      } finally {
        cartRequestPending = false;
        setCartControlsDisabled(false);
      }
    };

    listen(root, "click", (event) => {
      const target = event.target as Element | null;
      const decrease = target?.closest<HTMLElement>("[data-cart-decrease]");
      const increase = target?.closest<HTMLElement>("[data-cart-increase]");
      if (!decrease && !increase) return;

      const item = selectedCartItem();
      if (!item) return;
      if (decrease) {
        void updateExistingCartItem(item, item.quantity === 1 ? null : item.quantity - 1);
      } else if (item.quantity < item.max_quantity) {
        void updateExistingCartItem(item, item.quantity + 1);
      }
    });

    listen(root, "change", (event) => {
      const input = (event.target as Element | null)?.closest<HTMLInputElement>("[data-cart-quantity]");
      if (!input) return;
      const item = selectedCartItem();
      if (!item) return;
      const quantity = Number.parseInt(input.value, 10);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > item.max_quantity) {
        input.value = String(item.quantity);
        setPaymentStatus(`Quantity must be between 1 and ${item.max_quantity}.`, "error");
        return;
      }
      if (quantity !== item.quantity) void updateExistingCartItem(item, quantity);
    });

    // ≤1280px: the buy bar's plan button opens the sidebar plan card as a bottom sheet
    const sheetButton = query<HTMLButtonElement>("#buyPlanBtn");
    if (sheetButton) {
      const toggleSheet = (open: boolean) => {
        document.body.classList.toggle("sheet-open", open);
        sheetButton.setAttribute("aria-expanded", String(open));
      };
      listen(sheetButton, "click", () =>
        toggleSheet(!document.body.classList.contains("sheet-open")),
      );
      queryAll<HTMLElement>("[data-close-sheet], #license a").forEach((element) => {
        listen(element, "click", () => toggleSheet(false));
      });
      listen(document, "keydown", (event) => {
        if (
          (event as KeyboardEvent).key === "Escape" &&
          document.body.classList.contains("sheet-open")
        ) {
          toggleSheet(false);
          sheetButton.focus();
        }
      });
      listen(desktopQuery, "change", () => {
        if (desktopQuery.matches) toggleSheet(false);
      });
      cleanups.push(() => document.body.classList.remove("sheet-open"));
    }

    queryAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
      let timer = 0;
      listen(button, "click", () => {
        const value = button.dataset.copy ?? "";
        void navigator.clipboard?.writeText(value).catch(() => undefined);
        button.textContent = "Copied";
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          button.textContent = "Copy";
        }, 1_500);
      });
      cleanups.push(() => window.clearTimeout(timer));
    });

    const faqItems = queryAll<HTMLElement>(".faq-item");
    faqItems.forEach((item) => {
      const button = query<HTMLButtonElement>(".faq-q", item);
      if (!button) return;
      listen(button, "click", () => {
        const wasOpen = item.classList.contains("is-open");
        faqItems.forEach((other) => {
          other.classList.remove("is-open");
          const icon = query<HTMLElement>(".icon", other);
          if (icon) icon.textContent = "+";
        });
        if (!wasOpen) {
          item.classList.add("is-open");
          const icon = query<HTMLElement>(".icon", item);
          if (icon) icon.textContent = "×";
        }
      });
    });

    queryAll<HTMLElement>("[data-slider]").forEach((slider) => {
      const track = query<HTMLElement>(".slider-track", slider);
      const dotsWrap = query<HTMLElement>(".slider-dots", slider);
      if (!track || !dotsWrap) return;

      const slides = queryAll<HTMLElement>(".slide", slider);
      const count = slides.length;
      if (!count) return;

      const delay = Number(slider.dataset.autoplay) || 0;
      const perView = Number(slider.dataset.perView) || 1;
      const loop = slider.hasAttribute("data-loop") && count > 1;
      const positions = loop ? count : Math.max(1, count - perView + 1);
      const clones: HTMLElement[] = [];
      let index = 0;
      let interval = 0;
      let startX: number | null = null;

      if (loop) {
        for (let cloneIndex = 0; cloneIndex < perView; cloneIndex += 1) {
          const clone = slides[cloneIndex % count].cloneNode(true) as HTMLElement;
          clone.setAttribute("aria-hidden", "true");
          track.append(clone);
          clones.push(clone);
        }
      }

      const place = (nextIndex: number, animate: boolean) => {
        const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
        track.style.transition = animate ? "" : "none";
        track.style.transform = `translateX(calc(${-nextIndex} * (100% + ${gap}px) / ${perView}))`;
        if (!animate) {
          void track.offsetWidth;
          track.style.transition = "";
        }
      };

      const dots = Array.from({ length: positions }, (_, dotIndex) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("role", "tab");
        dot.setAttribute(
          "aria-label",
          `Show ${slider.dataset.label || "contact"} ${dotIndex + 1}`,
        );
        dotsWrap.append(dot);
        return dot;
      });

      const go = (requestedIndex: number) => {
        if (loop) {
          let nextIndex = requestedIndex;
          if (nextIndex < 0) {
            place(count, false);
            nextIndex = count - 1;
          }
          place(nextIndex, true);
          if (nextIndex >= count) {
            track.addEventListener(
              "transitionend",
              () => place(0, false),
              { once: true },
            );
          }
          index = nextIndex % count;
        } else {
          index = (requestedIndex + positions) % positions;
          place(index, true);
        }
        dots.forEach((dot, dotIndex) => {
          dot.classList.toggle("is-active", dotIndex === index);
          dot.setAttribute("aria-selected", String(dotIndex === index));
        });
      };

      const restart = () => {
        window.clearInterval(interval);
        if (delay && positions > 1) {
          interval = window.setInterval(() => go(index + 1), delay);
        }
      };

      dots.forEach((dot, dotIndex) => {
        listen(dot, "click", () => {
          go(dotIndex);
          restart();
        });
      });
      const previous = query<HTMLButtonElement>("[data-prev]", slider);
      const next = query<HTMLButtonElement>("[data-next]", slider);
      if (previous) {
        listen(previous, "click", () => {
          go(index - 1);
          restart();
        });
      }
      if (next) {
        listen(next, "click", () => {
          go(index + 1);
          restart();
        });
      }
      listen(slider, "mouseenter", () => window.clearInterval(interval));
      listen(slider, "mouseleave", restart);
      listen(slider, "pointerdown", (event) => {
        startX = (event as PointerEvent).clientX;
      });
      listen(slider, "pointerup", (event) => {
        if (startX === null) return;
        const distance = (event as PointerEvent).clientX - startX;
        if (Math.abs(distance) > 40) {
          go(index + (distance < 0 ? 1 : -1));
          restart();
        }
        startX = null;
      });

      const controls = query<HTMLElement>(".slider-controls", slider);
      if (positions < 2) (controls ?? dotsWrap).hidden = true;
      go(0);
      restart();

      cleanups.push(() => {
        window.clearInterval(interval);
        clones.forEach((clone) => clone.remove());
        dots.forEach((dot) => dot.remove());
        track.style.removeProperty("transform");
        track.style.removeProperty("transition");
        if (controls) controls.hidden = false;
        dotsWrap.hidden = false;
      });
    });

    queryAll<HTMLElement>("[data-scroll]").forEach((element) => {
      listen(element, "click", (event) => {
        event.preventDefault();
        if (element.dataset.scroll === "pricing") {
          scrollToPricing();
          return;
        }
        scrollToId(element.dataset.scroll ?? "");
      });
    });

    const toTop = query<HTMLButtonElement>("#toTop");
    if (toTop) {
      listen(toTop, "click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
      );
    }

    if (window.location.hash.length > 1) {
      const timeout = window.setTimeout(
        () => scrollToId(window.location.hash.slice(1)),
        50,
      );
      cleanups.push(() => window.clearTimeout(timeout));
    }

    return () => {
      cleanups.reverse().forEach((cleanup) => cleanup());
      nav?.classList.remove("is-stuck");
      tabs.forEach((tab) => tab.classList.remove("is-active"));
    };
  }, [add, cartItems, markup, navigate, plans, product, remove, setQuantity]);

  if (isLoading) {
    return (
      <>
        <StoreHeader />
        <main role="status" aria-label="Loading product" aria-busy="true" className="min-h-[70vh] bg-[#eaf4f9] px-6 py-14 animate-pulse">
          <div className="mx-auto max-w-[1260px]">
            <div className="h-4 w-48 rounded bg-[#cfe3ed]" />
            <div className="mt-7 h-12 w-full max-w-2xl rounded bg-[#cfe3ed]" />
            <div className="mt-4 h-12 w-3/4 max-w-xl rounded bg-[#cfe3ed]" />
            <div className="mt-9 flex gap-3"><div className="h-8 w-32 rounded-full bg-white" /><div className="h-8 w-28 rounded-full bg-white" /></div>
            <div className="mt-16 grid gap-6 md:grid-cols-[2fr_1fr]">
              <div className="h-72 rounded-2xl bg-white/80" />
              <div className="h-72 rounded-2xl bg-white/80" />
            </div>
          </div>
          <span className="sr-only">Loading product details</span>
        </main>
        <StoreFooter />
      </>
    );
  }

  if (error || !product || !markup) {
    return (
      <>
        <StoreHeader />
        <main
          style={{
            minHeight: "70vh",
            display: "grid",
            placeItems: "center",
            padding: 32,
            fontFamily: "'Instrument Sans', sans-serif",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <h1 style={{ margin: "0 0 12px", fontSize: 38 }}>
              Product Not Found
            </h1>
            <p style={{ margin: "0 0 24px", color: "#444444", fontFamily: "'DM Sans', sans-serif" }}>
              {error || "Unable to load this product."}
            </p>
            <button type="button" onClick={() => setRetryCount((count) => count + 1)} style={{ display: "inline-flex", padding: "13px 24px", marginRight: 12, borderRadius: 999, border: 0, cursor: "pointer", background: "#0b2536", color: "#fff", fontWeight: 700 }}>Try Again</button>
            <Link
              to="/products"
              style={{
                display: "inline-flex",
                padding: "13px 24px",
                borderRadius: 999,
                background: "linear-gradient(90deg, #047AF9, #00C3D3)",
                color: "#fff",
                fontWeight: 700,
              }}
            >
              Back to Products
            </Link>
          </div>
        </main>
        <StoreFooter />
      </>
    );
  }

  return (
    <>
      <StoreHeader />

      <div
        ref={rootRef}
        className="product-detail-page"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      <StoreFooter />
    </>
  );
};

export default ProductDetail;
