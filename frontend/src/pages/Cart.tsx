import "./storeStyles";
import { formatPrice, usePricingCurrency } from "../context/PricingCurrencyContext.tsx";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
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
import { useCart } from "../context/CartContext.tsx";
import { getDisplayErrorMessage, isHiddenNetworkErrorMessage } from "../utils/errors.ts";
import { addCartItem, getCart, getCartSummary, type CartItem, type CartSummary } from "../api/cart.ts";
import { useCartPayment } from "../hooks/useCartPayment.ts";
import type { ProductPurchaseVerification } from "../api/payments.ts";
import { copyToClipboard } from "../utils/clipboard.ts";
import BuySellHeader from "./BuySellNew/components/BuySellHeader.tsx";
import "./BuySellNew/buysell-page.css";
import "./BuySellNew/buysell-new.css";
import "./BuySellNew/buysell-compare.css";
import "./products-page.css";
import "./checkout-page.css";

const PAYMENT_CONFIRMATION_KEY = "td-payment-confirmation";

function readPaymentConfirmation(): ProductPurchaseVerification | null {
  try {
    const session = getCustomerSession();
    const saved = JSON.parse(sessionStorage.getItem(PAYMENT_CONFIRMATION_KEY) || "null") as {
      customerId?: number;
      result?: ProductPurchaseVerification;
    } | null;
    return session && saved?.customerId === session.user.id && saved.result?.status === "paid"
      ? saved.result
      : null;
  } catch {
    return null;
  }
}

const NEW_LOOK_FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap";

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
      <div className="ck-coupon-on">
        <div>
          <div>
            <p>Coupon applied</p>
            <p className="ck-coupon-name">
              {summary.coupon.label}
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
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
        className="ck-link ck-coupon-open"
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
          className="ck-coupon-form"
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
            value={code}
            disabled={busy}
            autoComplete="off"
            onChange={(event) => setCode(event.target.value)}
            placeholder="Enter code"
          />
          <button
            type="submit"
            disabled={busy}
            className="bsl-btn"
          >
            Apply
          </button>
        </form>
      )}
      {message && <p className="ck-inline-error" role="alert">{message}</p>}
    </div>
  );
}

function PriceBreakdown({ summary }: { summary: CartSummary }) {
  const money = (value: number) => formatPrice(value, summary.currency);
  return (
    <dl className="ck-prices">
      <div>
        <dt>Sub Total</dt>
        <dd>{money(summary.subtotal)}</dd>
      </div>
      {summary.discount > 0 && (
        <>
        <div className="is-off">
          <dt>Coupon discount</dt>
          <dd>-{money(summary.discount)}</dd>
        </div>
        <div>
          <dt>Subtotal (after discount)</dt>
          <dd>{money(summary.taxable_amount)}</dd>
        </div>
        </>
      )}
      {summary.currency === "INR" && (
        <div>
          <dt>GST ({summary.gst_rate}%)</dt>
          <dd>{money(summary.gst)}</dd>
        </div>
      )}
    </dl>
  );
}

export default function Cart() {
  // the same fonts as the Products page
  useLayoutEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = NEW_LOOK_FONTS;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  const { currency, verified } = usePricingCurrency();
  const navigate = useNavigate();
  const location = useLocation();
  const isSuccessPage = location.pathname.replace(/\/+$/, "") === "/payment-success";
  const successResult = isSuccessPage
    ? (location.state as { paymentResult?: ProductPurchaseVerification } | null)?.paymentResult ?? readPaymentConfirmation()
    : null;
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
  const { startPayment, isPaying, paymentMessage, paymentError, paymentPending, paymentResult } = useCartPayment(refresh, successResult);
  const isCartLocked = isPaying || paymentPending || Boolean(paymentResult);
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
    document.title = isSuccessPage ? "Payment Success | Techno Deviser" : "Checkout | Techno Deviser";
    if (!getCustomerSession()) {
      const returnTo = isSuccessPage ? "/payment-success" : `/checkout${searchParams.size ? `?${searchParams.toString()}` : ""}`;
      navigate(`/login?returnTo=${encodeURIComponent(returnTo)}`, { replace: true });
    }
  }, [navigate, searchParams, isSuccessPage]);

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
    if (!getCustomerSession()) return;
    if (paymentResult && !isSuccessPage) {
      try {
        sessionStorage.setItem(PAYMENT_CONFIRMATION_KEY, JSON.stringify({
          customerId: getCustomerSession()?.user.id,
          result: paymentResult,
        }));
      } catch {
        // Navigation state still carries the result when browser storage is unavailable.
      }
      navigate("/payment-success", { replace: true, state: { paymentResult } });
    }
  }, [isSuccessPage, navigate, paymentResult]);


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
      <div className="bsc bsl ck">
      <div className="bsc-bg" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="bsp bsp-contents">
        <BuySellHeader />
      </div>

      <main className="ck-main">
        <section className="bsl-hero">
          <div className="bsl-wrap">
            <span className="bsl-kicker">{paymentResult || paymentPending || isSuccessPage ? "Your order" : "Checkout"}</span>
            <h1 className="h1">
              {paymentResult || isSuccessPage ? <>Payment <span className="grad-text">Complete!</span></> : paymentPending ? <>Payment confirmation <span className="grad-text">pending</span></> : <>Complete your <span className="grad-text">order</span></>}
            </h1>
            <p className="lead">
              {paymentResult || isSuccessPage ? "Thank you for your purchase." : paymentPending ? "Check your order status before making another payment." : "Review your order and pay securely to complete your purchase."}
            </p>
            {(paymentResult || isSuccessPage) && <Link to="/account/dashboard" className="bsl-btn ck-dashboard-link">Go to Dashboard</Link>}
          </div>
        </section>

        <div className="bsl-wrap ck-body">
          {(operationError || entryError || error) && !paymentResult && !isHiddenNetworkErrorMessage(operationError || entryError || error) && (
            <p
              className="ck-alert is-error"
              role="alert"
            >
              {operationError || entryError || error}
            </p>
          )}

          {paymentError && <p className="ck-alert is-error" role="alert">{paymentError}</p>}
          {paymentMessage && <p className="ck-alert" role="status">{paymentMessage}</p>}

          {paymentResult || paymentPending || isSuccessPage ? (
            <section className="ck-card ck-done" aria-labelledby="payment-confirmation-title">
              <h2 id="payment-confirmation-title" className="ck-h2">{paymentResult || isSuccessPage ? "Your payment has been received" : "Your payment is being confirmed"}</h2>
              <p className="ck-text">
                {paymentResult?.ok
                  ? `Your purchase codes and invoice PDF have been sent to ${getCustomerSession()?.user.email ?? "your email address"}.`
                  : paymentResult
                    ? "Your payment is complete. Your licenses are still being prepared. You can check their status in your dashboard."
                    : isSuccessPage
                      ? `Your purchase codes and invoice PDF have been sent to ${getCustomerSession()?.user.email ?? "your email address"}.`
                      : "We could not finish verifying the payment yet. Please check Transaction History or contact support before paying again."}
              </p>
              {issuedLicenses.map((license) => (
                <div key={license.key} className="ck-license">
                  <p className="ck-license-name">{license.product} — Purchase code</p>
                  <div className="ck-license-row">
                    <code>{license.key}</code>
                    <button type="button" className="ck-btn-light" onClick={() => void copyToClipboard(license.key).then((copied) => { if (copied) setCopiedCode(license.key); })}>
                      {copiedCode === license.key ? "Copied!" : "Copy Code"}
                    </button>
                  </div>
                </div>
              ))}
              {paymentPending && !paymentResult && !isSuccessPage && <Link to="/account/dashboard" className="bsl-btn">Go to Dashboard</Link>}
            </section>
          ) : isPreparingCart || (isLoading && items.length === 0) ? (
            <div
              className="ck-card ck-loading"
              role="status"
            >
              <LoaderCircle className="animate-spin" size={20} aria-hidden="true" />
              {isPreparingCart ? "Preparing your checkout…" : "Loading your order…"}
            </div>
          ) : items.length === 0 ? (
            <section className="ck-card ck-empty">
              <span className="ck-empty-icon">
                <ShoppingBag size={38} aria-hidden="true" />
              </span>
              <h2 className="ck-h2">No items to checkout</h2>
              <p className="ck-text">
                Explore our products and choose the license that works for you.
              </p>
              <Link
                className="bsl-btn"
                to="/products"
              >
                Continue Shopping
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </section>
          ) : (
            <div className="ck-grid">
              <section aria-labelledby="cart-items-title">
                <div className="ck-items-head">
                  <h2 id="cart-items-title" className="bsl-count">
                    Order Items
                  </h2>
                  <span className="ck-count">
                    {items.length} {items.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                <div className="ck-items">
                  {items.map((item) => {
                    const isPending = pendingItemId === item.id;

                    return (
                      <article
                        key={item.id}
                        className="ck-card ck-item"
                      >
                        <div className="ck-item-top">
                          <Link
                            className="ck-thumb"
                            to={productPath(item.project)}
                          >
                            {item.project.image ? (
                              <img
                                src={item.project.image}
                                alt={item.project.name}
                              />
                            ) : (
                              <span>
                                {item.project.name.charAt(0)}
                              </span>
                            )}
                          </Link>

                          <div className="ck-item-name">
                            <Link
                              to={productPath(item.project)}
                            >
                              {item.project.name}
                            </Link>
                            <p>
                              {currency === "USD" ? formatPrice(usdPlanPrice(item), "USD") : formatPrice(item.unit_price, currency)} each{currency === "USD" ? " (plan price)" : ""}
                            </p>
                          </div>

                          <div className="ck-item-acts">
                            <button
                              type="button"
                              disabled={isCartLocked || pendingItemId !== null}
                              aria-label={`Remove ${item.project.name}`}
                              onClick={() => void runRemove(item.id)}
                              hidden
                            >
                              <Trash2 size={17} aria-hidden="true" />
                            </button>

                            <div
                              className="ck-qty"
                              aria-label={`Quantity for ${item.project.name}`}
                            >
                              <button
                                type="button"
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
                                disabled={isCartLocked || pendingItemId !== null || item.quantity >= item.max_quantity}
                                aria-label="Increase quantity"
                                onClick={() => void runQuantityChange(item.id, item.quantity + 1)}
                              >
                                <Plus size={15} aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <fieldset className="ck-plans">
                          <legend className="sr-only">Select a product plan</legend>
                          <div className="ck-plans-head">
                            <span className="ck-plans-icon">
                              <Rocket size={18} aria-hidden="true" />
                            </span>
                            <div>
                              <p className="ck-plans-title">Skip the setup hassle</p>
                              <p>
                                Our team installs &amp; configures your app on your server — so you go live faster.
                              </p>
                            </div>
                          </div>

                          <div className="ck-plan-list" role="radiogroup" aria-label={`Plans for ${item.project.name}`}>
                            {plans
                              .filter((plan) => plan.project.id === item.project.id &&
                                !(plan.project.item_id === "91000001" && plan.plan_name.trim().toLowerCase() === "free"))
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
                                    className={`ck-plan${selected ? " is-on" : ""}`}
                                    onClick={() =>
                                      void runOptionsChange(item.id, {
                                        plan_id: plan.id,
                                        installation_package: null,
                                      })
                                    }
                                  >
                                    {selected && <CheckCircle2 size={18} aria-hidden="true" />}
                                    <b>{plan.plan_name}</b>{" "}
                                    <span className="ck-plan-dur">
                                      {planDuration(item.selected_options.plan_duration === 0 ? 0 : plan.plan_duration)}
                                    </span>{" "}
                                    <span className="ck-plan-price">
                                      {currency === "USD" ? formatPrice(plan.plan_price_usd, "USD") : formatPrice(plan.plan_price, currency)}
                                    </span>
                                  </button>
                                );
                              })}
                          </div>

                          <div className="ck-item-foot">
                            <p>
                              Selected: <b>{item.selected_options.plan_name}</b>
                            </p>
                            <div className="ck-item-total">
                              <p>{currency === "USD" ? "Plan subtotal (USD)" : "Item total"}</p>
                              <p className="ck-item-price" aria-live="polite">
                                {currency === "USD" ? formatPrice(usdLinePrice(item), "USD") : formatPrice(item.line_total, currency)}
                              </p>
                            </div>
                          </div>
                        </fieldset>

                        {isPending && (
                          <span
                            className="ck-updating"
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
                  className="ck-link ck-continue"
                  to="/products"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  Continue Shopping
                </Link>
              </section>

              <aside className="ck-card ck-summary">
                <h2 className="ck-h2">Order Summary</h2>
                {usdQuoteError && <p role="alert" className="ck-inline-error">{usdQuoteError}</p>}

                <div className="ck-sum-part ck-sum-items">
                  {items.map((item) => (
                    <div key={item.id} className="ck-sum-item">
                      <div>
                        <p className="ck-sum-name">
                          {item.project.name}
                        </p>
                        <p>
                          {item.selected_options.plan_name} · Qty {item.quantity}
                        </p>
                      </div>
                      <b>
                        {currency === "USD" ? formatPrice(usdLinePrice(item), "USD") : formatPrice(item.line_total, currency)}
                      </b>
                    </div>
                  ))}
                </div>

                <div className="ck-sum-part">
                  
                  {couponMismatch && (couponSwitchError ? (
                    <button type="button" className="ck-inline-error is-link" onClick={() => setCouponSwitchError("")}>{couponSwitchError}</button>
                  ) : <p className="ck-text" role="status">Updating coupon for your currency…</p>)}
                  <CouponSection
                    summary={{ ...summary, coupon: couponMismatch ? null : appliedCoupon ?? null }}
                    busy={isCartLocked || isCouponBusy || couponMismatch || !currency || !verified}
                    onApply={runApplyCoupon}
                    onRemove={runRemoveCoupon}
                  />
                </div>

                <div className="ck-sum-part">
                  
                  {payableSummary && <PriceBreakdown summary={payableSummary} />}
                </div>

                <div className="ck-total">
                  <span>Total payable ({currency})</span>
                  <span className="ck-total-price">
                    {payableSummary ? payableMoney(payableSummary.total) : "—"}
                  </span>
                </div>

                <button
                  type="button"
                  className="ck-pay"
                  onClick={pay}
                  disabled={payDisabled}
                >
                  <LockKeyhole size={18} aria-hidden="true" />
                  {isPaying ? "Processing payment…" : `Pay ${payableSummary ? payableMoney(payableSummary.total) : "—"}`}
                </button>

                <div className="ck-secure">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>{currency === "USD" ? "Secure checkout through Razorpay, including PayPal" : "Secure Checkout, processed via Card / UPI"}</span>
                  <Link className="ck-link" to="/privacy-policy">
                    Read Policy.
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>

        {items.length > 0 && !paymentResult && !paymentPending && !isSuccessPage && !isPreparingCart && (
          <section
            className="ck-bar"
            aria-label="Mobile checkout"
          >
            {isSummaryOpen && (
              <div className="ck-bar-more">
                <div className="ck-bar-in">
                  {usdQuoteError && <p role="alert" className="ck-inline-error">{usdQuoteError}</p>}
                  
                  {payableSummary && <PriceBreakdown summary={payableSummary} />}
                  
                  {couponMismatch && (couponSwitchError ? (
                    <button type="button" className="ck-inline-error is-link" onClick={() => setCouponSwitchError("")}>{couponSwitchError}</button>
                  ) : <p className="ck-text" role="status">Updating coupon for your currency…</p>)}
                  <CouponSection
                    summary={{ ...summary, coupon: couponMismatch ? null : appliedCoupon ?? null }}
                    busy={isCartLocked || isCouponBusy || couponMismatch || !currency || !verified}
                    onApply={runApplyCoupon}
                    onRemove={runRemoveCoupon}
                  />
                </div>
              </div>
            )}

            <div className="ck-bar-row">
              <button
                type="button"
                className="ck-bar-total"
                aria-expanded={isSummaryOpen}
                onClick={() => setIsSummaryOpen((current) => !current)}
              >
                <span>
                  Total payable ({currency})
                  <ChevronDown
                    className={`transition-transform ${isSummaryOpen ? "rotate-180" : ""}`}
                    size={14}
                    aria-hidden="true"
                  />
                </span>
                <strong>{payableSummary ? payableMoney(payableSummary.total) : "—"}</strong>
              </button>

              <button
                type="button"
                className="ck-pay"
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
      </div>
      <StoreFooter />
    </>
  );
}
