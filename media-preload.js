/* Fill the browser's media cache when foreground playback has its data. */
(() => {
  'use strict';

  const firstChunk = 128 * 1024;
  const nextChunk = 2 * 1024 * 1024;
  const known = new Set();
  const remaining = new Map();
  const running = new Map();
  let scheduled = false;

  function videoUrl(video) {
    const src = video.currentSrc || video.getAttribute('src') || video.dataset.src ||
      video.querySelector('source[src]')?.getAttribute('src');
    if (!src) return '';
    const url = new URL(src, document.baseURI);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    url.hash = '';
    return url.href;
  }

  function discover(url) {
    if (!url || known.has(url)) return;
    known.add(url);
    remaining.set(url, 0);
  }

  function bufferedToEnd(video, from = video.currentTime) {
    const duration = video.duration;
    if (!Number.isFinite(duration) || !video.buffered.length) return false;
    for (let i = 0; i < video.buffered.length; i++) {
      if (video.buffered.start(i) <= from + .05 && video.buffered.end(i) >= duration - .25) return true;
    }
    return false;
  }

  function stop(url) {
    const controller = running.get(url);
    running.delete(url);
    controller?.abort();
  }

  function stopBackground() {
    for (const url of running.keys()) stop(url);
  }

  async function fetchChunk(url, offset, size, signal) {
    const response = await fetch(url, {
      headers: { Range: `bytes=${offset}-${offset + size - 1}` },
      priority: 'low',
      signal,
    });
    if (response.status !== 200 && response.status !== 206) {
      await response.body?.cancel();
      return null;
    }

    let bytes = 0;
    await response.body?.pipeTo(new WritableStream({
      write(chunk) { bytes += chunk.byteLength; },
    }));
    const total = Number(response.headers.get('Content-Range')?.match(/\/(\d+)$/)?.[1]);
    const next = offset + bytes;
    if (response.status === 200 || !bytes || (Number.isFinite(total) ? next >= total : bytes < size)) return null;
    return next;
  }

  async function preload(url) {
    const controller = new AbortController();
    running.set(url, controller);
    try {
      while (!controller.signal.aborted) {
        const offset = remaining.get(url);
        const next = await fetchChunk(url, offset, offset === 0 ? firstChunk : nextChunk, controller.signal);
        if (controller.signal.aborted) return;
        if (next === null) break;
        remaining.set(url, next);
      }
    } catch {
      // Playback uses its own native request if this optional prefetch fails.
    } finally {
      if (running.get(url) === controller) {
        running.delete(url);
        remaining.delete(url);
      }
    }
  }

  function update() {
    scheduled = false;
    if (document.hidden) {
      stopBackground();
      return;
    }
    const active = [...document.querySelectorAll('video')].filter(video =>
      !video.error && (!video.paused && !video.ended || video.seeking)
    );
    if (active.some(video => !bufferedToEnd(video))) {
      stopBackground();
      return;
    }

    const playingUrls = new Set(active.map(videoUrl));
    for (const video of active) {
      const url = videoUrl(video);
      stop(url);
      if (bufferedToEnd(video, 0)) remaining.delete(url);
    }
    for (const url of remaining.keys()) {
      if (!running.has(url) && !playingUrls.has(url)) preload(url);
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(update);
  }

  window.P2VMediaPreload = {
    prioritize(videos) {
      if (videos.some(video => !bufferedToEnd(video))) stopBackground();
      schedule();
    },
  };

  for (const url of window.P2VPageMedia?.urls() || []) discover(url);
  for (const video of document.querySelectorAll('video')) discover(videoUrl(video));
  for (const event of ['play', 'playing', 'pause', 'progress', 'suspend', 'seeking', 'seeked', 'ended', 'error', 'emptied', 'loadeddata']) {
    document.addEventListener(event, e => {
      if (e.target instanceof HTMLVideoElement) schedule();
    }, true);
  }
  document.addEventListener('visibilitychange', schedule);
  new MutationObserver(records => {
    const changed = records.some(record => [...record.addedNodes, ...record.removedNodes].some(node =>
      node instanceof Element && (node.matches('video') || node.querySelector('video'))
    ));
    if (!changed) return;
    for (const video of document.querySelectorAll('video')) discover(videoUrl(video));
    schedule();
  }).observe(document.body, { childList: true, subtree: true });

  requestAnimationFrame(() => requestAnimationFrame(schedule));
})();
