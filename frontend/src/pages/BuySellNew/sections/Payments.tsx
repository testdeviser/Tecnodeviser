/* Converted from design/buysell-redesign/index.html (section #payments). */
const Payments = () => (
    <section className="pays" id="payments">
          <div className="wrap">
            <div className="pay-card glass">
              <div className="pay-copy">
                <span className="eyebrow" data-reveal><i></i>Payments</span>
                <h2 className="h2" data-reveal>Secure Payments,<br /><b>9+ Options</b></h2>
                <p className="lead" data-reveal>Let users pay the way they prefer. Card gateways, UPI apps, bank transfer, cheque and cash all work out of the box, with more methods on the way.</p>
              </div>
              <div className="pay-vis">
                <img className="pay-img" data-img src="/buysell/img/sec-payments.webp" width="760" height="639" loading="lazy" alt="Phone showing a successful payment, with a credit card and a security shield." />
                <div className="pay-chips"><span className="pay-chip" data-pay>Stripe</span><span className="pay-chip" data-pay>Razorpay</span><span className="pay-chip" data-pay>PhonePe</span><span className="pay-chip" data-pay>Paystack</span><span className="pay-chip" data-pay>Flutterwave</span><span className="pay-chip" data-pay>Bank transfer</span><span className="pay-chip" data-pay>Cheque</span><span className="pay-chip" data-pay>Cash</span><span className="pay-chip more" data-pay>+ more coming</span></div>
              </div>
            </div>
          </div>
        </section>
);

export default Payments;
