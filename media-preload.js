/* Warm nearby media independently of the playback controls. */
(() => {
  'use strict';
  if (!('IntersectionObserver' in window)) return;

  const selector = 'video[data-media-preload]';
  const nearby = new Set();
  const warming = new Map();
  const maxWarming = 2;
  const releaseEvents = ['suspend', 'stalled', 'error', 'play'];

  function warmNearby() {
    if (document.hidden) return;
    for (const video of nearby) {
      if (warming.size >= maxWarming) return;
      nearby.delete(video);
      observer.unobserve(video);
      const attachedSrc = video.getAttribute('src');
      const src = attachedSrc || video.dataset.src;
      if (!src || !video.isConnected || video.preload !== 'none' || !video.paused || video.readyState || video.seeking || video.currentTime) continue;

      const release = () => {
        releaseEvents.forEach(event => video.removeEventListener(event, release));
        warming.delete(video);
        warmNearby();
      };
      warming.set(video, release);
      releaseEvents.forEach(event => video.addEventListener(event, release));
      video.preload = video.dataset.mediaPreload;
      if (attachedSrc) video.load();
      else video.src = src;
    }
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
      if (isIntersecting && boundingClientRect.width && boundingClientRect.height) nearby.add(target);
      else nearby.delete(target);
    });
    warmNearby();
  }, { rootMargin: '240px 0px' });

  function visitVideos(root, visit) {
    if (root.matches?.(selector)) visit(root);
    root.querySelectorAll?.(selector).forEach(visit);
  }

  const observe = video => {
    if (video.isConnected && video.preload === 'none') observer.observe(video);
  };
  visitVideos(document, observe);
  new MutationObserver(records => {
    for (const record of records) {
      record.removedNodes.forEach(node => visitVideos(node, video => {
        if (video.isConnected) return;
        observer.unobserve(video);
        nearby.delete(video);
        warming.get(video)?.();
      }));
      record.addedNodes.forEach(node => visitVideos(node, observe));
    }
  }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', warmNearby);
})();
