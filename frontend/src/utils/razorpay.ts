type RazorpayCheckout = {
  open: () => void;
  on: (event: "payment.failed", handler: () => void) => void;
};

type RazorpayConstructor = new (options: Record<string, unknown>) => RazorpayCheckout;
const razorpayWindow = () => window as Window & { Razorpay?: RazorpayConstructor };
let scriptPromise: Promise<RazorpayConstructor> | null = null;

export const loadRazorpayCheckout = (): Promise<RazorpayConstructor> => {
  const existingConstructor = razorpayWindow().Razorpay;
  if (existingConstructor) return Promise.resolve(existingConstructor);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-razorpay-checkout="true"]');
    const script = existing ?? document.createElement("script");
    const fail = () => {
      scriptPromise = null;
      script.remove();
      reject(new Error("Unable to load Razorpay Checkout. Please try again."));
    };
    script.addEventListener("load", () => {
      const Razorpay = razorpayWindow().Razorpay;
      if (Razorpay) resolve(Razorpay);
      else fail();
    }, { once: true });
    script.addEventListener("error", fail, { once: true });
    if (!existing) {
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.dataset.razorpayCheckout = "true";
      document.body.appendChild(script);
    }
  });

  return scriptPromise;
};
