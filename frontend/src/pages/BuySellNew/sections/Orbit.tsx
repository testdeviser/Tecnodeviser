/* Converted from design/buysell-redesign/index.html (section #build). */

// Category chips on the three rings; angles chosen so no two chips touch, even at the ends of each ring's sway
const CATEGORIES = [
  { img: "bike.webp", name: "Cars & Bikes", count: "2,140 ads", ring: 2, deg: 288 },
  { img: "house.webp", name: "Property", count: "860 ads", ring: 2, deg: 234 },
  { img: "laptop.webp", name: "Electronics", count: "3,410 ads", ring: 2, deg: 354 },
  { img: "sofa.webp", name: "Furniture", count: "1,020 ads", ring: 3, deg: 208 },
  { img: "cat.webp", name: "Pets", count: "390 ads", ring: 3, deg: 334 },
  { img: "camera.webp", name: "Cameras", count: "640 ads", ring: 3, deg: 312 },
  { img: null, name: "Jobs", count: "1,180 posts", ring: 1, deg: 218 },
  { img: null, name: "Fashion", count: "2,760 ads", ring: 1, deg: 186 },
];
const RING_RADIUS = { 1: 296, 2: 413, 3: 538 } as const;
const DOTS: Array<[ring: number, deg: number]> = [[1, 20], [1, 160], [2, 175], [2, 350], [3, 190], [3, 250], [3, 345]];

const Orbit = () => (
    <section className="build" id="build">
          <div className="wrap">
            <div className="build-head">
              <span className="eyebrow" data-reveal><i></i>One platform, any category</span>
              <h2 className="h2" data-reveal>Launch a Marketplace<br />for <b>Anything</b></h2>
              <p className="lead" data-reveal>Cars, property, electronics, furniture, pets or jobs: set up your own categories and custom fields, and TDBuySell handles listings, chat and payments.</p>
            </div>

            {/* phones: the same categories as a simple row (the orbit needs a wide screen) */}
            <ul className="orbit-list" aria-label="Example categories">
              {CATEGORIES.map((cat) => (
                <li key={cat.name} className="chip glass">
                  {cat.img ? (
                    <img className="thumb" src={`/buysell/img/${cat.img}`} alt="" />
                  ) : (
                    <span className="ic" style={{ background: "linear-gradient(135deg,#7b6cf6,#4a6cf7)" }}>{cat.name[0]}</span>
                  )}
                  <div>
                    {cat.name}
                    <small>{cat.count}</small>
                  </div>
                </li>
              ))}
            </ul>

            <div className="orbit-stage" id="orbitStage">
              <div className="rings" aria-hidden="true">
                {([1, 2, 3] as const).map((ring) => (
                  <div key={ring} className={`ring r${ring}`} data-ring={ring}>
                    {CATEGORIES.filter((cat) => cat.ring === ring).map((cat) => {
                      const a = (cat.deg * Math.PI) / 180;
                      const r = RING_RADIUS[ring];
                      return (
                        <div key={cat.name} className="cat" style={{ transform: `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r}px)` }}>
                          <div className="chip glass">
                            {cat.img ? (
                              <img className="thumb" src={`/buysell/img/${cat.img}`} alt="" />
                            ) : (
                              <span className="ic" style={{ background: "linear-gradient(135deg,#7b6cf6,#4a6cf7)" }}>{cat.name[0]}</span>
                            )}
                            <div>
                              {cat.name}
                              <small>{cat.count}</small>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {DOTS.filter(([dotRing]) => dotRing === ring).map(([, deg]) => {
                      const a = (deg * Math.PI) / 180;
                      const r = RING_RADIUS[ring];
                      return <span key={deg} className="dot" style={{ left: r + Math.cos(a) * r - 4, top: r + Math.sin(a) * r - 4 }} />;
                    })}
                  </div>
                ))}
              </div>


              <div className="build-device" id="buildPhone">
                <div className="sp bp w"><div className="sp-scr"><div className="sp-bar"><span>9:41</span><svg viewBox="0 0 46 12" aria-hidden="true" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0.5" width="3" height="11.5" rx="1" /><path d="M27 3.2a9 9 0 0 1 6 2.3l-1.3 1.4a7 7 0 0 0-9.4 0L21 5.5a9 9 0 0 1 6-2.3Zm0 3.6a5 5 0 0 1 3.4 1.3L27 11.6l-3.4-3.5A5 5 0 0 1 27 6.8Z" /><rect x="36" y="2" width="9" height="8" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.2" /><rect x="37.6" y="3.6" width="5.8" height="4.8" rx="1.2" /></svg></div><img src="/buysell/screens/app-categories.webp" width="640" height="1307" loading="lazy" alt="Real TDBuySell app: the Home Appliances category with its subcategories." /></div></div>
              </div>
            </div>
          </div>
        </section>
);

export default Orbit;
