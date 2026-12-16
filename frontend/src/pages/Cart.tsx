import { formatPrice, usePricingCurrency } from "../context/PricingCurrencyContext.tsx";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  LockKeyhole,
  Minus,
  Plus,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  TicketPercent,
  X,
} from "lucide-react";
import { getCustomerSession } from "../api/auth.ts";
import { getProjectPath, type Project } from "../api/projects.ts";
import { getPlans, type SubscriptionPlan } from "../api/plans.ts";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import StoreHeader from "../components/StoreHeader/StoreHeader.tsx";
import { useCart } from "../context/CartContext.tsx";
import { getDisplayErrorMessage, isHiddenNetworkErrorMessage } from "../utils/errors.ts";
import { addCartItem, getCart, getCartSummary, type CartItem, type CartSummary } from "../api/cart.ts";
import { useCartPayment } from "../hooks/useCartPayment.ts";
import { copyToClipboard } from "../utils/clipboard.ts";

const productPath = (project: { id: number; slug: string | null }) =>
  getProjectPath(project as Project);

const planDuration = (duration: number) =>
  duration > 0 ? `${duration} day license` : "Lifetime license";

type CouponSectionProps = {
  summary: CartSummary;
  busy: boolean;
  onApply: (code: string) => Promise<void>;
  onRemove: () => Promise<void>;
};

function CouponSection({ summary, busy, onApply, onRemove }: CouponSectionProps) {
  const inputId = useId();
  const [isOpen, setIsOpen] = useState(Boolean(summary.coupon));
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  if (summary.coupon) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="m-0 text-xs font-semibold text-emerald-700">Coupon applied</p>
            <p className="mb-0 mt-0.5 truncate text-sm font-bold text-emerald-900">
              {summary.coupon.label}
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
            aria-label="Remove coupon"
            onClick={() => void onRemove()}
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        className="flex items-center gap-2 text-sm font-semibold text-[#217EB9] hover:underline cursor-pointer"
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen((current) => !current);
          setMessage("");
        }}
      >
        <TicketPercent size={16} aria-hidden="true" />
        Have a coupon code?
      </button>
      {isOpen && (
        <form
          className="mt-3 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!code.trim()) {
              setMessage("Enter a coupon code.");
              return;
            }
            setMessage("");
            void onApply(code.trim()).catch((requestError: unknown) => {
              setMessage(getDisplayErrorMessage(requestError, "Unable to apply coupon."));
            });
          }}
        >
          <label className="sr-only" htmlFor={inputId}>Coupon code</label>
          <input
            id={inputId}
            className="min-w-0 flex-1 rounded-xl border border-[#111]/15 bg-white px-3 py-2 text-sm uppercase outline-none focus:border-[#217EB9]"
            value={code}
            disabled={busy}
            autoComplete="off"
            onChange={(event) => setCode(event.target.value)}
            placeholder="Enter code"
          />
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-[#111] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            Apply
          </button>
        </form>
      )}
      {message && <p className="mb-0 mt-2 text-xs font-medium text-red-600" role="alert">{message}</p>}
    </div>
  );
}

function PriceBreakdown({ summary }: { summary: CartSummary }) {
  const money = (value: number) => formatPrice(value, summary.currency);
  return (
    <dl className="m-0 space-y-3 text-sm">
      <div className="flex justify-between gap-4 text-[#111]/65">
        <dt>Sub Total</dt>
        <dd className="m-0 font-semibold text-[#111]">{money(summary.subtotal)}</dd>
      </div>
      {summary.discount > 0 && (
        <>
        <div className="flex justify-between gap-4 text-emerald-700">
          <dt>Coupon discount</dt>
          <dd className="m-0 font-semibold">-{money(summary.discount)}</dd>
        </div>
        <div className="flex justify-between gap-4 text-[#111]/65">
          <dt>Subtotal (after discount)</dt>
          <dd className="m-0 font-semibold text-[#111]">{money(summary.taxable_amount)}</dd>
        </div>
        </>
      )}
      {summary.currency === "INR" && (
        <div className="flex justify-between gap-4 text-[#111]/65">
          <dt>GST ({summary.gst_rate}%)</dt>
          <dd className="m-0 font-semibold text-[#111]">{money(summary.gst)}</dd>
        </div>
      )}
    </dl>
  );
}

export default function Cart() {
  const { currency, verified } = usePricingCurrency();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const entryProject = Number(searchParams.get("project"));
  const entryPlan = Number(searchParams.get("plan"));
  const entryKey = entryProject > 0 && entryPlan > 0 ? `${entryProject}:${entryPlan}` : "";
  const entryRequest = useRef<string | null>(null);
  const [entryError, setEntryError] = useState("");
  const isPreparingCart = Boolean(entryKey) && !entryError;
  const {
    items,
    summary,
    appliedCoupon,
    isLoading,
    error,
    setQuantity,
    updateOptions,
    remove,
    applyCoupon,
    removeCoupon,
    refresh,
  } = useCart();
  const { startPayment, isPaying, paymentMessage, paymentError, paymentPending, paymentResult } = useCartPayment(refresh);
  const isCartLocked = isPaying || paymentPending || Boolean(paymentResult);
  const [countdown, setCountdown] = useState(10);
  const [copiedCode, setCopiedCode] = useState("");
  const [pendingItemId, setPendingItemId] = useState<number | null>(null);
  const [operationError, setOperationError] = useState("");
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [isCouponBusy, setIsCouponBusy] = useState(false);
  const [usdQuote, setUsdQuote] = useState<CartSummary | null>(null);
  const [usdQuoteError, setUsdQuoteError] = useState("");
  const [couponSwitchError, setCouponSwitchError] = useState("");
  const couponRemovalPending = useRef(false);
  const couponMismatch = Boolean(verified && currency && appliedCoupon && appliedCoupon.currency !== currency);
  useEffect(() => {
    if (!couponMismatch || isCartLocked || isCouponBusy || couponRemovalPending.current || couponSwitchError) return;
    couponRemovalPending.current = true;
    setIsCouponBusy(true);
    void removeCoupon().then(() => {
      setCouponSwitchError("");
    }).catch(() => {
      setCouponSwitchError("Could not update the coupon for this currency. Please try again.");
    }).finally(() => {
      couponRemovalPending.current = false;
      setIsCouponBusy(false);
    });
  }, [couponMismatch, isCartLocked, isCouponBusy, couponSwitchError, removeCoupon]);
  const quoteKey = JSON.stringify({ items, coupon: appliedCoupon });
  useEffect(() => {
    setUsdQuote(null);
    setUsdQuoteError("");
    if (currency !== "USD" || items.length === 0 || couponMismatch) return;
    let cancelled = false;
    void getCartSummary(undefined, "USD").then((result) => {
      if (!cancelled) setUsdQuote(result.summary);
    }).catch((err: unknown) => {
      if (!cancelled) setUsdQuoteError(getDisplayErrorMessage(err, "Unable to calculate USD checkout."));
    });
    return () => { cancelled = true; };
  }, [currency, quoteKey, couponMismatch]);
  const payableSummary = currency === "USD" ? usdQuote : currency === "INR" ? summary : null;
  const payableMoney = (value: number) => formatPrice(value, currency);

  useEffect(() => {
    document.title = "Checkout | Techno Deviser";
    if (!getCustomerSession()) {
      const returnTo = `/checkout${searchParams.size ? `?${searchParams.toString()}` : ""}`;
      navigate(`/login?returnTo=${encodeURIComponent(returnTo)}`, { replace: true });
    }
  }, [navigate, searchParams]);

  useEffect(() => {
    if (!entryKey || !getCustomerSession() || entryRequest.current === entryKey) return;
    entryRequest.current = entryKey;
    void getCart()
      .then(async (cart) => {
        if (!cart.items.some((item) => item.project.id === entryProject && item.selected_options.plan_id === entryPlan)) {
          await addCartItem({ project_id: entryProject, plan_id: entryPlan, quantity: 1 });
        }
        await refresh();
        navigate("/checkout", { replace: true });
      })
      .catch((error: unknown) => {
        setEntryError(getDisplayErrorMessage(error, "Unable to add the selected plan to your order."));
      });
  }, [entryKey, entryProject, entryPlan, refresh, navigate]);

  useEffect(() => {
    if (!paymentResult) return;
    const timer = window.setInterval(() => setCountdown((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [paymentResult]);

  useEffect(() => {
    if (paymentResult && countdown === 0) navigate("/account/dashboard", { replace: true });
  }, [paymentResult, countdown, navigate]);

  useEffect(() => {
    const controller = new AbortController();
    getPlans(controller.signal)
      .then(setPlans)
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === "AbortError") return;
        setOperationError(getDisplayErrorMessage(requestError, "Unable to load license options."));
      });
    return () => controller.abort();
  }, []);

  const runQuantityChange = async (itemId: number, quantity: number) => {
    if (isCartLocked || pendingItemId !== null) return;
    const item = items.find((candidate) => candidate.id === itemId);
    if (!item) return;

    const nextQuantity = Math.min(item.max_quantity, Math.max(1, quantity));
    setPendingItemId(itemId);
    setOperationError("");

    try {
      await setQuantity(itemId, nextQuantity);
      setDrafts((current) => ({ ...current, [itemId]: String(nextQuantity) }));
    } catch (requestError) {
      setDrafts((current) => ({ ...current, [itemId]: String(item.quantity) }));
      setOperationError(getDisplayErrorMessage(requestError, "Unable to update quantity."));
    } finally {
      setPendingItemId(null);
    }
  };

  const runRemove = async (itemId: number) => {
    if (isCartLocked || pendingItemId !== null) return;
    setPendingItemId(itemId);
    setOperationError("");

    try {
      await remove(itemId);
      setDrafts((current) => {
        const next = { ...current };
        delete next[itemId];
        return next;
      });
    } catch (requestError) {
      setOperationError(getDisplayErrorMessage(requestError, "Unable to remove this product."));
    } finally {
      setPendingItemId(null);
    }
  };

  const commitDraft = (itemId: number) => {
    const item = items.find((candidate) => candidate.id === itemId);
    if (!item) return;

    const parsed = Number.parseInt(drafts[itemId] ?? String(item.quantity), 10);
    if (!Number.isInteger(parsed) || parsed < 1) {
      setDrafts((current) => ({ ...current, [itemId]: String(item.quantity) }));
      setOperationError("Quantity must be at least 1.");
      return;
    }

    void runQuantityChange(itemId, parsed);
  };

  const runOptionsChange = async (
    itemId: number,
    options: { plan_id?: number; installation_package?: string | null },
  ) => {
    if (isCartLocked || pendingItemId !== null) return;
    setPendingItemId(itemId);
    setOperationError("");
    try {
      await updateOptions(itemId, options);
    } catch (requestError) {
      setOperationError(getDisplayErrorMessage(requestError, "Unable to update this order item."));
    } finally {
      setPendingItemId(null);
    }
  };

  const runApplyCoupon = async (code: string) => {
    if (isCartLocked || isCouponBusy || !currency || !verified) return;
    setIsCouponBusy(true);
    setOperationError("");
    try {
      await applyCoupon(code, undefined, currency);
    } finally {
      setIsCouponBusy(false);
    }
  };

  const runRemoveCoupon = async () => {
    if (isCartLocked || isCouponBusy) return;
    setIsCouponBusy(true);
    setOperationError("");
    try {
      await removeCoupon();
    } catch (requestError) {
      setOperationError(getDisplayErrorMessage(requestError, "Unable to remove the coupon."));
    } finally {
      setIsCouponBusy(false);
    }
  };

  const usdPlanPrice = (item: CartItem): number | null => {
    const plan = plans.find((entry) => entry.id === item.selected_options.plan_id);
    const value = plan?.plan_price_usd;
    if (value === null || value === undefined || value.trim() === "") return null;
    const amount = Number(value);
    return Number.isFinite(amount) && amount >= 0 ? amount : null;
  };
  const usdLinePrice = (item: CartItem): number | null => {
    const price = usdPlanPrice(item);
    return price === null ? null : Math.round(price * 100) * item.quantity / 100;
  };
  const payDisabled = isCartLocked || isLoading || isPreparingCart || Boolean(entryError) || pendingItemId !== null || isCouponBusy || items.length === 0 || !currency || !verified || couponMismatch || (currency === "USD" && !usdQuote);
  const pay = () => {
    if (payDisabled) return;
    const hasUncommittedQuantity = items.some((item) => drafts[item.id] !== undefined && Number(drafts[item.id]) !== item.quantity);
    if (hasUncommittedQuantity) {
      setOperationError("Please finish updating your item quantities before paying.");
      return;
    }
    setOperationError("");
    if (payableSummary && currency) void startPayment(payableSummary.total, currency);
  };
  const issuedLicenses = paymentResult?.licenses?.length
    ? paymentResult.licenses
    : paymentResult?.license_key || paymentResult?.license?.key
      ? [{ key: paymentResult.license_key || paymentResult.license!.key, product: paymentResult.product }]
      : [];

  return (
    <>
      <StoreHeader />

      <main className="min-h-[70vh] bg-[#f7f9fb] max-lg:pb-36">
        <section className="border-y border-[#217EB9]/10 bg-gradient-to-r from-[#eef6fb] via-[#f5f9ff] to-[#eefbfc]">
          <div className="mx-auto max-w-[1200px] px-5 py-10 max-sm:px-[15px] max-sm:py-7">
            <nav
              className="mb-6 flex items-center gap-1.5 text-sm text-[#111]/55 max-sm:mb-4"
              aria-label="Breadcrumb"
            >
              <Link className="font-medium transition-colors hover:text-[#217EB9]" to="/products">
                Home
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="font-semibold text-[#111]" aria-current="page">
                Checkout
              </span>
            </nav>
            <h1 className="m-0 text-[38px] font-bold leading-tight text-[#111] max-sm:text-[30px]">
              {paymentResult ? "Payment Complete!" : paymentPending ? "Payment confirmation pending" : "Checkout"}
            </h1>
            <p className="mb-0 mt-2 max-w-[620px] text-[15px] leading-6 text-[#111]/60">
              {paymentResult ? "Thank you for your purchase." : paymentPending ? "Check your order status before making another payment." : "Review your order and pay securely to complete your purchase."}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[1200px] px-5 py-10 max-sm:px-[15px] max-sm:py-7">
          {(operationError || entryError || error) && !paymentResult && !isHiddenNetworkErrorMessage(operationError || entryError || error) && (
            <p
              className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
              role="alert"
            >
              {operationError || entryError || error}
            </p>
          )}

          {paymentError && <p className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{paymentError}</p>}
          {paymentMessage && <p className="mb-6 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-[#217EB9]" role="status">{paymentMessage}</p>}

          {paymentResult || paymentPending ? (
            <section className="rounded-[20px] border border-[#217EB9]/15 bg-white p-7 shadow-sm" aria-labelledby="payment-confirmation-title">
              <h2 id="payment-confirmation-title" className="mb-3 text-2xl font-bold">{paymentResult ? "Your payment has been received" : "Your payment is being confirmed"}</h2>
              <p className="text-sm leading-6 text-[#111]/70">
                {paymentResult?.ok
                  ? `Your purchase codes and invoice PDF have been sent to ${getCustomerSession()?.user.email ?? "your email address"}.`
                  : paymentResult
                    ? "Your payment is complete. Your licenses are still being prepared. You can check their status in your dashboard."
                    : "We could not finish verifying the payment yet. Please check Transaction History or contact support before paying again."}
              </p>
              {issuedLicenses.map((license) => (
                <div key={license.key} className="my-4 rounded-xl border border-[#217EB9]/20 bg-[#f3f8ff] p-4">
                  <p className="mb-2 text-sm font-semibold">{license.product} — Purchase code</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <code className="break-all text-sm">{license.key}</code>
                    <button type="button" className="rounded-lg bg-[#217EB9] px-3 py-2 text-xs font-semibold text-white" onClick={() => void copyToClipboard(license.key).then((copied) => { if (copied) setCopiedCode(license.key); })}>
                      {copiedCode === license.key ? "Copied!" : "Copy Code"}
                    </button>
                  </div>
                </div>
              ))}
              {paymentResult && <p className="my-4 text-sm" role="status">Redirecting to your dashboard in {countdown} {countdown === 1 ? "second" : "seconds"}…</p>}
              <Link to="/account/dashboard" className="inline-flex rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-6 py-3 font-semibold text-white">Go to Dashboard</Link>
            </section>
          ) : isPreparingCart || (isLoading && items.length === 0) ? (
            <div
              className="flex min-h-64 items-center justify-center gap-3 rounded-[20px] border border-[#217EB9]/10 bg-white text-[#111]/60 shadow-[0_10px_35px_rgba(17,17,17,0.04)]"
              role="status"
            >
              <LoaderCircle className="animate-spin text-[#217EB9]" size={20} aria-hidden="true" />
              {isPreparingCart ? "Preparing your checkout…" : "Loading your order…"}
            </div>
          ) : items.length === 0 ? (
            <section className="rounded-[20px] border border-[#217EB9]/10 bg-white px-6 py-16 text-center shadow-[0_10px_35px_rgba(17,17,17,0.04)]">
              <span className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-[#eef6fb] text-[#217EB9]">
                <ShoppingBag size={38} aria-hidden="true" />
              </span>
              <h2 className="mb-2 text-2xl font-bold text-[#111]">No items to checkout</h2>
              <p className="mb-7 text-[#111]/60">
                Explore our products and choose the license that works for you.
              </p>
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-7 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5"
                to="/products"
              >
                Continue Shopping
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </section>
          ) : (
            <div className="grid grid-cols-[minmax(0,1fr)_370px] items-start gap-7 max-lg:grid-cols-1">
              <section aria-labelledby="cart-items-title">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h2 id="cart-items-title" className="m-0 text-[24px] font-bold text-[#111] max-sm:text-xl">
                    Order Items
                  </h2>
                  <span className="whitespace-nowrap text-sm font-semibold text-[#111]/60">
                    {items.length} {items.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                <div className="space-y-4">
                  {items.map((item) => {
                    const isPending = pendingItemId === item.id;

                    return (
                      <article
                        key={item.id}
                        className="rounded-[20px] border border-[#111]/10 bg-white p-5 shadow-[0_10px_35px_rgba(17,17,17,0.04)] max-sm:p-4"
                      >
                        <div className="grid grid-cols-[72px_minmax(0,1fr)_auto] items-start gap-4 max-sm:grid-cols-[58px_minmax(0,1fr)] max-sm:gap-3">
                          <Link
                            className="grid aspect-square place-items-center overflow-hidden rounded-2xl border border-[#217EB9]/10 bg-[#eef6fb] p-2"
                            to={productPath(item.project)}
                          >
                            {item.project.image ? (
                              <img
                                className="h-full w-full object-contain"
                                src={item.project.image}
                                alt={item.project.name}
                              />
                            ) : (
                              <span className="text-2xl font-bold text-[#217EB9]">
                                {item.project.name.charAt(0)}
                              </span>
                            )}
                          </Link>

                          <div className="min-w-0 pt-1">
                            <Link
                              className="line-clamp-2 text-[17px] font-bold leading-6 text-[#111] transition-colors hover:text-[#217EB9]"
                              to={productPath(item.project)}
                            >
                              {item.project.name}
                            </Link>
                            <p className="mb-0 mt-1 text-sm text-[#111]/55">
                              {currency === "USD" ? formatPrice(usdPlanPrice(item), "USD") : formatPrice(item.unit_price, currency)} each{currency === "USD" ? " (plan price)" : ""}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 max-sm:col-span-2 max-sm:col-start-1 max-sm:mt-2 max-sm:w-full max-sm:justify-between">
                            <button
                              type="button"
                              className="grid h-9 w-9 place-items-center rounded-full text-[#111]/45 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                              disabled={isCartLocked || pendingItemId !== null}
                              aria-label={`Remove ${item.project.name}`}
                              onClick={() => void runRemove(item.id)}
                              hidden
                            >
                              <Trash2 size={17} aria-hidden="true" />
                            </button>

                            <div
                              className="inline-flex h-10 items-center overflow-hidden rounded-full border border-[#111]/10 bg-[#f7f9fb]"
                              aria-label={`Quantity for ${item.project.name}`}
                            >
                              <button
                                type="button"
                                className="grid h-10 w-10 place-items-center text-[#111] transition-colors hover:bg-[#eef6fb] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                                disabled={isCartLocked || pendingItemId !== null}
                                aria-label={item.quantity === 1 ? "Remove item" : "Decrease quantity"}
                                onClick={() =>
                                  item.quantity === 1
                                    ? void runRemove(item.id)
                                    : void runQuantityChange(item.id, item.quantity - 1)
                                }
                              >
                                {item.quantity === 1 ? (
                                  <Trash2 size={15} aria-hidden="true" />
                                ) : (
                                  <Minus size={15} aria-hidden="true" />
                                )}
                              </button>
                              <input
                                className="h-10 w-11 border-x border-y-0 border-[#111]/10 bg-white p-0 text-center text-sm font-bold text-[#111] outline-none"
                                inputMode="numeric"
                                min={1}
                                max={item.max_quantity}
                                value={drafts[item.id] ?? String(item.quantity)}
                                disabled={isCartLocked || pendingItemId !== null}
                                aria-label="Quantity"
                                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                                  setDrafts((current) => ({
                                    ...current,
                                    [item.id]: event.target.value.replace(/\D/g, ""),
                                  }))
                                }
                                onBlur={() => commitDraft(item.id)}
                                onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
                                  if (event.key === "Enter") event.currentTarget.blur();
                                }}
                              />
                              <button
                                type="button"
                                className="grid h-10 w-10 place-items-center text-[#111] transition-colors hover:bg-[#eef6fb] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer "
                                disabled={isCartLocked || pendingItemId !== null || item.quantity >= item.max_quantity}
                                aria-label="Increase quantity"
                                onClick={() => void runQuantityChange(item.id, item.quantity + 1)}
                              >
                                <Plus size={15} aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <fieldset className="mt-5 rounded-2xl border border-[#217EB9]/15 bg-[#f3f8ff] px-4 py-3.5">
                          <legend className="sr-only">Select a product plan</legend>
                          <div className="flex items-start gap-3">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#217EB9] shadow-sm">
                              <Rocket size={18} aria-hidden="true" />
                            </span>
                            <div>
                              <p className="m-0 text-sm font-bold text-[#111]">Skip the setup hassle</p>
                              <p className="mb-0 mt-0.5 text-xs leading-5 text-[#111]/55">
                                Our team installs &amp; configures your app on your server — so you go live faster.
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={`Plans for ${item.project.name}`}>
                            {plans
                              .filter((plan) => plan.project.id === item.project.id)
                              .sort((first, second) => (Number(first.plan_price) || 0) - (Number(second.plan_price) || 0))
                              .map((plan) => {
                                const selected = item.selected_options.plan_id === plan.id;
                                return (
                                  <button
                                    key={plan.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={selected}
                                    disabled={isCartLocked || pendingItemId !== null}
                                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${selected
                                        ? "border-[#217EB9] bg-[#217EB9] text-white"
                                        : "border-[#217EB9]/20 bg-white text-[#111] hover:border-[#217EB9]"
                                      }`}
                                    onClick={() =>
                                      void runOptionsChange(item.id, {
                                        plan_id: plan.id,
                                        installation_package: null,
                                      })
                                    }
                                  >
                                    {selected && <CheckCircle2 size={13} aria-hidden="true" />}
                                    {plan.plan_name}
                                    <span className={selected ? "text-white/75" : "text-[#111]/50"}>
                                      {planDuration(item.selected_options.plan_duration === 0 ? 0 : plan.plan_duration)}
                                    </span>
                                    <span className={selected ? "text-white/80" : "text-[#217EB9]"}>
                                      {currency === "USD" ? formatPrice(plan.plan_price_usd, "USD") : formatPrice(plan.plan_price, currency)}
                                    </span>
                                  </button>
                                );
                              })}
                          </div>

                          <div className="mt-3 flex items-end justify-between gap-4 border-t border-[#217EB9]/10 pt-3">
                            <p className="m-0 text-xs text-[#111]/50">
                              Selected: <span className="font-semibold text-[#111]">{item.selected_options.plan_name}</span>
                            </p>
                            <div className="shrink-0 text-right">
                              <p className="m-0 text-xs text-[#111]/50">{currency === "USD" ? "Plan subtotal (USD)" : "Item total"}</p>
                              <p className="mb-0 mt-0.5 text-xl font-bold text-[#111]" aria-live="polite">
                                {currency === "USD" ? formatPrice(usdLinePrice(item), "USD") : formatPrice(item.line_total, currency)}
                              </p>
                            </div>
                          </div>
                        </fieldset>

                        {isPending && (
                          <span
                            className="mt-3 flex items-center gap-2 text-xs font-medium text-[#217EB9]"
                            role="status"
                          >
                            <LoaderCircle className="animate-spin" size={14} aria-hidden="true" />
                            Updating order...
                          </span>
                        )}
                      </article>
                    );
                  })}
                </div>

                <Link
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#217EB9] hover:underline"
                  to="/products"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  Continue Shopping
                </Link>
              </section>

              <aside className="sticky top-5 rounded-[20px] border border-[#217EB9]/15 bg-[#f3f8ff] p-5 shadow-[0_12px_40px_rgba(33,126,185,0.08)] max-lg:hidden">
                <h2 className="mb-5 text-xl font-bold text-[#111]">Order Summary</h2>
                {usdQuoteError && <p role="alert" className="mb-4 text-sm text-red-700">{usdQuoteError}</p>}

                <div className="space-y-3 border-b border-[#217EB9]/15 pb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start justify-between gap-4 text-sm">
                      <div className="min-w-0">
                        <p className="m-0 truncate font-semibold text-[#111]/75">
                          {item.project.name}
                        </p>
                        <p className="mb-0 mt-0.5 text-xs text-[#111]/50">
                          {item.selected_options.plan_name} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="shrink-0 font-bold text-[#111]">
                        {currency === "USD" ? formatPrice(usdLinePrice(item), "USD") : formatPrice(item.line_total, currency)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-b border-[#217EB9]/15 py-4">
                  
                  {couponMismatch && (couponSwitchError ? (
                    <button type="button" className="text-sm text-red-700 underline" onClick={() => setCouponSwitchError("")}>{couponSwitchError}</button>
                  ) : <p className="text-sm text-[#111]/60" role="status">Updating coupon for your currency…</p>)}
                  <CouponSection
                    summary={{ ...summary, coupon: couponMismatch ? null : appliedCoupon ?? null }}
                    busy={isCartLocked || isCouponBusy || couponMismatch || !currency || !verified}
                    onApply={runApplyCoupon}
                    onRemove={runRemoveCoupon}
                  />
                </div>

                <div className="border-b border-[#217EB9]/15 py-4">
                  
                  {payableSummary && <PriceBreakdown summary={payableSummary} />}
                </div>

                <div className="flex items-center justify-between gap-4 py-5">
                  <span className="text-xl font-bold text-[#111]">Total payable ({currency})</span>
                  <span className="text-[26px] font-bold leading-none text-[#111]">
                    {payableSummary ? payableMoney(payableSummary.total) : "—"}
                  </span>
                </div>

                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-6 py-3.5 font-semibold text-white shadow-[0_8px_20px_rgba(4,122,249,0.18)] transition-transform hover:-translate-y-0.5 cursor-pointer disabled:cursor-wait disabled:opacity-60"
                  onClick={pay}
                  disabled={payDisabled}
                >
                  <LockKeyhole size={18} aria-hidden="true" />
                  {isPaying ? "Processing payment…" : `Pay ${payableSummary ? payableMoney(payableSummary.total) : "—"}`}
                </button>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-[#111]/50">
                  <ShieldCheck size={15} className="text-[#217EB9]" aria-hidden="true" />
                  <span>{currency === "USD" ? "Secure checkout through Razorpay, including PayPal" : "Secure Checkout, processed via Card / UPI"}</span>
                  <Link className="font-semibold text-[#217EB9] hover:underline" to="/privacy-policy">
                    Read Policy.
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>

        {items.length > 0 && !paymentResult && !paymentPending && !isPreparingCart && (
          <section
            className="fixed inset-x-0 bottom-0 z-50 border-t border-[#217EB9]/15 bg-white shadow-[0_-12px_35px_rgba(17,17,17,0.12)] lg:hidden"
            aria-label="Mobile checkout"
          >
            {isSummaryOpen && (
              <div className="max-h-[55vh] overflow-y-auto border-b border-[#111]/10 bg-[#f7fbff] px-4 py-4">
                <div className="mx-auto max-w-[700px] space-y-4">
                  {usdQuoteError && <p role="alert" className="m-0 text-sm text-red-700">{usdQuoteError}</p>}
                  
                  {payableSummary && <PriceBreakdown summary={payableSummary} />}
                  
                  {couponMismatch && (couponSwitchError ? (
                    <button type="button" className="text-sm text-red-700 underline" onClick={() => setCouponSwitchError("")}>{couponSwitchError}</button>
                  ) : <p className="text-sm text-[#111]/60" role="status">Updating coupon for your currency…</p>)}
                  <CouponSection
                    summary={{ ...summary, coupon: couponMismatch ? null : appliedCoupon ?? null }}
                    busy={isCartLocked || isCouponBusy || couponMismatch || !currency || !verified}
                    onApply={runApplyCoupon}
                    onRemove={runRemoveCoupon}
                  />
                </div>
              </div>
            )}

            <div className="mx-auto flex max-w-[700px] items-center gap-3 px-4 py-3 max-sm:gap-2 max-sm:px-[15px]">
              <button
                type="button"
                className="min-w-0 flex-1 text-left"
                aria-expanded={isSummaryOpen}
                onClick={() => setIsSummaryOpen((current) => !current)}
              >
                <span className="flex items-center gap-1 text-xs font-medium text-[#111]/55">
                  Total payable ({currency})
                  <ChevronDown
                    className={`transition-transform ${isSummaryOpen ? "rotate-180" : ""}`}
                    size={14}
                    aria-hidden="true"
                  />
                </span>
                <strong className="block truncate text-lg text-[#111]">{payableSummary ? payableMoney(payableSummary.total) : "—"}</strong>
              </button>

              <button
                type="button"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-5 py-3 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-60"
                onClick={pay}
                disabled={payDisabled}
              >
                <LockKeyhole size={16} aria-hidden="true" />
                {isPaying ? "Processing…" : `Pay ${payableSummary ? payableMoney(payableSummary.total) : "—"}`}
              </button>
            </div>
          </section>
        )}
      </main>
      <StoreFooter />
    </>
  );
}
