import "./storeStyles";
import { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Mail, MapPin, Phone, Wrench } from "lucide-react";
import StoreFooter from "../components/StoreFooter/StoreFooter.tsx";
import BuySellHeader from "./BuySellNew/components/BuySellHeader.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import "./BuySellNew/buysell-page.css";
import "./BuySellNew/buysell-new.css";
import "./BuySellNew/buysell-compare.css";
import "./products-page.css";
import "./store-contact.css";
import { storeLinks } from "../components/StoreHeader/storeLinks.ts";

// Store Contact page (/products/contact), in the same look as the Products,
// Installation and FAQ pages. The main site's /contact-us page is separate.

// The BuySell page's fonts (Inter Tight + Inter), shared with the Products page.
const NEW_LOOK_FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap";

const CONTACT_METHODS = [
  { icon: Phone, label: "Call us", value: "+91 86994 49777", href: "tel:+918699449777" },
  { icon: Mail, label: "Email", value: "info@technodeviser.com", href: "mailto:info@technodeviser.com" },
  {
    icon: MapPin,
    label: "Office",
    value: "Sector 75, Industrial Area Phase 8-A, Sahibzada Ajit Singh Nagar, Punjab 140307",
    href: "https://maps.app.goo.gl/xPmWM2C6MWoyrRk78",
    external: true,
  },
  { icon: Clock, label: "Business hours", value: "Mon–Fri: 9:30am – 6:30pm" },
];

const StoreContact = () => {
  useLayoutEffect(() => {
    const key = "products-new-look-fonts";
    if (document.head.querySelector(`link[data-page-font="${key}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = NEW_LOOK_FONTS;
    link.dataset.pageFont = key;
    document.head.appendChild(link);
  }, []);

  return (
    <>
      <div className="bsc bsl bsct">
        <div className="bsc-bg" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="bsp bsp-contents">
          <BuySellHeader />
        </div>

        {/* Hero, the same as the Products page */}
        <section className="bsl-hero">
          <div className="bsl-wrap">
            <span className="bsl-kicker">Contact</span>
            <h1 className="h1">
              Talk to our <span className="grad-text">team</span>
            </h1>
            <p className="lead">
              Need help choosing a product, a plan or installation support?
              Send us a message and our team will get back to you.
            </p>
          </div>
        </section>

        <section className="bsct-main">
          <div className="bsl-wrap bsct-grid">
            {/* Contact details */}
            <aside className="bsct-info">
              <div className="bsct-card">
                <h2>Get in touch</h2>
                <ul className="bsct-methods">
                  {CONTACT_METHODS.map(({ icon: Icon, label, value, href, external }) => (
                    <li key={label}>
                      <span className="bsct-ic"><Icon aria-hidden="true" /></span>
                      <span>
                        <small>{label}</small>
                        {href ? (
                          <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                            {value}
                          </a>
                        ) : (
                          <b>{value}</b>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bsct-card bsct-quick">
                <h2>Quick help</h2>
                <Link to={storeLinks.support}>
                  <span className="bsct-ic"><BookOpen aria-hidden="true" /></span>
                  <span>
                    <b>Support center</b>
                    <small>FAQs and help with plans, payments and licences</small>
                  </span>
                  <ArrowRight className="bsct-arrow" aria-hidden="true" />
                </Link>
                <Link to={storeLinks.installation}>
                  <span className="bsct-ic"><Wrench aria-hidden="true" /></span>
                  <span>
                    <b>Installation</b>
                    <small>How we help you set up and go live</small>
                  </span>
                  <ArrowRight className="bsct-arrow" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            {/* Message form (the site's shared contact form) */}
            <div className="bsct-card bsct-form">
              <h2>Send us a message</h2>
              <p className="bsct-sub">Tell us what you need and we will reply within one business day.</p>
              <ContactForm formOnly />
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="bsct-map-sec">
          <div className="bsl-wrap">
            <div className="bsct-map">
              <iframe
                src="https://www.google.com/maps?q=Techknow+Deviser+Professional+Pvt.+Ltd.&output=embed"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Techno Deviser office location"
              />
            </div>
          </div>
        </section>
      </div>

      <StoreFooter />
    </>
  );
};

export default StoreContact;
