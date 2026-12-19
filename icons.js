(() => {
  'use strict';

  const allowedIcons = new Set([
    'credit-card', 'settings', 'file-text', 'user', 'plus-circle', 'users', 'x',
    'database', 'download', 'lock-keyhole', 'upload', 'user-plus', 'share-2',
    'dollar-sign', 'chevron-down', 'user-x', 'alert-triangle', 'info'
  ]);

  function createIcons(root = document) {
    root.querySelectorAll('i[data-lucide]').forEach((icon) => {
      const name = icon.getAttribute('data-lucide');
      if (!allowedIcons.has(name)) return;

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', icon.getAttribute('class') || '');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');

      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', `./icons/sprite.svg#${name}`);
      use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', `./icons/sprite.svg#${name}`);
      svg.appendChild(use);
      icon.replaceWith(svg);
    });
  }

  window.lucide = { createIcons };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => createIcons(), { once: true });
  } else {
    createIcons();
  }
})();
