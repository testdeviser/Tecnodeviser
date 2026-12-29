import { useRef, useState } from "react";
import { getCustomerSession } from "../api/auth.ts";
import {
  createProductPurchaseOrder,
  verifyProductPurchase,
  type ProductPurchaseVerification,
  type RazorpayPaymentResponse,
} from "../api/payments.ts";
import { loadRazorpayCheckout } from "../utils/razorpay.ts";

export const useCartPayment = (refreshCart: () => Promise<void>, initialResult: ProductPurchaseVerification | null = null) => {
  const locked = useRef(false);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [paymentPending, setPaymentPending] = useState(false);
  const [paymentResult, setPaymentResult] = useState<ProductPurchaseVerification | null>(initialResult);

  const startPayment = async (expectedTotal: number, currency: "INR" | "USD") => {
    if (locked.current) return;
    const session = getCustomerSession();
    if (!session) {
      setPaymentError("Please sign in again to continue to payment.");
      return;
    }
    locked.current = true;
    setIsPaying(true);
    setPaymentError("");
    setPaymentMessage("Opening secure Razorpay payment…");
    const unlock = () => {
      locked.current = false;
      setIsPaying(false);
    };

    try {
      const Razorpay = await loadRazorpayCheckout();
      const order = await createProductPurchaseOrder({ checkout_cart: true, currency });
      if (order.currency !== currency || order.amount !== Math.round(expectedTotal * 100)) {
        await refreshCart();
        throw new Error("Your cart total changed. Review the updated amount and click Pay again.");
      }

      let verificationStarted = false;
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
          if (verificationStarted) return;
          verificationStarted = true;
          setPaymentError("");
          setPaymentMessage("Verifying your payment and issuing your licenses…");
          try {
            const result = await verifyProductPurchase(payment);
            setPaymentResult(result);
            setPaymentMessage("");
            // A cart refresh failure must not turn a verified payment into a failed payment.
            void refreshCart();
          } catch (error) {
            setPaymentPending(true);
            setPaymentError(error instanceof Error ? error.message : "Payment verification is pending.");
            setPaymentMessage("");
          } finally {
            // Keep this cart locked after the gateway reports success, even if verification is pending.
            setIsPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            if (verificationStarted) return;
            setPaymentMessage("Payment window closed. You can click Pay when you are ready.");
            unlock();
          },
        },
        theme: { color: "#217eb9" },
      });
      checkout.on("payment.failed", () => {
        if (verificationStarted) return;
        setPaymentError("Payment failed. Try another payment method in the payment window, or close it to try again.");
        setPaymentMessage("");
      });
      checkout.open();
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : "Unable to open payment. Please try again.");
      setPaymentMessage("");
      unlock();
    }
  };

  return { startPayment, isPaying, paymentMessage, paymentError, paymentPending, paymentResult };
};
