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
}());
