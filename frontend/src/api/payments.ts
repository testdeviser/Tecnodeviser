import { getCustomerAccessToken } from "./auth.ts";

interface ProductPurchaseOrderRequest {
  project_id?: number;
  plan_id?: number;
  cart_item_id?: number;
  checkout_cart?: boolean;
  currency?: "INR" | "USD";
}

export interface ProductPurchaseOrder {
  key_id: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
}

export interface RazorpayPaymentResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface ProductPurchaseVerification {
  ok: boolean;
  status: "paid";
  message: string;
  product: string;
  plan: string;
  license_key?: string;
  license?: {
    id: number;
    key: string;
    status: string;
    license_type: string;
    expires_at: string | null;
    support_until: string | null;
  } | null;
  licenses?: Array<{
    id: number;
    key: string;
    status: string;
    license_type: string;
    expires_at: string | null;
    support_until: string | null;
    product: string;
    plan: string;
  }>;
  redirect_url?: string;
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

const readApiError = async (response: Response, fallback: string) => {
  const payload = (await response.json().catch(() => null)) as
    | { message?: string; errors?: Record<string, string[]> }
    | null;
  const validationMessage = payload?.errors
    ? Object.values(payload.errors).flat().find(Boolean)
    : null;

  return validationMessage || payload?.message || fallback;
};

const authorizationHeader = () => {
  const token = getCustomerAccessToken();
  if (!token) throw new Error("Please sign in to continue to payment.");
  return { Authorization: `Bearer ${token}` };
};

export async function createProductPurchaseOrder(
  request: ProductPurchaseOrderRequest,
): Promise<ProductPurchaseOrder> {
  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${apiBaseUrl}/api/product-purchases/order`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...authorizationHeader(),
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(
      await readApiError(response, `Unable to start checkout (${response.status}).`),
    );
  }

  return (await response.json()) as ProductPurchaseOrder;
}

export async function verifyProductPurchase(
  payment: RazorpayPaymentResponse,
): Promise<ProductPurchaseVerification> {
  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${apiBaseUrl}/api/product-purchases/verify`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...authorizationHeader(),
    },
    body: JSON.stringify(payment),
  });

  if (response.status === 202) {
    throw new Error(
      await readApiError(
        response,
        "Payment received; waiting for Razorpay confirmation.",
      ),
    );
  }

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        `Unable to verify the payment (${response.status}).`,
      ),
    );
  }

  return (await response.json()) as ProductPurchaseVerification;
}
