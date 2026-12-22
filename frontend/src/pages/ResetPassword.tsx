import "./storeStyles";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { resetCustomerPassword } from "../api/auth";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import StoreHeader from "../components/StoreHeader/StoreHeader.tsx";
import PasswordInput from "../components/PasswordInput";
import { getDisplayErrorMessage } from "../utils/errors.ts";
import "./CheckoutAuth.css";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const email = searchParams.get("email") ?? "";
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const hasValidLink = Boolean(token && email);

  useEffect(() => {
    document.title = "Reset password | Techno Deviser";
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await resetCustomerPassword({
        token,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      setMessage(response.message);
      setPassword("");
      setPasswordConfirmation("");
    } catch (requestError) {
      setError(getDisplayErrorMessage(requestError, "Unable to reset your password."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <StoreHeader />
      <main className="checkout-auth-page">
        <div className="checkout-auth-shell password-reset-shell">
          <section className="checkout-auth-card">
            <p className="checkout-eyebrow">Customer account</p>
            <h1>Choose a new password</h1>
            <p className="checkout-intro">
              Enter a new password for <strong>{email || "your account"}</strong>.
            </p>

            {!hasValidLink ? (
              <>
                <p className="checkout-message is-error" role="alert">
                  This password reset link is incomplete. Request a new link from the sign-in page.
                </p>
                <Link className="checkout-primary checkout-link-button" to="/login">
                  Return to sign in
                </Link>
              </>
            ) : message ? (
              <>
                <p className="checkout-message is-success" role="status">
                  {message} You can now sign in with your new password.
                </p>
                <Link className="checkout-primary checkout-link-button" to="/login">
                  Sign in
                </Link>
              </>
            ) : (
              <form className="checkout-form" onSubmit={handleSubmit}>
                <label className="form-wide">
                  New password
                  <PasswordInput
                    name="password"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </label>
                <label className="form-wide">
                  Confirm new password
                  <PasswordInput
                    name="password_confirmation"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    value={passwordConfirmation}
                    onChange={(event) => setPasswordConfirmation(event.target.value)}
                  />
                </label>
                {error && (
                  <p className="checkout-message is-error form-wide" role="alert">
                    {error}
                  </p>
                )}
                <button
                  className="checkout-primary form-wide"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Resetting password…" : "Reset password"}
                </button>
              </form>
            )}
          </section>
        </div>
      </main>
      <StoreFooter />
    </>
  );
}
