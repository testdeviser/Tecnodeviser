import { useEffect, useId, useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Headphones, HelpCircle, Loader2, Receipt, RefreshCw, Send, UserCog, Wrench } from "lucide-react";
import CountryPhoneInput from "../CountryPhoneInput";
import { internationalPhone } from "../../data/phoneCountries";
import { getProjects, type Project } from "../../api/projects.ts";

/**
 * Support request form for the store Support page (/products/support).
 * The customer picks the product, the kind of issue and how urgent it is, then describes it.
 * It sends through the same endpoint as the site's contact form (api/contact.php):
 * product, issue and priority go in `interests` (shown as "Services" in the email)
 * and every detail is written into the message.
 */

// The topics a customer can ask about (shown as tiles; the title is what the team receives)
const ISSUE_TYPES = [
  { title: "Technical issue", hint: "Errors, bugs or something not working", icon: Headphones },
  { title: "Installation & setup", hint: "Install, domain and server setup", icon: Wrench },
  { title: "Billing & licences", hint: "Payments, invoices and your licence", icon: Receipt },
  { title: "Updates & upgrades", hint: "New versions and plan upgrades", icon: RefreshCw },
  { title: "Account & access", hint: "Login, admin panel or user access", icon: UserCog },
  { title: "Other", hint: "Anything else we can help with", icon: HelpCircle },
];

const PRIORITIES = [
  { value: "Low", hint: "General question" },
  { value: "Normal", hint: "Something isn't working" },
  { value: "Urgent", hint: "Live site is down" },
];

const OTHER_PRODUCT = "Other / not sure";

type Fields = {
  product: string;
  issue: string;
  priority: string;
  orderNumber: string;
  siteUrl: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};
type FieldErrors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  product: "",
  issue: "",
  priority: "Normal",
  orderNumber: "",
  siteUrl: "",
  name: "",
  email: "",
  phone: "",
  message: "",
};

const SupportRequestForm = ({ preset }: { preset?: { issue: string; nonce: number } }) => {
  const id = useId();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [countryCode, setCountryCode] = useState("IN");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [products, setProducts] = useState<Project[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  // the store's products, for the product list
  useEffect(() => {
    const controller = new AbortController();
    getProjects(controller.signal)
      .then((items) => setProducts(items))
      .catch(() => {
        /* the list still offers "Other / not sure" */
      })
      .finally(() => {
        if (!controller.signal.aborted) setProductsLoading(false);
      });
    return () => controller.abort();
  }, []);

  // a support card on the page chose the issue for the customer
  useEffect(() => {
    if (!preset || !ISSUE_TYPES.some((type) => type.title === preset.issue)) return;
    setFields((current) => ({ ...current, issue: preset.issue }));
    setErrors((current) => ({ ...current, issue: undefined }));
  }, [preset]);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!fields.product) next.product = "Choose the product you need help with.";
    if (!fields.issue) next.issue = "Choose what you need help with.";
    if (!fields.name.trim()) next.name = "Name is required.";
    if (!fields.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Enter a valid email address.";
    if (!fields.phone.trim()) next.phone = "Phone number is required.";
    else if (!/^[0-9 ()-]+$/.test(fields.phone.trim()) || !/^\+[1-9][0-9]{6,14}$/.test(internationalPhone(countryCode, fields.phone)))
      next.phone = "Enter a valid phone number.";
    if (fields.message.trim().length < 10) next.message = "Describe the issue in at least 10 characters.";
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setStatus(null);
      // take the customer to the first field that needs attention
      const first = Object.keys(found)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const message = [
      "Support request",
      `Product: ${fields.product}`,
      `Issue: ${fields.issue}`,
      `Priority: ${fields.priority}`,
      `Order / invoice number: ${fields.orderNumber.trim() || "Not given"}`,
      `Website or app: ${fields.siteUrl.trim() || "Not given"}`,
      "",
      fields.message.trim(),
    ].join("\n");

    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/contact.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests: [`Support: ${fields.product}`, fields.issue, `${fields.priority} priority`],
          name: fields.name.trim(),
          email: fields.email.trim(),
          phone: internationalPhone(countryCode, fields.phone),
          message,
        }),
      });
      if (!(res.headers.get("content-type") || "").includes("application/json")) {
        throw new Error("Support requests can't be sent right now. Please email support@technodeviser.com.");
      }
      const result = (await res.json().catch(() => null)) as { message?: string } | null;
      if (!res.ok) throw new Error(result?.message || "Unable to send your request.");

      setStatus({ ok: true, text: "Thanks, your support request has been sent. Our team will get back to you by email." });
      setFields(EMPTY);
      setCountryCode("IN");
    } catch (error) {
      setStatus({ ok: false, text: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldId = (key: keyof Fields) => `${id}-${key}`;
  const errorText = (key: keyof Fields) =>
    errors[key] ? (
      <span className="srf-error" id={`${fieldId(key)}-error`} role="alert">
        {errors[key]}
      </span>
    ) : null;
  const describedBy = (key: keyof Fields) => (errors[key] ? `${fieldId(key)}-error` : undefined);

  return (
    <form className="srf" onSubmit={handleSubmit} noValidate>
      {/* 1. Product */}
      <div className="srf-step">
        <span className="srf-n" aria-hidden="true">1</span>
        <div className="srf-body">
          <label className="srf-label" htmlFor={fieldId("product")}>Which product do you need help with?</label>
          <select
            id={fieldId("product")}
            className={`srf-input${errors.product ? " is-bad" : ""}`}
            value={fields.product}
            onChange={(event) => set("product", event.target.value)}
            aria-invalid={!!errors.product}
            aria-describedby={describedBy("product")}
          >
            <option value="" disabled>
              {productsLoading ? "Loading products..." : "Select a product"}
            </option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value={OTHER_PRODUCT}>{OTHER_PRODUCT}</option>
          </select>
          {errorText("product")}
        </div>
      </div>

      {/* 2. Issue type */}
      <div className="srf-step">
        <span className="srf-n" aria-hidden="true">2</span>
        <fieldset className="srf-body" aria-describedby={describedBy("issue")}>
          <legend className="srf-label">What do you need help with?</legend>
          <div className="srf-topics">
            {ISSUE_TYPES.map(({ title, hint, icon: Icon }, index) => (
              <label key={title} className={`srf-topic${fields.issue === title ? " is-on" : ""}`}>
                <input
                  type="radio"
                  name={`${id}-issue`}
                  id={index === 0 ? fieldId("issue") : undefined}
                  value={title}
                  checked={fields.issue === title}
                  onChange={() => set("issue", title)}
                />
                <span className="srf-topic-ic"><Icon aria-hidden="true" /></span>
                <span className="srf-topic-tx">
                  <b>{title}</b>
                  <small>{hint}</small>
                </span>
              </label>
            ))}
          </div>
          {errorText("issue")}
        </fieldset>
      </div>

      {/* 3. Priority */}
      <div className="srf-step">
        <span className="srf-n" aria-hidden="true">3</span>
        <fieldset className="srf-body">
          <legend className="srf-label">How urgent is it?</legend>
          <div className="srf-priority">
            {PRIORITIES.map(({ value, hint }) => (
              <label key={value} className={`srf-prio is-${value.toLowerCase()}${fields.priority === value ? " is-on" : ""}`}>
                <input
                  type="radio"
                  name={`${id}-priority`}
                  value={value}
                  checked={fields.priority === value}
                  onChange={() => set("priority", value)}
                />
                <b>{value}</b>
                <small>{hint}</small>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* 4. Details */}
      <div className="srf-step">
        <span className="srf-n" aria-hidden="true">4</span>
        <div className="srf-body">
          <p className="srf-label">Your details</p>
          <div className="srf-grid">
            <div>
              <input
                id={fieldId("name")}
                className={`srf-input${errors.name ? " is-bad" : ""}`}
                placeholder="Full name"
                autoComplete="name"
                value={fields.name}
                onChange={(event) => set("name", event.target.value)}
                aria-label="Full name"
                aria-invalid={!!errors.name}
                aria-describedby={describedBy("name")}
              />
              {errorText("name")}
            </div>
            <div>
              <input
                id={fieldId("email")}
                type="email"
                className={`srf-input${errors.email ? " is-bad" : ""}`}
                placeholder="Email address"
                autoComplete="email"
                value={fields.email}
                onChange={(event) => set("email", event.target.value)}
                aria-label="Email address"
                aria-invalid={!!errors.email}
                aria-describedby={describedBy("email")}
              />
              {errorText("email")}
            </div>
            <div className="srf-phone" id={fieldId("phone")} tabIndex={-1}>
              <CountryPhoneInput
                countryCode={countryCode}
                onCountryChange={(code) => {
                  setCountryCode(code);
                  setErrors((current) => ({ ...current, phone: undefined }));
                }}
                phoneValue={fields.phone}
                onPhoneChange={(event) => set("phone", event.target.value)}
                invalid={!!errors.phone}
                showLabel={false}
                placeholder="Phone number"
              />
              {errorText("phone")}
            </div>
            <div>
              <input
                id={fieldId("orderNumber")}
                className="srf-input"
                placeholder="Order / invoice number (optional)"
                value={fields.orderNumber}
                onChange={(event) => set("orderNumber", event.target.value)}
                aria-label="Order or invoice number (optional)"
              />
            </div>
            <div className="srf-wide">
              <input
                id={fieldId("siteUrl")}
                className="srf-input"
                placeholder="Website or app link (optional)"
                value={fields.siteUrl}
                onChange={(event) => set("siteUrl", event.target.value)}
                aria-label="Website or app link (optional)"
              />
            </div>
            <div className="srf-wide">
              <textarea
                id={fieldId("message")}
                className={`srf-input srf-textarea${errors.message ? " is-bad" : ""}`}
                placeholder="Describe the issue: what you were doing, what happened and any error message you saw."
                value={fields.message}
                onChange={(event) => set("message", event.target.value)}
                aria-label="Describe the issue"
                aria-invalid={!!errors.message}
                aria-describedby={describedBy("message")}
              />
              {errorText("message")}
            </div>
          </div>
        </div>
      </div>

      <div className="srf-foot">
        <button type="submit" className="srf-submit" disabled={submitting}>
          {submitting ? <Loader2 className="srf-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
          {submitting ? "Sending..." : "Submit Request"}
        </button>
        {status && (
          <p className={`srf-status ${status.ok ? "is-ok" : "is-bad"}`} role="status">
            {status.ok ? <CheckCircle2 aria-hidden="true" /> : <AlertTriangle aria-hidden="true" />}
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
};

export default SupportRequestForm;
