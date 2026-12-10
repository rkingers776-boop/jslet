/* Global navigation for jslet. Keep this focused: every primary path supports
   a cloud-cost or AI-inference decision; general utilities stay intentionally secondary. */
(function () {
  'use strict';

  var nav = document.getElementById('site-nav');
  if (!nav) return;

  nav.innerHTML = [
    '<header class="jslet-header jslet-header--focused">',
    '  <div class="jslet-header-inner">',
    '    <a class="jslet-wordmark" href="/" aria-label="jslet home">',
    '      <span class="jslet-wordmark-name">jslet</span>',
    '      <span class="jslet-wordmark-scope">Cloud &amp; AI cost engineering · 126 tools</span>',
    '    </a>',
    '    <nav class="jslet-primary-nav" aria-label="Primary navigation">',
    '      <a href="/cloud-quotas">Cloud FinOps</a>',
    '      <a href="/ai-gpu-compute">AI inference</a>',
    '      <a href="/security-sre">Reliability economics</a>',
    '      <a href="/articles">Research</a>',
    '      <a href="/dev-tools" class="jslet-nav-utility">Utilities</a>',
    '    </nav>',
    '    <div class="jslet-nav-actions">',
    '      <a class="jslet-nav-search" href="/search" aria-label="Search jslet">Search</a>',
    '      <button class="jslet-theme-toggle" type="button" aria-label="Toggle color theme" aria-pressed="false">◐</button>',
    '    </div>',
    '  </div>',
    '</header>'
  ].join('');

  var currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  Array.prototype.forEach.call(nav.querySelectorAll('.jslet-primary-nav a'), function (link) {
    var href = link.getAttribute('href');
    if (href === currentPath || (href !== '/' && currentPath.indexOf(href + '/') === 0)) {
      link.setAttribute('aria-current', 'page');
    }
  });

  var themeButton = nav.querySelector('.jslet-theme-toggle');
  function applyTheme(theme) {
    var dark = theme === 'dark';
    document.documentElement.classList.toggle('dark-theme', dark);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (themeButton) {
      themeButton.setAttribute('aria-pressed', dark ? 'true' : 'false');
      themeButton.textContent = dark ? '☼' : '◐';
    }
  }
  var storedTheme = null;
  try { storedTheme = window.localStorage.getItem('jslet-theme'); } catch (ignore) {}
  applyTheme(storedTheme || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var next = document.documentElement.classList.contains('dark-theme') ? 'light' : 'dark';
      try { window.localStorage.setItem('jslet-theme', next); } catch (ignore) {}
      applyTheme(next);
    });
  }

  /* Phones pin only the first row of the bar: the links row folds once the page
     is scrolled and unfolds near the top. The 80 / 40 pair is hysteresis, so a
     trackpad settling at the threshold cannot make the bar flicker. Desktop
     ignores the class entirely (the rule lives in a max-width:660px block). */
  var compactMQ = window.matchMedia ? window.matchMedia('(max-width: 660px)') : null;
  var queued = false;

  function syncCompactNav() {
    if (!compactMQ || !compactMQ.matches) {
      nav.classList.remove('is-compact');
      return;
    }
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > 80) nav.classList.add('is-compact');
    else if (y < 40) nav.classList.remove('is-compact');
  }

  function onScroll() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(function () { syncCompactNav(); queued = false; });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  if (compactMQ) {
    if (compactMQ.addEventListener) compactMQ.addEventListener('change', syncCompactNav);
    else if (compactMQ.addListener) compactMQ.addListener(syncCompactNav);
  }
  syncCompactNav();
}());
