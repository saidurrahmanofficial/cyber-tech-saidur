(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Apply background images from data-bg for cleaner HTML
  var bgNodes = document.querySelectorAll('[data-bg]');
  bgNodes.forEach(function (el) {
    var url = el.getAttribute('data-bg');
    if (url) el.style.backgroundImage = "url('" + url + "')";
  });

  // Close mobile nav on link click
  var navbar = document.getElementById('navbarMain');
  if (navbar) {
    var navLinks = navbar.querySelectorAll('a.nav-link, a.btn');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.getComputedStyle(document.querySelector('.navbar-toggler')).display !== 'none') {
          var bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbar, { toggle: false });
          bsCollapse.hide();
        }
      });
    });
  }

  // Add active state to nav based on scroll (lightweight)
  var sections = ['home', 'services', 'about', 'projects', 'blog', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  var navItems = Array.prototype.slice.call(document.querySelectorAll('.navbar .nav-link'));

  function setActiveNav() {
    var scrollY = window.scrollY || window.pageYOffset;
    var offset = 120;

    var currentId = 'home';
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (s.offsetTop - offset <= scrollY) currentId = s.id;
    }

    navItems.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var active = href === '#' + currentId;
      a.classList.toggle('active', active);
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll reveal
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revealObs = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });

      revealEls.forEach(function (el) { revealObs.observe(el); });
    }
  }

  // Stat counters
  var counterEls = Array.prototype.slice.call(document.querySelectorAll('.stat-number[data-count]'));

  function formatNumber(value, decimals) {
    if (typeof decimals === 'number') {
      return value.toFixed(decimals);
    }
    return Math.round(value).toString();
  }

  function animateCounter(el) {
    if (el.getAttribute('data-animated') === 'true') return;
    el.setAttribute('data-animated', 'true');

    var raw = el.getAttribute('data-count');
    var suffix = el.getAttribute('data-suffix') || '';
    var decimalsAttr = el.getAttribute('data-decimals');
    var decimals = decimalsAttr ? parseInt(decimalsAttr, 10) : null;
    var endValue = parseFloat(raw);
    if (!isFinite(endValue)) return;

    if (reduceMotion) {
      el.textContent = formatNumber(endValue, decimals) + suffix;
      return;
    }

    var start = 0;
    var duration = 950;
    var startTime = null;

    function step(ts) {
      if (!startTime) startTime = ts;
      var p = Math.min((ts - startTime) / duration, 1);
      // easeOutCubic
      var eased = 1 - Math.pow(1 - p, 3);
      var val = start + (endValue - start) * eased;
      el.textContent = formatNumber(val, decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  if (counterEls.length) {
    if (!('IntersectionObserver' in window)) {
      counterEls.forEach(animateCounter);
    } else {
      var counterObs = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.35 });

      counterEls.forEach(function (el) { counterObs.observe(el); });
    }
  }
})();
