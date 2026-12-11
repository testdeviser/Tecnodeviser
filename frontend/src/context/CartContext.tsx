/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCustomerSession, customerSessionChangedEvent } from "../api/auth.ts";
import {
  addCartItem,
  applyCartCoupon,
  cartChangedEvent,
  getCart,
  removeCartItem,
  removeCartCoupon,
  updateCartItem,
  updateCartItemOptions,
  type CartItem,
  type CartResponse,
  type CartSummary,
  type InstallationPackage,
} from "../api/cart.ts";
import { getDisplayErrorMessage } from "../utils/errors.ts";

const emptySummary: CartSummary = {
  item_count: 0,
  distinct_item_count: 0,
  subtotal: 0,
  discount: 0,
  taxable_amount: 0,
  gst_rate: 18,
  gst: 0,
  total: 0,
  currency: "INR",
  coupon: null,
};

interface CartContextValue {
  items: CartItem[];
  summary: CartSummary;
  appliedCoupon: CartResponse["applied_coupon"];
  installationPackages: InstallationPackage[];
  isLoading: boolean;
  error: string;
  refresh: () => Promise<void>;
  add: (projectId: number, planId: number, quantity?: number) => Promise<CartResponse>;
  setQuantity: (cartItemId: number, quantity: number) => Promise<CartResponse>;
  updateOptions: (
    cartItemId: number,
    options: { plan_id?: number; installation_package?: string | null },
  ) => Promise<CartResponse>;
  applyCoupon: (code: string, cartItemId?: number, currency?: "INR" | "USD") => Promise<CartResponse>;
  removeCoupon: () => Promise<CartResponse>;
  remove: (cartItemId: number) => Promise<CartResponse>;
  findItem: (projectId: number, planId: number) => CartItem | undefined;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartResponse>({
    items: [],
    summary: emptySummary,
    installation_packages: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    if (!getCustomerSession()) {
      setCart({ items: [], summary: emptySummary, installation_packages: [] });
      setError("");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      setCart(await getCart());
      setError("");
    } catch (requestError) {
      setError(getDisplayErrorMessage(requestError, "Unable to load your cart."));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialRefresh = window.setTimeout(() => void refresh(), 0);

    const handleSessionChange = () => void refresh();
    const handleCartChange = (event: Event) => {
      const changed = event as CustomEvent<CartResponse>;
      if (changed.detail) {
        setCart(changed.detail);
        setError("");
      }
    };
    window.addEventListener("storage", handleSessionChange);
    window.addEventListener(customerSessionChangedEvent, handleSessionChange);
    window.addEventListener(cartChangedEvent, handleCartChange);

    return () => {
      window.clearTimeout(initialRefresh);
      window.removeEventListener("storage", handleSessionChange);
      window.removeEventListener(customerSessionChangedEvent, handleSessionChange);
      window.removeEventListener(cartChangedEvent, handleCartChange);
    };
  }, [refresh]);

  const value = useMemo<CartContextValue>(
    () => ({
      items: cart.items,
      summary: cart.summary,
      appliedCoupon: cart.applied_coupon,
      installationPackages: cart.installation_packages,
      isLoading,
      error,
      refresh,
      add: (projectId, planId, quantity = 1) =>
        addCartItem({ project_id: projectId, plan_id: planId, quantity }),
      setQuantity: updateCartItem,
      updateOptions: updateCartItemOptions,
      applyCoupon: applyCartCoupon,
      removeCoupon: removeCartCoupon,
      remove: removeCartItem,
      findItem: (projectId, planId) =>
        cart.items.find(
          (item) =>
            item.project.id === projectId && item.selected_options.plan_id === planId,
        ),
    }),
    [cart, error, isLoading, refresh],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider.");
  return value;
}
