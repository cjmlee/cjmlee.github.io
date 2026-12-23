/* CJM Interactive — scroll reveal + progress bar */
(function () {
  'use strict';

  /* ── Scroll-progress bar ─────────────────────────────────────────── */
  var bar = document.createElement('div');
  bar.id = 'cjm-progress-bar';
  document.body.prepend(bar);

  window.addEventListener('scroll', function () {
    var scrolled = window.scrollY;
    var total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
  }, { passive: true });

  /* ── Scroll-reveal via Intersection Observer ─────────────────────── */
  if (!('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('cjm-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07 });

  function initReveal() {
    var groups = [
      { sel: '.news li',                 base: 0 },
      { sel: '.publications .paper',     base: 0 },
      { sel: '.about-main > p',          base: 0 },
      { sel: '.about-main > h2',         base: 0 },
    ];
    groups.forEach(function (g) {
      document.querySelectorAll(g.sel).forEach(function (el, i) {
        if (el.classList.contains('cjm-reveal')) return;
        el.classList.add('cjm-reveal');
        el.style.transitionDelay = Math.min(i * 0.07, 0.42) + 's';
        observer.observe(el);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();
