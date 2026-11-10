import { useEffect, useRef, useState } from "react";
import {
  authenticateCustomerWithGoogle,
  type CustomerSession,
} from "../api/auth";

interface GoogleCredentialResponse {
  credential?: string;
}

interface GoogleAccountsId {
  initialize: (options: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
    ux_mode: "popup";
    use_fedcm_for_button: boolean;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: {
      type: "standard";
      theme: "outline";
      size: "large";
      text: "signin_with" | "signup_with";
      shape: "rectangular";
      logo_alignment: "left";
      width: number;
    },
  ) => void;
}

interface GoogleIdentitySdk {
  accounts: {
    id: GoogleAccountsId;
  };
}

declare global {
  interface Window {
    google?: GoogleIdentitySdk;
  }
}

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
let googleSdkPromise: Promise<GoogleIdentitySdk> | null = null;

const loadGoogleIdentitySdk = () => {
  if (!googleClientId) {
    return Promise.reject(new Error("Google Sign-In is not configured."));
  }

  if (window.google) return Promise.resolve(window.google);
  if (googleSdkPromise) return googleSdkPromise;

  googleSdkPromise = new Promise<GoogleIdentitySdk>((resolve, reject) => {
    const resolveSdk = () => {
      if (window.google) {
        resolve(window.google);
      } else {
        googleSdkPromise = null;
        reject(new Error("Google Sign-In did not load correctly."));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-google-identity-sdk="true"]',
    );

    if (existingScript) {
      existingScript.addEventListener("load", resolveSdk, { once: true });
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Unable to load Google Sign-In. Please try again.")),
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.dataset.googleIdentitySdk = "true";
    script.addEventListener("load", resolveSdk, { once: true });
    script.addEventListener(
      "error",
      () => {
        googleSdkPromise = null;
        reject(new Error("Unable to load Google Sign-In. Please try again."));
      },
      { once: true },
    );
    document.head.appendChild(script);
  });

  return googleSdkPromise;
};

interface GoogleAuthButtonProps {
  mode: "login" | "register";
  disabled?: boolean;
  onAuthenticated: (session: CustomerSession) => void;
  onError: (message: string) => void;
}

export default function GoogleAuthButton({
  mode,
  disabled = false,
  onAuthenticated,
  onError,
}: GoogleAuthButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onAuthenticatedRef = useRef(onAuthenticated);
  const onErrorRef = useRef(onError);
  const [googleSdk, setGoogleSdk] = useState<GoogleIdentitySdk | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    onAuthenticatedRef.current = onAuthenticated;
    onErrorRef.current = onError;
  }, [onAuthenticated, onError]);

  useEffect(() => {
    let isMounted = true;

    loadGoogleIdentitySdk()
      .then((sdk) => {
        if (isMounted) setGoogleSdk(sdk);
      })
      .catch((error: unknown) => {
        if (isMounted) {
          onErrorRef.current(
            error instanceof Error ? error.message : "Unable to load Google Sign-In.",
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!googleSdk || !googleClientId) return;

    googleSdk.accounts.id.initialize({
      client_id: googleClientId,
      ux_mode: "popup",
      use_fedcm_for_button: true,
      callback: ({ credential }) => {
        if (!credential) {
          onErrorRef.current("Google sign-in was cancelled or not authorized.");
          return;
        }

        onErrorRef.current("");
        setIsSubmitting(true);
        authenticateCustomerWithGoogle({ credential })
          .then((session) => onAuthenticatedRef.current(session))
          .catch((error: unknown) => {
            onErrorRef.current(
              error instanceof Error ? error.message : "Unable to sign in with Google.",
            );
          })
          .finally(() => setIsSubmitting(false));
      },
    });
  }, [googleSdk]);

  useEffect(() => {
    const container = containerRef.current;
    if (!googleSdk || !container) return;
    let renderedWidth = 0;

    const renderButton = () => {
      const width = Math.min(400, Math.max(200, Math.floor(container.clientWidth)));
      if (width === renderedWidth && container.childElementCount > 0) return;

      renderedWidth = width;
      container.replaceChildren();
      googleSdk.accounts.id.renderButton(container, {
        type: "standard",
        theme: "outline",
        size: "large",
        text: mode === "register" ? "signup_with" : "signin_with",
        shape: "rectangular",
        logo_alignment: "left",
        width,
      });
    };

    renderButton();
    const resizeObserver = new ResizeObserver(renderButton);
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [googleSdk, mode]);

  return (
    <div
      ref={containerRef}
      className={`google-auth-button-container${disabled || isSubmitting ? " is-disabled" : ""}`}
      aria-disabled={disabled || isSubmitting}
      aria-busy={isSubmitting}
      inert={disabled || isSubmitting ? true : undefined}
    >
      {!googleSdk && (
        <span className="google-auth-button-fallback">
          {isSubmitting ? "Connecting to Google…" : "Loading Google…"}
        </span>
      )}
    </div>
  );
}
