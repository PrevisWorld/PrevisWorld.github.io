/* Shared, draggable diagonal comparisons for two or three synchronized layers. */
(() => {
  'use strict';
  window.P2VDiagonal = function (root, options = {}) {
    const cells = options.cells || [...root.querySelectorAll(':scope > .media-cell')];
    const count = cells.length;
    const labels = options.labels || ['Proxy', 'Generated'];
    const cuts = count === 3 ? [100 / 3, 200 / 3] : [50];
    const slant = count === 3 ? 10 : 15;
    const abort = new AbortController();
    const on = (target, type, fn) => target.addEventListener(type, fn, {signal:abort.signal});
    const handles = [], tags = [];
    let dragging = -1;
    root.classList.add('diagonal-comparison');
    root.dataset.mode = 'diagonal';
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', options.description || (count === 3 ? 'Draggable three-level comparison: L1, L2 and L3, left to right' : 'Draggable diagonal comparison: 3D proxy on the left, generated video on the right'));
    const bounds = index => [index ? cuts[index - 1] + 16 : 8, index < cuts.length - 1 ? cuts[index + 1] - 16 : 92];
    function draw() {
      cells.forEach((cell, i) => {
        const lt = i ? cuts[i - 1] + slant : 0, lb = i ? cuts[i - 1] - slant : 0;
        const rt = i < count - 1 ? cuts[i] + slant : 100, rb = i < count - 1 ? cuts[i] - slant : 100;
        cell.style.clipPath = `polygon(${lt}% 0,${rt}% 0,${rb}% 100%,${lb}% 100%)`;
      });
      handles.forEach((handle, i) => {
        const [min, max] = bounds(i);
        handle.style.left = cuts[i] + '%';
        handle.setAttribute('aria-valuemin', String(Math.round(min)));
        handle.setAttribute('aria-valuemax', String(Math.round(max)));
        handle.setAttribute('aria-valuenow', String(Math.round(cuts[i])));
        handle.setAttribute('aria-valuetext', `${Math.round(cuts[i])} percent from the left`);
      });
    }
    function setCut(index, value) {
      const [min, max] = bounds(index);
      cuts[index] = Math.max(min, Math.min(max, value));
      draw();
    }
    cuts.forEach((cut, index) => {
      const handle = document.createElement('div');
      handle.className = 'diagonal-divider';
      handle.dataset.divider = String(index);
      handle.tabIndex = 0;
      handle.setAttribute('role', 'slider');
      handle.setAttribute('aria-orientation', 'horizontal');
      handle.setAttribute('aria-label', count === 3 ? `Drag ${index === 0 ? 'L1 and L2' : 'L2 and L3'} diagonal divider` : 'Drag diagonal divider between proxy and generated video');
      handle.innerHTML = '<span class="diagonal-rule" aria-hidden="true"></span><span class="diagonal-knob" aria-hidden="true">↔</span>';
      on(handle, 'keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        const [min, max] = bounds(index);
        setCut(index, event.key === 'Home' ? min : event.key === 'End' ? max : cuts[index] + (event.key === 'ArrowLeft' ? -2 : 2));
      });
      handles.push(handle); root.append(handle);
    });
    labels.slice(0, count).forEach((label, index) => {
      const tag = document.createElement('span');
      tag.className = `compare-label ${index === 0 ? 'compare-label-left' : index === count - 1 ? 'compare-label-right' : 'compare-label-middle'}`;
      tag.textContent = label; root.append(tag); tags.push(tag);
    });
    function projectedCut(event) {
      const box = root.getBoundingClientRect();
      return (event.clientX - box.left) / box.width * 100 - slant * (1 - 2 * (event.clientY - box.top) / box.height);
    }
    on(root, 'pointerdown', event => {
      if (event.button !== 0 || event.target.closest('a,button,input,select,video[controls]')) return;
      const divider = event.target.closest('.diagonal-divider');
      const projected = projectedCut(event);
      dragging = divider ? Number(divider.dataset.divider) : cuts.reduce((best, cut, i) => Math.abs(cut - projected) < Math.abs(cuts[best] - projected) ? i : best, 0);
      if (divider) handles[dragging].focus({preventScroll:true});
      root.setPointerCapture(event.pointerId);
      setCut(dragging, projected);
    });
    on(root, 'pointermove', event => { if (dragging >= 0) setCut(dragging, projectedCut(event)); });
    const endDrag = () => { dragging = -1; };
    on(root, 'pointerup', endDrag); on(root, 'pointercancel', endDrag); on(root, 'lostpointercapture', endDrag);
    const resize = new ResizeObserver(() => {
      const box = root.getBoundingClientRect();
      root.style.setProperty('--diagonal-angle', Math.atan2(2 * slant / 100 * box.width, box.height) * 180 / Math.PI + 'deg');
    });
    resize.observe(root); draw();
    return {setMode() { root.dataset.mode = 'diagonal'; }, destroy() { abort.abort(); resize.disconnect(); handles.forEach(h=>h.remove()); tags.forEach(t=>t.remove()); }};
  };
  window.P2VCompare = function (root) {
    root.classList.add('research-comparison');
    return window.P2VDiagonal(root);
  };
})();
