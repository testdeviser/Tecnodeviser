import { useEffect, useState } from "react";
import {
  authenticateCustomerWithFacebook,
  type CustomerSession,
} from "../api/auth";

interface FacebookAuthResponse {
  authResponse?: {
    accessToken: string;
  };
}

interface FacebookSdk {
  init: (options: {
    appId: string;
    cookie: boolean;
    xfbml: boolean;
    version: string;
  }) => void;
  login: (
    callback: (response: FacebookAuthResponse) => void,
    options: { scope: string; return_scopes: boolean },
  ) => void;
}

declare global {
  interface Window {
    FB?: FacebookSdk;
    fbAsyncInit?: () => void;
  }
}

const facebookAppId = import.meta.env.VITE_FACEBOOK_APP_ID as string | undefined;
const facebookGraphVersion =
  (import.meta.env.VITE_FACEBOOK_GRAPH_VERSION as string | undefined) ?? "v26.0";
let facebookSdkPromise: Promise<FacebookSdk> | null = null;

const initializeFacebookSdk = () => {
  if (!facebookAppId) {
    return Promise.reject(new Error("Facebook Login is not configured."));
  }

  if (window.FB) {
    window.FB.init({
      appId: facebookAppId,
      cookie: false,
      xfbml: false,
      version: facebookGraphVersion,
    });
    return Promise.resolve(window.FB);
  }

  if (facebookSdkPromise) return facebookSdkPromise;

  facebookSdkPromise = new Promise<FacebookSdk>((resolve, reject) => {
    window.fbAsyncInit = () => {
      if (!window.FB) {
        reject(new Error("Facebook Login did not load correctly."));
        return;
      }

      window.FB.init({
        appId: facebookAppId,
        cookie: false,
        xfbml: false,
        version: facebookGraphVersion,
      });
      resolve(window.FB);
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-facebook-sdk="true"]',
    );

    if (existingScript) return;

    const script = document.createElement("script");
    script.src = "https://connect.facebook.net/en_US/sdk.js";
    script.async = true;
    script.defer = true;
    script.crossOrigin = "anonymous";
    script.dataset.facebookSdk = "true";
    script.addEventListener(
      "error",
      () => {
        facebookSdkPromise = null;
        reject(new Error("Unable to load Facebook Login. Please try again."));
      },
      { once: true },
    );
    document.body.appendChild(script);
  });

  return facebookSdkPromise;
};

interface FacebookAuthButtonProps {
  mode: "login" | "register";
  disabled?: boolean;
  onAuthenticated: (session: CustomerSession) => void;
  onError: (message: string) => void;
}

export default function FacebookAuthButton({
  mode,
  disabled = false,
  onAuthenticated,
  onError,
}: FacebookAuthButtonProps) {
  const [facebookSdk, setFacebookSdk] = useState<FacebookSdk | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    initializeFacebookSdk()
      .then((sdk) => {
        if (isMounted) setFacebookSdk(sdk);
      })
      .catch((error: unknown) => {
        if (isMounted) {
          onError(error instanceof Error ? error.message : "Unable to load Facebook Login.");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [onError]);

  const authenticate = () => {
    if (!facebookSdk || isSubmitting) return;

    onError("");
    facebookSdk.login(
      (response) => {
        const accessToken = response.authResponse?.accessToken;
        if (!accessToken) {
          onError("Facebook sign-in was cancelled or not authorized.");
          return;
        }

        setIsSubmitting(true);
        authenticateCustomerWithFacebook({ access_token: accessToken })
          .then(onAuthenticated)
          .catch((error: unknown) => {
            onError(error instanceof Error ? error.message : "Unable to sign in with Facebook.");
          })
          .finally(() => setIsSubmitting(false));
      },
      { scope: "public_profile,email", return_scopes: true },
    );
  };

  const action = mode === "register" ? "Sign up" : "Continue";

  return (
    <button
      className="facebook-auth-button"
      type="button"
      onClick={authenticate}
      disabled={disabled || !facebookSdk || isSubmitting}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.49 0-1.956.931-1.956 1.887v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"
        />
      </svg>
      <span>
        {isSubmitting
          ? "Connecting to Facebook…"
          : !facebookSdk
            ? "Loading Facebook…"
            : `${action} with Facebook`}
      </span>
    </button>
  );
}
