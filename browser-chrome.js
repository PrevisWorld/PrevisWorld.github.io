/* Small presentation enhancements; benchmark data remains in showcase-bundle.js. */
(() => {
  'use strict';
  const nav = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      nav.forEach(link => {
        const active = link.getAttribute('href') === '#' + visible.target.id;
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-10% 0px -60% 0px', threshold: 0 });
    nav.forEach(link => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) observer.observe(target);
    });
  }

  const drawer = document.getElementById('mobile-drawer');
  const menu = document.getElementById('mobile-menu-btn');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && drawer && !drawer.hidden) {
      drawer.hidden = true;
      menu.setAttribute('aria-expanded', 'false');
      menu.focus();
    }
  });

  const enhanceTables = () => {
    document.querySelectorAll('.table-scroll').forEach(table => {
      table.setAttribute('tabindex', '0');
      table.setAttribute('role', 'region');
      table.setAttribute('aria-label', 'Leaderboard table; scroll horizontally for more columns');
    });
  };
  enhanceTables();
  const mount = document.getElementById('lb-mount');
  if (mount) new MutationObserver(enhanceTables).observe(mount, { childList: true, subtree: true });
})();
