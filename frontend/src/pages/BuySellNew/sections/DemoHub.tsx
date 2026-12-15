/* Converted from design/buysell-redesign/index.html (section #demo). */
const DemoHub = () => (
    <section className="demo" id="demo">
          <div className="wrap wide">
            <div className="demo-head">
              <span className="eyebrow" data-reveal><i></i>Live demo · no sign-up needed</span>
              <h2 className="h2" data-reveal>Try the Whole Marketplace, <b>Live</b></h2>
              <p className="lead" data-reveal>All three parts are running right now. Follow one ad from start to finish: post it in the app, approve it in the admin panel, then find it on the website.</p>
            </div>

            <div className="demo-flow" id="demoFlow">
              {/* 1. App */}
              <article className="dcard glass" data-dcard>
                <header className="dc-head">
                  <span className="dc-num">1</span>
                  <div><small>Sellers &amp; buyers</small><h3>Android &amp; iOS app</h3></div>
                  <span className="live"><i></i>Live</span>
                </header>
                <div className="dc-visual v-app" aria-hidden="true">
                  <div className="sp dc-sp w"><div className="sp-scr"><div className="sp-bar"><span>9:41</span><svg viewBox="0 0 46 12" aria-hidden="true" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0.5" width="3" height="11.5" rx="1" /><path d="M27 3.2a9 9 0 0 1 6 2.3l-1.3 1.4a7 7 0 0 0-9.4 0L21 5.5a9 9 0 0 1 6-2.3Zm0 3.6a5 5 0 0 1 3.4 1.3L27 11.6l-3.4-3.5A5 5 0 0 1 27 6.8Z" /><rect x="36" y="2" width="9" height="8" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.2" /><rect x="37.6" y="3.6" width="5.8" height="4.8" rx="1.2" /></svg></div><img src="/buysell/screens/app-results.webp" width="640" height="1314" loading="lazy" alt="Real app screen: Home Appliances listings with rupee prices." /></div></div>
                  <div className="bubble b1">Hi! Is the air fryer still available?</div>
                  <div className="bubble b2 me">Yes! Pick it up in Mohali 👍</div>
                </div>
                <div className="dc-access">
                  <div className="scan-row two">
                    <a className="scan" href="https://play.google.com/store/apps/details?id=com.tdbysell.com" target="_blank" rel="noopener noreferrer">
                      <span className="scan-code"><img src="/buysell/img/qr-tdbuysell-android.svg" alt="QR code for the Android demo app" /><i className="c1"></i><i className="c2"></i><i className="c3"></i><i className="c4"></i><span className="beam"></span></span>
                      <b>Android</b><small>Google Play</small>
                    </a>
                    <a className="scan" href="https://testflight.apple.com/join/hr2EAER4" target="_blank" rel="noopener noreferrer">
                      <span className="scan-code"><img src="/buysell/img/qr-tdbuysell-ios.svg" alt="QR code for the iPhone demo app" /><i className="c1"></i><i className="c2"></i><i className="c3"></i><i className="c4"></i><span className="beam"></span></span>
                      <b>iPhone</b><small>TestFlight</small>
                    </a>
                  </div>
                  <div className="cred">
                    <div className="cred-row"><div><label>Phone</label><code>+91 8432100000</code></div><button className="copy" data-copy="+91 8432100000">Copy</button></div>
                    <div className="cred-row"><div><label>OTP</label><code>123456</code></div><button className="copy" data-copy="123456">Copy</button></div>
                  </div>
                  <div className="dc-stores">
                    <a className="btn btn-dark" href="https://play.google.com/store/apps/details?id=com.tdbysell.com" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34A853" d="M3.6 2.3 13.3 12l-9.7 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z" /><path fill="#FBBC04" d="m16.6 8.7-3.3 3.3 3.3 3.3 3.7-2.1c1-.6 1-1.9 0-2.5z" /><path fill="#4285F4" d="M3.6 2.3c.3-.2.8-.2 1.2 0l11.8 6.4-3.3 3.3z" /><path fill="#EA4335" d="m13.3 12 3.3 3.3-11.8 6.4c-.4.2-.9.2-1.2 0z" /></svg>Get on Android</a>
                    <a className="btn btn-dark" href="https://testflight.apple.com/join/hr2EAER4" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.6zM14.1 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z" /></svg>Get on iPhone</a>
                  </div>
                </div>
              </article>


              {/* 2. Admin */}
              <article className="dcard glass" data-dcard>
                <header className="dc-head">
                  <span className="dc-num">2</span>
                  <div><small>You, the owner</small><h3>Admin panel</h3></div>
                  <span className="live"><i></i>Live</span>
                </header>
                <div className="dc-visual v-admin" aria-hidden="true">
                  <div className="approve glass win">
                    <div className="win-title">Advertisements <small>All Ads (128)</small></div>
                    <img className="adm-rows" src="/buysell/screens/admin-ads-rows.webp" width="1058" height="306" alt="" />
                    <div className="acts"><span className="ok" id="dcApprove">Approve selected</span></div>
                  </div>
                  <div className="mini-stats">
                    <div><small>Active listings</small><b>1,284</b></div>
                    <div><small>Revenue</small><b>₹2.4L</b></div>
                  </div>
                </div>
                <div className="dc-access">
                  <div className="scan-row">
                    <a className="scan" href="https://buysell.tdcatalog.com/admin" target="_blank" rel="noopener noreferrer">
                      <span className="scan-code"><img src="/buysell/img/qr-tdbuysell-admin.svg" alt="QR code for the admin panel demo" /><i className="c1"></i><i className="c2"></i><i className="c3"></i><i className="c4"></i><span className="beam"></span></span>
                      <b>Admin panel</b><small>Scan to open on your phone</small>
                    </a>
                  </div>
                  <div className="cred">
                    <div className="cred-row"><div><label>Email</label><code>demoadmin@buysell.com</code></div><button className="copy" data-copy="demoadmin@buysell.com">Copy</button></div>
                    <div className="cred-row"><div><label>Password</label><code>demo@123</code></div><button className="copy" data-copy="demo@123">Copy</button></div>
                  </div>
                  <a className="btn btn-dark" href="https://buysell.tdcatalog.com/admin" target="_blank" rel="noopener noreferrer">Open Admin Demo <span className="dot"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span></a>
                </div>
              </article>


              {/* 3. Website */}
              <article className="dcard glass" data-dcard>
                <header className="dc-head">
                  <span className="dc-num">3</span>
                  <div><small>Buyers everywhere</small><h3>Customer website</h3></div>
                  <span className="live"><i></i>Live</span>
                </header>
                <div className="dc-visual v-web" aria-hidden="true">
                  <div className="browser glass">
                    <div className="browser-bar"><i></i><i></i><i></i><span className="url">buysell.tdcatalog.com</span></div>
                    <img src="/buysell/img/web-home.webp" alt="" />
                  </div>
                  <div className="search-card glass win">
                    <div className="field"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>Air fryer in Mohali<span className="go">Search</span></div>
                    <div className="result"><img src="/buysell/screens/thumb-air-fryer.webp" alt="" /><div><b>Philips 4.2 L Air Fryer</b><span>Mohali · 5 days ago</span></div><em>₹4,899</em></div>
                  </div>
                </div>
                <div className="dc-access">
                  <div className="scan-row">
                    <a className="scan" href="https://buysell.tdcatalog.com/en" target="_blank" rel="noopener noreferrer">
                      <span className="scan-code"><img src="/buysell/img/qr-tdbuysell-web.svg" alt="QR code for the website demo" /><i className="c1"></i><i className="c2"></i><i className="c3"></i><i className="c4"></i><span className="beam"></span></span>
                      <b>Website</b><small>Scan to open on your phone</small>
                    </a>
                  </div>
                  <p className="small dc-note">No login needed to browse. Create an account to post or chat.</p>
                  <a className="btn btn-dark" href="https://buysell.tdcatalog.com/en" target="_blank" rel="noopener noreferrer">Open Website Demo <span className="dot"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span></a>
                </div>
              </article>
            </div>

            <p className="demo-tip glass" data-reveal><b>Tip:</b> open the app on your phone and the admin panel on your laptop. Post an ad, approve it, and watch it appear on the website.</p>
          </div>
        </section>
);

export default DemoHub;
