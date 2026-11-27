/* Option C: short, one-time reveals and the preview-only form. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // One-time reveal. Content is visible without JS; the hidden state only exists under html.js.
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
    // Safety net: nothing stays hidden longer than the 0.6s transition (full-page captures, odd viewports).
    window.setTimeout(showAll, 600);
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
