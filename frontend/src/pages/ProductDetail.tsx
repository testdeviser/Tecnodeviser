import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useParams } from "react-router-dom";
import {
  createProductPurchaseOrder,
  verifyProductPurchase,
  type RazorpayPaymentResponse,
} from "../api/payments.ts";
import {
  getPlans,
  type SubscriptionPlan,
} from "../api/plans.ts";
import { getProject, type Project } from "../api/projects.ts";
import Footer from "../components/Footer/Footer.tsx";
import Header from "../components/Header/Header.tsx";

type DisplayPlan = {
  id: number;
  key: string;
  name: string;
  price: number;
  tagline: string;
  durationLabel: string;
  points: string[];
};

const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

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
): DisplayPlan[] =>
  plans.map((plan) => {
    const durationLabel = formatDuration(Number(plan.plan_duration) || 0);
    const price = Number(plan.plan_price);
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
      price: Number.isFinite(price) ? price : 0,
      durationLabel,
      tagline:
        Number(plan.plan_duration) > 0
          ? `${durationLabel} access plan for ${product.name}.`
          : `Access plan for ${product.name} with no expiry.`,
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
    .replaceAll('href="compare.html', 'href="/product-detail/compare.html')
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
          <span class="pc-price">${escapeHtml(formatMoney(plan.price))}</span>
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
            <span class="price">${escapeHtml(formatMoney(plan.price))}</span>
          </button>`,
        )
        .join("")
      : '<span class="plan-tagline">No active plans available.</span>';

  markup = markup
    .replace(
      /<div class="plan-compare">[\s\S]*?<\/div>\s*(<a href="\/product-detail\/compare\.html" class="compare-link big">)/,
      `<div class="plan-compare" style="grid-template-columns:repeat(${Math.max(plans.length, 1)},minmax(0,1fr))">${planCards}</div>\n    $1`,
    )
    .replace(
      /<div class="lic-options"[^>]*>[\s\S]*?<\/div>\s*(<!-- Selected plan details)/,
      `<div class="lic-options" role="radiogroup" aria-label="Plan" style="grid-template-columns:repeat(${Math.min(Math.max(plans.length, 1), 2)},minmax(0,1fr))">${planOptions}</div>\n        $1`,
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

type RazorpayCheckout = {
  open: () => void;
  on: (event: "payment.failed", handler: (response: unknown) => void) => void;
};

type RazorpayCheckoutConstructor = new (
  options: Record<string, unknown>,
) => RazorpayCheckout;

declare global {
  interface Window {
    Razorpay?: RazorpayCheckoutConstructor;
  }
}

let razorpayScriptPromise: Promise<void> | null = null;

const loadRazorpayCheckout = () => {
  if (window.Razorpay) return Promise.resolve();
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise<void>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-razorpay-checkout="true"]',
    );
    const script = existingScript ?? document.createElement("script");

    const handleLoad = () => {
      if (window.Razorpay) {
        resolve();
      } else {
        reject(new Error("Razorpay Checkout did not load correctly."));
      }
    };
    const handleError = () => {
      razorpayScriptPromise = null;
      reject(new Error("Unable to load Razorpay Checkout. Please try again."));
    };

    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });

    if (!existingScript) {
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.dataset.razorpayCheckout = "true";
      document.body.appendChild(script);
    }
  });

  return razorpayScriptPromise;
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
  const { id } = useParams<{ id: string }>();
  const rootRef = useRef<HTMLDivElement>(null);
  const [product, setProduct] = useState<Project | null>(null);
  const [productPlans, setProductPlans] = useState<SubscriptionPlan[]>([]);
  const [template, setTemplate] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useLayoutEffect(() => {
    const viewport = document.head.querySelector<HTMLMetaElement>(
      'meta[name="viewport"]',
    );
    const previousViewport = viewport?.content;
    viewport?.setAttribute("content", "width=1280");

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
      ".product-detail-page .license-col { max-height: calc(100vh - 84px); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }";
    document.head.appendChild(compatibilityStyle);

    return () => {
      if (viewport && previousViewport) viewport.content = previousViewport;
      compatibilityStyle.remove();
      addedLinks.forEach((link) => link.remove());
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      id
        ? getProject(id, controller.signal)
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

        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load product.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  const plans = useMemo(
    () => (product ? createDisplayPlans(productPlans, product) : []),
    [product, productPlans],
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
    const scrollToPricing = () => {
      const licenseColumn = query<HTMLElement>("#licenseCol");
      if (licenseColumn) licenseColumn.scrollTop = 0;
      scrollToId("pricing");
    };

    const demoUrls = [
      safeExternalUrl(product.google_play_url),
      safeExternalUrl(product.apple_app_store_url),
      safeExternalUrl(product.landing_page_url),
      safeExternalUrl(product.landing_page_url),
    ];
    queryAll<HTMLAnchorElement>(".demo-grid .demo-card").forEach(
      (card, index) => {
        const url = demoUrls[index];
        if (!url) return;
        card.href = url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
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

    queryAll<HTMLAnchorElement>('.hero-head a[href="#pricing"]').forEach(
      (link) => {
        listen(link, "click", (event) => {
          event.preventDefault();
          scrollToPricing();
        });
      },
    );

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

    let selectedPlan = plans[0]?.key ?? null;
    const renderPlan = () => {
      queryAll<HTMLButtonElement>(".lic-opt[data-plan]").forEach((button) => {
        const selected = button.dataset.plan === selectedPlan;
        button.classList.toggle("is-on", selected);
        button.setAttribute("role", "radio");
        button.setAttribute("aria-checked", String(selected));
      });
      queryAll<HTMLElement>("#pricing [data-col]").forEach((column) =>
        column.classList.toggle("featured", column.dataset.col === selectedPlan),
      );

      const plan = plans.find((item) => item.key === selectedPlan);
      const tagline = query<HTMLElement>("#planTagline");
      const points = query<HTMLUListElement>("#planPoints");
      const summary = query<HTMLElement>("#totalSummary");
      const amount = query<HTMLElement>("#totalAmount");
      if (!plan) {
        if (tagline) tagline.textContent = "No active plans available.";
        if (summary) summary.textContent = "Contact us for pricing";
        if (amount) amount.textContent = "";
        points?.replaceChildren();
        return;
      }
      if (tagline) tagline.textContent = plan.tagline;
      if (summary) {
        summary.textContent = `${plan.name} plan · ${plan.durationLabel}`;
      }
      if (amount) amount.textContent = formatMoney(plan.price);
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

    const checkoutButtons = queryAll<HTMLAnchorElement>(
      ".license-ctas .btn-grad, .final-cta .btn-blue",
    );
    let isCreatingOrder = false;
    const setCheckoutBusy = (busy: boolean) => {
      checkoutButtons.forEach((button) => {
        button.setAttribute("aria-disabled", String(busy));
        button.style.pointerEvents = busy ? "none" : "";
        button.style.opacity = busy ? "0.72" : "";
      });
    };
    const startCheckout = async (event: Event) => {
      event.preventDefault();
      if (isCreatingOrder) return;

      const plan = plans.find((item) => item.key === selectedPlan);
      if (!plan) {
        setPaymentStatus("No active purchase plan is available.", "error");
        scrollToPricing();
        return;
      }

      isCreatingOrder = true;
      setCheckoutBusy(true);
      setPaymentStatus("Opening secure Razorpay checkout…");

      try {
        await loadRazorpayCheckout();
        const order = await createProductPurchaseOrder({
          project_id: product.id,
          plan_id: plan.id,
        });
        const Razorpay = window.Razorpay;

        if (!Razorpay) {
          throw new Error("Razorpay Checkout is unavailable. Please try again.");
        }

        let paymentCompleted = false;
        const checkout = new Razorpay({
          key: order.key_id,
          amount: order.amount,
          currency: order.currency,
          name: order.name,
          description: order.description,
          order_id: order.order_id,
          handler: async (payment: RazorpayPaymentResponse) => {
            setPaymentStatus("Verifying your payment…");

            try {
              const verification = await verifyProductPurchase(payment);
              paymentCompleted = true;
              setPaymentStatus(verification.message, "success");
              scrollToPricing();
            } catch (verificationError) {
              setPaymentStatus(
                verificationError instanceof Error
                  ? verificationError.message
                  : "Payment verification is pending. Please contact support.",
                "error",
              );
              scrollToPricing();
            }
          },
          modal: {
            ondismiss: () => {
              if (!paymentCompleted) {
                setPaymentStatus("Checkout closed. No payment was completed.");
              }
            },
          },
          theme: { color: "#217EB9" },
        });

        checkout.on("payment.failed", () => {
          setPaymentStatus(
            "The payment was not completed. Please try again or use another payment method.",
            "error",
          );
        });
        checkout.open();
      } catch (checkoutError) {
        setPaymentStatus(
          checkoutError instanceof Error
            ? checkoutError.message
            : "Unable to open checkout. Please try again.",
          "error",
        );
        scrollToPricing();
      } finally {
        isCreatingOrder = false;
        setCheckoutBusy(false);
      }
    };

    checkoutButtons.forEach((button) => {
      listen(button, "click", startCheckout);
    });

    const cartButton = query<HTMLButtonElement>("#addToCart");
    if (cartButton) {
      listen(cartButton, "click", () => {
        cartButton.textContent = "Added ✓";
      });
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
  }, [markup, plans, product]);

  if (isLoading) {
    return (
      <>
        <Header />
        <div
          role="status"
          style={{
            minHeight: "70vh",
            display: "grid",
            placeItems: "center",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 18,
          }}
        >
          Loading product…
        </div>
        <Footer />
      </>
    );
  }

  if (error || !product || !markup) {
    return (
      <>
        <Header />
        <main
          style={{
            minHeight: "70vh",
            display: "grid",
            placeItems: "center",
            padding: 32,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <h1 style={{ margin: "0 0 12px", fontSize: 38 }}>
              Product Not Found
            </h1>
            <p style={{ margin: "0 0 24px", color: "#4A5B72" }}>
              {error || "Unable to load this product."}
            </p>
            <Link
              to="/products"
              style={{
                display: "inline-flex",
                padding: "13px 24px",
                borderRadius: 999,
                background: "#0A1426",
                color: "#fff",
                fontWeight: 700,
              }}
            >
              Back to Products
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div
        ref={rootRef}
        className="product-detail-page"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      <Footer />
    </>
  );
};

export default ProductDetail;
