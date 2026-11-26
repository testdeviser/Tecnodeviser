import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, LogIn, ShieldCheck, UserRoundPlus } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  getCustomerSession,
  loginCustomer,
  registerCustomer,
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
};

export default function CustomerLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [login, setLogin] = useState({ email: "", password: "" });
  const [registration, setRegistration] = useState(emptyRegistration);
  const [registrationCountryCode, setRegistrationCountryCode] = useState("IN");
  const [isLoginPasswordVisible, setIsLoginPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [canRetryPendingCart, setCanRetryPendingCart] = useState(false);
  const loginEmailStatus = useCustomerEmailExists(login.email);
  const registrationEmailStatus = useCustomerEmailExists(registration.email, true, mode === "register");

  const continueAfterAuthentication = useCallback(async () => {
    if (getPendingCartAction()) {
      await resumePendingCartAction();
      navigate("/cart", { replace: true });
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      if (mode === "login") {
        await loginCustomer(login);
      } else {
        await registerCustomer({
          ...registration,
          mobile_number: internationalPhone(registrationCountryCode, registration.mobile_number),
        });
      }
      await handleAuthenticationCompleted();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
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
            <h1>{mode === "login" ? "Sign In to Your Account" : "Create Customer Account"}</h1>
            <p className="checkout-intro">
              {mode === "login"
                ? "Access your software licenses, purchase codes, and certificates."
                : "Create an account to manage your purchases and software licenses."}
            </p>

            <div className="auth-tabs" role="tablist">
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
            </div>

            <form className="checkout-form" onSubmit={handleSubmit}>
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
                      onChange={(e) =>
                        setRegistration({ ...registration, full_name: e.target.value })
                      }
                    />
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
                        aria-invalid={registrationEmailStatus === "exists" || registrationEmailStatus === "invalid-domain"}
                        value={registration.email}
                        onChange={(e) =>
                          setRegistration({ ...registration, email: e.target.value })
                        }
                      />
                      <EmailValidationIcon
                        mode="register"
                        status={registrationEmailStatus}
                      />
                    </span>
                  </label>
                  <div className="checkout-phone-field">
                    <CountryPhoneInput
                      countryCode={registrationCountryCode}
                      onCountryChange={setRegistrationCountryCode}
                      phoneValue={registration.mobile_number}
                      onPhoneChange={(e) =>
                        setRegistration({ ...registration, mobile_number: e.target.value })
                      }
                      label="Mobile number*"
                    />
                  </div>
                  <label>
                    Business name*
                    <input
                      name="business_name"
                      autoComplete="organization"
                      placeholder="Your business name"
                      required
                      value={registration.business_name}
                      onChange={(e) =>
                        setRegistration({ ...registration, business_name: e.target.value })
                      }
                    />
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
                      onChange={(e) =>
                        setRegistration({ ...registration, password: e.target.value })
                      }
                    />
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
                      onChange={(e) =>
                        setRegistration({
                          ...registration,
                          password_confirmation: e.target.value,
                        })
                      }
                    />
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
                        onChange={(e) => setLogin({ ...login, email: e.target.value })}
                      />
                      <EmailValidationIcon mode="login" status={loginEmailStatus} />
                    </span>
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
                        placeholder="Enter your password"
                        onChange={(e) =>
                          setLogin({ ...login, password: e.target.value })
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
                  </label>
                </>
              )}

              {error && (
                <p className="checkout-message is-error form-wide" role="alert">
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
            <GoogleAuthButton
              mode={mode}
              disabled={isSubmitting}
              onAuthenticated={() => void handleAuthenticationCompleted()}
              onError={setError}
            />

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
