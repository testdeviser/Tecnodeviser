import { clearCustomerSession, getCustomerAccessToken } from "./auth.ts";

export interface CartItem {
  id: number;
  quantity: number;
  max_quantity: number;
  unit_price: number;
  line_total: number;
  currency: "INR";
  project: {
    id: number;
    name: string;
    slug: string | null;
    image: string | null;
  };
  selected_options: {
    plan_id: number;
    plan_name: string;
    plan_duration: number;
  };
  installation_package: InstallationPackage | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface InstallationPackage {
  key: string;
  name: string;
  price: number;
}

export interface CartSummary {
  item_count: number;
  distinct_item_count: number;
  subtotal: number;
  discount: number;
  taxable_amount: number;
  gst_rate: number;
  gst: number;
  total: number;
  currency: "INR" | "USD";
  coupon: { id?: number; code: string; label: string } | null;
}

export interface CartResponse {
  items: CartItem[];
  summary: CartSummary;
  applied_coupon?: { id: number; code: string; label: string; currency: "INR" | "USD" } | null;
  installation_packages: InstallationPackage[];
  message?: string;
}

export interface PendingCartAction {
  project_id: number;
  plan_id: number;
  quantity: number;
  return_to: string;
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");
const pendingCartKey = "technodeviser.pending-cart-action";
export const cartChangedEvent = "technodeviser:cart-changed";

const readApiError = async (response: Response, fallback: string) => {
  const payload = (await response.json().catch(() => null)) as
    | { message?: string; errors?: Record<string, string[]> }
    | null;
  return (
    (payload?.errors && Object.values(payload.errors).flat().find(Boolean)) ||
    payload?.message ||
    fallback
  );
};

const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  if (!apiBaseUrl) throw new Error("VITE_API_BASE_URL is not configured.");
  const token = getCustomerAccessToken();
  if (!token) throw new Error("Please sign in to continue.");

  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (response.status === 401) clearCustomerSession();
  if (!response.ok) {
    throw new Error(await readApiError(response, "Unable to update your cart."));
  }

  return (await response.json()) as T;
};

const announceCartChange = (cart: CartResponse) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<CartResponse>(cartChangedEvent, { detail: cart }));
  }
  return cart;
};

export const getCart = () => request<CartResponse>("/api/customer/cart", { method: "GET" });

export const getCartSummary = (cartItemId?: number, currency: "INR" | "USD" = "INR") => {
  const params = new URLSearchParams({ currency });
  if (cartItemId) params.set("cart_item_id", String(cartItemId));
  const query = `?${params}`;
  return request<{ summary: CartSummary }>(`/api/customer/cart/summary${query}`, {
    method: "GET",
  });
};

export const addCartItem = async (payload: {
  project_id: number;
  plan_id: number;
  quantity?: number;
}) =>
  announceCartChange(
    await request<CartResponse>("/api/customer/cart/items", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  );

export const updateCartItem = async (cartItemId: number, quantity: number) =>
  announceCartChange(
    await request<CartResponse>(`/api/customer/cart/items/${cartItemId}`, {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    }),
  );

export const updateCartItemOptions = async (
  cartItemId: number,
  options: {
    plan_id?: number;
    installation_package?: string | null;
  },
) =>
  announceCartChange(
    await request<CartResponse>(`/api/customer/cart/items/${cartItemId}`, {
      method: "PATCH",
      body: JSON.stringify(options),
    }),
  );

export const removeCartItem = async (cartItemId: number) =>
  announceCartChange(
    await request<CartResponse>(`/api/customer/cart/items/${cartItemId}`, {
      method: "DELETE",
    }),
  );

export const applyCartCoupon = async (code: string, cartItemId?: number, currency: "INR" | "USD" = "INR") =>
  announceCartChange(
    await request<CartResponse>("/api/customer/cart/coupon", {
      method: "POST",
      body: JSON.stringify({ code, currency, ...(cartItemId ? { cart_item_id: cartItemId } : {}) }),
    }),
  );

export const removeCartCoupon = async () =>
  announceCartChange(
    await request<CartResponse>("/api/customer/cart/coupon", {
      method: "DELETE",
    }),
  );

export const savePendingCartAction = (action: PendingCartAction) => {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(pendingCartKey, JSON.stringify(action));
  }
};

export const getPendingCartAction = (): PendingCartAction | null => {
  if (typeof window === "undefined") return null;

  try {
    const value = JSON.parse(sessionStorage.getItem(pendingCartKey) ?? "null") as
      | PendingCartAction
      | null;
    return value?.project_id && value.plan_id && value.quantity > 0 ? value : null;
  } catch {
    sessionStorage.removeItem(pendingCartKey);
    return null;
  }
};

export const resumePendingCartAction = async () => {
  const action = getPendingCartAction();
  if (!action) return null;

  const cart = await addCartItem({
    project_id: action.project_id,
    plan_id: action.plan_id,
    quantity: action.quantity,
  });
  sessionStorage.removeItem(pendingCartKey);
  return cart;
};
