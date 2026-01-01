(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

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
})();
