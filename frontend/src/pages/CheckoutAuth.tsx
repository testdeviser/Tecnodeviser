import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Check, CreditCard, LockKeyhole, LogIn, ShoppingBag, UserRound, UserRoundPlus } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  getCustomerSession,
  loginCustomer,
  logoutCustomer,
  registerCustomer,
  requestCustomerPasswordReset,
  validateCustomerSession,
  type CustomerSession,
  type RegisterCustomerRequest,
} from "../api/auth.ts";
import {
  createProductPurchaseOrder,
  verifyProductPurchase,
  type RazorpayPaymentResponse,
} from "../api/payments.ts";
import { getPlans, type SubscriptionPlan } from "../api/plans.ts";
import { getProject, getProjectPath, type Project } from "../api/projects.ts";
import { getDisplayErrorMessage } from "../utils/errors.ts";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import StoreHeader from "../components/StoreHeader/StoreHeader.tsx";
import PasswordInput from "../components/PasswordInput.tsx";
import CountryPhoneInput from "../components/CountryPhoneInput.tsx";
import EmailValidationIcon from "../components/EmailValidationIcon.tsx";
import FacebookAuthButton from "../components/FacebookAuthButton.tsx";
import GoogleAuthButton from "../components/GoogleAuthButton.tsx";
import { internationalPhone } from "../data/phoneCountries.ts";
import { useCustomerEmailExists } from "../hooks/useCustomerEmailExists.ts";
import { useCart } from "../context/CartContext.tsx";
import checkoutCartIllustration from "../assets/images/checkout-cart.svg";
import "./CheckoutAuth.css";
import "./CheckoutAuthPage.css";

type RazorpayCheckout = {
  open: () => void;
  on: (event: "payment.failed", handler: () => void) => void;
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
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-razorpay-checkout="true"]',
    );
    const script = existing ?? document.createElement("script");
    script.addEventListener(
      "load",
      () =>
        window.Razorpay
          ? resolve()
          : reject(new Error("Razorpay Checkout did not load correctly.")),
      { once: true },
    );
    script.addEventListener(
      "error",
      () => {
        razorpayScriptPromise = null;
        reject(new Error("Unable to load Razorpay Checkout. Please try again."));
      },
      { once: true },
    );
    if (!existing) {
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.dataset.razorpayCheckout = "true";
      document.body.appendChild(script);
    }
  });

  return razorpayScriptPromise;
};

const formatMoney = (value: string | number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value));

const emptyRegistration: RegisterCustomerRequest = {
  full_name: "",
  email: "",
  password: "",
  password_confirmation: "",
  mobile_number: "",
  business_name: "",
  business_email: "",
};

const CheckoutAuth = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const projectId = Number(searchParams.get("project"));
  const planId = Number(searchParams.get("plan"));
  const cartItemId = Number(searchParams.get("cartItem"));
  const isCartCheckout = searchParams.get("cart") === "1";
  const { items: cartItems, summary: cartSummary, isLoading: isCartLoading } = useCart();
  const selectedCartItem = Number.isInteger(cartItemId) && cartItemId > 0
    ? cartItems.find((item) => item.id === cartItemId)
    : undefined;
  const hasValidSelection = isCartCheckout || (
    Number.isInteger(projectId) &&
    projectId > 0 &&
    Number.isInteger(planId) &&
    planId > 0
  );
  const [project, setProject] = useState<Project | null>(null);
  const [plan, setPlan] = useState<SubscriptionPlan | null>(null);
  const directPlanPrice = Number(plan?.plan_price ?? 0);
  const directGstRate = cartSummary.gst_rate || 18;
  const directGst = Math.round(directPlanPrice * directGstRate) / 100;
  const directTotal = directPlanPrice + directGst;
  const checkoutTotal = isCartCheckout
    ? cartSummary.total
    : selectedCartItem && cartItems.length === 1
      ? cartSummary.total
      : directTotal;
  const [session, setSession] = useState<CustomerSession | null>(() => getCustomerSession());
  const [mode, setMode] = useState<"register" | "login" | "forgot">("login");
  const [registration, setRegistration] = useState(emptyRegistration);
  const [registrationCountryCode, setRegistrationCountryCode] = useState("IN");
  const [login, setLogin] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(hasValidSelection);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [authenticationMessage, setAuthenticationMessage] = useState("");
  const [error, setError] = useState(
    hasValidSelection ? "" : "The selected product or plan is invalid.",
  );
  const [paymentMessage, setPaymentMessage] = useState("");
  const [paymentSucceeded, setPaymentSucceeded] = useState(false);
  const [issuedLicenseKey, setIssuedLicenseKey] = useState("");
  const [countdown, setCountdown] = useState(3);
  const [copiedCode, setCopiedCode] = useState(false);
  const loginEmailStatus = useCustomerEmailExists(login.email);
  const registrationEmailStatus = useCustomerEmailExists(registration.email);

  useEffect(() => {
    document.title = "Secure checkout | Techno Deviser";
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    if (!hasValidSelection) {
      return () => controller.abort();
    }

    if (isCartCheckout) {
      validateCustomerSession()
        .then(setSession)
        .catch((requestError: unknown) => {
          setError(getDisplayErrorMessage(requestError, "Unable to load checkout."));
        })
        .finally(() => setIsLoading(false));

      return () => controller.abort();
    }

    Promise.all([
      getProject(String(projectId), controller.signal),
      getPlans(controller.signal),
      validateCustomerSession(),
    ])
      .then(([loadedProject, plans, activeSession]) => {
        const selectedPlan = plans.find(
          (item) => item.id === planId && item.project.id === loadedProject.id,
        );
        if (!selectedPlan) throw new Error("The selected plan is no longer available.");
        setProject(loadedProject);
        setPlan(selectedPlan);
        setSession(activeSession);
      })
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === "AbortError") return;
        setError(getDisplayErrorMessage(requestError, "Unable to load checkout."));
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [hasValidSelection, isCartCheckout, planId, projectId]);

  const backUrl = useMemo(
    () => (isCartCheckout ? "/cart" : project ? `${getProjectPath(project)}#pricing` : "/products"),
    [isCartCheckout, project],
  );

  const submitAuthentication = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setAuthenticationMessage("");
    setIsSubmitting(true);

    try {
      if (mode === "forgot") {
        const response = await requestCustomerPasswordReset(login.email);
        setAuthenticationMessage(response.message);
        return;
      }

      const authenticated =
        mode === "register"
          ? await registerCustomer({
            ...registration,
            mobile_number: internationalPhone(
              registrationCountryCode,
              registration.mobile_number,
            ),
          })
          : await loginCustomer(login);
      setSession(authenticated);
      setPaymentMessage("Account confirmed. You can now continue to secure payment.");
    } catch (requestError) {
      setError(getDisplayErrorMessage(requestError, "Unable to sign in."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const signOut = async () => {
    await logoutCustomer();
    setSession(null);
    setPaymentMessage("");
    setPaymentSucceeded(false);
  };

  const startPayment = async () => {
    if (!session || isPaying || (!isCartCheckout && (!project || !plan))) return;
    if (isCartCheckout && cartItems.length === 0) {
      setError("Your cart is empty. Add a product before checking out.");
      return;
    }

    setError("");
    setPaymentMessage("Opening secure Razorpay checkout…");
    setIsPaying(true);

    try {
      await loadRazorpayCheckout();
      const order = await createProductPurchaseOrder(
        isCartCheckout
          ? { checkout_cart: true }
          : {
            project_id: project!.id,
            plan_id: plan!.id,
            ...(Number.isInteger(cartItemId) && cartItemId > 0 ? { cart_item_id: cartItemId } : {}),
          },
      );
      const Razorpay = window.Razorpay;
      if (!Razorpay) throw new Error("Razorpay Checkout is unavailable.");

      let paymentCompleted = false;
      const checkout = new Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: order.name,
        description: order.description,
        order_id: order.order_id,
        prefill: {
          name: session.user.full_name,
          email: session.user.email,
          contact: session.user.mobile_number ?? "",
        },
        handler: async (payment: RazorpayPaymentResponse) => {
          setPaymentMessage("Verifying your payment and issuing your license…");
          try {
            const verification = await verifyProductPurchase(payment);
            paymentCompleted = true;
            setPaymentSucceeded(true);
            const key = verification.license_key || verification.license?.key || "";
            setIssuedLicenseKey(key);
            setPaymentMessage(
              verification.message ||
              "Payment received successfully! Your license has been issued and sent to your email with PDF.",
            );

            let remaining = 3;
            setCountdown(remaining);
            const timer = setInterval(() => {
              remaining -= 1;
              setCountdown(remaining);
              if (remaining <= 0) {
                clearInterval(timer);
                navigate("/account/dashboard");
              }
            }, 1000);
          } catch (verificationError) {
            setError(getDisplayErrorMessage(
              verificationError,
              "Payment verification is pending. Please contact support.",
            ));
            setPaymentMessage("");
          } finally {
            setIsPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            if (!paymentCompleted) setPaymentMessage("Checkout closed. No payment was completed.");
            setIsPaying(false);
          },
        },
        theme: { color: "#217eb9" },
      });

      checkout.on("payment.failed", () => {
        setError("The payment was not completed. Please try again or use another payment method.");
        setPaymentMessage("");
        setIsPaying(false);
      });
      checkout.open();
    } catch (checkoutError) {
      setError(getDisplayErrorMessage(checkoutError, "Unable to open checkout."));
      setPaymentMessage("");
      setIsPaying(false);
    }
  };

  return (
    <>
      <StoreHeader />
      <main className="checkout-auth-page checkout-auth-refresh">
        <div className="checkout-auth-shell">
          <Link className="checkout-back" to={backUrl}><ArrowLeft size={16} aria-hidden="true" />Back to {isCartCheckout ? "cart" : "product"}</Link>
          <div className="checkout-steps" aria-label="Checkout progress">
            <span className="is-complete">1. {isCartCheckout ? "Review cart" : "Select plan"}</span>
            <span className={session ? "is-complete" : "is-active"}>2. Account</span>
            <span className={session ? "is-active" : ""}>3. Payment</span>
          </div>

          {isLoading || (isCartCheckout && isCartLoading) ? (
            <div className="checkout-loading">Preparing your secure checkout…</div>
          ) : !isCartCheckout && (!project || !plan) ? (
            <div className="checkout-loading checkout-error-state">
              <h1>We couldn’t prepare this checkout</h1>
              <p>{error || "The selected product or plan is unavailable."}</p>
              <Link className="checkout-primary" to="/products">Browse products</Link>
            </div>
          ) : (
            <div className="checkout-auth-grid">
              <section className="checkout-auth-card">
                {!session ? (
                  <>
                    <p className="checkout-eyebrow checkout-auth-kicker"><LockKeyhole size={14} aria-hidden="true" />Secure checkout</p>
                    <h1>
                      {mode === "register"
                        ? "Create your account"
                        : mode === "forgot"
                          ? "Reset your password"
                          : "Welcome back"}
                    </h1>
                    <p className="checkout-intro">
                      {mode === "register"
                        ? "Add your details before continuing to payment."
                        : mode === "forgot"
                          ? "Enter your account email and we’ll send you a secure reset link."
                          : "Sign in to continue with your selected plan."}
                    </p>
                    <div className="auth-tabs" role="tablist" aria-label="Account options">
                      <button type="button" className={mode !== "register" ? "is-active" : ""} onClick={() => { setMode("login"); setError(""); setAuthenticationMessage(""); }}><LogIn size={17} aria-hidden="true" /><span>Sign in</span></button>
                      <button type="button" className={mode === "register" ? "is-active" : ""} onClick={() => { setMode("register"); setError(""); setAuthenticationMessage(""); }}><UserRoundPlus size={17} aria-hidden="true" /><span>Register</span></button>
                    </div>
                    <form className="checkout-form" onSubmit={submitAuthentication}>
                      {mode === "register" ? (
                        <>
                          <label>Full Name*
                            <input name="full_name" placeholder="Your full name" autoComplete="name" required value={registration.full_name} onChange={(event) => setRegistration({ ...registration, full_name: event.target.value })} /></label>
                          <label>
                            Email*
                            <span className="email-validation-field">
                              <input name="email" placeholder="Your email address" type="email" autoComplete="email" required aria-invalid={registrationEmailStatus === "exists"} value={registration.email} onChange={(event) => setRegistration({ ...registration, email: event.target.value })} />
                              <EmailValidationIcon mode="register" status={registrationEmailStatus} />
                            </span>
                          </label>
                          <div className="checkout-phone-field">
                            <CountryPhoneInput
                              countryCode={registrationCountryCode}
                              onCountryChange={setRegistrationCountryCode}
                              phoneValue={registration.mobile_number}
                              onPhoneChange={(event) => setRegistration({ ...registration, mobile_number: event.target.value })}
                              label="Mobile Number*"
                            />
                          </div>
                          <label>Business Name*<input name="business_name" placeholder="Your business name" autoComplete="organization" required value={registration.business_name} onChange={(event) => setRegistration({ ...registration, business_name: event.target.value })} /></label>

                          <label>Password*<PasswordInput name="password" autoComplete="new-password" placeholder="At least 8 characters" minLength={8} required value={registration.password} onChange={(event) => setRegistration({ ...registration, password: event.target.value })} /></label>

                          <label>Confirm Password*<PasswordInput name="password_confirmation" autoComplete="new-password" minLength={8} placeholder="Repeat new password" required value={registration.password_confirmation} onChange={(event) => setRegistration({ ...registration, password_confirmation: event.target.value })} /></label>
                        </>
                      ) : mode === "forgot" ? (
                        <label className="form-wide">Email<input name="email" type="email" autoComplete="email" required value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} /></label>
                      ) : (
                        <>
                          <label className="form-wide">
                            Email
                            <span className="email-validation-field">
                              <input name="email"  placeholder="Your email address" type="email" autoComplete="email" required value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} />
                              <EmailValidationIcon mode="login" status={loginEmailStatus} />
                            </span>
                          </label>
                          <label className="form-wide">Password<PasswordInput name="password" autoComplete="current-password" placeholder="Enter your password"  required value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} /></label>
                          <button className="forgot-password-link form-wide" type="button" onClick={() => { setMode("forgot"); setError(""); setAuthenticationMessage(""); }}>
                            Forgot password?
                          </button>
                        </>
                      )}
                      {error && <p className="checkout-message is-error form-wide" role="alert">{error}</p>}
                      {authenticationMessage && <p className="checkout-message is-success form-wide" role="status">{authenticationMessage}</p>}
                      <button className="checkout-primary form-wide" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Please wait…" : mode === "register" ? "Create account & continue" : mode === "forgot" ? "Send reset link" : "Sign in & continue"}
                      </button>
                      {mode === "forgot" && (
                        <button className="forgot-password-link form-wide is-centered" type="button" onClick={() => { setMode("login"); setError(""); setAuthenticationMessage(""); }}>
                          Back to sign in
                        </button>
                      )}
                    </form>
                    {mode !== "forgot" && (
                      <>
                        <div className="auth-divider auth-divider-after-form" aria-hidden="true">
                          <span>or</span>
                        </div>
                        <FacebookAuthButton
                          mode={mode}
                          disabled={isSubmitting}
                          onAuthenticated={(authenticated) => {
                            setSession(authenticated);
                            setError("");
                            setPaymentMessage("Account confirmed. You can now continue to secure payment.");
                          }}
                          onError={setError}
                        />
                        <GoogleAuthButton
                          mode={mode}
                          disabled={isSubmitting}
                          onAuthenticated={(authenticated) => {
                            setSession(authenticated);
                            setError("");
                            setPaymentMessage("Account confirmed. You can now continue to secure payment.");
                          }}
                          onError={setError}
                        />
                      </>
                    )}
                  </>
                ) : (
                  <div className="account-confirmed">
                    <div className="checkout-payment-hero">
                      <div className="checkout-payment-hero-copy">
                        <p className="checkout-eyebrow" style={paymentSucceeded ? { color: "#16a34a" } : undefined}>
                          {paymentSucceeded ? "License Issued Successfully" : "Account confirmed"}
                        </p>
                        <h1>{paymentSucceeded ? "Payment Complete!" : "Ready for secure payment"}</h1>
                      </div>
                      <img src={checkoutCartIllustration} alt="" width={300} height={210} />
                    </div>
                    <div className="checkout-payment-content">
                      <span className={`account-check ${paymentSucceeded ? "is-success-pulse" : ""}`} aria-hidden="true">✓</span>
                      <div className="checkout-payment-section-heading">
                        <span><CreditCard size={21} aria-hidden="true" /></span>
                        <div>
                          <h2>Account &amp; payment</h2>
                          <p>Review your account, then continue securely.</p>
                        </div>
                      </div>
                      <p className="checkout-payment-account">
                        <UserRound size={19} aria-hidden="true" />
                        {paymentSucceeded ? (
                          <>
                            Thank you for your purchase, <strong>{session.user.full_name}</strong>!<br />
                            An email with your official License Certificate (PDF) containing your purchase code has been sent to <strong>{session.user.email}</strong>.
                          </>
                        ) : (
                          <>
                            Signed in as <strong>{session.user.full_name}</strong><br />{session.user.email}
                          </>
                        )}
                      </p>

                      {paymentSucceeded && issuedLicenseKey && (
                        <div className="checkout-issued-license">
                          <span className="issued-license-label">Your Software Purchase Code:</span>
                          <div className="issued-license-row">
                            <code className="issued-license-key">{issuedLicenseKey}</code>
                            <button
                              type="button"
                              className="copy-license-button"
                              onClick={() => {
                                navigator.clipboard.writeText(issuedLicenseKey);
                                setCopiedCode(true);
                                setTimeout(() => setCopiedCode(false), 2000);
                              }}
                            >
                              {copiedCode ? "Copied!" : "Copy Code"}
                            </button>
                          </div>
                        </div>
                      )}

                      {paymentMessage && <p className={`checkout-message ${paymentSucceeded ? "is-success" : ""}`} role="status">{paymentMessage}</p>}
                      {error && <p className="checkout-message is-error" role="alert">{error}</p>}

                      {paymentSucceeded ? (
                        <div style={{ marginTop: "20px" }}>
                          <p className="checkout-redirect-notice">
                            Redirecting to your dashboard in <strong>{countdown}</strong> seconds…
                          </p>
                          <button
                            className="checkout-primary"
                            type="button"
                            onClick={() => navigate("/account/dashboard")}
                          >
                            Go to Dashboard Now →
                          </button>
                        </div>
                      ) : (
                        <button
                          className="checkout-primary checkout-payment-button"
                          type="button"
                          onClick={startPayment}
                          disabled={isPaying || (isCartCheckout ? cartItems.length === 0 : cartItemId > 0 && !selectedCartItem)}
                        >
                          <LockKeyhole size={17} aria-hidden="true" />
                          {isPaying
                            ? "Preparing payment…"
                            : isCartCheckout && cartItems.length === 0
                              ? "Your cart is empty"
                              : cartItemId > 0 && !selectedCartItem
                                ? "Loading cart selection…"
                                : `Pay ${isCartCheckout || plan ? formatMoney(checkoutTotal) : "now"}`}
                        </button>
                      )}

                      <p className="checkout-payment-assurance"><LockKeyhole size={14} aria-hidden="true" />Secure checkout with Razorpay</p>
                      {!paymentSucceeded && (
                        <button className="checkout-signout" type="button" onClick={signOut}>Use a different account</button>
                      )}
                    </div>
                  </div>
                )}
              </section>

              <aside className="order-summary">
                <div className="checkout-order-heading">
                  <div className="checkout-order-heading-row">
                    <p className="checkout-eyebrow">Your order</p>
                    <span className="checkout-order-icon"><ShoppingBag size={22} aria-hidden="true" /></span>
                  </div>
                  <h2>{isCartCheckout ? "Your cart" : project?.name ?? "Product"}</h2>
                  <p className="checkout-order-caption">Review your selection before continuing.</p>
                </div>
                <div className="checkout-order-details">
                  {isCartCheckout ? (
                    <>
                      {cartItems.map((item) => (
                        <div className="summary-line" key={item.id}>
                          <span>{item.project.name}<small>{item.selected_options.plan_name} × {item.quantity}</small></span>
                          <strong>{formatMoney(item.line_total)}</strong>
                        </div>
                      ))}
                      {cartSummary.discount > 0 && (
                        <div className="summary-line"><span>Coupon discount</span><strong>-{formatMoney(cartSummary.discount)}</strong></div>
                      )}
                      <div className="summary-line"><span>GST ({cartSummary.gst_rate}%)</span><strong>{formatMoney(cartSummary.gst)}</strong></div>
                      <div className="summary-line summary-total"><span>Total</span><strong>{formatMoney(checkoutTotal)}</strong></div>
                    </>
                  ) : plan && (
                    <>
                      <div className="summary-line"><span>{plan.plan_name}{selectedCartItem && selectedCartItem.quantity > 1 ? ` × ${selectedCartItem.quantity}` : ""}</span><strong>{formatMoney(selectedCartItem ? selectedCartItem.unit_price * selectedCartItem.quantity : plan.plan_price)}</strong></div>
                      {selectedCartItem && cartSummary.discount > 0 && (
                        <div className="summary-line"><span>Coupon discount</span><strong>-{formatMoney(cartSummary.discount)}</strong></div>
                      )}
                      {selectedCartItem ? (
                        <div className="summary-line"><span>GST ({cartSummary.gst_rate}%)</span><strong>{formatMoney(cartSummary.gst)}</strong></div>
                      ) : (
                        <div className="summary-line"><span>GST ({directGstRate}%)</span><strong>{formatMoney(directGst)}</strong></div>
                      )}
                      <div className="summary-line summary-total"><span>Total</span><strong>{formatMoney(checkoutTotal)}</strong></div>
                      <ul>
                        {(plan.features ?? []).slice(0, 4).map((feature) => (
                          <li key={typeof feature === "string" ? feature : feature.id}><Check size={16} aria-hidden="true" /><span>{typeof feature === "string" ? feature : feature.name}</span></li>
                        ))}
                      </ul>
                    </>
                  )}
                  {session && !paymentSucceeded && (
                    <div className="checkout-order-pay-action">
                      <button
                        className="checkout-primary checkout-payment-button"
                        type="button"
                        onClick={startPayment}
                        disabled={isPaying || (isCartCheckout ? cartItems.length === 0 : cartItemId > 0 && !selectedCartItem)}
                      >
                        <LockKeyhole size={17} aria-hidden="true" />
                        {isPaying
                          ? "Preparing payment…"
                          : isCartCheckout && cartItems.length === 0
                            ? "Your cart is empty"
                            : cartItemId > 0 && !selectedCartItem
                              ? "Loading cart selection…"
                              : `Pay ${isCartCheckout || plan ? formatMoney(checkoutTotal) : "now"}`}
                      </button>
                    </div>
                  )}
                  <p className="secure-note"><LockKeyhole size={18} aria-hidden="true" /><span>Your payment is processed securely by Razorpay.</span></p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>
      <StoreFooter />
    </>
  );
};

export default CheckoutAuth;
