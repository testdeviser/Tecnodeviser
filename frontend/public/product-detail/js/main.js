/* BuySell Product Page v8 — Desktop interactions */
(function () {
  'use strict';

  var PLANS = {
    basic: { name: 'Basic', price: 4000, tagline: 'Best for Website Launch & Setup', points: ['Full Source Code', 'All Core Marketplace Features', 'Admin Dashboard'] },
    advanced: { name: 'Advanced', price: 14999, tagline: 'Best for Android + iOS App Setup', points: ['Android App Setup', 'iOS App Setup', 'App Configuration'] },
    premium: { name: 'Premium', price: 29999, tagline: 'Best for Website + Android + iOS Setup', points: ['Website & App Integration', 'Logo & Brand Color Integration', 'iOS App Setup', 'Admin Panel Configuration'] },
    super: { name: 'Super', price: 49999, tagline: 'Best for Complete Marketplace Launch & Branding', points: ['Everything Included in Premium', 'Advanced Homepage Customization', 'Premium Website & App Branding', '5 Custom Homepage Banners', '10 Category Graphics', 'Priority Technical Support'] }
  };
  var SECTION_IDS = ['tab-overview', 'demo', 'pricing', 'install', 'tab-faq', 'support'];

  var state = { plan: 'basic' };
  // Coming back from compare.html with ?plan=… preselects that plan
  try {
    var fromUrl = new URLSearchParams(window.location.search).get('plan');
    if (fromUrl && PLANS[fromUrl]) state.plan = fromUrl;
  } catch (e) {}
  var CHECK = '<svg class="ok" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"></path></svg>';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function money(n) { return '₹' + Number(n).toLocaleString('en-IN'); }

  function scrollToId(id, offset) {
    var el = document.getElementById(id);
    if (!el) return;
    var off = offset == null ? 72 : offset;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
  }

  /* ---------- Section nav: sticky + active tab ---------- */
  var nav = $('#sectionNav');
  var navSlot = $('#navSlot');
  var tabs = $$('.tab', nav);

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { scrollToId(tab.dataset.target); });
  });

  function onScroll() {
    var active = -1;
    SECTION_IDS.forEach(function (id, i) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 180) active = i;
    });
    tabs.forEach(function (tab, i) { tab.classList.toggle('is-active', i === active); });
    nav.classList.toggle('is-stuck', navSlot.getBoundingClientRect().top <= 0);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Plan picker ---------- */
  var planOpts = $$('.lic-opt[data-plan]');
  function renderPlan() {
    planOpts.forEach(function (b) {
      var on = b.dataset.plan === state.plan;
      b.classList.toggle('is-on', on);
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    var plan = PLANS[state.plan];
    $$('#pricing [data-col]').forEach(function (c) { c.classList.toggle('featured', c.dataset.col === state.plan); });
    $('#planTagline').textContent = plan.tagline;
    var list = $('#planPoints');
    list.innerHTML = '';
    plan.points.forEach(function (text) {
      var li = document.createElement('li');
      li.innerHTML = CHECK;
      li.appendChild(document.createTextNode(text));
      list.appendChild(li);
    });
    $('#totalSummary').textContent = plan.name + ' plan · one-time payment';
    $('#totalAmount').textContent = money(plan.price);
  }
  planOpts.forEach(function (b) {
    b.addEventListener('click', function () { state.plan = b.dataset.plan; renderPlan(); });
  });
  // Pricing table buttons select the same plan
  $$('[data-pick-plan]').forEach(function (b) {
    b.addEventListener('click', function () { state.plan = b.dataset.pickPlan; renderPlan(); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); state.plan = b.dataset.pickPlan; renderPlan(); }
    });
  });
  renderPlan();

  /* ---------- Add to cart ---------- */
  var cartBtn = $('#addToCart');
  cartBtn.addEventListener('click', function () { cartBtn.textContent = 'Added ✓'; });

  /* ---------- Copy credentials ---------- */
  $$('[data-copy]').forEach(function (btn) {
    var timer;
    btn.addEventListener('click', function () {
      try { navigator.clipboard.writeText(btn.dataset.copy); } catch (e) {}
      btn.textContent = 'Copied';
      clearTimeout(timer);
      timer = setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
    });
  });

  /* ---------- FAQ accordion (one open at a time) ---------- */
  var faqItems = $$('.faq-item');
  faqItems.forEach(function (item) {
    $('.faq-q', item).addEventListener('click', function () {
      var wasOpen = item.classList.contains('is-open');
      faqItems.forEach(function (other) {
        other.classList.remove('is-open');
        $('.icon', other).textContent = '+';
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        $('.icon', item).textContent = '×';
      }
    });
  });

  /* ---------- Sliders (pre-sale contacts, testimonials) ----------
     data-autoplay="ms", data-per-view="n", data-loop (endless, Slick-style: clones fill the wrap-around) */
  $$('[data-slider]').forEach(function (slider) {
    var track = $('.slider-track', slider);
    var slides = $$('.slide', slider);
    var dotsWrap = $('.slider-dots', slider);
    var delay = Number(slider.dataset.autoplay) || 0;
    var perView = Number(slider.dataset.perView) || 1;
    var loop = slider.hasAttribute('data-loop') && slides.length > 1;
    var count = slides.length;
    var positions = loop ? count : Math.max(1, count - perView + 1);
    var index = 0;
    var timer;

    // Loop mode: append copies of the first slides so the last step slides smoothly back to the start
    if (loop) {
      for (var c = 0; c < perView; c++) {
        var clone = slides[c % count].cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      }
    }

    var dots = slides.slice(0, positions).map(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Show ' + (slider.dataset.label || 'contact') + ' ' + (i + 1));
      dot.addEventListener('click', function () { go(i); restart(); });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function place(i, animate) {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.style.transition = animate ? '' : 'none';
      track.style.transform = 'translateX(calc(' + (-i) + ' * (100% + ' + gap + 'px) / ' + perView + '))';
      if (!animate) { void track.offsetWidth; track.style.transition = ''; }
    }
    function go(i) {
      if (loop) {
        if (i < 0) { place(count, false); i = count - 1; }   // jump to the clone of slide 1, then slide back
        place(i, true);
        if (i >= count) {
          track.addEventListener('transitionend', function snap() {
            track.removeEventListener('transitionend', snap);
            place(0, false);
          });
        }
        index = i % count;
      } else {
        index = (i + positions) % positions;
        place(index, true);
      }
      dots.forEach(function (d, k) {
        d.classList.toggle('is-active', k === index);
        d.setAttribute('aria-selected', k === index ? 'true' : 'false');
      });
    }
    function restart() {
      clearInterval(timer);
      if (delay && positions > 1) timer = setInterval(function () { go(index + 1); }, delay);
    }

    var prev = $('[data-prev]', slider), next = $('[data-next]', slider);
    if (prev) prev.addEventListener('click', function () { go(index - 1); restart(); });
    if (next) next.addEventListener('click', function () { go(index + 1); restart(); });

    // Pause on hover, swipe/drag to change slide
    slider.addEventListener('mouseenter', function () { clearInterval(timer); });
    slider.addEventListener('mouseleave', restart);
    var startX = null;
    slider.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    slider.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); restart(); }
      startX = null;
    });

    if (positions < 2) {
      var controls = $('.slider-controls', slider);
      (controls || dotsWrap).hidden = true;
    }
    go(0);
    restart();
  });

  /* ---------- Arriving with a #hash (e.g. from compare.html): scroll once the page has laid out ---------- */
  if (window.location.hash.length > 1) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        var el = document.getElementById(window.location.hash.slice(1));
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'instant' });
      }, 50);
    });
  }

  /* ---------- Misc scroll buttons ---------- */
  $$('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); scrollToId(b.dataset.scroll); });
  });
})();
