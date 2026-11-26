/* Kestrel Comfort Air: Option A "Cool relief"
   1. Scroll-linked --heat (1 → 0) drives the warm-to-cool hero, the dial and the header readout.
   2. Staggered reveal on scroll.
   3. Preview-only form: nothing is ever sent. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Thermostat: 100°F outside → 72°F inside ---------- */
  var tempEls = document.querySelectorAll('[data-temp]');
  var hero = document.querySelector('.hero');
  var COOL = 72, HOT = 100;

  function setTemp(t) {
    for (var i = 0; i < tempEls.length; i++) {
      if (tempEls[i].textContent !== String(t)) tempEls[i].textContent = t;
    }
  }

  if (reduced || !hero) {
    root.classList.remove('thermo', 'reveal');
    root.style.setProperty('--heat', '0');
    setTemp(COOL);
  } else {
    var ticking = false;
    var ease = function (x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };

    var update = function () {
      ticking = false;
      var rect = hero.getBoundingClientRect();
      /* Fully cool once roughly 70% of the hero has scrolled past the top. */
      var distance = Math.max(hero.offsetHeight * 0.7, 320);
      var p = Math.min(Math.max(-rect.top / distance, 0), 1);
      var heat = 1 - ease(p);
      root.style.setProperty('--heat', heat.toFixed(4));
      setTemp(Math.round(COOL + (HOT - COOL) * heat));
    };
    var onScroll = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ---------- 2. Reveal ---------- */
  var items = document.querySelectorAll('[data-reveal]');
  if (root.classList.contains('reveal') && 'IntersectionObserver' in window) {
    /* Stagger siblings that share a parent list */
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      var sibs = el.parentElement ? el.parentElement.querySelectorAll(':scope > [data-reveal]') : [];
      var idx = Array.prototype.indexOf.call(sibs, el);
      el.setAttribute('data-i', idx > 0 ? Math.min(idx, 6) : 0);
    }
    /* Only elements that start below the first screen are ever hidden, so a tall
       full-page capture (or a reader who lands mid-page) always sees everything. */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var t = entry.target;
          t.style.transitionDelay = (Number(t.getAttribute('data-i')) || 0) * 70 + 'ms';
          t.classList.remove('is-pending');
          io.unobserve(t);
          window.setTimeout(function () { t.style.transitionDelay = ''; }, 1400);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    var vh = window.innerHeight || root.clientHeight;
    for (var j = 0; j < items.length; j++) {
      if (items[j].getBoundingClientRect().top > vh) {
        items[j].classList.add('is-pending');
        io.observe(items[j]);
      }
    }
  } else {
    root.classList.remove('reveal');
  }

  /* ---------- 3. Preview-only form ---------- */
  var form = document.getElementById('book-form');
  var status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      window.setTimeout(function () { status.textContent = 'Preview only. Nothing was sent.'; }, 30);
    });
  }
})();
