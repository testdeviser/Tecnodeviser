export interface Customer {
  id: number;
  full_name: string;
  email: string;
  mobile_number: string | null;
  business_name: string | null;
  business_email: string | null;
  gstin?: string | null;
}

export interface CustomerSession {
  access_token: string;
  token_type: "Bearer";
  user: Customer;
}

export interface RegisterCustomerRequest {
  full_name: string;
  email: string;
  password: string;
  password_confirmation: string;
  mobile_number: string;
  business_name: string;
  business_email: string;
  gstin?: string;
}

export type UpdateCustomerProfileRequest = Omit<RegisterCustomerRequest, "email" | "business_email" | "password" | "password_confirmation"> & {
  business_email?: string;
  password?: string;
  password_confirmation?: string;
};

interface LoginCustomerRequest {
  email: string;
  password: string;
}

interface FacebookCustomerRequest {
  access_token: string;
}

interface GoogleCustomerRequest {
  credential: string;
}

interface ResetCustomerPasswordRequest {
  token: string;
  email: string;
  password: string;
  password_confirmation: string;
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");
const storageKey = "technodeviser.customer-session";
export const customerSessionChangedEvent = "technodeviser:customer-session-changed";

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

const request = async <T>(path: string, options: RequestInit): Promise<T> => {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(await readApiError(response, "Unable to complete the request."));
  }

  return (await response.json()) as T;
};

export const getCustomerSession = (): CustomerSession | null => {
  if (typeof window === "undefined") return null;

  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? "null") as CustomerSession | null;
    return value?.access_token && value.user?.id ? value : null;
  } catch {
    localStorage.removeItem(storageKey);
    return null;
  }
};

export const getCustomerAccessToken = () => getCustomerSession()?.access_token ?? null;

const saveCustomerSession = (session: CustomerSession) => {
  localStorage.setItem(storageKey, JSON.stringify(session));
  window.dispatchEvent(new Event(customerSessionChangedEvent));
  return session;
};

export const clearCustomerSession = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(storageKey);
    window.dispatchEvent(new Event(customerSessionChangedEvent));
  }
};

export const registerCustomer = async (payload: RegisterCustomerRequest) =>
  saveCustomerSession(
    await request<CustomerSession>("/api/customer/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  );

export const checkCustomerEmailExists = async (
  email: string,
  signal?: AbortSignal,
) => {
  const response = await request<{ exists: boolean }>(
    "/api/customer/email-exists",
    {
      method: "POST",
      body: JSON.stringify({ email }),
      signal,
    },
  );

  return response.exists;
};

export const checkCustomerRegistrationEmail = (
  email: string,
  signal?: AbortSignal,
) => request<{ exists: boolean; mx_valid: boolean | null }>(
  "/api/customer/email-exists",
  {
    method: "POST",
    body: JSON.stringify({ email, check_mx: true }),
    signal,
  },
);
export interface CustomerLicense {
  id: number;
  key: string;
  status: string;
  license_type: string;
  max_installs?: number;
  expires_at: string | null;
  support_until: string | null;
  renewal?: { project_id: number; plan_id: number; activated: boolean } | null;
}

export interface CustomerPurchase {
  id: number | string;
  purchase_item_id?: number;
  order_id: string;
  payment_id?: string | null;
  product_name: string;
  plan_name?: string | null;
  quantity: number;
  invoice?: {
    order_id: number;
    filename: string;
  } | null;
  amount: number;
  amount_is_allocated?: boolean;
  currency: string;
  status: string;
  created_at: string | null;
  paid_at?: string | null;
  download?: {
    available: boolean;
    filename: string;
  } | null;
  license?: CustomerLicense | null;
  licenses?: CustomerLicense[];
}
export const loginCustomer = async (payload: LoginCustomerRequest) =>
  saveCustomerSession(
    await request<CustomerSession>("/api/customer/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  );

export const authenticateCustomerWithFacebook = async (
  payload: FacebookCustomerRequest,
) =>
  saveCustomerSession(
    await request<CustomerSession>("/api/customer/facebook", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  );

export const authenticateCustomerWithGoogle = async (
  payload: GoogleCustomerRequest,
) =>
  saveCustomerSession(
    await request<CustomerSession>("/api/customer/google", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  );

export const requestCustomerPasswordReset = (email: string) =>
  request<{ message: string }>("/api/customer/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });

export const resetCustomerPassword = (payload: ResetCustomerPasswordRequest) =>
  request<{ message: string }>("/api/customer/reset-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const validateCustomerSession = async (): Promise<CustomerSession | null> => {
  const session = getCustomerSession();
  if (!session) return null;

  try {
    const response = await request<{ user: Customer }>("/api/customer/me", {
      method: "GET",
      headers: { Authorization: `Bearer ${session.access_token}` },
    });
    return saveCustomerSession({ ...session, user: response.user });
  } catch {
    clearCustomerSession();
    return null;
  }
};

export const updateCustomerProfile = async (payload: UpdateCustomerProfileRequest) => {
  const session = getCustomerSession();
  if (!session) throw new Error("Please sign in to update your profile.");

  const headers = { Authorization: `Bearer ${session.access_token}` };
  const response = await request<{ user?: Customer }>("/api/customer/profile", {
    method: "PATCH",
    headers,
    body: JSON.stringify(payload),
  });
  const user = response.user ?? (await request<{ user: Customer }>("/api/customer/me", {
    method: "GET",
    headers,
  })).user;

  saveCustomerSession({ ...session, user });
  return user;
};

export const logoutCustomer = async () => {
  const token = getCustomerAccessToken();
  try {
    if (token) {
      await request<{ message: string }>("/api/customer/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    }
  } finally {
    clearCustomerSession();
  }
};

export const getCustomerPurchases = async (): Promise<
  CustomerPurchase[]
> => {
  const token = getCustomerAccessToken();

  if (!token) {
    throw new Error("You must be logged in.");
  }

  const response = await request<{
    purchases: CustomerPurchase[];
  }>("/api/customer/purchases", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.purchases;
};

export const downloadPurchaseInvoice = async (orderId: number, filename: string) => {
  const token = getCustomerAccessToken();
  if (!token) throw new Error("Please sign in to download your invoice.");

  const response = await fetch(`${apiBaseUrl}/api/customer/purchases/${orderId}/invoice`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/pdf" },
  });
  if (!response.ok) {
    throw new Error(await readApiError(response, "Unable to download invoice PDF."));
  }

  const url = window.URL.createObjectURL(await response.blob());
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
};

export const downloadPurchasePdf = async (
  purchaseId: number | string,
  filename = "license-certificate.pdf",
  purchaseItemId?: number,
) => {
  const token = getCustomerAccessToken();
  if (!token) throw new Error("Please sign in to download your certificate.");

  const path = purchaseItemId
    ? `/api/customer/purchase-items/${purchaseItemId}/pdf`
    : `/api/customer/purchases/${purchaseId}/pdf`;
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/pdf",
    },
  });

  if (!response.ok) {
    throw new Error(await readApiError(response, "Unable to download certificate."));
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(url);
};

export const downloadPurchasedProduct = async (
  purchaseId: number | string,
  filename: string,
  purchaseItemId?: number,
) => {
  const token = getCustomerAccessToken();
  if (!token) throw new Error("Please sign in to download your product.");

  const path = purchaseItemId
    ? `/api/customer/purchase-items/${purchaseItemId}/download`
    : `/api/customer/purchases/${purchaseId}/download`;
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/zip, application/octet-stream",
    },
  });

  if (!response.ok) {
    throw new Error(await readApiError(response, "Unable to download the product."));
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(url);
};

export async function createLicenseRenewalOrder(licenseId: number, currency: "INR" | "USD") {
  const token = getCustomerAccessToken();
  if (!token) throw new Error("Please sign in again.");
  return request<{ key_id: string; order_id: string; amount: number; currency: string; name: string; description: string }>(
    `/api/customer/licenses/${licenseId}/renew/order`,
    { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ currency }) },
  );
}

export async function verifyLicenseRenewal(licenseId: number, payment: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) {
  const token = getCustomerAccessToken();
  if (!token) throw new Error("Please sign in again.");
  return request<{ ok?: boolean; status?: string; message?: string }>(
    `/api/customer/licenses/${licenseId}/renew/verify`,
    { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payment) },
  );
}
