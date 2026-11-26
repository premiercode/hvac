/* Option C: slow, quiet motion and the preview-only form. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Gentle image reveal. Content is visible without JS; the hidden state only exists under html.js.
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function showAll() { reveals.forEach(function (el) { el.classList.add('is-in'); }); }

  if (reduce || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
    // Safety net: never leave anything hidden for long (full-page captures, odd viewports).
    window.setTimeout(showAll, 1200);
  }

  // Very light parallax on the hero photo: it drifts up a few percent as the hero scrolls away.
  var heroImg = document.querySelector('.frame-hero img');
  var hero = document.querySelector('.hero');
  if (heroImg && hero && !reduce) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var h = hero.offsetHeight || 1;
      var p = Math.min(Math.max(window.scrollY / h, 0), 1);
      heroImg.style.translate = '0 ' + (-p * 8).toFixed(2) + '%';
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  // Preview-only form: never sends anything.
  var form = document.querySelector('.book-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (status) {
        status.textContent = '';
        window.setTimeout(function () { status.textContent = 'Preview only. Nothing was sent.'; }, 30);
      }
    });
  }
})();
