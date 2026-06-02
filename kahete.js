/* Kahete — interactions: nav scroll state + scroll reveals */
(function () {
  // nav background on scroll
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // scroll reveals
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) { io.observe(el); });

  // subtle hero parallax on the browser cluster
  var stage = document.querySelector('.hero-stage');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stage && !reduce) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > 700) return;
      stage.style.transform = 'translateY(' + (y * 0.05) + 'px)';
    }, { passive: true });
  }
})();
