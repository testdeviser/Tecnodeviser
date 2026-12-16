import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * The page's animations and small interactions, ported from design/buysell-redesign/assets/js/main.js.
 * Everything is created inside a gsap.context scoped to the page root, and every timer, listener,
 * observer and ticker callback is tracked, so the returned cleanup leaves nothing running.
 * Plans, prices and the drawer are React components (they use the real cart) and are not handled here.
 */
export function initBuySellAnimations(root: HTMLElement): () => void {
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
  const cleanups: Array<() => void> = [];
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    cleanups.push(() => window.clearTimeout(id));
  };
  const every = (fn: () => void, ms: number) => {
    const id = window.setInterval(fn, ms);
    cleanups.push(() => window.clearInterval(id));
    return id;
  };
  const listen = (target: EventTarget, type: string, fn: EventListener) => {
    target.addEventListener(type, fn);
    cleanups.push(() => target.removeEventListener(type, fn));
  };
  let alive = true;
  cleanups.push(() => {
    alive = false;
  });

  /* ---------- Copy buttons (demo credentials) ---------- */
  listen(root, "click", (event) => {
    const btn = (event.target as Element | null)?.closest<HTMLButtonElement>("[data-copy]");
    if (!btn) return;
    void navigator.clipboard?.writeText(btn.dataset.copy ?? "").catch(() => undefined);
    btn.textContent = "Copied ✓";
    btn.classList.add("done");
    gsap.fromTo(btn, { scale: 0.85 }, { scale: 1, duration: 0.4, ease: "back.out(3)" });
    later(() => {
      btn.textContent = "Copy";
      btn.classList.remove("done");
    }, 1600);
  });

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      $$(".check-list li").forEach((li) => li.classList.add("on"));
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* Background colour fields drift slowly */
      $$(".bg span").forEach((s, i) => {
        gsap.to(s, { x: gsap.utils.random(-120, 120), y: gsap.utils.random(-90, 90), duration: 14 + i * 3, ease: "sine.inOut", repeat: -1, yoyo: true });
      });

      /* ---------- 1. Hero ---------- */
      void document.fonts.ready.then(() => {
        if (!alive) return;
        ctx.add(() => {
          const title = $("#pfTitle");
          if (!title) return;
          const split = new SplitText(title, { type: "words", wordsClass: "w" });
          gsap
            .timeline({ defaults: { ease: "power4.out" } })
            .from("[data-pf]", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.09 }, 0.1)
            .from(split.words, { yPercent: 90, autoAlpha: 0, duration: 1, stagger: 0.05 }, 0.2)
            .from(".incl li", { x: -16, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, 0.7)
            .from(".incl .tk", { scale: 0, rotate: -30, duration: 0.5, stagger: 0.1, ease: "back.out(3)" }, 0.75)
            .from("#heroFrame", { y: 60, scale: 0.94, autoAlpha: 0, duration: 1.3 }, 0.45)
            .from(".ov-tag", { scale: 0.6, autoAlpha: 0, duration: 0.6, stagger: 0.15, ease: "back.out(2)" }, 1.2)
            .from("#heroStores", { y: 30, autoAlpha: 0, duration: 0.9 }, 1)
            .from(".ov-hub", { scale: 0.5, autoAlpha: 0, duration: 0.5, ease: "back.out(2.5)" }, 1.9)
            .add(() => {
              gsap.to("#heroFrame", { y: -10, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true });
            }, 1.8)
            .add(() => startCursors(split.words as HTMLElement[]), 1.5);
        });
      });

      /* Collaborator-style cursors (Seller, Buyer, You) that select words in the headline */
      function startCursors(words: HTMLElement[]) {
        const wrap = $("#titleWrap");
        if (!wrap || words.length < 7) return;
        const box = (from: number, to: number) => {
          const w = wrap.getBoundingClientRect();
          const rs = words.slice(from, to + 1).map((el) => el.getBoundingClientRect());
          const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top));
          const r = Math.max(...rs.map((x) => x.right)), b = Math.max(...rs.map((x) => x.bottom));
          return { x: l - w.left - 6, y: t - w.top + 4, w: r - l + 12, h: b - t - 4 };
        };
        // headline words: 0 Launch · 1 Your · 2 Own · 3 Buy · 4 & · 5 Sell · 6 Marketplace
        const end = (i: number) => box(i, i);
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
          tl.to(cur, { x: p.box.x, y: p.box.y + p.box.h - 8, duration: 0.9, ease: "power3.inOut" }, at)
            .set(sel, { width: 0, opacity: 1 }, at + 0.9)
            .to(sel, { width: p.box.w, duration: 0.7, ease: "power2.inOut" }, at + 0.9)
            .to(cur, { x: p.box.x + p.box.w - 6, duration: 0.7, ease: "power2.inOut" }, at + 0.9)
            .to(sel, { opacity: 0, duration: 0.5 }, at + 2.6)
            .to(cur, { x: p.rest.x, y: p.rest.y, duration: 1.1, ease: "power3.inOut" }, at + 2.4);
        });
        $$(".cur em").forEach((el, i) => gsap.to(el, { y: i % 2 ? 3 : -3, duration: 1.4 + i * 0.3, ease: "sine.inOut", repeat: -1, yoyo: true }));
      }

      /* ---------- Generic reveals ---------- */
      $$("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 36, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      $$(".h2").forEach((h) => {
        const s = new SplitText(h, { type: "lines", linesClass: "ln" });
        // room below each line for descenders (g, y, p); the mask is removed once the reveal ends
        (s.lines as HTMLElement[]).forEach((l) => {
          l.style.overflow = "hidden";
          l.style.paddingBottom = "0.16em";
          l.style.marginBottom = "-0.16em";
          l.innerHTML = `<span style="display:inline-block">${l.innerHTML}</span>`;
        });
        gsap.from(h.querySelectorAll(".ln > span"), {
          yPercent: 105, duration: 1, stagger: 0.1, ease: "power4.out",
          scrollTrigger: { trigger: h, start: "top 85%" },
          onComplete: () => (s.lines as HTMLElement[]).forEach((l) => { l.style.overflow = "visible"; }),
        });
      });

      const rise = (targets: gsap.TweenTarget, trigger: gsap.DOMTarget, extra: gsap.TweenVars = {}) =>
        gsap.from(targets, { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.07, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger, start: "top 85%" }, ...extra });
      $$("[data-cta]").forEach((c) => gsap.from(c, { y: 30, scale: 0.97, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%" } }));
      $$("[data-img]").forEach((im) => gsap.from(im, { y: 50, scale: 0.96, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: im, start: "top 88%" } }));

      /* Features image: callouts slide in, float, and pointer lines join each to its spot on the phones */
      const fh = $(".feat-hero"), fhSvg = $<SVGSVGElement>(".fh-lines");
      if (fh) {
        gsap.timeline({ scrollTrigger: { trigger: fh, start: "top 75%" } })
          .from(".fh-stage > *", { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" }, 0)
          .from(".fco-top", { y: -16, autoAlpha: 0, duration: 0.6, ease: "back.out(2)" }, 0.4)
          .from("[class*='fco-l']", { x: -40, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, 0.6)
          .from("[class*='fco-r']", { x: 40, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, 0.6);
        $$(".fco").forEach((el, i) => gsap.to(el, { y: i % 2 ? 5 : -5, duration: 2.6 + (i % 3) * 0.4, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.5 }));
      }
      if (fh && fhSvg) {
        let visible = false;
        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        });
        io.observe(fh);
        cleanups.push(() => io.disconnect());
        const draw = () => {
          if (!visible) return;
          const f = fh.getBoundingClientRect();
          let out = "";
          $$(".feat-hero [data-co]").forEach((co) => {
            const k = co.dataset.co ?? "", an = fh.querySelector(`[data-anchor="${k}"]`);
            const op = Number(getComputedStyle(co).opacity);
            if (!an || op < 0.05) return;
            const c = co.getBoundingClientRect(), t = an.getBoundingClientRect();
            const left = k[0] === "l";
            const x1 = (left ? c.right + 13 : c.left - 13) - f.left, y1 = c.top + c.height / 2 - f.top;
            const x2 = (left ? t.left : t.left + t.width / 2) - f.left, y2 = t.top + t.height / 2 - f.top;
            const mx = (x1 + x2) / 2;
            out += `<g opacity="${Math.min(1, op)}"><path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}"/><circle class="h" cx="${x2}" cy="${y2}" r="7"/><circle class="t" cx="${x2}" cy="${y2}" r="3.2"/></g>`;
          });
          fhSvg.innerHTML = out;
        };
        gsap.ticker.add(draw);
        cleanups.push(() => gsap.ticker.remove(draw));
      }

      $$(".fgroup").forEach((g) => rise(g.querySelectorAll("[data-feat]"), g));
      if ($(".rev-grid")) rise("[data-rev]", ".rev-grid");
      if ($(".sup-grid")) rise("[data-sup]", ".sup-grid");
      if ($(".faq-list")) rise("[data-faq]", ".faq-list", { y: 20, stagger: 0.06 });

      /* Launch steps: the line fills, then each step pops */
      if ($("#steps")) {
        gsap.timeline({ scrollTrigger: { trigger: "#steps", start: "top 78%" } })
          .from("[data-step]", { y: 40, autoAlpha: 0, duration: 0.7, stagger: 0.2, ease: "power3.out" })
          .from("#stepsFill", { scaleX: 0, duration: 1.2, ease: "power2.inOut" }, 0.2)
          .from(".step-ic", { scale: 0.3, duration: 0.6, stagger: 0.35, ease: "back.out(2.6)" }, 0.3);
      }

      /* Payments: chips pop, then a small checkout loop */
      if ($(".pay-chips")) gsap.from("[data-pay]", { scale: 0.6, autoAlpha: 0, duration: 0.5, stagger: 0.06, ease: "back.out(2.4)", scrollTrigger: { trigger: ".pay-chips", start: "top 85%" } });
      const opts = $$(".pc-opts span"), payBtn = $("#pcPay");
      if (opts.length && payBtn && $(".pay-card")) {
        let k = 0;
        const payLoop = gsap.timeline({ repeat: -1, paused: true, repeatDelay: 0.6 });
        payLoop
          .call(() => {
            k = (k + 1) % opts.length;
            opts.forEach((o, n) => o.classList.toggle("on", n === k));
            payBtn.classList.remove("done");
            payBtn.textContent = "Pay securely";
          })
          .to(payBtn, { scale: 0.96, duration: 0.15, yoyo: true, repeat: 1 }, 1.2)
          .call(() => {
            payBtn.classList.add("done");
            payBtn.textContent = "Paid ✓";
          }, undefined, 1.6)
          .to({}, { duration: 1.4 });
        ScrollTrigger.create({ trigger: ".pay-card", start: "top 80%", end: "bottom top", onToggle: (st) => (st.isActive ? payLoop.play() : payLoop.pause()) });
      }

      /* ---------- 2. Live demo ---------- */
      if ($("#demoFlow")) {
        gsap.timeline({ scrollTrigger: { trigger: "#demoFlow", start: "top 75%" } })
          .from("[data-dcard]", { y: 70, autoAlpha: 0, scale: 0.96, duration: 1, stagger: 0.18, ease: "power3.out" })
          .from(".bubble", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.5, ease: "power2.out" }, 1)
          .to("#dcApprove", { scale: 0.9, duration: 0.15, yoyo: true, repeat: 1 }, 1.8)
          .add(() => {
            const b = $("#dcApprove");
            if (!b) return;
            b.textContent = "Approved ✓";
            b.style.background = "#16a36a";
          }, 2.1)
          .from(".v-web .search-card", { y: 40, autoAlpha: 0, duration: 0.7, ease: "power3.out" }, 2.3);
      }
      if ($(".v-app .dc-phone")) gsap.to(".v-app .dc-phone", { y: -12, duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true });

      /* ---------- 3. Orbit: gentle sway, chips counter-rotate to stay upright ---------- */
      ([["1", 7, 7], ["2", -6, 9], ["3", 5, 11]] as const).forEach(([n, deg, dur]) => {
        const ring = $(`[data-ring="${n}"]`);
        if (!ring) return;
        gsap.fromTo(ring, { rotation: -deg }, { rotation: deg, duration: dur, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.fromTo(ring.querySelectorAll(".cat .chip"), { rotation: deg }, { rotation: -deg, duration: dur, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
      $$(".ring .cat .chip").forEach((c, i) => gsap.to(c, { y: i % 2 ? 6 : -6, duration: 2.4 + (i % 3) * 0.5, ease: "sine.inOut", repeat: -1, yoyo: true }));
      if ($("#orbitStage")) {
        gsap.from(".ring", { scale: 0.6, autoAlpha: 0, duration: 1.4, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: "#orbitStage", start: "top 80%" } });
        gsap.fromTo("#buildPhone", { y: 200 }, { y: 0, ease: "none", scrollTrigger: { trigger: "#orbitStage", start: "top bottom", end: "center center", scrub: 1 } });
      }

      /* ---------- Platform tags: pop in, then a spotlight moves across them ---------- */
      $$(".pill-tag")
        .map((t) => t.parentElement)
        .filter((p, i, a): p is HTMLElement => !!p && a.indexOf(p) === i)
        .forEach((row) => {
          const tags = Array.from(row.querySelectorAll<HTMLElement>(":scope > .pill-tag"));
          gsap.from(tags, {
            y: 18, scale: 0.7, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "back.out(2.4)",
            scrollTrigger: { trigger: row, start: "top 88%" },
            onComplete: () => {
              if (!alive) return;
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
              every(step, 1600);
            },
          });
        });

      /* ---------- 4. Admin ---------- */
      if ($("#adminStage")) {
        gsap.timeline({ scrollTrigger: { trigger: "#adminStage", start: "top 72%" } })
          .from("#adminPanel", { y: 80, autoAlpha: 0, scale: 0.96, duration: 1.1, ease: "power3.out" })
          .from("#adminPanel .as-back", { x: 60, y: -20, autoAlpha: 0, duration: 0.9, ease: "power3.out" }, 0.35)
          .add(() => $$(".check-list li").forEach((li, i) => later(() => li.classList.add("on"), i * 260)), 0.6)
          .from("#adminStage .float-a, #adminStage .float-b", { autoAlpha: 0, scale: 0.7, y: 40, duration: 0.9, stagger: 0.2, ease: "back.out(1.6)" }, 0.8);
        gsap.to("#adminStage .float-a", { yPercent: -18, duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to("#adminStage .float-b", { yPercent: 6, duration: 3.4, ease: "sine.inOut", repeat: -1, yoyo: true });
      }
    });

    /* Reviews slider (runs with or without reduced motion): cross-fades every 5s, dots jump, hover pauses */
    const rv = $("#rvSlider");
    if (rv) {
      const slides = Array.from(rv.querySelectorAll<HTMLElement>(".rv-slide"));
      const dots = Array.from(rv.querySelectorAll<HTMLButtonElement>(".rv-dots button"));
      let cur = 0, paused = false, timer = 0;
      const go = (n: number) => {
        if (n === cur) return;
        const out = slides[cur], inn = slides[n];
        gsap.killTweensOf(slides);
        slides.forEach((s) => {
          if (s !== out && s !== inn) gsap.set(s, { autoAlpha: 0, x: 0 });
        });
        gsap.to(out, { autoAlpha: 0, x: -24, duration: 0.45, ease: "power2.in" });
        gsap.fromTo(inn, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.55, delay: 0.3, ease: "power3.out" });
        dots[cur]?.classList.remove("on");
        dots[n]?.classList.add("on");
        cur = n;
      };
      const auto = () => {
        window.clearInterval(timer);
        timer = window.setInterval(() => {
          if (!paused && !document.hidden) go((cur + 1) % slides.length);
        }, 5000);
      };
      cleanups.push(() => window.clearInterval(timer));
      dots.forEach((d, i) => listen(d, "click", () => {
        go(i);
        auto();
      }));
      listen(rv, "mouseenter", () => { paused = true; });
      listen(rv, "mouseleave", () => { paused = false; });
      auto();
    }

    cleanups.push(() => mm.revert());
  }, root);

  return () => {
    cleanups.reverse().forEach((fn) => fn());
    ctx.revert();
  };
}
