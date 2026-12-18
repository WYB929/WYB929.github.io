(function () {
  // Light and dark mode. The starting mode is set in _includes/head.html.
  var root = document.documentElement;
  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) toggle.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Abstracts. "until-found" lets the browser's find-in-page open a closed abstract.
  document.querySelectorAll('.abstract-toggle').forEach(function (button) {
    var text = document.getElementById(button.getAttribute('aria-controls'));
    var set = function (open) {
      button.setAttribute('aria-expanded', String(open));
      if (open) text.removeAttribute('hidden'); else text.setAttribute('hidden', 'until-found');
    };
    button.addEventListener('click', function () { set(button.getAttribute('aria-expanded') !== 'true'); });
    text.addEventListener('beforematch', function () { set(true); });
  });

  // Clips load and play only while on screen. With reduced motion they wait for a click.
  var clips = document.querySelectorAll('video[data-clip]');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    clips.forEach(function (v) { v.src = v.dataset.clip; v.controls = true; });
    return;
  }
  var watch = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (!e.isIntersecting) return v.pause();
      if (!v.src) v.src = v.dataset.clip;
      var p = v.play(); if (p) p.catch(function () {});
    });
  }, { rootMargin: '100px 0px' });
  clips.forEach(function (v) { watch.observe(v); });
})();
