import "./storeStyles";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  FileDown,
  KeyRound,
  LogOut,
  Mail,
  ReceiptText,
  RefreshCw,
  Search,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import {
  validateCustomerSession,
  getCustomerPurchases,
  createLicenseRenewalOrder,
  verifyLicenseRenewal,
  logoutCustomer,
  // downloadPurchasePdf,
  downloadPurchasedProduct,
  downloadPurchaseInvoice,
  updateCustomerProfile,
  type Customer,
  type CustomerLicense,
  type CustomerPurchase,
} from "../api/auth";
import { getProjectPlans } from "../api/plans";
import { usePricingCurrency } from "../context/PricingCurrencyContext";
import { loadRazorpayCheckout } from "../utils/razorpay";
import type { RazorpayPaymentResponse } from "../api/payments";
import BuySellHeader from "./BuySellNew/components/BuySellHeader";
import StoreFooter from "../components/StoreFooter/StoreFooter";
import CountryPhoneInput from "../components/CountryPhoneInput";
import { countries, internationalPhone } from "../data/phoneCountries";
import { copyToClipboard } from "../utils/clipboard";
import "./CustomerDashboard.css";
import "./store-account.css";

const DOCUMENTATION_PDF_PATH = "/documentation/techno-deviser-documentation.pdf";

/** The Products page's shell: glass header, soft background and store fonts. */
function AccountPage({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="bsc bsl bsac">
        <div className="bsc-bg" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="bsp bsp-contents">
          <BuySellHeader />
        </div>
        {children}
      </div>
      <StoreFooter />
    </>
  );
}

function ProfilePhoneField({ number }: { number: string | null }) {
  const phone = (number ?? "").replace(/[^\d+]/g, "");
  const country = countries.filter(({ dialCode }) => phone.startsWith(dialCode))
    .sort((a, b) => b.dialCode.length - a.dialCode.length
      || Number(["US", "GB"].includes(b.code)) - Number(["US", "GB"].includes(a.code)))[0];
  const [countryCode, setCountryCode] = useState(country?.code ?? "IN");

  return (
    <>
      <input type="hidden" name="phone_country" value={countryCode} />
      <CountryPhoneInput
        countryCode={countryCode}
        onCountryChange={setCountryCode}
        defaultValue={country ? phone.slice(country.dialCode.length) : number ?? ""}
        name="mobile_number"
        label="Mobile Number"
        placeholder="Your Mobile Number"
        required={false}
      />
    </>
  );
}

const isPaid = (status: string) =>
  ["paid", "completed", "success", "active"].includes(status.toLowerCase());

const isPending = (status: string) =>
  ["pending", "created"].includes(status.toLowerCase());

const isActiveLicense = (license?: CustomerLicense | null) => {
  if (!license || license.status.toLowerCase() !== "active") return false;
  if (!license.expires_at) return true;

  const expiry = new Date(license.expires_at).getTime();
  return !Number.isNaN(expiry) && expiry > Date.now();
};

const formatDate = (value: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

const formatPrice = (amount: number, currency: string) => {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
    }).format(amount);
  } catch {
    return `${amount} ${currency}`;
  }
};

const getStatusType = (status: string) => {
  if (isPaid(status)) return "paid";
  if (isPending(status)) return "pending";
  return "other";
};

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const { currency, verified } = usePricingCurrency();
  const renewalLocked = useRef(false);
  const [renewingId, setRenewingId] = useState<number | null>(null);
  const [searchParams] = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const activeTab = requestedTab === "transactions" || requestedTab === "profile" || requestedTab === "settings"
    ? requestedTab
    : "purchases";

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [purchases, setPurchases] = useState<CustomerPurchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [copiedId, setCopiedId] = useState<number | string | null>(null);
  // const [downloadingId, setDownloadingId] = useState<number | string | null>(null);
  const [downloadingProductId, setDownloadingProductId] = useState<number | string | null>(null);
  const [downloadingInvoiceId, setDownloadingInvoiceId] = useState<number | null>(null);
  const [notice, setNotice] = useState<string>("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileStatus, setProfileStatus] = useState<{ error: boolean; message: string } | null>(null);

  useEffect(() => {
    setSearch("");
    setFilter("all");
  }, [activeTab]);

  useEffect(() => {
    let active = true;

    const initializeDashboard = async () => {
      const session = await validateCustomerSession();

      if (!active) return;

      if (!session) {
        // Come back to the same tab after signing in.
        const returnTo = `/account/dashboard${window.location.search}`;
        navigate(`/login?returnTo=${encodeURIComponent(returnTo)}`, { replace: true });
        return;
      }

      setCustomer(session.user);

      try {
        const result = await getCustomerPurchases();
        if (active) {
          setPurchases(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load purchases.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void initializeDashboard();

    return () => {
      active = false;
    };
  }, [navigate]);

  const refreshPurchases = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getCustomerPurchases();
      setPurchases(result);
      setNotice("Purchases and licenses refreshed successfully.");
      setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load purchases.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutCustomer();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const handleRenew = async (license: CustomerLicense) => {
    if (!license.renewal || !currency || !verified || renewalLocked.current) return;
    renewalLocked.current = true;
    setRenewingId(license.id);
    setError("");
    const unlock = () => { renewalLocked.current = false; setRenewingId(null); };
    try {
      const plans = await getProjectPlans(license.renewal.project_id);
      const plan = plans.find((item) => item.id === license.renewal!.plan_id);
      const rawPrice = currency === "USD" ? plan?.plan_price_usd : plan?.plan_price;
      if (!plan || rawPrice == null || rawPrice.trim() === "" || !Number.isFinite(Number(rawPrice)) || Number(rawPrice) <= 0) {
        throw new Error("The current plan cannot be renewed at this price. Please contact support.");
      }
      if (!window.confirm(`Renew ${plan.plan_name} for ${formatPrice(Number(rawPrice), currency)} for ${plan.plan_duration} days?`)) { unlock(); return; }
      const Razorpay = await loadRazorpayCheckout();
      const order = await createLicenseRenewalOrder(license.id, currency);
      if (order.currency !== currency || order.amount !== Math.round(Number(rawPrice) * 100)) {
        throw new Error("The renewal price changed. Please review it and try again.");
      }
      let verificationStarted = false;
      const checkout = new Razorpay({
        key: order.key_id, order_id: order.order_id, amount: order.amount, currency: order.currency,
        name: order.name, description: order.description,
        prefill: { name: customer?.full_name, email: customer?.email, contact: customer?.mobile_number ?? "" },
        handler: async (payment: RazorpayPaymentResponse) => {
          if (verificationStarted) return;
          verificationStarted = true;
          try {
            const result = await verifyLicenseRenewal(license.id, payment);
            if (!result.ok || result.status !== "renewed") {
              setError(result.message || "Payment received; renewal confirmation is pending. Please check again later.");
              return;
            }
            setNotice("Your license was renewed successfully.");
            unlock();
            void getCustomerPurchases().then(setPurchases).catch(() => setError("Renewal succeeded, but the dashboard could not refresh. Reload the page to see the updated expiry."));
          } catch {
            setError("Payment received; renewal confirmation is pending. Please check your dashboard later before trying again.");
          }
        },
        modal: { ondismiss: () => { if (!verificationStarted) unlock(); } },
        theme: { color: "#217eb9" },
      });
      checkout.on("payment.failed", () => setError("Payment failed. Try again or close the payment window."));
      checkout.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to start renewal.");
      unlock();
    }
  };

  const handleCopyCode = async (id: number | string, code: string) => {
    await copyToClipboard(code);
    setCopiedId(id);
    setNotice("Purchase code copied to clipboard!");
    setTimeout(() => {
      setCopiedId(null);
      setNotice("");
    }, 2500);
  };

  /* PDF certificate download is temporarily disabled. Restore with its button, import, and state.
  const handleDownloadPdf = async (purchase: CustomerPurchase) => {
    setDownloadingId(purchase.id);
    setError("");
    try {
      const sanitizedName = purchase.product_name
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "-");
      const filename = `${sanitizedName}-license-certificate.pdf`;
      await downloadPurchasePdf(purchase.id, filename, purchase.purchase_item_id);
      setNotice("License certificate PDF downloaded successfully.");
      setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to download license certificate PDF.",
      );
    } finally {
      setDownloadingId(null);
    }
  };
  */

  const handleDownloadInvoice = async (purchase: CustomerPurchase) => {
    if (!purchase.invoice) return;
    setDownloadingInvoiceId(purchase.invoice.order_id);
    setError("");
    try {
      await downloadPurchaseInvoice(purchase.invoice.order_id, purchase.invoice.filename);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to download invoice PDF.");
    } finally {
      setDownloadingInvoiceId(null);
    }
  };

  const handleDownloadProduct = async (purchase: CustomerPurchase) => {
    if (!purchase.download?.available) return;

    setDownloadingProductId(purchase.id);
    setError("");
    try {
      await downloadPurchasedProduct(purchase.id, purchase.download.filename, purchase.purchase_item_id);
      setNotice(`${purchase.product_name} downloaded successfully.`);
      setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to download the product.");
    } finally {
      setDownloadingProductId(null);
    }
  };

  const handleSaveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (savingProfile) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const password = String(data.get("password") ?? "");
    const confirmation = String(data.get("password_confirmation") ?? "");
    setProfileStatus(null);

    if (password !== confirmation) {
      setProfileStatus({ error: true, message: "The passwords do not match." });
      return;
    }

    setSavingProfile(true);
    try {
      const user = await updateCustomerProfile({
        full_name: field("full_name"),
        mobile_number: field("mobile_number") ? internationalPhone(field("phone_country"), field("mobile_number")) : "",
        business_name: field("business_name"),
        ...(password ? { password, password_confirmation: confirmation } : {}),
      });
      form.reset();
      setCustomer(user);
      setProfileStatus({ error: false, message: "Profile updated successfully." });
    } catch (err) {
      setProfileStatus({ error: true, message: err instanceof Error ? err.message : "Unable to update your profile." });
    } finally {
      setSavingProfile(false);
    }
  };

  const totalPurchases = purchases.length;
  const activeLicenses = purchases.filter((p) => isActiveLicense(p.license));

  const filteredPurchases = purchases.filter((purchase) => {
    const keyword = search.toLowerCase();
    const matchesSearch =
      purchase.product_name.toLowerCase().includes(keyword) ||
      purchase.order_id.toLowerCase().includes(keyword) ||
      (purchase.licenses ?? (purchase.license ? [purchase.license] : [])).some((license) => license.key?.toLowerCase().includes(keyword));

    const matchesFilter =
      filter === "all" ||
      (filter === "licensed" && isActiveLicense(purchase.license)) ||
      getStatusType(purchase.status) === filter;

    return matchesSearch && matchesFilter;
  });

  // The views share the existing order data; only the purchase view hides unpaid orders.
  const displayedPurchases = activeTab === "purchases"
    ? filteredPurchases.filter((purchase) => isPaid(purchase.status))
    : filteredPurchases;

  if (!customer) {
    return (
      <AccountPage>
        <main className="customer-dashboard" role="status" aria-label="Loading your customer account" aria-busy="true">
          <div className="account-shell account-skeleton" aria-hidden="true">
            <div className="account-skeleton-line account-skeleton-breadcrumb" />
            <div className="account-skeleton-heading">
              <div><div className="account-skeleton-line account-skeleton-eyebrow" /><div className="account-skeleton-line account-skeleton-title" /><div className="account-skeleton-line account-skeleton-description" /></div>
              <div className="account-skeleton-line account-skeleton-button" />
            </div>
            <div className="account-welcome account-skeleton-welcome">
              <div className="account-identity"><div className="account-skeleton-line account-skeleton-avatar" /><div><div className="account-skeleton-line account-skeleton-short" /><div className="account-skeleton-line account-skeleton-name" /><div className="account-skeleton-line account-skeleton-email" /></div></div>
              <div className="account-skeleton-stats"><div className="account-skeleton-line account-skeleton-stat" /><div className="account-skeleton-line account-skeleton-stat" /></div>
            </div>
            <div className="account-skeleton-tabs"><div className="account-skeleton-line account-skeleton-tab" /><div className="account-skeleton-line account-skeleton-tab" /><div className="account-skeleton-line account-skeleton-tab" /></div>
            <div className="account-skeleton-content"><div className="account-skeleton-line account-skeleton-name" /><div className="account-skeleton-line account-skeleton-description" /><div className="account-skeleton-row" /><div className="account-skeleton-row" /></div>
          </div>
        </main>
      </AccountPage>
    );
  }

  return (
    <AccountPage>
      <main className="customer-dashboard">
        <div className="account-shell">
          <nav className="account-breadcrumb" aria-label="Breadcrumb">
            <Link to="/products">Store</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">My Account</span>
          </nav>

          <header className="dashboard-header">
            <span className="bsl-kicker">Your personal space</span>
            <h1 className="h1">My <span className="grad-text">Account</span></h1>
            <p className="lead">Your products, licenses, and account details. All in one place.</p>
          </header>

          <section className="account-welcome" aria-label="Account overview">
            <div className="account-identity">
              <div className="user-avatar" aria-hidden="true">
                {customer.full_name.charAt(0).toUpperCase()}
              </div>
              <div className="account-user-details">
                <span className="account-welcome-label">Welcome back,</span>
                <h2>{customer.full_name}</h2>
                <p><Mail size={14} aria-hidden="true" />{customer.email}</p>
              </div>
            </div>
            <div className="account-overview">
              <div className="account-stat">
                <ShoppingBag size={20} aria-hidden="true" />
                <div><strong>{totalPurchases}</strong><span>Purchases</span></div>
              </div>
              <div className="account-stat">
                <KeyRound size={20} aria-hidden="true" />
                <div><strong>{activeLicenses.length}</strong><span>Active licenses</span></div>
              </div>
            </div>
          </section>

          <div className="account-navigation">
            <nav className="account-tabs" aria-label="Customer account navigation">
              <Link
                to="?tab=purchases"
                className={`sidebar-nav-btn ${activeTab === "purchases" ? "active" : ""}`}
                aria-current={activeTab === "purchases" ? "page" : undefined}
              >
                <ShoppingBag className="nav-icon" aria-hidden="true" />
                <span>My Purchases</span><span className="account-tab-count">{purchases.filter((purchase) => isPaid(purchase.status)).length}</span>
              </Link>
              <Link
                to="?tab=transactions"
                className={`sidebar-nav-btn ${activeTab === "transactions" ? "active" : ""}`}
                aria-current={activeTab === "transactions" ? "page" : undefined}
              >
                <ReceiptText className="nav-icon" aria-hidden="true" />
                <span>Transaction History</span>
              </Link>
              <Link
                to="?tab=profile"
                className={`sidebar-nav-btn ${activeTab === "profile" ? "active" : ""}`}
                aria-current={activeTab === "profile" ? "page" : undefined}
              >
                <UserRound className="nav-icon" aria-hidden="true" />
                <span>My Profile</span>
              </Link>
            </nav>
            <div className="account-nav-actions">
              <a
                href={DOCUMENTATION_PDF_PATH}
                download="techno-deviser-documentation.pdf"
                className="account-documentation"
              >
                <FileDown className="nav-icon" aria-hidden="true" />
                <span>Documentation</span>
              </a>
              <Link to="/products" className="account-store-link">
                Explore Products <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="dashboard-main">

            {notice && (
              <div className="dashboard-notice" role="status">
                ✓ {notice}
              </div>
            )}

            {error && (
              <div className="dashboard-error" role="alert">
                ✕ {error}
              </div>
            )}

            {/* Purchase and transaction views use the same existing order data. */}
            {(activeTab === "purchases" || activeTab === "transactions") && (
              <section className={`purchase-section ${activeTab === "transactions" ? "transaction-section" : ""}`}>
                <div className="section-header">
                  <div>
                    <h2>{activeTab === "transactions" ? "Transaction History" : "My Purchases"}</h2>
                    <p>
                      {activeTab === "transactions"
                        ? "View all your orders, payment details, and transaction statuses."
                        : "Access your paid purchases, copy purchase codes, and download your products."}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="refresh-button"
                    onClick={refreshPurchases}
                    disabled={loading}
                  >
                    <RefreshCw size={15} aria-hidden="true" />
                    {loading ? "Refreshing…" : "Refresh Orders"}
                  </button>
                </div>

                <div className="purchase-toolbar">
                  <label className="purchase-search">
                    <Search size={18} aria-hidden="true" />
                    <span className="account-sr-only">Search purchases</span>
                    <input
                      type="search"
                      placeholder={activeTab === "transactions" ? "Search by product or order ID…" : "Search by product, order ID, or purchase code…"}
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                    />
                  </label>

                  <span className="bsl-select">
                    <select
                      aria-label="Filter purchases by status"
                      value={filter}
                      onChange={(event) => setFilter(event.target.value)}
                    >
                      <option value="all">{activeTab === "transactions" ? "All Orders" : "All Purchases"}</option>
                      {activeTab === "purchases" && <option value="licensed">With Active License</option>}
                      <option value="paid">Completed</option>
                      {activeTab === "transactions" && <option value="pending">Pending</option>}
                    </select>
                    <ChevronDown aria-hidden="true" />
                  </span>
                </div>

                {loading ? (
                  <div className="dashboard-empty">
                    Loading your purchases &amp; licenses…
                  </div>
                ) : displayedPurchases.length === 0 ? (
                  <div className="dashboard-empty">
                    <div className="empty-icon"><ShoppingBag size={30} strokeWidth={1.5} aria-hidden="true" /></div>
                    <h3>{activeTab === "transactions" ? "No transactions found" : "No purchases found"}</h3>
                    <p>{activeTab === "transactions" ? "Your order and payment history will appear here. Try another search or status filter." : "Your paid purchases and software license keys will appear here after checkout."}</p>
                    <Link to="/products" className="browse-button">Browse Available Products</Link>
                  </div>
                ) : (
                  <div className="purchase-table-wrapper">
                    <table className="purchase-table" role="table">
                      <thead role="rowgroup">
                        <tr role="row">
                          <th role="columnheader">Product &amp; Plan</th>
                          {activeTab === "purchases" && <th role="columnheader">Purchase Code / License</th>}
                          <th role="columnheader">Order ID</th>
                          <th role="columnheader">Date</th>
                          <th role="columnheader">Qty</th>
                          <th role="columnheader">Amount</th>
                          <th role="columnheader">Status</th>
                          {activeTab === "transactions" && <th role="columnheader">Invoice</th>}
                          {activeTab === "purchases" && <th role="columnheader">Actions</th>}
                        </tr>
                      </thead>

                      <tbody role="rowgroup">
                        {displayedPurchases.map((purchase) => (
                          <tr key={purchase.id} role="row">
                            <td role="cell">
                              <strong>{purchase.product_name}</strong>
                              {purchase.plan_name && (
                                <div className="plan-badge">{purchase.plan_name}</div>
                              )}
                            </td>

                            {activeTab === "purchases" && <td role="cell" data-label="Purchase Code / License" className="license-cell">
                              {(purchase.licenses?.length ? purchase.licenses : purchase.license ? [purchase.license] : []).length ? (
                                <div className="license-list">
                                {(purchase.licenses?.length ? purchase.licenses : purchase.license ? [purchase.license] : []).map((license) => (
                                  <div key={license.id}>
                                  <div className="table-license-box">
                                    <code className="license-code">{license.key}</code>
                                    <button type="button" className="inline-copy-btn" onClick={() => handleCopyCode(license.id, license.key)} title="Copy Purchase Code">
                                      {copiedId === license.id ? "✓ Copied" : "Copy"}
                                    </button>
                                  </div>
                                  {license.renewal && (license.renewal.activated ? (
                                    <button type="button" className="inline-copy-btn" disabled={renewingId !== null || !currency || !verified} onClick={() => void handleRenew(license)}>
                                      {renewingId === license.id ? "Preparing renewal…" : "Renew plan"}
                                    </button>
                                  ) : <span className="no-license-hint">Activate a website before renewing.</span>)}
                                  </div>
                                ))}
                                </div>
                              ) : (
                                <span className="no-license-hint">{isPending(purchase.status) ? "Pending payment" : "No license issued"}</span>
                              )}
                            </td>}

                            <td role="cell" data-label="Order ID" className="order-id">
                              <div>
                                <div>{purchase.order_id}</div>
                                {purchase.payment_id && (
                                  <small className="payment-id">{purchase.payment_id}</small>
                                )}
                              </div>
                            </td>

                            <td role="cell" data-label="Date" className="purchase-date">{formatDate(purchase.paid_at || purchase.created_at)}</td>

                            <td role="cell" data-label="Qty">{purchase.quantity ?? 1}</td>

                            <td role="cell" data-label="Amount" className="amount-cell">
                              {formatPrice(purchase.amount, purchase.currency)}
                              {purchase.amount_is_allocated && <span title="Share of the order total, allocated proportionally across products"> (allocated)</span>}
                            </td>

                            <td role="cell" data-label="Status">
                              <span className={`status-badge ${getStatusType(purchase.status)}`}>
                                {purchase.status || "Unknown"}
                              </span>
                            </td>

                            {activeTab === "transactions" && <td role="cell" className="action-cell">
                              {isPaid(purchase.status) && purchase.invoice ? (
                                <button
                                  type="button"
                                  className="download-pdf-btn"
                                  disabled={downloadingInvoiceId !== null}
                                  onClick={() => void handleDownloadInvoice(purchase)}
                                  title="Download the complete order invoice"
                                >
                                  <FileDown size={14} aria-hidden="true" />
                                  {downloadingInvoiceId === purchase.invoice.order_id ? "Downloading…" : "Download Invoice PDF"}
                                </button>
                              ) : <span className="action-disabled">—</span>}
                            </td>}

                            {activeTab === "purchases" && <td role="cell" className="action-cell">
                              {purchase.license || purchase.download?.available ? (
                                <div className="download-actions">
                                  {purchase.download?.available && (
                                    <button
                                      type="button"
                                      className="download-product-btn"
                                      onClick={() => handleDownloadProduct(purchase)}
                                      disabled={downloadingProductId === purchase.id}
                                      title={`Download ${purchase.download.filename}`}
                                    >
                                      <FileDown size={15} aria-hidden="true" />
                                      {downloadingProductId === purchase.id ? "Downloading…" : "Download Product"}
                                    </button>
                                  )}
                                  {/* PDF certificate button temporarily disabled.
                                  {purchase.license && (
                                    <button
                                      type="button"
                                      className="download-pdf-btn"
                                      onClick={() => handleDownloadPdf(purchase)}
                                      disabled={downloadingId === purchase.id}
                                      title="Download official PDF certificate"
                                    >
                                      {downloadingId === purchase.id ? (
                                        "Generating…"
                                      ) : (
                                        <><span>📥</span> PDF Certificate</>
                                      )}
                                    </button>
                                  )}
                                  */}
                                </div>
                              ) : (
                                <span className="action-disabled">—</span>
                              )}
                            </td>}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {activeTab === "settings" && (
              <section className="account-settings" aria-labelledby="account-settings-title">
                <div className="settings-header">
                  <h2 id="account-settings-title">Settings</h2>
                </div>
                <div className="settings-body">
                  <section className="settings-card" aria-labelledby="settings-signout-title">
                    <h3 id="settings-signout-title">Sign Out</h3>
                    <p>Sign out from your account on this device.</p>
                    <button
                      type="button"
                      className="settings-signout-button"
                      onClick={handleLogout}
                    >
                      <LogOut size={15} aria-hidden="true" />
                      Sign Out
                    </button>
                  </section>
                  <section className="settings-card settings-danger" aria-labelledby="settings-delete-title">
                    <h3 id="settings-delete-title">Delete Account</h3>
                    <p>Permanently delete your account and all associated data. This action cannot be undone.</p>
                    <button
                      type="button"
                      className="settings-delete-button"
                      disabled
                      aria-describedby="account-deletion-availability"
                    >
                      Delete Account
                    </button>
                    <p className="settings-availability" id="account-deletion-availability">Account deletion is currently unavailable.</p>
                  </section>
                </div>
              </section>
            )}

            {/* VIEW 3: PROFILE INFORMATION */}
            {activeTab === "profile" && (
              <section className="profile-section">
                <h2>My Profile</h2>
                <p className="profile-description">
                  Information associated with your purchases and software licenses.
                </p>

                <form key={JSON.stringify(customer)} onSubmit={handleSaveProfile} aria-busy={savingProfile}>
                  <fieldset className="profile-fields" disabled={savingProfile}>
                    <legend className="account-sr-only">Profile details</legend>
                    <div className="profile-grid">
                      {([
                        ["full_name", "Full Name*", "text", "name", "Your full name"],
                        ["email", "Email Address*", "email", "email", "Your email address"],
                        ["mobile_number", "Mobile Number*", "tel", "tel", "Your mobile number"],
                        ["business_name", "Business Name*", "text", "organization", "Your business name"],
                      ] as const).map(([name, label, type, autoComplete, placeholder]) => (
                        <div key={name} className={name === "mobile_number" ? "profile-phone-field" : undefined}>
                          {name === "mobile_number" ? <ProfilePhoneField number={customer.mobile_number} /> : <>
                          <label htmlFor={`profile-${name}`}>{label}</label>
                          <input
                            id={`profile-${name}`}
                            name={name}
                            type={type}
                            autoComplete={autoComplete}
                            defaultValue={customer[name] ?? ""}
                            readOnly={name === "email"}
                            required={name === "full_name"}
                            placeholder={placeholder}
                          />
                          </>}
                        </div>
                      ))}
                    </div>
                    <p className="profile-password-note">Change password <span>(optional — leave blank to keep your current password)</span></p>
                    <div className="profile-grid profile-password-grid">
                      <div>
                        <label htmlFor="profile-password">New Password*</label>
                        <input id="profile-password" name="password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" />
                      </div>
                      <div>
                        <label htmlFor="profile-password-confirmation">Confirm New Password*</label>
                        <input id="profile-password-confirmation" name="password_confirmation" type="password" autoComplete="new-password" minLength={8} placeholder="Repeat new password" />
                      </div>
                    </div>
                    <div className="profile-form-actions">
                      <button type="submit" className="profile-save-button" disabled={savingProfile}>
                        {savingProfile ? "Saving…" : "Save Changes"}
                      </button>
                      {profileStatus && (
                        <p className={`profile-feedback ${profileStatus.error ? "is-error" : ""}`} role={profileStatus.error ? "alert" : "status"}>
                          {profileStatus.message}
                        </p>
                      )}
                    </div>
                  </fieldset>
                </form>
              </section>
            )}
          </div>
          {/* <div className="account-help">
            <div><span className="account-help-icon"><ShoppingCart size={20} aria-hidden="true" /></span><p>Ready for your next project? <span>Find something great in our store.</span></p></div>
            <Link to="/products">Browse Products <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div> */}
        </div>
      </main>
    </AccountPage>
  );
}
