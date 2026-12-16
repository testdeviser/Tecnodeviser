/* Converted from design/buysell-redesign/index.html (section #admin). */
const AdminSection = () => (
    <section className="admin" id="admin">
          <div className="wrap">
            <div className="admin-head">
              <span className="eyebrow" data-reveal><i></i>Admin panel</span>
              <h2 className="h2" data-reveal>Run Everything From<br /><b>One Dashboard</b></h2>
              <p className="lead admin-lead" data-reveal>Approve ads, manage sellers, packages, blogs, locations and reports from one place. Every change shows up instantly on the website and in both apps.</p>
              <div className="tags" id="adminTags">
                <span className="pill-tag tag-and"><i className="pd" aria-hidden="true"></i>Android App</span>
                <span className="pill-tag tag-ios"><i className="pd" aria-hidden="true"></i>iOS App</span>
                <span className="pill-tag tag-web"><i className="pd" aria-hidden="true"></i>Website</span>
                <span className="pill-tag tag-adm"><i className="pd" aria-hidden="true"></i>Admin Panel</span>
              </div>
            </div>

            <div className="admin-stage" id="adminStage">

              <div className="adm-shots" id="adminPanel">
                <div className="hs-win as-back"><div className="hs-bar"><i></i><i></i><i></i><span>buysell.tdcatalog.com/admin/categories</span></div><img src="/buysell/screens/admin-add-category.webp" width="1600" height="854" loading="lazy" alt="Real admin panel: Add Category form." /></div>
                <div className="hs-win as-front"><div className="hs-bar"><i></i><i></i><i></i><span>buysell.tdcatalog.com/admin/ads</span></div><img src="/buysell/screens/admin-ads-listing.webp" width="1600" height="855" loading="lazy" alt="Real admin panel: Advertisements list with 128 ads, filters and approved status." /></div>
              </div>

              <div className="chip glass float-a ap-chip" style={{ position: "absolute" }}>
                <img className="thumb" src="/buysell/screens/thumb-garden-set.webp" alt="" />
                <div><span className="ap-ok"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>Ad approved</span><small>GardenLuxe 4-Piece Rattan Garden Set</small><small className="ap-meta">#AD-146 · ₹18,999</small></div>
              </div>
              <div className="glass review float-b rv-slider" id="rvSlider" style={{ position: "absolute", borderRadius: "18px" }} aria-roledescription="carousel" aria-label="Customer reviews">
                {/* PLACEHOLDER reviews: replace with real Google reviews (name, text, link) before this goes live */}
                <div className="rv-track">
                  <div className="rv-slide">
                    <div className="rv-head">
                      <span className="avatar av-d">MO</span>
                      <div className="rv-who"><b>Marketplace owner</b><div className="stars">★★★★★</div><small className="rv-role">Classifieds, Punjab</small></div>
                      <span className="rv-google" title="Google review"><svg viewBox="0 0 24 24" aria-label="Google"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z" /><path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5z" /><path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1c.9-2.8 3.5-4.8 6.6-4.8z" /></svg><svg className="rv-verified" viewBox="0 0 24 24" role="img" aria-label="Verified"><polygon fill="#1a73e8" points="12.00,0.50 14.48,2.73 17.75,2.04 18.79,5.21 21.96,6.25 21.27,9.52 23.50,12.00 21.27,14.48 21.96,17.75 18.79,18.79 17.75,21.96 14.48,21.27 12.00,23.50 9.52,21.27 6.25,21.96 5.21,18.79 2.04,17.75 2.73,14.48 0.50,12.00 2.73,9.52 2.04,6.25 5.21,5.21 6.25,2.04 9.52,2.73" /><path fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="m7.6 12.3 3 3 5.8-6" /></svg></span>
                    </div>
                    <p>“Managing listings and payments from one dashboard is simple, and the team supported us from day one.”</p>
                  </div>
                  <div className="rv-slide">
                    <div className="rv-head">
                      <span className="avatar av-a">RS</span>
                      <div className="rv-who"><b>Rohit S.</b><div className="stars">★★★★★</div><small className="rv-role">Used-car marketplace</small></div>
                      <span className="rv-google" title="Google review"><svg viewBox="0 0 24 24" aria-label="Google"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z" /><path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5z" /><path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1c.9-2.8 3.5-4.8 6.6-4.8z" /></svg><svg className="rv-verified" viewBox="0 0 24 24" role="img" aria-label="Verified"><polygon fill="#1a73e8" points="12.00,0.50 14.48,2.73 17.75,2.04 18.79,5.21 21.96,6.25 21.27,9.52 23.50,12.00 21.27,14.48 21.96,17.75 18.79,18.79 17.75,21.96 14.48,21.27 12.00,23.50 9.52,21.27 6.25,21.96 5.21,18.79 2.04,17.75 2.73,14.48 0.50,12.00 2.73,9.52 2.04,6.25 5.21,5.21 6.25,2.04 9.52,2.73" /><path fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="m7.6 12.3 3 3 5.8-6" /></svg></span>
                    </div>
                    <p>“We launched our Android and iOS apps under our own brand in under two weeks. Ad approvals take seconds.”</p>
                  </div>
                  <div className="rv-slide">
                    <div className="rv-head">
                      <span className="avatar av-b">NK</span>
                      <div className="rv-who"><b>Neha K.</b><div className="stars">★★★★★</div><small className="rv-role">Property listings startup</small></div>
                      <span className="rv-google" title="Google review"><svg viewBox="0 0 24 24" aria-label="Google"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z" /><path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5z" /><path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1c.9-2.8 3.5-4.8 6.6-4.8z" /></svg><svg className="rv-verified" viewBox="0 0 24 24" role="img" aria-label="Verified"><polygon fill="#1a73e8" points="12.00,0.50 14.48,2.73 17.75,2.04 18.79,5.21 21.96,6.25 21.27,9.52 23.50,12.00 21.27,14.48 21.96,17.75 18.79,18.79 17.75,21.96 14.48,21.27 12.00,23.50 9.52,21.27 6.25,21.96 5.21,18.79 2.04,17.75 2.73,14.48 0.50,12.00 2.73,9.52 2.04,6.25 5.21,5.21 6.25,2.04 9.52,2.73" /><path fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="m7.6 12.3 3 3 5.8-6" /></svg></span>
                    </div>
                    <p>“Buyers love the in-app chat and offers. Our enquiries went up as soon as we switched.”</p>
                  </div>
                  <div className="rv-slide">
                    <div className="rv-head">
                      <span className="avatar av-c">AJ</span>
                      <div className="rv-who"><b>Aman J.</b><div className="stars">★★★★★</div><small className="rv-role">Electronics resale</small></div>
                      <span className="rv-google" title="Google review"><svg viewBox="0 0 24 24" aria-label="Google"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z" /><path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5z" /><path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1c.9-2.8 3.5-4.8 6.6-4.8z" /></svg><svg className="rv-verified" viewBox="0 0 24 24" role="img" aria-label="Verified"><polygon fill="#1a73e8" points="12.00,0.50 14.48,2.73 17.75,2.04 18.79,5.21 21.96,6.25 21.27,9.52 23.50,12.00 21.27,14.48 21.96,17.75 18.79,18.79 17.75,21.96 14.48,21.27 12.00,23.50 9.52,21.27 6.25,21.96 5.21,18.79 2.04,17.75 2.73,14.48 0.50,12.00 2.73,9.52 2.04,6.25 5.21,5.21 6.25,2.04 9.52,2.73" /><path fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="m7.6 12.3 3 3 5.8-6" /></svg></span>
                    </div>
                    <p>“Paid ads and featured listings started earning from the first month. Setup was painless.”</p>
                  </div>
                  <div className="rv-slide">
                    <div className="rv-head">
                      <span className="avatar av-d">PG</span>
                      <div className="rv-who"><b>Priya G.</b><div className="stars">★★★★★</div><small className="rv-role">Furniture &amp; home goods</small></div>
                      <span className="rv-google" title="Google review"><svg viewBox="0 0 24 24" aria-label="Google"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24z" /><path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5z" /><path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.5l4 3.1c.9-2.8 3.5-4.8 6.6-4.8z" /></svg><svg className="rv-verified" viewBox="0 0 24 24" role="img" aria-label="Verified"><polygon fill="#1a73e8" points="12.00,0.50 14.48,2.73 17.75,2.04 18.79,5.21 21.96,6.25 21.27,9.52 23.50,12.00 21.27,14.48 21.96,17.75 18.79,18.79 17.75,21.96 14.48,21.27 12.00,23.50 9.52,21.27 6.25,21.96 5.21,18.79 2.04,17.75 2.73,14.48 0.50,12.00 2.73,9.52 2.04,6.25 5.21,5.21 6.25,2.04 9.52,2.73" /><path fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="m7.6 12.3 3 3 5.8-6" /></svg></span>
                    </div>
                    <p>“Clean admin panel, quick support on WhatsApp, and the apps feel fast for our users.”</p>
                  </div>
                </div>
                <div className="rv-foot"><div className="rv-dots"><button type="button" aria-label="Review 1" className="on"></button><button type="button" aria-label="Review 2"></button><button type="button" aria-label="Review 3"></button><button type="button" aria-label="Review 4"></button><button type="button" aria-label="Review 5"></button></div><span className="rv-sample">Sample reviews</span></div>
              </div>
            </div>
          </div>
        </section>
);

export default AdminSection;
