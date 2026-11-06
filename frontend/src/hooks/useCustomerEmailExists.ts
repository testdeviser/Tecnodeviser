import { useEffect, useState } from "react";
import { checkCustomerEmailExists } from "../api/auth";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type CustomerEmailStatus =
  | "idle"
  | "checking"
  | "exists"
  | "available"
  | "error";

export const useCustomerEmailExists = (email: string) => {
  const [result, setResult] = useState<{
    email: string;
    status: CustomerEmailStatus;
  } | null>(null);
  const normalizedEmail = email.trim().toLowerCase();
  const isValidEmail = emailPattern.test(normalizedEmail);

  useEffect(() => {
    if (!isValidEmail) return;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      setResult({ email: normalizedEmail, status: "checking" });
      checkCustomerEmailExists(normalizedEmail, controller.signal)
        .then((exists) =>
          setResult({
            email: normalizedEmail,
            status: exists ? "exists" : "available",
          }),
        )
        .catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") return;
          setResult({ email: normalizedEmail, status: "error" });
        });
    }, 400);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [isValidEmail, normalizedEmail]);

  if (!isValidEmail) return "idle";
  if (result?.email !== normalizedEmail) return "checking";
  return result.status;
};
