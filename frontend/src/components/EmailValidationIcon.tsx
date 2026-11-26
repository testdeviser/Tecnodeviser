import { Check, LoaderCircle, X } from "lucide-react";
import type { CustomerEmailStatus } from "../hooks/useCustomerEmailExists";

interface EmailValidationIconProps {
  mode: "login" | "register";
  status: CustomerEmailStatus;
}

const EmailValidationIcon = ({ mode, status }: EmailValidationIconProps) => {
  if (status === "idle" || status === "error") return null;

  if (status === "checking") {
    return (
      <span
        className="email-validation-icon is-checking"
        role="status"
        aria-label="Checking email"
        title="Checking email"
      >
        <LoaderCircle size={19} strokeWidth={2.5} />
      </span>
    );
  }

  const isValid =
    (mode === "login" && status === "exists") ||
    (mode === "register" && status === "available");
  const label = isValid
    ? mode === "login"
      ? "Registered email found"
      : "Email is available and domain has MX records; inbox not verified"
    : mode === "login"
      ? "Email is not registered"
      : status === "invalid-domain"
        ? "No usable MX records found for this email domain"
        : "Email is already registered";

  return (
    <span
      className={`email-validation-icon ${isValid ? "is-valid" : "is-invalid"}`}
      role="status"
      aria-label={label}
      title={label}
    >
      {isValid ? (
        <Check size={19} strokeWidth={3} />
      ) : (
        <X size={19} strokeWidth={3} />
      )}
    </span>
  );
};

export default EmailValidationIcon;
