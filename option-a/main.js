/* Kestrel Comfort Air: Option A "Cool relief"
   Thermostat: scroll-linked --heat (1 → 0) winds the indoor reading from 88°F (AC out) to 72°F.
   Preview-only form: nothing is ever sent. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Thermostat: 88°F inside with the AC out → 72°F ---------- */
  var tempEls = document.querySelectorAll('[data-temp]');
  var modeEls = document.querySelectorAll('[data-mode]');
  var hero = document.querySelector('.hero');
  var COOL = 72, HOT = 88;
  var MODE_HOT = 'AC out', MODE_COOL = 'Cooling to 72°';

  function setText(list, t) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].textContent !== String(t)) list[i].textContent = t;
    }
  }

  if (reduced || !hero) {
    root.classList.remove('thermo');
    root.style.setProperty('--heat', '0');
    setText(tempEls, COOL);
    setText(modeEls, MODE_COOL);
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
      setText(tempEls, Math.round(COOL + (HOT - COOL) * heat));
      setText(modeEls, heat > 0.5 ? MODE_HOT : MODE_COOL);
    };
    var onScroll = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ---------- Preview-only form ---------- */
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
