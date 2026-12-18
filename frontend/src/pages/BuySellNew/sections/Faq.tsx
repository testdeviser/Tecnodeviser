/* Converted from design/buysell-redesign/index.html (section #faq). */
const Faq = () => (
    <section className="faqs" id="faq">
          <div className="wrap">
            <div className="faq-layout">
              <div className="faq-side">
                <span className="eyebrow" data-reveal><i></i>FAQ</span>
                <h2 className="h2" data-reveal>Questions,<br /><b>Answered</b></h2>
                <p className="lead" data-reveal>Can't find what you need? Message our sales team on WhatsApp.</p>
                <a className="btn btn-glass faq-wa" href="https://wa.me/917814299777" target="_blank" rel="noopener noreferrer" data-reveal><span className="wa-dot"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" /></svg></span>Ask on WhatsApp</a>
              </div>
              <div className="faq-list">
              <details className="faq glass" data-faq open>
                <summary><span>Will TDBuySell scale with thousands of users?</span><i aria-hidden="true">+</i></summary>
                <p>Yes. It is built on a scalable architecture that handles large numbers of users, listings and transactions efficiently.</p>
              </details>
              <details className="faq glass" data-faq>
                <summary><span>Is there a mobile app?</span><i aria-hidden="true">+</i></summary>
                <p>Yes. You get dedicated Android and iOS apps along with the website and admin panel. Our team sets the apps up for you from the Full Launch plan.</p>
              </details>
              <details className="faq glass" data-faq>
                <summary><span>Can it be customised to my business?</span><i aria-hidden="true">+</i></summary>
                <p>Yes. Your branding, features, workflows and business rules can all be customised.</p>
              </details>
              <details className="faq glass" data-faq>
                <summary><span>Can I add more payment gateways and services?</span><i aria-hidden="true">+</i></summary>
                <p>Yes. Additional payment gateways, APIs and third-party services can be integrated to suit your business.</p>
              </details>
              <details className="faq glass" data-faq>
                <summary><span>Does it support multiple languages and currencies?</span><i aria-hidden="true">+</i></summary>
                <p>Yes. Users can browse in their own language and pay in multiple currencies, so you can serve customers globally.</p>
              </details>
              <details className="faq glass" data-faq>
                <summary><span>What tech stack is used?</span><i aria-hidden="true">+</i></summary>
                <p>It uses modern technologies such as React Native, Laravel, Node.js and MySQL for performance and scalability.</p>
              </details>
              <details className="faq glass" data-faq>
                <summary><span>What support do I get after launch?</span><i aria-hidden="true">+</i></summary>
                <p>Technical assistance, maintenance support, updates and customisation services after deployment.</p>
              </details>
              </div>
            </div>
          </div>
        </section>
);

export default Faq;
