/* ============================================================
   Hintsa — Jet Lag & Healthy Travel
   main.js: scroll reveal + nav close on link click
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Fallback: show all immediately */
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Mobile nav: close menu when a link is tapped ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var navLinks  = document.querySelectorAll('.nav__link');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navToggle) navToggle.checked = false;
    });
  });

  /* ---------- Stagger tip card animations ---------- */
  var tips = document.querySelectorAll('.tip');
  tips.forEach(function (tip, i) {
    tip.style.transitionDelay = (i * 0.06) + 's';
  });

})();
