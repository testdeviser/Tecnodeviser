/* TDBuySell redesign prototype: GSAP animations. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Orbit: place category chips on the rings ---------- */
  const cats = [
    // angles chosen so no two chips touch, even at the ends of each ring's sway
    ["bike.webp", "Cars & Bikes", "2,140 ads", 2, 288],
    ["house.webp", "Property", "860 ads", 2, 234],
    ["laptop.webp", "Electronics", "3,410 ads", 2, 354],
    ["sofa.webp", "Furniture", "1,020 ads", 3, 208],
    ["cat.webp", "Pets", "390 ads", 3, 334],
    ["camera.webp", "Cameras", "640 ads", 3, 312],
    [null, "Jobs", "1,180 posts", 1, 218],
    [null, "Fashion", "2,760 ads", 1, 186],
  ];
  const ringSize = { 1: 296, 2: 413, 3: 538 };
  cats.forEach(([img, name, count, ring, deg]) => {
    const host = $(`[data-ring="${ring}"]`);
    if (!host) return;
    const r = ringSize[ring];
    const a = (deg * Math.PI) / 180;
    const holder = document.createElement("div");
    holder.className = "cat";
    holder.style.transform = `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r}px)`;
    const thumb = img
      ? `<img class="thumb" src="assets/img/${img}" alt="" />`
      : `<span class="ic" style="background:linear-gradient(135deg,#7b6cf6,#4a6cf7)">${name[0]}</span>`;
    holder.innerHTML = `<div class="chip glass">${thumb}<div>${name}<small>${count}</small></div></div>`;
    host.appendChild(holder);
  });
  // a few small dots on the rings, like the reference
  [[1, 20], [1, 160], [2, 175], [2, 350], [3, 190], [3, 250], [3, 345]].forEach(([ring, deg]) => {
    const host = $(`[data-ring="${ring}"]`);
    const r = ringSize[ring];
    const a = (deg * Math.PI) / 180;
    const d = document.createElement("span");
    d.className = "dot";
    d.style.left = `${r + Math.cos(a) * r - 4}px`;
    d.style.top = `${r + Math.sin(a) * r - 4}px`;
    host.appendChild(d);
  });

  /* ---------- Copy buttons ---------- */
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); } catch { /* clipboard blocked */ }
      btn.textContent = "Copied ✓";
      btn.classList.add("done");
      if (window.gsap) gsap.fromTo(btn, { scale: 0.85 }, { scale: 1, duration: 0.4, ease: "back.out(3)" });
      setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1600);
    });
  });

  /* ---------- Side pricing tab + drawer (prices read-only from the plans API) ---------- */
  // Fallback = the live API values on 15 Dec 2026; replaced by the API response when it loads.
  let pdPlans = [
    { id: 17, plan_name: "Basic", plan_price_usd: "40.00", plan_price: "4000.00", plan_duration: 365, features: ["Marketplace Website", "Android App", "Admin Dashboard", "Full Source Code"] },
    { id: 16, plan_name: "Advanced", plan_price_usd: "200.00", plan_price: "20000.00", plan_duration: 365, features: ["Marketplace Website", "Admin Dashboard"] },
    { id: 18, plan_name: "Premium", plan_price_usd: "300.00", plan_price: "29999.00", plan_duration: 365, features: ["Marketplace Website", "Android App", "iPhone App", "Admin Dashboard", "Full Source Code", "Custom Logo & Banner Design"] },
    { id: 19, plan_name: "Super", plan_price_usd: "500.00", plan_price: "49999.00", plan_duration: 365, features: ["Marketplace Website", "Android App", "iPhone App", "Admin Dashboard", "Full Source Code", "Custom Logo & Banner Design", "Complete Branding & App Graphics"] },
  ];
  let pdCur = "INR";
  // Prototype cart: the live site adds the plan through its cart API (CartContext.add(projectId, planId)); here it only marks it and counts it on the header cart
  const pdCart = new Set();
  const cartBadge = () => {
    const c = $(".nav-cart");
    if (!c) return;
    let b = c.querySelector(".cart-n");
    if (!pdCart.size) { b?.remove(); return; }
    if (!b) { b = document.createElement("span"); b.className = "cart-n"; c.appendChild(b); }
    b.textContent = pdCart.size;
    if (window.gsap) gsap.fromTo(b, { scale: 0.4 }, { scale: 1, duration: 0.45, ease: "back.out(3)" });
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".pd-cart");
    if (!btn) return;
    const id = Number(btn.dataset.plan);
    pdCart.has(id) ? pdCart.delete(id) : pdCart.add(id);
    const on = pdCart.has(id);
    btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", on);
    btn.textContent = on ? "Added to cart ✓" : "Add to cart";
    cartBadge();
  });
  const PLATS = [["Marketplace Website", "Website", "p-web"], ["Android App", "Android", "p-and"], ["iPhone App", "iOS", "p-ios"], ["Admin Dashboard", "Admin", "p-adm"]];
  const pdPrice = (pl) => {
    if (pdCur === "USD") return pl.plan_price_usd != null ? "$" + Math.round(Number(pl.plan_price_usd)).toLocaleString("en-US") : null;
    return "₹" + Math.round(Number(pl.plan_price)).toLocaleString("en-IN");
  };
  const renderPlans = () => {
    const list = $("#pdList");
    if (!list) return;
    const sorted = [...pdPlans].sort((a, b) => Number(a.plan_price) - Number(b.plan_price));
    // every feature any plan has, in plan order, becomes one aligned row across the four columns
    const rowsF = PLATS.map(([f]) => f).filter((f) => sorted.some((pl) => pl.features.includes(f)));
    sorted.forEach((pl) => pl.features.forEach((f) => { if (!rowsF.includes(f)) rowsF.push(f); }));
    const LABEL = { "Marketplace Website": "Website", "iPhone App": "iOS App", "Admin Dashboard": "Admin Panel" };
    const ICON = { "Marketplace Website": "p-web", "Android App": "p-and", "iPhone App": "p-ios", "Admin Dashboard": "p-adm" };
    list.style.setProperty("--pd-rows", rowsF.length);
    list.innerHTML = sorted.map((pl) => {
      const rec = pl.plan_name.toLowerCase() === "premium";
      const top = pl.plan_name.toLowerCase() === "super";
      const price = pdPrice(pl);
      const cells = rowsF.map((f) => {
        const y = pl.features.includes(f);
        return `<span class="pd-f${y ? " y" : ""}${ICON[f] ? " " + ICON[f] : ""}"><b aria-hidden="true">${y ? "✓" : "—"}</b>${LABEL[f] || f}<span class="sr-only">${y ? " included" : " not included"}</span></span>`;
      }).join("");
      return `<article class="pd-plan${rec ? " rec" : ""}${top ? " top" : ""}">
        ${rec ? '<span class="pd-tag">Recommended</span>' : ""}${top ? '<span class="pd-tag pd-tag-top">★ Everything included</span>' : ""}
        <div class="pd-top"><span class="pd-name">${pl.plan_name}</span>
          <span class="pd-price">${price ?? "—"}</span></div>
        ${cells}
        <div class="pd-acts">
          <a class="pd-buy" href="/checkout?plan=${pl.id}">Buy ${pl.plan_name}</a>
          <button type="button" class="pd-cart${pdCart.has(pl.id) ? " on" : ""}" data-plan="${pl.id}" aria-pressed="${pdCart.has(pl.id)}">${pdCart.has(pl.id) ? "Added to cart ✓" : "Add to cart"}</button>
        </div>
      </article>`;
    }).join("");
    const minINR = Math.min(...pdPlans.map((p) => Number(p.plan_price)).filter((v) => v > 0));
    if (Number.isFinite(minINR) && $("#ctaFrom")) $("#ctaFrom").textContent = "₹" + minINR.toLocaleString("en-IN");
    const rows = $("#ptabRows");
    if (rows) rows.innerHTML = sorted.map((pl) => `<span class="ptab-row${pl.plan_name.toLowerCase() === "premium" ? " rec" : ""}"><span>${pl.plan_name}</span><b>${pdPrice(pl) ?? "—"}</b></span>`).join("");
  };
  renderPlans();

  const pside = $("#pside"), ptab = $("#ptab"), drawer = $("#pdrawer"), scrim = $("#pscrim");
  const openDrawer = () => {
    drawer.hidden = false; scrim.hidden = false;
    ptab.setAttribute("aria-expanded", "true");
    if (window.gsap) {
      gsap.fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
      gsap.fromTo(drawer, { xPercent: 110 }, { xPercent: 0, duration: 0.55, ease: "power3.out" });
      gsap.from("#pdList .pd-plan", { x: 60, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: "power3.out", delay: 0.15 });
      gsap.to(pside, { xPercent: 110, duration: 0.3 });
    }
    $("#pdClose").focus();
  };
  const closeDrawer = () => {
    ptab.setAttribute("aria-expanded", "false");
    const done = () => { drawer.hidden = true; scrim.hidden = true; checkPtab(); (ptabShown ? ptab : $("#fromPrice").closest(".pf-buy").querySelector("a")).focus(); };
    if (!window.gsap) return done();
    gsap.to(scrim, { autoAlpha: 0, duration: 0.25 });
    if (ptabShown) gsap.to(pside, { xPercent: 0, duration: 0.35, delay: 0.2 });
    gsap.to(drawer, { xPercent: 110, duration: 0.4, ease: "power3.in", onComplete: done });
  };
  ptab.addEventListener("click", openDrawer);
  // the plans card appears only after the first fold (the hero)
  let ptabShown = false;
  const showPtab = (on) => {
    if (on === ptabShown || !drawer.hidden) return;
    ptabShown = on;
    if (window.gsap) gsap.to(pside, { xPercent: on ? 0 : 110, autoAlpha: on ? 1 : 0, duration: on ? 0.6 : 0.35, ease: on ? "power3.out" : "power2.in" });
    else pside.style.visibility = on ? "visible" : "hidden";
  };
  if (window.gsap) gsap.set(pside, { xPercent: 110, yPercent: -50, autoAlpha: 0 });
  const heroEl = $("#overview");
  const checkPtab = () => showPtab(heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.35);
  window.addEventListener("scroll", checkPtab, { passive: true });
  checkPtab();
  $("#pdClose").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) closeDrawer(); });
  $$(".pd-cur button").forEach((b) => b.addEventListener("click", () => {
    pdCur = b.dataset.cur;
    $$(".pd-cur button").forEach((x) => x.classList.toggle("on", x === b));
    renderPlans();
  }));
  // the hero's "View Plans" button opens the drawer too
  $$('a[href="#pricing"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openDrawer(); }));

  /* ---------- Live "Starting at" price from the plans API (read-only) ---------- */
  fetch("https://license.tdcatalog.com/api/plans")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((json) => {
      const plans = (json.data || json).filter((p) => p.project && p.project.name === "TDBuySell");
      if (plans.length) { pdPlans = plans; renderPlans(); }
      const min = Math.min(...plans.map((p) => Number(p.plan_price)).filter((v) => v > 0));
      if (!Number.isFinite(min)) return;
      const el = $("#fromPrice");
      el.dataset.price = min;
      el.textContent = money(min, el.dataset.currency);
    })
    .catch(() => { /* keep the fallback price in the HTML */ });

  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const mm = gsap.matchMedia();

  /* Reduced motion: no animations, everything stays visible. */
  mm.add("(prefers-reduced-motion: reduce)", () => {
    $$("[data-count]").forEach((el) => { el.textContent = format(el, +el.dataset.count); });
    $$(".check-list li").forEach((li) => li.classList.add("on"));
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    /* Background colour fields drift slowly */
    $$(".bg span").forEach((s, i) => {
      gsap.to(s, { x: gsap.utils.random(-120, 120), y: gsap.utils.random(-90, 90), duration: 14 + i * 3, ease: "sine.inOut", repeat: -1, yoyo: true });
    });

    /* ---------- 1. Hero: intro, price count-up and the concept image ---------- */

    document.fonts.ready.then(() => {
      const split = new SplitText("#pfTitle", { type: "words", wordsClass: "w" });
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .from(".nav .wrap > *", { y: -20, autoAlpha: 0, duration: 0.8, stagger: 0.08 })
        .from("[data-pf]", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.09 }, 0.1)
        .from(split.words, { yPercent: 90, autoAlpha: 0, duration: 1, stagger: 0.05 }, 0.2)
        .from(".incl li", { x: -16, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, 0.7)
        .from(".incl .tk", { scale: 0, rotate: -30, duration: 0.5, stagger: 0.1, ease: "back.out(3)" }, 0.75)
        .add(() => countPrice(), 0.9)
        // the concept image rises in, then floats gently
        .from("#heroFrame", { y: 60, scale: 0.94, autoAlpha: 0, duration: 1.3 }, 0.45)
        .from(".ov-tag", { scale: 0.6, autoAlpha: 0, duration: 0.6, stagger: 0.15, ease: "back.out(2)" }, 1.2)
        .from("#heroStores", { y: 30, autoAlpha: 0, duration: 0.9 }, 1)
        .from(".ov-hub", { scale: 0.5, autoAlpha: 0, duration: 0.5, ease: "back.out(2.5)" }, 1.9)
        .add(() => gsap.to("#heroFrame", { y: -10, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true }), 1.8)
        .add(() => startCursors(split.words), 1.5);
    });

    /* Collaborator-style cursors (Seller, Buyer, You) that select words in the headline */
    function startCursors(words) {
      const wrap = $("#titleWrap");
      const box = (from, to) => {
        const w = wrap.getBoundingClientRect();
        const rs = words.slice(from, to + 1).map((el) => el.getBoundingClientRect());
        const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top));
        const r = Math.max(...rs.map((x) => x.right)), b = Math.max(...rs.map((x) => x.bottom));
        return { x: l - w.left - 6, y: t - w.top + 4, w: r - l + 12, h: b - t - 4 };
      };
      // headline words: 0 Launch · 1 Your · 2 Own · 3 Buy · 4 & · 5 Sell · 6 Marketplace
      // resting spots sit in the empty space to the right of each line
      const end = (i) => box(i, i);
      const plan = [
        { who: "seller", box: box(0, 0), rest: { x: end(5).x + end(5).w + 70, y: end(5).y + 4 } },
        { who: "buyer", box: box(3, 5), rest: { x: end(6).x + end(6).w + 34, y: end(6).y + 6 } },
        { who: "owner", box: box(1, 2), rest: { x: end(2).x + end(2).w + 16, y: end(2).y - 4 } },
      ];
      plan.forEach((p) => {
        gsap.set(`[data-cur="${p.who}"]`, { x: p.rest.x, y: p.rest.y });
        gsap.set(`[data-sel="${p.who}"]`, { x: p.box.x, y: p.box.y, height: p.box.h, width: 0 });
      });
      gsap.to(".cur", { opacity: 1, duration: 0.5, stagger: 0.15 });

      const tl = gsap.timeline({ repeat: -1, delay: 0.4 });
      plan.forEach((p, i) => {
        const cur = `[data-cur="${p.who}"]`, sel = `[data-sel="${p.who}"]`;
        const at = i * 3.2;
        // move to the start of the words, then "drag" across them
        tl.to(cur, { x: p.box.x, y: p.box.y + p.box.h - 8, duration: 0.9, ease: "power3.inOut" }, at)
          .set(sel, { width: 0, opacity: 1 }, at + 0.9)
          .to(sel, { width: p.box.w, duration: 0.7, ease: "power2.inOut" }, at + 0.9)
          .to(cur, { x: p.box.x + p.box.w - 6, duration: 0.7, ease: "power2.inOut" }, at + 0.9)
          .to(sel, { opacity: 0, duration: 0.5 }, at + 2.6)
          .to(cur, { x: p.rest.x, y: p.rest.y, duration: 1.1, ease: "power3.inOut" }, at + 2.4);
      });
      // small idle wobble so they feel alive
      $$(".cur em").forEach((el, i) => gsap.to(el, { y: i % 2 ? 3 : -3, duration: 1.4 + i * 0.3, ease: "sine.inOut", repeat: -1, yoyo: true }));
    }

    function countPrice() {
      const el = $("#fromPrice");
      const o = { v: 0 };
      gsap.to(o, { v: +el.dataset.price, duration: 1.4, ease: "power2.out", onUpdate: () => { el.textContent = money(o.v, el.dataset.currency); } });
    }

    /* ---------- Generic reveal for headings and copy ---------- */
    $$("[data-reveal]").forEach((el) => {
      gsap.from(el, { y: 36, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    $$(".h2").forEach((h) => {
      const s = new SplitText(h, { type: "lines", linesClass: "ln" });
      // room below each line for descenders (g, y, p), and the mask is removed once the reveal ends
      s.lines.forEach((l) => { l.style.overflow = "hidden"; l.style.paddingBottom = "0.16em"; l.style.marginBottom = "-0.16em"; l.innerHTML = `<span style="display:inline-block">${l.innerHTML}</span>`; });
      gsap.from(h.querySelectorAll(".ln > span"), { yPercent: 105, duration: 1, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 85%" },
        onComplete: () => s.lines.forEach((l) => { l.style.overflow = "visible"; }) });
    });

    /* ---------- New sections ---------- */
    const rise = (sel, trigger, extra = {}) => gsap.from(sel, { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.07, ease: "power3.out",
      clearProps: "transform", scrollTrigger: { trigger, start: "top 85%" }, ...extra });
    // compact CTAs scale up softly
    $$("[data-cta]").forEach((c) => gsap.from(c, { y: 30, scale: 0.97, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%" } }));
    $$("[data-img]").forEach((im) => gsap.from(im, { y: 50, scale: 0.96, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: im, start: "top 88%" } }));
    // features hero: callouts slide in from their side, then float gently
    gsap.timeline({ scrollTrigger: { trigger: ".feat-hero", start: "top 75%" } })
      .from(".fh-stage > *", { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" }, 0)
      .from(".fco-top", { y: -16, autoAlpha: 0, duration: 0.6, ease: "back.out(2)" }, 0.4)
      .from("[class*='fco-l']", { x: -40, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, 0.6)
      .from("[class*='fco-r']", { x: 40, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, 0.6);
    $$(".fco").forEach((el, i) => gsap.to(el, { y: i % 2 ? 5 : -5, duration: 2.6 + (i % 3) * 0.4, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.5 }));
    // pointer lines: from each label's dot to the exact spot on the phone it describes
    const fh = $(".feat-hero"), fhSvg = $(".fh-lines");
    if (fh && fhSvg) {
      let fhOn = false;
      new IntersectionObserver(([e]) => { fhOn = e.isIntersecting; }).observe(fh);
      const draw = () => {
        if (!fhOn) return;
        const f = fh.getBoundingClientRect();
        let out = "";
        $$(".feat-hero [data-co]").forEach((co) => {
          const k = co.dataset.co, an = fh.querySelector(`[data-anchor="${k}"]`);
          if (!an || getComputedStyle(co).opacity < 0.05) return;
          const c = co.getBoundingClientRect(), t = an.getBoundingClientRect();
          const left = k[0] === "l";
          const x1 = (left ? c.right + 13 : c.left - 13) - f.left, y1 = c.top + c.height / 2 - f.top;
          const x2 = (left ? t.left : t.left + t.width / 2) - f.left, y2 = t.top + t.height / 2 - f.top;
          const mx = (x1 + x2) / 2;
          const op = Math.min(1, getComputedStyle(co).opacity);
          out += `<g opacity="${op}"><path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}"/><circle class="h" cx="${x2}" cy="${y2}" r="7"/><circle class="t" cx="${x2}" cy="${y2}" r="3.2"/></g>`;
        });
        fhSvg.innerHTML = out;
      };
      gsap.ticker.add(draw);
    }
    $$(".fgroup").forEach((g) => rise(g.querySelectorAll("[data-feat]"), g));
    rise("[data-rev]", ".rev-grid");
    rise("[data-sup]", ".sup-grid");
    rise("[data-faq]", ".faq-list", { y: 20, stagger: 0.06 });
    // launch steps: the line fills, then each step pops
    gsap.timeline({ scrollTrigger: { trigger: "#steps", start: "top 78%" } })
      .from("[data-step]", { y: 40, autoAlpha: 0, duration: 0.7, stagger: 0.2, ease: "power3.out" })
      .from("#stepsFill", { scaleX: 0, duration: 1.2, ease: "power2.inOut" }, 0.2)
      .from(".step-ic", { scale: 0.3, duration: 0.6, stagger: 0.35, ease: "back.out(2.6)" }, 0.3);
    // payments: chips pop, then a small checkout loop (select a method, pay, paid)
    gsap.from("[data-pay]", { scale: 0.6, autoAlpha: 0, duration: 0.5, stagger: 0.06, ease: "back.out(2.4)", scrollTrigger: { trigger: ".pay-chips", start: "top 85%" } });
    const opts = $$(".pc-opts span"), payBtn = $("#pcPay");
    if (opts.length && payBtn) {
      let k = 0;
      const payLoop = gsap.timeline({ repeat: -1, paused: true, repeatDelay: 0.6 });
      payLoop
        .call(() => { k = (k + 1) % opts.length; opts.forEach((o, n) => o.classList.toggle("on", n === k)); payBtn.classList.remove("done"); payBtn.textContent = "Pay securely"; })
        .to(payBtn, { scale: 0.96, duration: 0.15, yoyo: true, repeat: 1 }, 1.2)
        .call(() => { payBtn.classList.add("done"); payBtn.textContent = "Paid ✓"; }, null, 1.6)
        .to({}, { duration: 1.4 });
      ScrollTrigger.create({ trigger: ".pay-card", start: "top 80%", end: "bottom top", onToggle: (st) => (st.isActive ? payLoop.play() : payLoop.pause()) });
    }

    /* ---------- 2. Live demo: cards rise in, the flow line draws, the ad gets approved ---------- */
    const demoTl = gsap.timeline({ scrollTrigger: { trigger: "#demoFlow", start: "top 75%" } });
    demoTl
      .from("[data-dcard]", { y: 70, autoAlpha: 0, scale: 0.96, duration: 1, stagger: 0.18, ease: "power3.out" })
      .from(".bubble", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.5, ease: "power2.out" }, 1)
      .to("#dcApprove", { scale: 0.9, duration: 0.15, yoyo: true, repeat: 1 }, 1.8)
      .add(() => { const b = $("#dcApprove"); b.textContent = "Approved ✓"; b.style.background = "#16a36a"; }, 2.1)
      .from(".v-web .search-card", { y: 40, autoAlpha: 0, duration: 0.7, ease: "power3.out" }, 2.3);
    gsap.to(".v-app .dc-phone", { y: -12, duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true });

    /* ---------- 3. Orbit ---------- */
    // gentle sway instead of full turns, so every category stays on the visible top half
    [["1", 7, 7], ["2", -6, 9], ["3", 5, 11]].forEach(([n, deg, dur]) => {
      const ring = $(`[data-ring="${n}"]`);
      gsap.fromTo(ring, { rotation: -deg }, { rotation: deg, duration: dur, ease: "sine.inOut", repeat: -1, yoyo: true });
      // counter-rotate the chips so their text stays upright
      gsap.fromTo(ring.querySelectorAll(".cat .chip"), { rotation: deg }, { rotation: -deg, duration: dur, ease: "sine.inOut", repeat: -1, yoyo: true });
    });
    // each chip floats a little on its own
    $$(".ring .cat .chip").forEach((c, i) => gsap.to(c, { y: i % 2 ? 6 : -6, duration: 2.4 + (i % 3) * 0.5, ease: "sine.inOut", repeat: -1, yoyo: true }));
    gsap.from(".ring", {
      scale: 0.6, autoAlpha: 0, duration: 1.4, stagger: 0.15, ease: "power3.out",
      scrollTrigger: { trigger: "#orbitStage", start: "top 80%" },
    });
    gsap.fromTo("#buildPhone", { y: 200 }, {
      y: 0, ease: "none",
      scrollTrigger: { trigger: "#orbitStage", start: "top bottom", end: "center center", scrub: 1 },
    });

    /* ---------- 4. Admin heading tags: pop in, then a spotlight moves across them ---------- */
    // every row of platform tags (the admin heading and the closing section): pop in, then a spotlight moves across them
    $$(".pill-tag").map((t) => t.parentElement).filter((p, i, a) => a.indexOf(p) === i).forEach((row) => {
      const tags = [...row.querySelectorAll(":scope > .pill-tag")];
      gsap.from(tags, {
        y: 18, scale: 0.7, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "back.out(2.4)",
        scrollTrigger: { trigger: row, start: "top 88%" },
        onComplete: () => {
          let i = 0;
          const step = () => {
            tags.forEach((t, k) => {
              const on = k === i;
              t.classList.toggle("is-on", on);
              gsap.to(t, { y: on ? -3 : 0, scale: on ? 1.06 : 1, duration: 0.45, ease: "power3.out" });
            });
            i = (i + 1) % tags.length;
          };
          step();
          setInterval(step, 1600);
        },
      });
    });

    /* ---------- 4. Admin ---------- */
    const adminTl = gsap.timeline({ scrollTrigger: { trigger: "#adminStage", start: "top 72%" } });
    adminTl
      .from("#adminPanel", { y: 80, autoAlpha: 0, scale: 0.96, duration: 1.1, ease: "power3.out" })
      .from("#adminPanel .as-back", { x: 60, y: -20, autoAlpha: 0, duration: 0.9, ease: "power3.out" }, 0.35)
      .add(() => {
        $$(".check-list li").forEach((li, i) => setTimeout(() => li.classList.add("on"), i * 260));
        countUp($$("#adminPanel [data-count]"));
      }, 0.6)
      .from("#adminStage .float-a, #adminStage .float-b", { autoAlpha: 0, scale: 0.7, y: 40, duration: 0.9, stagger: 0.2, ease: "back.out(1.6)" }, 0.8)
      .from(".admin-note", { autoAlpha: 0, y: 20, duration: 0.8, stagger: 0.15 }, 1);
    gsap.to("#adminStage .float-a", { yPercent: -18, duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true });
    gsap.to("#adminStage .float-b", { yPercent: 6, duration: 3.4, ease: "sine.inOut", repeat: -1, yoyo: true });
    // reviews slider: one card, slides cross-fade every 5s; dots jump, hover pauses
    const rv = $("#rvSlider");
    if (rv) {
      const slides = [...rv.querySelectorAll(".rv-slide")], dots = [...rv.querySelectorAll(".rv-dots button")];
      let cur = 0, paused = false;
      const go = (n) => {
        if (n === cur) return;
        const out = slides[cur], inn = slides[n];
        gsap.killTweensOf(slides);
        slides.forEach((s) => { if (s !== out && s !== inn) gsap.set(s, { autoAlpha: 0, x: 0 }); });
        gsap.to(out, { autoAlpha: 0, x: -24, duration: 0.45, ease: "power2.in" });
        gsap.fromTo(inn, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.55, delay: 0.3, ease: "power3.out" });
        dots[cur].classList.remove("on"); dots[n].classList.add("on"); cur = n;
      };
      let timer;
      const auto = () => { clearInterval(timer); timer = setInterval(() => { if (!paused && !document.hidden) go((cur + 1) % slides.length); }, 5000); };
      dots.forEach((d, i) => d.addEventListener("click", () => { go(i); auto(); }));
      rv.addEventListener("mouseenter", () => (paused = true));
      rv.addEventListener("mouseleave", () => (paused = false));
      auto();
    }

  });

  /* ---------- helpers ---------- */
  function money(v, cur) {
    const sym = cur === "USD" ? "$" : "₹";
    return sym + Math.round(v).toLocaleString(cur === "USD" ? "en-US" : "en-IN");
  }
  function format(el, v) {
    const dec = +(el.dataset.decimals || 0);
    return v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (el.dataset.suffix || "");
  }
  function countUp(els) {
    els.forEach((el) => {
      const o = { v: 0 };
      gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: "power2.out", onUpdate: () => { el.textContent = format(el, o.v); } });
    });
  }
})();
