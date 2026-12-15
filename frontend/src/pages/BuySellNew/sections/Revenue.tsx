/* Converted from design/buysell-redesign/index.html (section #revenue). */
const Revenue = () => (
    <section className="revs" id="revenue">
          <div className="wrap">
            <div className="rev-layout">
              <div className="rev-side">
                <span className="eyebrow" data-reveal><i></i>Monetise from day one</span>
                <h2 className="h2" data-reveal>Six Ways Your<br />Marketplace <b>Earns</b></h2>
                <p className="lead" data-reveal>Every ad, upgrade and deal in the apps is a chance to earn. The admin dashboard charts your subscription and featured-ad revenue month by month.</p>
                <figure className="rev-img" data-img>
                  <div className="rev-ph">
                    <img src="/buysell/img/sec-revenue-phone.webp" width="720" height="1138" loading="lazy" alt="TDBuySell app showing a featured ad for Sony headphones at ₹19,999 with a Boost this ad button and a premium seller package." />
                    {/* Example payments, in the same style as the admin section's "Ad approved" card */}
                    <div className="chip glass ap-chip rev-float rev-float-a">
                      <span className="rev-ic" aria-hidden="true"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z" /></svg></span>
                      <div><span className="ap-ok"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>Ad featured</span><small>Sony WH-1000XM5</small><small className="ap-meta">+₹299 earned · 7 days</small></div>
                    </div>
                    <div className="chip glass ap-chip rev-float rev-float-b">
                      <span className="rev-ic" aria-hidden="true"><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 10h18M7 15h4" /></svg></span>
                      <div><span className="ap-ok"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>Subscription paid</span><small>Premium seller package</small><small className="ap-meta">+₹999 earned · 30 days</small></div>
                    </div>
                  </div>
                </figure>
              </div>
              <div className="rev-grid">
              <article className="rev glass" data-rev>
                <div className="rev-top"><span className="rev-ic"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z" /></svg></span><span className="rev-chip">Featured</span></div>
                <h3>Premium ad listings</h3>
                <p>Sellers pay for featured placements that get more views.</p>
              </article>
              <article className="rev glass" data-rev>
                <div className="rev-top"><span className="rev-ic"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 10h18M7 15h4" /></svg></span><span className="rev-chip">Pro seller</span></div>
                <h3>Subscriptions</h3>
                <p>Membership levels with priority listings and better seller tools.</p>
              </article>
              <article className="rev glass" data-rev>
                <div className="rev-top"><span className="rev-ic"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></svg></span><span className="rev-chip">Promoted</span></div>
                <h3>Targeted ads &amp; promotions</h3>
                <p>Location-based ads, priced by display time and engagement.</p>
              </article>
              <article className="rev glass" data-rev>
                <div className="rev-top"><span className="rev-ic"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M19 5 5 19" /><circle cx="7" cy="7" r="2.5" /><circle cx="17" cy="17" r="2.5" /></svg></span><span className="rev-chip">Commission</span></div>
                <h3>Transaction commissions</h3>
                <p>Earn a percentage of the successful deals on your platform.</p>
              </article>
              <article className="rev glass" data-rev>
                <div className="rev-top"><span className="rev-ic"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="5" rx="1" /><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1" /></svg></span><span className="rev-chip">Referral</span></div>
                <h3>Loyalty &amp; referrals</h3>
                <p>Rewards and discounts that bring users back and get them to invite friends.</p>
              </article>
              <article className="rev glass" data-rev>
                <div className="rev-top"><span className="rev-ic"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c2-6 7-9 14-9 0 7-3 12-9 14z" /><circle cx="14.5" cy="9.5" r="1.5" /></svg></span><span className="rev-chip">Boost</span></div>
                <h3>In-app purchases</h3>
                <p>Users pay to boost ads, extend visibility and get premium badges.</p>
              </article>
              </div>
            </div>
          </div>
        </section>
);

export default Revenue;
