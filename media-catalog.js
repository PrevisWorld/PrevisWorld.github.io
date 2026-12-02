/* Selectable video assets on the current page, including cases not yet rendered. */
(() => {
  'use strict';

  const levels = ['l1', 'l2', 'l3'];
  const comparisonBackends = ['seedance25', 'wan30', 'minimax-h3', 'kling40'];

  function urls() {
    const found = new Set();
    function add(src) {
      if (!src) return;
      let url;
      try {
        url = new URL(src, document.baseURI);
      } catch {
        return;
      }
      if (!/^https?:$/.test(url.protocol) || !/\.(mp4|webm)$/i.test(url.pathname)) return;
      url.hash = '';
      found.add(url.href);
    }

    for (const media of document.querySelectorAll('video, video source')) {
      add(media.getAttribute('src'));
      add(media.dataset.src);
    }

    function addPair(record) {
      add(record?.proxy?.src);
      add(record?.output?.src);
    }
    function addCinema(scene, backends = Object.keys(scene.backends || {})) {
      for (const backend of backends) {
        for (const level of levels) addPair(scene.backends?.[backend]?.levels?.[level]);
      }
    }
    function addClay(cases, agents, referenceKey) {
      for (const scene of cases) {
        const reference = scene[referenceKey];
        if (reference?.kind === 'video') add(reference.src);
        for (const agent of agents) {
          for (const level of levels) add(scene.videos?.[agent.id]?.[level]?.src);
        }
      }
    }
    function addAgentComparisons(cases) {
      for (const scene of cases) {
        for (const entry of scene.entries || []) addPair(entry);
      }
    }
    function addNative(record) {
      add(record.native_video?.src);
      add(record.proxy_video?.src);
      add(record.conditioned_video?.src);
    }

    const bundle = window.P2V_BUNDLE;
    const scenes = bundle?.cinema?.scenes || [];
    const agents = bundle?.previs?.agents || [];

    if (document.getElementById('clay-showcase')) {
      addClay(bundle?.previs?.cases || [], agents, 'reference_media');
      for (const scene of scenes) addCinema(scene);
      const showcases = bundle?.showcases;
      for (const spotlight of showcases?.l1_spotlight || []) addPair(spotlight);
      for (const native of showcases?.e2e_native_vs_proxy || []) addNative(native);
      addAgentComparisons(showcases?.e2e_code_agents || []);
    } else if (document.getElementById('cover-comparison')) {
      const toc = window.P2V_TOC_SHOWCASE;
      addClay(toc?.cases || [], toc?.agents || agents, 'reference');
      for (const scene of scenes) {
        // The enlarged Levels view can select every backend for gallery scenes.
        if (scene.id !== 'formation') addCinema(scene);
        else if (comparisonBackends.every(backend => scene.backends?.[backend])) {
          addCinema(scene, comparisonBackends);
        }
      }
      for (const scene of window.P2V_EXTENDED || []) {
        for (const record of Object.values(scene.levels || {})) addPair(record);
      }
      const curated = window.P2V_CURATED;
      addAgentComparisons(curated?.agents || []);
      const verdicts = new Set([...document.querySelectorAll('#native-kind button[data-kind]')].map(button => button.dataset.kind));
      for (const native of curated?.native || []) {
        if (verdicts.has(native.verdict)) addNative(native);
      }
    }
    return [...found];
  }

  window.P2VPageMedia = { urls };
})();
