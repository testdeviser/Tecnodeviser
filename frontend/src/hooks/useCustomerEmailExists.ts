import { useEffect, useState } from "react";
import { checkCustomerEmailExists, checkCustomerRegistrationEmail } from "../api/auth";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type CustomerEmailStatus =
  | "idle"
  | "checking"
  | "exists"
  | "available"
  | "invalid-domain"
  | "error";

export const useCustomerEmailExists = (email: string, checkMx = false, enabled = true) => {
  const [result, setResult] = useState<{
    email: string;
    status: CustomerEmailStatus;
  } | null>(null);
  const normalizedEmail = email.trim().toLowerCase();
  const isValidEmail = emailPattern.test(normalizedEmail);

  useEffect(() => {
    if (!isValidEmail || !enabled) return;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      setResult({ email: normalizedEmail, status: "checking" });
      const check = checkMx
        ? checkCustomerRegistrationEmail(normalizedEmail, controller.signal)
        : checkCustomerEmailExists(normalizedEmail, controller.signal)
          .then((exists) => ({ exists, mx_valid: null }));
      check
        .then(({ exists, mx_valid }) => {
          if (controller.signal.aborted) return;
          setResult({
            email: normalizedEmail,
            status: exists ? "exists"
              : !checkMx || mx_valid === true ? "available"
                : mx_valid === false ? "invalid-domain" : "error",
          });
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted || (error instanceof DOMException && error.name === "AbortError")) return;
          setResult({ email: normalizedEmail, status: "error" });
        });
    }, 400);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [isValidEmail, normalizedEmail, checkMx, enabled]);

  if (!isValidEmail || !enabled) return "idle";
  if (result?.email !== normalizedEmail) return "checking";
  return result.status;
};
