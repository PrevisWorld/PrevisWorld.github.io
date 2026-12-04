/* Shared benchmark browser accessibility. No benchmark data changes. */
(() => {
  'use strict';
  const live = document.createElement('span');
  live.className = 'browser-sr-only';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  document.body.append(live);
  const announce = (text) => { live.textContent = text; };
  const tabGroups = [
    ['clay-view-tabs', 'clay-stage-mount'],
    ['vid-view-tabs', 'vid-stage-mount'],
    ['lb-tabs', 'lb-mount']
  ];
  const sortAttrs = ['data-sort', 'data-v2vsort', 'data-e2esort'];
  const sortState = Object.fromEntries(sortAttrs.map(a => [a, { key: 'overall', asc: false }]));

  function syncTabs() {
    for (const [groupId, panelId] of tabGroups) {
      const group = document.getElementById(groupId);
      const panel = document.getElementById(panelId);
      if (!group || !panel) continue;
      panel.setAttribute('role', 'tabpanel');
      const tabs = [...group.querySelectorAll('[role="tab"]')];
      tabs.forEach((tab, i) => {
        const active = tab.getAttribute('aria-selected') === 'true';
        if (!tab.id) tab.id = `browser-${groupId}-${i}`;
        tab.setAttribute('aria-controls', panelId);
        tab.tabIndex = active ? 0 : -1;
        if (active) panel.setAttribute('aria-labelledby', tab.id);
      });
    }
  }

  function enrichTables() {
    document.querySelectorAll('.table-scroll, .svg-wrap').forEach(el => {
      el.tabIndex = 0;
      el.setAttribute('role', 'region');
      if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.matches('.svg-wrap') ? (el.querySelector('h4')?.textContent || 'Results chart') + '; scroll horizontally if needed' : 'Results table; scroll horizontally for more columns');
    });
    document.querySelectorAll('th.sort-th').forEach(th => {
      const attr = sortAttrs.find(a => th.hasAttribute(a));
      if (!attr) return;
      let button = th.querySelector('.browser-sort-button');
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'browser-sort-button';
        button.textContent = th.textContent;
        button.setAttribute('aria-label', `Sort by ${th.textContent.replace(/[↕↑↓]/g, '').trim()}`);
        th.replaceChildren(button);
      }
      th.setAttribute('scope', 'col');
      if (attr === 'data-sort' && th.hasAttribute('aria-sort')) return;
      const state = sortState[attr];
      th.setAttribute('aria-sort', state.key === th.getAttribute(attr) ? (state.asc ? 'ascending' : 'descending') : 'none');
    });
    document.querySelectorAll('.heatmap-table').forEach(table => {
      table.querySelectorAll('.hm-cell[data-tip]').forEach((cell, i) => {
        cell.tabIndex = i === 0 ? 0 : -1;
        if (!cell.hasAttribute('aria-label')) {
          const parser = document.createElement('div');
          parser.innerHTML = cell.dataset.tip.replace(/<br\s*\/?\s*>/gi, ' · ');
          cell.setAttribute('aria-label', parser.textContent);
        }
      });
    });
  }

  document.addEventListener('click', e => {
    const th = e.target.closest('th.sort-th');
    if (!th) return;
    const attr = sortAttrs.find(a => th.hasAttribute(a));
    if (!attr) return;
    const key = th.getAttribute(attr);
    const state = sortState[attr];
    state.asc = attr === 'data-sort'
      ? th.getAttribute('aria-sort') === 'descending'
      : state.key === key && !state.asc;
    state.key = key;
    const keyboard = e.detail === 0;
    requestAnimationFrame(() => {
      const next = document.querySelector(`th[${attr}="${key}"] .browser-sort-button`);
      if (keyboard && next) next.focus({ preventScroll: true });
      announce(`Sorted ${th.textContent.replace(/[↕↑↓]/g, '').trim()}, ${state.asc ? 'ascending' : 'descending'}`);
    });
  }, true);

  document.addEventListener('keydown', e => {
    const tab = e.target.closest('[role="tab"]');
    if (tab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      const tabs = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
      const i = tabs.indexOf(tab);
      const next = e.key === 'Home' ? tabs[0] : e.key === 'End' ? tabs[tabs.length - 1] : tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      e.preventDefault();
      next.click();
      next.focus({ preventScroll: true });
      syncTabs();
    }
    const cell = e.target.closest('.hm-cell[data-tip]');
    if (cell && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      const table = cell.closest('table');
      const rows = [...table.querySelectorAll('tbody tr')];
      const row = rows.indexOf(cell.parentElement);
      const cols = [...cell.parentElement.querySelectorAll('.hm-cell')];
      const col = cols.indexOf(cell);
      const nextRow = Math.min(rows.length - 1, Math.max(0, row + (e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0)));
      const nextCol = Math.min(cols.length - 1, Math.max(0, col + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0)));
      const next = rows[nextRow]?.querySelectorAll('.hm-cell')[nextCol];
      if (next) { e.preventDefault(); cell.tabIndex = -1; next.tabIndex = 0; next.focus(); }
    }
  });

  const tooltip = document.getElementById('chart-tooltip');
  document.addEventListener('focusin', e => {
    const cell = e.target.closest('.hm-cell[data-tip]');
    if (!cell || !tooltip) return;
    tooltip.innerHTML = cell.dataset.tip;
    tooltip.hidden = false;
    tooltip.setAttribute('aria-hidden', 'false');
    const r = cell.getBoundingClientRect();
    tooltip.style.left = Math.max(8, Math.min(r.left, innerWidth - tooltip.offsetWidth - 8)) + 'px';
    tooltip.style.top = Math.max(8, Math.min(r.bottom + 8, innerHeight - tooltip.offsetHeight - 8)) + 'px';
  });
  document.addEventListener('focusout', e => {
    if (e.target.closest('.hm-cell') && tooltip) { tooltip.hidden = true; tooltip.setAttribute('aria-hidden', 'true'); }
  });

  const dialog = document.getElementById('lightbox');
  const dialogClose = document.getElementById('lightbox-close');
  const inertBefore = new Map();
  if (dialog) {
    new MutationObserver(() => {
      if (!dialog.hidden) {
        for (const node of document.body.children) {
          if (node === dialog || node === live || ['SCRIPT', 'STYLE'].includes(node.tagName)) continue;
          if (!inertBefore.has(node)) inertBefore.set(node, node.inert);
          node.inert = true;
        }
        document.body.classList.add('browser-dialog-open');
        if (!dialog.contains(document.activeElement)) dialogClose?.focus();
      } else {
        inertBefore.forEach((was, node) => { node.inert = was; });
        inertBefore.clear();
        document.body.classList.remove('browser-dialog-open');
      }
    }).observe(dialog, { attributes: true, attributeFilter: ['hidden'] });
    // Restore the underlying page before the original controller returns focus.
    const restore = () => {
      inertBefore.forEach((was, node) => { node.inert = was; });
      inertBefore.clear();
    };
    document.addEventListener('click', e => {
      if (e.target.closest('#lightbox-close, #lightbox-backdrop')) restore();
    }, true);
    document.addEventListener('keydown', e => {
      if (dialog.hidden) return;
      if (e.key === 'Escape') restore();
      if (e.key === 'Tab') {
        const items = [...dialog.querySelectorAll('button, a[href], input, [tabindex="0"]')].filter(el => !el.disabled && el.getClientRects().length);
        const first = items[0]; const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    }, true);
  }

  const copyButton = document.getElementById('copy-bibtex-btn');
  const copyLabel = copyButton?.textContent || 'Copy BibTeX';
  let copyTimer;
  document.addEventListener('click', async e => {
    if (!e.target.closest('#copy-bibtex-btn')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const text = document.getElementById('bibtex-code')?.textContent || '';
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch (_) {}
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = text;
      field.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;';
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch (_) {}
      field.remove();
      copyButton.focus({ preventScroll: true });
    }
    if (!copied) {
      const code = document.getElementById('bibtex-code');
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges(); selection.addRange(range);
    }
    copyButton.textContent = copied ? 'Copied' : 'Select & copy';
    announce(copied ? 'BibTeX copied.' : 'Automatic copy is unavailable. The citation is selected; use your copy shortcut.');
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copyButton.textContent = copyLabel; }, 2400);
  }, true);

  let pending = false;
  const refresh = () => {
    if (pending) return;
    pending = true;
    queueMicrotask(() => { pending = false; syncTabs(); enrichTables(); });
  };
  for (const id of ['lb-mount', 'clay-stage-mount', 'vid-stage-mount']) {
    const mount = document.getElementById(id);
    if (mount) new MutationObserver(refresh).observe(mount, { childList: true });
  }
  document.querySelector('.bibtex-pre')?.setAttribute('tabindex', '0');
  const intro = document.getElementById('intro-player');
  const introToggle = document.getElementById('intro-play-toggle');
  if (intro && introToggle) {
    const syncIntro = () => { introToggle.textContent = intro.paused ? 'Play' : 'Pause'; };
    syncIntro();
    ['loadedmetadata', 'play', 'pause', 'emptied'].forEach(name => intro.addEventListener(name, syncIntro));
  }
  const contextualAttrs = ['data-ctask', 'data-toggle-ag', 'data-wlvl', 'data-wsort', 'data-single-ag',
    'data-vsc', 'data-vbk', 'data-vlvl', 'data-vnat', 'data-ve2e', 'data-vspot', 'data-lbsub'];
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const attr = contextualAttrs.find(a => button.hasAttribute(a));
    if (!attr) return;
    const value = button.getAttribute(attr);
    if (event.detail === 0) requestAnimationFrame(() => {
      const next = document.querySelector('button[' + attr + '="' + CSS.escape(value) + '"]');
      next?.focus({ preventScroll: true });
    });
  }, true);
  const syncChoices = () => {
    document.querySelectorAll('.seg-btn, .agent-chip, .task-btn:not([role="option"])').forEach(button => {
      button.setAttribute('aria-pressed', String(button.classList.contains('active')));
    });
    document.querySelectorAll('[role="listbox"] [role="option"]').forEach(option => {
      option.tabIndex = option.getAttribute('aria-selected') === 'true' ? 0 : -1;
    });
    document.querySelectorAll('.task-strip, .mode-tabs').forEach(strip => {
      const selected = strip.querySelector('.active');
      if (!selected || strip.scrollWidth <= strip.clientWidth) return;
      const item = selected.getBoundingClientRect(), box = strip.getBoundingClientRect();
      if (item.left < box.left) strip.scrollLeft -= box.left - item.left;
      else if (item.right > box.right) strip.scrollLeft += item.right - box.right;
    });
  };
  document.addEventListener('keydown', event => {
    const option = event.target.closest('[role="listbox"] [role="option"]');
    if (!option || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const options = [...option.closest('[role="listbox"]').querySelectorAll('[role="option"]')];
    const index = options.indexOf(option);
    const next = event.key === 'Home' ? options[0] : event.key === 'End' ? options[options.length - 1] : options[(index + (event.key === 'ArrowRight' ? 1 : -1) + options.length) % options.length];
    event.preventDefault(); next.click();
  });
  for (const id of ['clay-subcontrols', 'clay-task-strip', 'vid-subcontrols', 'clay-stage-mount', 'vid-stage-mount', 'lb-mount']) {
    const mount = document.getElementById(id);
    if (mount) new MutationObserver(syncChoices).observe(mount, { childList: true, subtree: true });
  }
  window.addEventListener('resize', () => requestAnimationFrame(syncChoices));
  syncChoices();
  syncTabs(); enrichTables();
})();
