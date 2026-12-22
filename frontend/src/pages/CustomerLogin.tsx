import "./storeStyles";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, LogIn, ShieldCheck, UserRoundPlus } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  getCustomerSession,
  loginCustomer,
  registerCustomer,
  requestCustomerPasswordReset,
  type RegisterCustomerRequest,
} from "../api/auth";
import {
  getPendingCartAction,
  resumePendingCartAction,
} from "../api/cart.ts";
import StoreHeader from "../components/StoreHeader/StoreHeader.tsx";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import PasswordInput from "../components/PasswordInput.tsx";
import CountryPhoneInput from "../components/CountryPhoneInput";
import EmailValidationIcon from "../components/EmailValidationIcon";
import FacebookAuthButton from "../components/FacebookAuthButton";
import GoogleAuthButton from "../components/GoogleAuthButton";
import { useCustomerEmailExists } from "../hooks/useCustomerEmailExists";
import { internationalPhone } from "../data/phoneCountries";
import customerWorkspaceImage from "../assets/images/professionals-team.png";
import "./CheckoutAuth.css";
import "./CustomerLogin.css";

const emptyRegistration: RegisterCustomerRequest = {
  full_name: "",
  email: "",
  password: "",
  password_confirmation: "",
  mobile_number: "",
  business_name: "",
  business_email: "",
  gstin: "",
};

export default function CustomerLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetMessage, setResetMessage] = useState("");
  const [login, setLogin] = useState({ email: "", password: "" });
  const [loginErrors, setLoginErrors] = useState<Partial<Record<"email" | "password", string>>>({});
  const [registration, setRegistration] = useState(emptyRegistration);
  const [registrationErrors, setRegistrationErrors] = useState<Partial<Record<keyof RegisterCustomerRequest, string>>>({});
  const [registrationCountryCode, setRegistrationCountryCode] = useState("IN");
  const [isLoginPasswordVisible, setIsLoginPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [canRetryPendingCart, setCanRetryPendingCart] = useState(false);
  const loginEmailStatus = useCustomerEmailExists(login.email);
  const registrationEmailStatus = useCustomerEmailExists(registration.email, true, mode === "register");

  const updateLogin = (field: "email" | "password", value: string) => {
    setLogin((current) => ({ ...current, [field]: value }));
    setLoginErrors((current) => ({ ...current, [field]: undefined }));
    setError("");
  };

  const updateRegistration = (field: keyof RegisterCustomerRequest, value: string) => {
    setRegistration((current) => ({ ...current, [field]: value }));
    setRegistrationErrors((current) => ({ ...current, [field]: undefined }));
  };

  const registrationError = (field: keyof RegisterCustomerRequest) => registrationErrors[field] ? (
    <span id={`registration-${field}-error`} className="registration-email-error" role="alert">{registrationErrors[field]}</span>
  ) : null;

  const continueAfterAuthentication = useCallback(async () => {
    if (getPendingCartAction()) {
      await resumePendingCartAction();
      navigate("/checkout", { replace: true });
      return;
    }

    const requestedPath = searchParams.get("returnTo");
    const safePath = requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
      ? requestedPath
      : "/account/dashboard";
    navigate(safePath, { replace: true });
  }, [navigate, searchParams]);

  const handleAuthenticationCompleted = useCallback(async () => {
    setCanRetryPendingCart(false);
    setError("");
    try {
      await continueAfterAuthentication();
    } catch (requestError) {
      setCanRetryPendingCart(Boolean(getPendingCartAction()));
      setError(
        requestError instanceof Error
          ? `You are signed in, but the cart could not be updated: ${requestError.message}`
          : "You are signed in, but the cart could not be updated.",
      );
    }
  }, [continueAfterAuthentication]);

  useEffect(() => {
    document.title = "Customer Portal | Techno Deviser";
    const existingSession = getCustomerSession();
    const redirect = existingSession
      ? window.setTimeout(() => void handleAuthenticationCompleted(), 0)
      : undefined;
    return () => window.clearTimeout(redirect);
  }, [handleAuthenticationCompleted]);

  const handleForgotPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setResetMessage("");
    setIsSubmitting(true);
    try {
      const response = await requestCustomerPasswordReset(login.email.trim());
      setResetMessage(response.message);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to send the reset link.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (mode === "login") {
      const errors: Partial<Record<"email" | "password", string>> = {};
      if (!login.email.trim()) errors.email = "Please enter your email address.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(login.email.trim())) errors.email = "Please enter a valid email address.";
      if (!login.password) errors.password = "Please enter your password.";
      setLoginErrors(errors);
      if (Object.keys(errors).length) {
        const input = event.currentTarget.elements.namedItem(Object.keys(errors)[0]);
        if (input instanceof HTMLElement) input.focus();
        return;
      }
    }
    if (mode === "register") {
      const errors: Partial<Record<keyof RegisterCustomerRequest, string>> = {};
      if (!registration.full_name.trim()) errors.full_name = "Please enter your full name.";
      else if (Array.from(registration.full_name.trim()).length < 2) errors.full_name = "Full name must be at least 2 characters.";
      else if (registration.full_name.trim().length > 255) errors.full_name = "Full name must not exceed 255 characters.";
      if (!registration.email.trim()) errors.email = "Please enter your email address.";
      else if (registration.email.trim().length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registration.email.trim())) errors.email = "Please enter a valid email address.";
      else if (registrationEmailStatus === "exists") errors.email = "This email is already registered. Please sign in or register with a different email address.";
      else if (registrationEmailStatus === "invalid-domain") errors.email = "This email domain cannot receive emails. Please use a different email address.";
      if (!registration.mobile_number.trim()) errors.mobile_number = "Please enter your mobile number.";
      else if (!/^[0-9]+$/.test(registration.mobile_number) || !/^\+?[0-9]{7,23}$/.test(internationalPhone(registrationCountryCode, registration.mobile_number))) errors.mobile_number = "Please enter a valid mobile number using digits only.";
      if (!registration.business_name.trim()) errors.business_name = "Please enter your business name.";
      else if (registration.business_name.trim().length > 255) errors.business_name = "Business name must not exceed 255 characters.";
      if (registration.gstin?.trim() && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(registration.gstin.trim().toUpperCase())) errors.gstin = "Please enter a GSTIN in the correct 15-character format.";
      if (!registration.password) errors.password = "Please enter a password.";
      else if (registration.password.length < 8) errors.password = "Password must be at least 8 characters.";
      if (!registration.password_confirmation) errors.password_confirmation = "Please confirm your password.";
      else if (registration.password_confirmation !== registration.password) errors.password_confirmation = "Passwords do not match.";
      setRegistrationErrors(errors);
      if (Object.keys(errors).length) {
        const field = Object.keys(errors)[0];
        const input = event.currentTarget.elements.namedItem(field);
        if (input instanceof HTMLElement) input.focus();
        return;
      }
    }
    setIsSubmitting(true);

    try {
      if (mode === "login") {
        await loginCustomer({ ...login, email: login.email.trim() });
      } else {
        await registerCustomer({
          ...registration,
          full_name: registration.full_name.trim(),
          email: registration.email.trim(),
          business_name: registration.business_name.trim(),
          gstin: registration.gstin?.trim().toUpperCase() || undefined,
          mobile_number: internationalPhone(registrationCountryCode, registration.mobile_number),
        });
      }
      await handleAuthenticationCompleted();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to sign in.";
      setError(mode === "login" && message === "The provided credentials do not match our records."
        ? "Incorrect email or password. Please try again."
        : message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <StoreHeader />
      <main className="checkout-auth-page customer-login-page">
        <div className="checkout-auth-shell customer-login-shell">
          <div className="checkout-auth-card">
            <p className="checkout-eyebrow">Customer Portal</p>
            <h1>{isForgotPassword ? "Reset your password" : mode === "login" ? "Sign In to Your Account" : "Create Customer Account"}</h1>
            <p className="checkout-intro">
              {isForgotPassword
                ? "Enter your account email and we will send you a secure reset link."
                : mode === "login"
                ? "Access your software licenses, purchase codes, and certificates."
                : "Create an account to manage your purchases and software licenses."}
            </p>

            {!isForgotPassword && <div className="auth-tabs" role="tablist">
              <button
                type="button"
                className={mode === "login" ? "is-active" : ""}
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
              >
                <LogIn size={17} aria-hidden="true" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                className={mode === "register" ? "is-active" : ""}
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
              >
                <UserRoundPlus size={17} aria-hidden="true" />
                <span>Register</span>
              </button>
            </div>}

            {isForgotPassword ? (
              <form className="checkout-form" onSubmit={handleForgotPassword}>
                <label className="form-wide">
                  Email address
                  <input name="email" type="email" autoComplete="email" required maxLength={255} value={login.email} onChange={(event) => { updateLogin("email", event.target.value); setResetMessage(""); }} />
                </label>
                {error && <p className="checkout-message is-error form-wide" role="alert">{error}</p>}
                {resetMessage && <p className="checkout-message is-success form-wide" role="status">{resetMessage}</p>}
                <button className="checkout-primary form-wide" type="submit" disabled={isSubmitting}>{isSubmitting ? "Please wait..." : "Send reset link"}</button>
                <button className="forgot-password-link form-wide is-centered" type="button" onClick={() => { setIsForgotPassword(false); setError(""); setResetMessage(""); }}>Back to sign in</button>
              </form>
            ) : <>
            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
              {mode === "register" ? (
                <>
                  <label>
                    Full Name*
                    <input
                      name="full_name"
                      autoComplete="name"
                      placeholder="Your full name"
                      required
                      value={registration.full_name}
                      aria-invalid={Boolean(registrationErrors.full_name)}
                      aria-describedby={registrationErrors.full_name ? "registration-full_name-error" : undefined}
                      onChange={(e) =>
                        updateRegistration("full_name", e.target.value)
                      }
                    />
                    {registrationError("full_name")}
                  </label>
                  <label>
                    Email*
                    <span className="email-validation-field">
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Your email address"
                        required
                        aria-invalid={Boolean(registrationErrors.email) || registrationEmailStatus === "exists" || registrationEmailStatus === "invalid-domain"}
                        aria-describedby={registrationErrors.email ? "registration-email-error" : registrationEmailStatus === "exists" ? "registration-email-exists" : undefined}
                        value={registration.email}
                        onChange={(e) =>
                          updateRegistration("email", e.target.value)
                        }
                      />
                      <EmailValidationIcon
                        mode="register"
                        status={registrationEmailStatus}
                      />
                    </span>
                    {registrationError("email")}
                    {!registrationErrors.email && registrationEmailStatus === "exists" && (
                      <span id="registration-email-exists" className="registration-email-error" role="alert">
                        This email is already registered. Please sign in or register with a different email address.
                      </span>
                    )}
                  </label>
                  <div className="checkout-phone-field">
                    <CountryPhoneInput
                      countryCode={registrationCountryCode}
                      onCountryChange={setRegistrationCountryCode}
                      phoneValue={registration.mobile_number}
                      name="mobile_number"
                      invalid={Boolean(registrationErrors.mobile_number)}
                      onPhoneChange={(e) =>
                        updateRegistration("mobile_number", e.target.value)
                      }
                      label="Mobile number*"
                    />
                    {registrationError("mobile_number")}
                  </div>
                  <label>
                    Business name*
                    <input
                      name="business_name"
                      autoComplete="organization"
                      placeholder="Your business name"
                      required
                      value={registration.business_name}
                      aria-invalid={Boolean(registrationErrors.business_name)}
                      aria-describedby={registrationErrors.business_name ? "registration-business_name-error" : undefined}
                      onChange={(e) =>
                        updateRegistration("business_name", e.target.value)
                      }
                    />
                    {registrationError("business_name")}
                  </label>
                  <label className="form-wide">
                    GSTIN (optional)
                    <input
                      name="gstin"
                      placeholder="Your 15-character GSTIN"
                      maxLength={15}
                      autoCapitalize="characters"
                      spellCheck={false}
                      value={registration.gstin ?? ""}
                      aria-invalid={Boolean(registrationErrors.gstin)}
                      aria-describedby={registrationErrors.gstin ? "registration-gstin-error" : undefined}
                      onChange={(e) => updateRegistration("gstin", e.target.value.toUpperCase())}
                    />
                    {registrationError("gstin")}
                  </label>
                  {/* <label className="form-wide">
                    Business email
                    <input
                      name="business_email"
                      type="email"
                      required
                      value={registration.business_email}
                      onChange={(e) =>
                        setRegistration({ ...registration, business_email: e.target.value })
                      }
                    />
                  </label> */}
                  <label>
                    Password*
                    <PasswordInput
                      name="password"
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      minLength={8}
                      required
                      value={registration.password}
                      aria-invalid={Boolean(registrationErrors.password)}
                      aria-describedby={registrationErrors.password ? "registration-password-error" : undefined}
                      onChange={(e) =>
                        updateRegistration("password", e.target.value)
                      }
                    />
                    {registrationError("password")}
                  </label>
                  <label>
                    Confirm password*
                    <PasswordInput
                      name="password_confirmation"
                      autoComplete="new-password"
                      placeholder="Repeat new password"
                      minLength={8}
                      required
                      value={registration.password_confirmation}
                      aria-invalid={Boolean(registrationErrors.password_confirmation)}
                      aria-describedby={registrationErrors.password_confirmation ? "registration-password_confirmation-error" : undefined}
                      onChange={(e) =>
                        updateRegistration("password_confirmation", e.target.value)
                      }
                    />
                    {registrationError("password_confirmation")}
                  </label>
                </>
              ) : (
                <>
                  <label className="form-wide">
                    Email address
                    <span className="email-validation-field">
                      <input
                        name="email"
                        type="email"
                        placeholder="Your email address"
                        autoComplete="email"
                        required
                        value={login.email}
                        aria-invalid={Boolean(loginErrors.email)}
                        aria-describedby={loginErrors.email ? "login-email-error" : undefined}
                        onChange={(e) => updateLogin("email", e.target.value)}
                      />
                      <EmailValidationIcon mode="login" status={loginEmailStatus} />
                    </span>
                    {loginErrors.email && (
                      <span id="login-email-error" className="registration-email-error" role="alert">{loginErrors.email}</span>
                    )}
                  </label>
                  <label className="form-wide">
                    Password
                    <span className="password-field">
                      <input
                        name="password"
                        type={isLoginPasswordVisible ? "text" : "password"}
                        autoComplete="current-password"
                        required
                        value={login.password}
                        aria-invalid={Boolean(loginErrors.password)}
                        aria-describedby={loginErrors.password ? "login-password-error" : undefined}
                        placeholder="Enter your password"
                        onChange={(e) =>
                          updateLogin("password", e.target.value)
                        }
                      />

                      <span
                        className="password-visibility-icon"
                        onMouseEnter={() => setIsLoginPasswordVisible(true)}
                        onMouseLeave={() => setIsLoginPasswordVisible(false)}
                      >
                        {isLoginPasswordVisible ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </span>
                    </span>
                    {loginErrors.password && (
                      <span id="login-password-error" className="registration-email-error" role="alert">{loginErrors.password}</span>
                    )}
                  </label>
                  <button className="forgot-password-link form-wide" type="button" onClick={() => { setIsForgotPassword(true); setError(""); }}>Forgot password?</button>
                </>
              )}

              {error && (
                <p className={`checkout-message is-error form-wide${mode === "login" ? " login-error" : " registration-submit-error"}`} role="alert">
                  {error}
                </p>
              )}

              {canRetryPendingCart && (
                <button
                  className="checkout-primary form-wide"
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => void handleAuthenticationCompleted()}
                >
                  Retry Add to Cart
                </button>
              )}

              <button
                className="checkout-primary form-wide"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Please wait…"
                  : mode === "login"
                    ? "Sign In to Dashboard"
                    : "Create Account & Continue"}
              </button>
            </form>

            <div className="auth-divider auth-divider-after-form" aria-hidden="true">
              <span>or</span>
            </div>
            <FacebookAuthButton
              mode={mode}
              disabled={isSubmitting}
              onAuthenticated={() => void handleAuthenticationCompleted()}
              onError={setError}
            />
            {import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() && (
              <GoogleAuthButton
                mode={mode}
                disabled={isSubmitting}
                onAuthenticated={() => void handleAuthenticationCompleted()}
                onError={setError}
              />
            )}

            </>}

            <div className="customer-login-catalog">
              <Link to="/products" className="customer-login-catalog-link">
                <ArrowLeft size={17} aria-hidden="true" />
                <span>Browse Products Catalog</span>
              </Link>
            </div>
          </div>
          <aside className="customer-login-visual" aria-labelledby="customer-login-visual-title">
            <img
              className="customer-login-image"
              src={customerWorkspaceImage}
              alt=""
              width={1344}
              height={768}
            />
            <div className="customer-login-visual-copy">
              <p className="customer-login-visual-eyebrow">One account. Endless possibilities.</p>
              <h2 id="customer-login-visual-title">Everything you need.<br />All in one place.</h2>
              <p>Your software licenses, purchase codes, and certificates — ready when you are.</p>
              <div className="customer-login-visual-note">
                <ShieldCheck size={20} aria-hidden="true" />
                <span>Your next project starts here.</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <StoreFooter />
    </>
  );
}
