/* Kestrel Comfort Air, Option B: progressive enhancement only. The page works fully without this file. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Stamp-in and bar-grow reveals ---- */
  var targets = document.querySelectorAll(".reveal-stamp, .bar-grow");

  if (!reduceMotion && "IntersectionObserver" in window && targets.length) {
    root.classList.add("js");

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.2 });

    var vh = window.innerHeight || document.documentElement.clientHeight;
    var stampIndex = 0;
    targets.forEach(function (el) {
      /* Only arm elements that start below the first screen; anything visible on load is never hidden. */
      if (el.getBoundingClientRect().top < vh) { return; }
      if (el.classList.contains("seal")) {
        el.style.transitionDelay = (stampIndex++ % 5) * 60 + "ms";
      }
      el.classList.add("is-armed");
      io.observe(el);
    });

    /* Safety net: never leave content hidden (e.g. full-page captures, odd viewports). */
    window.setTimeout(function () {
      targets.forEach(function (el) { el.classList.add("is-in"); });
    }, 2500);
  }

  /* ---- Preview-only form: never transmits anything ---- */
  var form = document.getElementById("book-form");
  var status = document.getElementById("form-status");
  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.textContent = "";
      window.setTimeout(function () {
        status.textContent = "Preview only. Nothing was sent.";
      }, 30);
    });
  }
})();
