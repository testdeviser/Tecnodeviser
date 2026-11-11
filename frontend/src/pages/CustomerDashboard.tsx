import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FileDown,
  KeyRound,
  ShoppingBag,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import {
  validateCustomerSession,
  getCustomerPurchases,
  logoutCustomer,
  downloadPurchasePdf,
  downloadPurchasedProduct,
  type Customer,
  type CustomerLicense,
  type CustomerPurchase,
} from "../api/auth";
import "./CustomerDashboard.css";

const DOCUMENTATION_PDF_PATH = "/documentation/techno-deviser-documentation.pdf";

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

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [purchases, setPurchases] = useState<CustomerPurchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [activeTab, setActiveTab] = useState<"purchases" | "licenses" | "profile">("purchases");
  const [copiedId, setCopiedId] = useState<number | string | null>(null);
  const [downloadingId, setDownloadingId] = useState<number | string | null>(null);
  const [downloadingProductId, setDownloadingProductId] = useState<number | string | null>(null);
  const [notice, setNotice] = useState<string>("");

  useEffect(() => {
    let active = true;

    const initializeDashboard = async () => {
      const session = await validateCustomerSession();

      if (!active) return;

      if (!session) {
        navigate("/login", { replace: true });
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

  const handleCopyCode = (id: number | string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setNotice("Purchase code copied to clipboard!");
    setTimeout(() => {
      setCopiedId(null);
      setNotice("");
    }, 2500);
  };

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

  const totalPurchases = purchases.length;
  const activeLicenses = purchases.filter((p) => isActiveLicense(p.license));

  const filteredPurchases = purchases.filter((purchase) => {
    const keyword = search.toLowerCase();
    const matchesSearch =
      purchase.product_name.toLowerCase().includes(keyword) ||
      purchase.order_id.toLowerCase().includes(keyword) ||
      (purchase.license?.key && purchase.license.key.toLowerCase().includes(keyword));

    const matchesFilter =
      filter === "all" ||
      (filter === "licensed" && isActiveLicense(purchase.license)) ||
      getStatusType(purchase.status) === filter;

    return matchesSearch && matchesFilter;
  });

  if (!customer) {
    return (
      <div className="dashboard-loading">
        Checking your customer account…
      </div>
    );
  }

  return (
    <div className="customer-dashboard">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <span className="brand-symbol">TD</span>
          <div>
            <strong>Techno Deviser</strong>
            <small>Customer License Portal</small>
          </div>
        </div>

        <nav className="sidebar-navigation" aria-label="Customer account navigation">
          <div className="sidebar-label">YOUR ACCOUNT</div>

          <button
            type="button"
            className={`sidebar-nav-btn ${activeTab === "purchases" ? "active" : ""}`}
            onClick={() => setActiveTab("purchases")}
            aria-current={activeTab === "purchases" ? "page" : undefined}
          >
            <ShoppingBag className="nav-icon" aria-hidden="true" />
            <span>My Purchases ({totalPurchases})</span>
          </button>

          <button
            type="button"
            className={`sidebar-nav-btn ${activeTab === "licenses" ? "active" : ""}`}
            onClick={() => setActiveTab("licenses")}
            aria-current={activeTab === "licenses" ? "page" : undefined}
          >
            <KeyRound className="nav-icon" aria-hidden="true" />
            <span>Issued Licenses ({activeLicenses.length})</span>
          </button>

          <button
            type="button"
            className={`sidebar-nav-btn ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
            aria-current={activeTab === "profile" ? "page" : undefined}
          >
            <UserRound className="nav-icon" aria-hidden="true" />
            <span>Profile</span>
          </button>

          <div className="sidebar-label sidebar-label-spaced">STORE</div>
          <Link to="/products" className="sidebar-nav-btn">
            <ShoppingCart className="nav-icon" aria-hidden="true" />
            <span>Browse Products</span>
          </Link>

          <div className="sidebar-label sidebar-label-spaced">RESOURCES</div>
          <a
            href={DOCUMENTATION_PDF_PATH}
            download="techno-deviser-documentation.pdf"
            className="sidebar-nav-btn"
          >
            <FileDown className="nav-icon" aria-hidden="true" />
            <span>Documentation</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {customer.full_name.charAt(0).toUpperCase()}
            </div>
            <div className="sidebar-user-details">
              <strong>{customer.full_name}</strong>
              <small>{customer.email}</small>
            </div>
          </div>

          <button
            type="button"
            className="dashboard-logout"
            onClick={handleLogout}
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="dashboard-eyebrow">CUSTOMER DASHBOARD</span>
            <h1>Welcome back, {customer.full_name}!</h1>
            <p>
              View your software licenses, download official PDF certificates, and manage orders.
            </p>
          </div>

          <div className="header-avatar" title={customer.full_name}>
            {customer.full_name.charAt(0).toUpperCase()}
          </div>
        </header>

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

        {/* VIEW 1: MY PURCHASES TABLE */}
        {activeTab === "purchases" && (
          <section className="purchase-section">
            <div className="section-header">
              <div>
                <h2>Purchase History &amp; Issued Keys</h2>
                <p>
                  View your orders, copy purchase codes, or download PDF certificates.
                </p>
              </div>

              <button
                type="button"
                className="refresh-button"
                onClick={refreshPurchases}
                disabled={loading}
              >
                {loading ? "Refreshing…" : "Refresh Orders"}
              </button>
            </div>

            <div className="purchase-toolbar">
              <input
                type="search"
                placeholder="Search by product, order ID, or purchase code…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="all">All Orders</option>
                <option value="licensed">With Active License</option>
                <option value="paid">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </div>

            {loading ? (
              <div className="dashboard-empty">
                Loading your purchases &amp; licenses…
              </div>
            ) : filteredPurchases.length === 0 ? (
              <div className="dashboard-empty">
                <div className="empty-icon">📦</div>
                <h3>No purchases found</h3>
                <p>Your purchases and software license keys will appear here after checkout.</p>
                <Link to="/products" className="browse-button">Browse Available Products</Link>
              </div>
            ) : (
              <div className="purchase-table-wrapper">
                <table className="purchase-table">
                  <thead>
                    <tr>
                      <th>Product &amp; Plan</th>
                      <th>Purchase Code / License</th>
                      <th>Order ID</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredPurchases.map((purchase) => (
                      <tr key={purchase.id}>
                        <td>
                          <strong>{purchase.product_name}</strong>
                          {purchase.plan_name && (
                            <div className="plan-badge">{purchase.plan_name}</div>
                          )}
                        </td>

                        <td>
                          {purchase.license?.key ? (
                            <div className="table-license-box">
                              <code className="license-code">{purchase.license.key}</code>
                              <button
                                type="button"
                                className="inline-copy-btn"
                                onClick={() => handleCopyCode(purchase.id, purchase.license!.key)}
                                title="Copy Purchase Code"
                              >
                                {copiedId === purchase.id ? "✓ Copied" : "Copy"}
                              </button>
                            </div>
                          ) : (
                            <span className="no-license-hint">
                              {isPending(purchase.status) ? "Pending payment" : "No license issued"}
                            </span>
                          )}
                        </td>

                        <td className="order-id">
                          <div>{purchase.order_id}</div>
                          {purchase.payment_id && (
                            <small className="payment-id">{purchase.payment_id}</small>
                          )}
                        </td>

                        <td>{formatDate(purchase.paid_at || purchase.created_at)}</td>

                        <td className="amount-cell">
                          {formatPrice(purchase.amount, purchase.currency)}
                        </td>

                        <td>
                          <span className={`status-badge ${getStatusType(purchase.status)}`}>
                            {purchase.status || "Unknown"}
                          </span>
                        </td>

                        <td>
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
                                  {downloadingProductId === purchase.id ? "Downloading…" : "⬇ Download Product"}
                                </button>
                              )}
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
                            </div>
                          ) : (
                            <span className="action-disabled">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* VIEW 2: ACTIVE LICENSES CARD GRID */}
        {activeTab === "licenses" && (
          <section className="licenses-grid-section">
            <div className="section-header" style={{ marginBottom: "20px" }}>
              <div>
                <h2>Active Software Licenses &amp; Purchase Codes</h2>
                <p>
                  Official licenses issued to your account. Use your purchase code to activate software deployments.
                </p>
              </div>

              <button
                type="button"
                className="refresh-button"
                onClick={refreshPurchases}
                disabled={loading}
              >
                Refresh
              </button>
            </div>

            {activeLicenses.length === 0 ? (
              <div className="dashboard-empty" style={{ background: "white", borderRadius: "16px", border: "1px solid #e8edf5" }}>
                <div className="empty-icon">🔑</div>
                <h3>No active licenses yet</h3>
                <p>When you purchase a product, your purchase code and certificate will appear here.</p>
                <Link to="/products" className="browse-button">Browse Software Catalog</Link>
              </div>
            ) : (
              <div className="license-cards-grid">
                {activeLicenses.map((purchase) => {
                  const license = purchase.license!;
                  return (
                    <div className="license-card" key={`card-${purchase.id}`}>
                      <div className="license-card-header">
                        <div>
                          <span className="license-card-tag">{license.license_type.toUpperCase()} LICENSE</span>
                          <h3>{purchase.product_name}</h3>
                          <small className="plan-name-label">{purchase.plan_name || "Standard Plan"}</small>
                        </div>
                        <span className="status-badge paid">Active</span>
                      </div>

                      <div className="purchase-code-card">
                        <span className="code-label">Purchase Code:</span>
                        <div className="code-row">
                          <code className="code-value">{license.key}</code>
                          <button
                            type="button"
                            className="card-copy-btn"
                            onClick={() => handleCopyCode(`card-${purchase.id}`, license.key)}
                          >
                            {copiedId === `card-${purchase.id}` ? "✓ Copied!" : "Copy Code"}
                          </button>
                        </div>
                      </div>

                      <div className="license-meta-grid">
                        <div>
                          <label>Allowed Installs</label>
                          <strong>{license.max_installs ?? 1} Domain / Host</strong>
                        </div>
                        <div>
                          <label>License Validity</label>
                          <strong>{license.expires_at ? formatDate(license.expires_at) : "Lifetime"}</strong>
                        </div>
                        <div>
                          <label>Support Coverage</label>
                          <strong>{license.support_until ? formatDate(license.support_until) : "Standard"}</strong>
                        </div>
                        <div>
                          <label>Order Reference</label>
                          <strong className="order-id">{purchase.order_id}</strong>
                        </div>
                      </div>

                      <div className="license-card-footer">
                        {purchase.download?.available && (
                          <button
                            type="button"
                            className="download-product-card-btn"
                            onClick={() => handleDownloadProduct(purchase)}
                            disabled={downloadingProductId === purchase.id}
                          >
                            {downloadingProductId === purchase.id
                              ? "Downloading Product…"
                              : `⬇ Download ${purchase.download.filename}`}
                          </button>
                        )}
                        <button
                          type="button"
                          className="download-certificate-btn"
                          onClick={() => handleDownloadPdf(purchase)}
                          disabled={downloadingId === purchase.id}
                        >
                          {downloadingId === purchase.id ? (
                            "Generating PDF…"
                          ) : (
                            <>📄 Download License Certificate (PDF)</>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* VIEW 3: PROFILE INFORMATION */}
        {activeTab === "profile" && (
          <section className="profile-section">
            <h2>Customer Account Details</h2>
            <p style={{ color: "#718096", marginBottom: "20px" }}>
              Information associated with your purchases and software licenses.
            </p>

            <div className="profile-grid">
              <div>
                <label>Full Name</label>
                <strong>{customer.full_name}</strong>
              </div>
              <div>
                <label>Email Address</label>
                <strong>{customer.email}</strong>
              </div>
              <div>
                <label>Mobile Number</label>
                <strong>{customer.mobile_number || "Not provided"}</strong>
              </div>
              <div>
                <label>Business Name</label>
                <strong>{customer.business_name || "Individual Licensee"}</strong>
              </div>
              <div>
                <label>Business Email</label>
                <strong>{customer.business_email || "Same as primary email"}</strong>
              </div>
              <div>
                <label>Total Active Licenses</label>
                <strong>{activeLicenses.length} software licenses</strong>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
