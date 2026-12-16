import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPlans, type SubscriptionPlan } from "../api/plans.ts";
import { getProject, getProjectPath, type Project } from "../api/projects.ts";
import { getCustomerSession } from "../api/auth.ts";
import { savePendingCartAction, type CartItem } from "../api/cart.ts";
import { useCart } from "../context/CartContext.tsx";
import { usePricingCurrency, type PricingCurrency } from "../context/PricingCurrencyContext";
import { getDisplayErrorMessage } from "../utils/errors.ts";

/**
 * Loads one product with its plans and runs Buy now, Add to cart and the cart quantity controls.
 * The steps match the product page (pages/ProductDetail.tsx) so both behave the same:
 * - prices follow the visitor's location currency (PricingCurrencyContext), cheapest plan first
 * - guests: the chosen plan is saved as a pending cart action, then they go to log in and on to checkout
 * - Buy now: reuse the plan's cart line or add it, then open /checkout
 * - quantity: − at 1 removes the line, + stops at max_quantity, typed values must be 1…max_quantity
 */

export type PurchasePlan = {
  id: number;
  name: string;
  price: number | null;
  currency: PricingCurrency | null;
  priceLoading: boolean;
  durationDays: number;
  features: string[];
};

export type PurchaseStatus = { message: string; tone: "info" | "success" | "error" };

const toPurchasePlan = (plan: SubscriptionPlan, currency: PricingCurrency | null, priceLoading: boolean): PurchasePlan => {
  const rawPrice = currency === "USD" ? plan.plan_price_usd : currency === "INR" ? plan.plan_price : null;
  const price = rawPrice == null || rawPrice === "" ? null : Number(rawPrice);
  const features = [...(plan.features ?? [])]
    .sort(
      (first, second) =>
        (typeof first === "string" ? 0 : (first.sort_order ?? 0)) -
        (typeof second === "string" ? 0 : (second.sort_order ?? 0)),
    )
    .map((feature) => (typeof feature === "string" ? feature : feature.name).trim())
    .filter(Boolean);

  return {
    id: plan.id,
    name: plan.plan_name.trim() || "Plan",
    price: price !== null && Number.isFinite(price) ? price : null,
    currency,
    priceLoading,
    durationDays: Number(plan.plan_duration) || 0,
    features,
  };
};

export function useProductPurchase(slug: string) {
  const navigate = useNavigate();
  const { currency, loading: priceLoading } = usePricingCurrency();
  const { items: cartItems, add, setQuantity, remove } = useCart();

  const [product, setProduct] = useState<Project | null>(null);
  const [rawPlans, setRawPlans] = useState<SubscriptionPlan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [status, setStatus] = useState<PurchaseStatus | null>(null);
  const [pendingPlanId, setPendingPlanId] = useState<number | null>(null);
  const pendingRef = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setError("Loading the product took too long. Please try again.");
      setIsLoading(false);
    }, 15000);

    Promise.all([getProject(slug, controller.signal), getPlans(controller.signal)])
      .then(([loadedProduct, loadedPlans]) => {
        setProduct(loadedProduct);
        setRawPlans(
          loadedPlans.filter(
            (plan) => plan.project.id === loadedProduct.id || plan.project.item_id === loadedProduct.item_id,
          ),
        );
      })
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === "AbortError") return;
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

  const plans = useMemo(
    () =>
      [...rawPlans]
        .sort((first, second) => (Number(first.plan_price) || 0) - (Number(second.plan_price) || 0))
        .map((plan) => toPurchasePlan(plan, currency, priceLoading)),
    [rawPlans, currency, priceLoading],
  );

  const cartItemFor = useCallback(
    (planId: number): CartItem | undefined =>
      product
        ? cartItems.find((item) => item.project.id === product.id && item.selected_options.plan_id === planId)
        : undefined,
    [cartItems, product],
  );

  const sendGuestToLogin = useCallback(
    (planId: number) => {
      if (!product) return;
      savePendingCartAction({ project_id: product.id, plan_id: planId, quantity: 1, return_to: getProjectPath(product) });
      navigate("/login?returnTo=%2Fcheckout");
    },
    [navigate, product],
  );

  const run = useCallback(async (planId: number, task: () => Promise<void>) => {
    if (pendingRef.current) return;
    pendingRef.current = true;
    setPendingPlanId(planId);
    try {
      await task();
    } finally {
      pendingRef.current = false;
      setPendingPlanId(null);
    }
  }, []);

  const buyNow = useCallback(
    (planId: number) => {
      if (!product) return;
      if (!plans.some((plan) => plan.id === planId)) {
        setStatus({ message: "No active purchase plan is available.", tone: "error" });
        return;
      }
      if (!getCustomerSession()) {
        sendGuestToLogin(planId);
        return;
      }
      void run(planId, async () => {
        try {
          setStatus({ message: "Preparing your secure checkout...", tone: "info" });
          const cartItem =
            cartItemFor(planId) ??
            (await add(product.id, planId, 1)).items.find(
              (item) => item.project.id === product.id && item.selected_options.plan_id === planId,
            );
          if (!cartItem) throw new Error("The checkout item could not be prepared.");
          setStatus(null);
          navigate("/checkout");
        } catch (requestError) {
          setStatus({ message: getDisplayErrorMessage(requestError, "Unable to prepare checkout."), tone: "error" });
        }
      });
    },
    [add, cartItemFor, navigate, plans, product, run, sendGuestToLogin],
  );

  const addToCart = useCallback(
    (planId: number) => {
      if (!product) return;
      if (!plans.some((plan) => plan.id === planId)) {
        setStatus({ message: "Select an available plan before adding this product.", tone: "error" });
        return;
      }
      if (!getCustomerSession()) {
        sendGuestToLogin(planId);
        return;
      }
      void run(planId, async () => {
        setStatus({ message: "Adding product to your cart…", tone: "info" });
        try {
          await add(product.id, planId);
          setStatus({ message: "Product added to your cart successfully.", tone: "success" });
        } catch (requestError) {
          setStatus({ message: getDisplayErrorMessage(requestError, "Unable to add this product."), tone: "error" });
        }
      });
    },
    [add, plans, product, run, sendGuestToLogin],
  );

  /** quantity null removes the line */
  const updateQuantity = useCallback(
    (item: CartItem, quantity: number | null) => {
      if (quantity !== null && (!Number.isInteger(quantity) || quantity < 1 || quantity > item.max_quantity)) {
        setStatus({ message: `Quantity must be between 1 and ${item.max_quantity}.`, tone: "error" });
        return;
      }
      if (quantity === item.quantity) return;
      void run(item.selected_options.plan_id, async () => {
        setStatus({ message: quantity === null ? "Removing product…" : "Updating quantity…", tone: "info" });
        try {
          if (quantity === null) await remove(item.id);
          else await setQuantity(item.id, quantity);
          setStatus({ message: quantity === null ? "Removed from cart." : "Cart updated.", tone: "success" });
        } catch (requestError) {
          setStatus({ message: getDisplayErrorMessage(requestError, "Unable to update your cart."), tone: "error" });
        }
      });
    },
    [remove, run, setQuantity],
  );

  const decrease = useCallback(
    (item: CartItem) => updateQuantity(item, item.quantity === 1 ? null : item.quantity - 1),
    [updateQuantity],
  );
  const increase = useCallback(
    (item: CartItem) => {
      if (item.quantity < item.max_quantity) updateQuantity(item, item.quantity + 1);
    },
    [updateQuantity],
  );

  return {
    product,
    plans,
    currency,
    priceLoading,
    isLoading,
    error,
    retry: () => {
      setIsLoading(true);
      setError("");
      setRetryCount((count) => count + 1);
    },
    status,
    pendingPlanId,
    cartItemFor,
    buyNow,
    addToCart,
    updateQuantity,
    decrease,
    increase,
  };
}
