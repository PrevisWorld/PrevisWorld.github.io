/* Selected previsualization inputs and their independent L1 / L2 / L3 proxy runs. */
(() => {
  'use strict';
  const root = document.getElementById('toc-showcase');
  if (!root) return;
  const $ = selector => root.querySelector(selector);
  const $$ = selector => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const clock = value => `${Math.floor(Math.max(0, value || 0) / 60)}:${String(Math.floor(Math.max(0, value || 0) % 60)).padStart(2, '0')}`;
  const levelNames = {l1: 'Blockout', l2: 'Structured', l3: 'Detailed'};
  const modalityNames = {T2C: 'Text-to-Clay', I2C: 'Image-to-Clay', V2C: 'Video-to-Clay'};
  const levels = Object.keys(levelNames);
  const grid = $('#toc-showcase-grid');
  const input = $('#toc-showcase-input');
  const strip = $('#toc-showcase-cases');
  const playButton = $('#toc-showcase-play');
  const seekRange = $('#toc-showcase-seek');
  const timeOutput = $('#toc-showcase-time');
  const status = $('#toc-showcase-status');
  let cases = [], agents = [], modality = 'all', selected = '', level = 'all';
  let sharedTime = 0, sharedDuration = 0, generation = 0;
  let playing = false, synchronizing = false, looping = false;
  let userPaused = false;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let proxyAbort = new AbortController(), referenceAbort = new AbortController();
  let tierComparisons = [];
  const iconPaths = {text:'<path d="M5 3h10l4 4v14H5Z M14 3v5h5 M8 12h8 M8 16h6"/>', image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 5-5 4 4 3-3 6 6"/>', video:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 8 6 4-6 4Z M7 4v16 M17 4v16"/>', content:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8 M12 13v9"/>', dynamics:'<path d="M3 12h4l3-8 4 16 3-8h4"/>', camera:'<rect x="3" y="6" width="13" height="13" rx="2"/><path d="m16 10 5-3v11l-5-3 M7 6l1-3h4l1 3"/>'};
  const icon = kind => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${iconPaths[kind] || iconPaths.text}</svg>`;
  const modalityIcon = {T2C:'text',I2C:'image',V2C:'video'};
  const modalityDefinitions = {T2C:'Text query specifies scene content, motion and camera.', I2C:'Text and ordered reference images define the scene.', V2C:'Video reference plus level and delivery requirements.'};
  const finiteDuration = video => Number.isFinite(video.duration) && video.duration > 0 ? video.duration : Number(video.dataset.duration) || 0;
  const proxies = () => [...grid.querySelectorAll('video')];
  const comparisonVideos = () => $$('video');
  const durationOf = videos => {
    const durations = videos.map(finiteDuration).filter(value => value > 0);
    return durations.length ? Math.min(...durations) : 0;
  };
  function drawTransport() {
    playButton.textContent = playing ? 'Ⅱ Pause' : '▶ Play';
    playButton.setAttribute('aria-label', playing ? 'Pause all comparison videos' : 'Play all comparison videos together');
    sharedDuration = durationOf(comparisonVideos());
    seekRange.max = String(sharedDuration || 1);
    seekRange.value = String(Math.min(sharedTime, sharedDuration || 0));
    timeOutput.textContent = `${clock(sharedTime)} / ${clock(sharedDuration)}`;
  }
  function pauseAll() {
    generation++;
    playing = false;
    comparisonVideos().forEach(video => video.pause());
    drawTransport();
  }
  function reconcilePlayback() {
    const box = grid.getBoundingClientRect();
    const visible = box.top < innerHeight - 40 && box.bottom > 100;
    const eligible = visible && !document.hidden && !document.querySelector('dialog[open]');
    if (!eligible) { if (playing) pauseAll(); return; }
    if (!playing && !userPaused && !reducedMotion.matches) playTogether();
  }
  function loadVideo(video) {
    if (video.hasAttribute('src')) { if (video.error) video.load(); return; }
    video.src = video.dataset.src;
    video.controls = false;
    video.preload = 'auto';
    video.load();
  }
  function seekVideo(video, time) {
    video.dataset.pendingTime = String(Math.max(0, time));
    if (video.readyState > 0) {
      const duration = finiteDuration(video);
      video.currentTime = Math.max(0, Math.min(time, duration > 0 ? duration - .02 : time));
      delete video.dataset.pendingTime;
    }
  }
  async function playTogether(restart = false) {
    pauseAll();
    const targets = comparisonVideos();
    if (!targets.length) return;
    status.textContent = '';
    sharedDuration = durationOf(targets);
    if (restart || sharedTime >= sharedDuration - .1) sharedTime = 0;
    playing = true;
    const token = ++generation;
    drawTransport();
    const results = await Promise.allSettled(targets.map(video => {
      video.closest('.toc-clip').querySelector('.toc-clip-error').textContent = '';
      loadVideo(video);
      seekVideo(video, sharedTime);
      return video.play();
    }));
    // A pause, filter change or departure from this section intentionally cancels play().
    if (token !== generation) return;
    if (results.some(result => result.status === 'rejected')) {
      pauseAll();
      status.textContent = 'Some videos could not start. Press Play to retry.';
    }
    drawTransport();
  }
  function loopTogether() {
    if (!playing || looping) return;
    looping = true;
    playTogether(true).finally(() => { looping = false; });
  }
  function videoMarkup(media, label, caption, kind = 'proxy') {
    if (!media?.src) return `<figure class="toc-clip"><figcaption>${caption}</figcaption><div class="toc-unavailable">Clip unavailable</div></figure>`;
    const poster = media.poster ? ` poster="${esc(media.poster)}"` : '';
    return `<figure class="toc-clip" data-kind="${kind}"><figcaption>${caption}</figcaption><video muted playsinline preload="none"${poster} data-src="${esc(media.src)}" data-duration="${Number(media.duration) || 0}" aria-label="${esc(label)}"></video><p class="toc-clip-error" role="status"></p></figure>`;
  }
  function bindVideos(container, abort) {
    container.querySelectorAll('video').forEach(video => {
      const on = (event, handler) => video.addEventListener(event, handler, {signal: abort.signal});
      on('loadedmetadata', () => {
        if (video.dataset.pendingTime !== undefined) seekVideo(video, sharedTime);
        drawTransport();
      });
      on('playing', () => {
        if (!playing) video.pause();
        else if (Math.abs(video.currentTime - sharedTime) > .22) seekVideo(video, sharedTime);
      });
      on('ended', loopTogether);
      on('error', () => {
        userPaused = true;
        pauseAll();
        video.closest('.toc-clip').querySelector('.toc-clip-error').textContent = 'This video could not load. Press Play to retry.';
        status.textContent = 'A video could not load. Press Play to retry.';
      });
      on('timeupdate', () => {
        if (!playing || synchronizing) return;
        const targets = comparisonVideos();
        const leader = [...proxies(), ...input.querySelectorAll('video')].find(item => item.readyState > 1 && !item.paused && !item.ended);
        if (leader !== video) return;
        sharedTime = Math.min(video.currentTime, sharedDuration);
        if (sharedDuration && sharedTime >= sharedDuration - .08) { loopTogether(); return; }
        synchronizing = true;
        targets.forEach(other => {
          if (other !== video && other.readyState > 1 && Math.abs(other.currentTime - sharedTime) > .22) seekVideo(other, sharedTime);
        });
        synchronizing = false;
        drawTransport();
      });
    });
  }
  function disposeVideos(container, abort) {
    abort.abort();
    container.querySelectorAll('video').forEach(video => {
      video.pause();
      if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load(); }
    });
  }
  function filteredCases() { return cases.filter(item => modality === 'all' || item.modality === modality); }
  function revealSelectedChoice() {
    const choice = strip.querySelector('[aria-pressed="true"]');
    if (!choice) return;
    const boundary = strip.getBoundingClientRect(), rect = choice.getBoundingClientRect();
    if (rect.top < boundary.top) strip.scrollTop += rect.top - boundary.top - 8;
    else if (rect.bottom > boundary.bottom) strip.scrollTop += rect.bottom - boundary.bottom + 8;
  }
  function renderStrip() {
    const visible = filteredCases();
    strip.innerHTML = ['T2C','I2C','V2C'].map(kind => {
      const rows = visible.filter(item=>item.modality===kind);
      if (!rows.length) return '';
      return `<section class="toc-case-group" data-modality="${kind}"><h5>${icon(modalityIcon[kind])}<span>${esc(modalityNames[kind])}</span><small>${rows.length}</small></h5>${rows.map(item=>{
        const reference=item.reference || {};
        const poster=reference.kind==='image' ? reference.images?.[0]?.src || reference.src : reference.kind==='video' ? reference.poster : item.videos?.[agents[0]?.id]?.l1?.poster;
        return `<button type="button" class="toc-case-choice" data-case="${esc(item.id)}" aria-pressed="${item.id===selected}">${poster ? `<img src="${esc(poster)}" alt="" loading="lazy" width="96" height="54">` : `<span class="toc-case-placeholder">${icon(modalityIcon[kind])}</span>`}<span><strong>${esc(item.title)}</strong><small>${reference.kind==='text' ? 'Text query' : reference.kind==='image' ? 'Image reference' : 'Video reference'}</small></span></button>`;
      }).join('')}</section>`;
    }).join('');
    $('#toc-showcase-count').textContent=`${visible.length} ${visible.length===1?'case':'cases'}`;
    revealSelectedChoice();
  }
  function renderInput(item) {
    disposeVideos(input,referenceAbort); referenceAbort=new AbortController();
    const reference=item.reference || {kind:'text'};
    input.dataset.kind=reference.kind; input.dataset.modality=item.modality;
    const categories=[['content','Scene'],['dynamics','Motion'],['camera','Camera']].filter(([key])=>item.category?.[key]);
    const copy=`<div class="toc-input-copy"><div class="toc-query-heading"><span class="toc-modality-icon">${icon(modalityIcon[item.modality])}</span><div><p class="toc-input-label">${esc(item.modality)} · ${esc(modalityNames[item.modality])}</p><h4>${esc(item.title)}</h4></div></div><div class="toc-query-body"><span class="toc-query-label">${item.modality==='V2C'?'Reference content':'Task query'} <small>Summary</small></span><p class="toc-brief">${esc(item.brief || reference.text || '')}</p><p class="toc-modality-definition">${esc(modalityDefinitions[item.modality])}</p></div><div class="toc-categories" aria-label="Task categories">${categories.map(([key,label])=>`<div>${icon(key)}<span><small>${label}</small><strong>${esc(item.category[key])}</strong></span></div>`).join('')}</div></div>`;
    let media='';
    const header=label=>`<div class="toc-reference-heading">${icon(reference.kind)}<strong>${label}</strong><span>Input</span></div>`;
    if(reference.kind==='image') {
      const images=reference.images?.length ? reference.images : reference.src ? [{src:reference.src}] : [];
      media=`<div class="toc-reference">${header(images.length>1?'Reference images':'Reference image')}<div class="toc-reference-images">${images.map((image,index)=>`<figure><a href="${esc(image.src)}" target="_blank" rel="noopener" aria-label="Open reference image ${index+1}"><img src="${esc(image.src)}" alt="${esc(image.alt || `Reference image for ${item.title}`)}" loading="lazy"></a>${images.length>1?`<figcaption>Image ${index+1}</figcaption>`:''}</figure>`).join('')}</div><p class="toc-reference-note">Visual input supplied to the agent · click to enlarge.</p></div>`;
    } else if(reference.kind==='video') {
      media=`<div class="toc-reference">${header('Reference video')}${videoMarkup(reference,`Reference video for ${item.title}`,'Input reference · '+clock(reference.duration),'reference')}<p class="toc-reference-note">Source video · plays in sync with the scene plans.</p></div>`;
    }
    input.innerHTML=copy+media; bindVideos(input,referenceAbort);
    const specifications=levels.filter(key=>item.levels?.[key]);
    $('#toc-showcase-specs').hidden=specifications.length===0;
    $('#toc-showcase-spec-grid').innerHTML=specifications.map(key=>`<div><h5>${key.toUpperCase()} · ${levelNames[key]}</h5><p>${esc(item.levels[key])}</p></div>`).join('');
  }
  function renderGrid() {
    pauseAll(); userPaused=false; tierComparisons.forEach(c=>c.destroy()); tierComparisons=[];
    disposeVideos(grid,proxyAbort); proxyAbort=new AbortController();
    const item=cases.find(item=>item.id===selected);
    if(!item){grid.innerHTML='';return;}
    const shownLevels=level==='all'?levels:[level]; sharedTime=0; status.textContent='';
    grid.dataset.level=level;
    grid.setAttribute('aria-label',`${agents.length} agents, ${level==='all'?'three independent levels in draggable diagonal splits':level.toUpperCase()}, ${item.title}`);
    $('#toc-level-help').textContent=level==='all'?'Independent L1, L2 and L3 runs · drag either diagonal divider to inspect a level.':`${level.toUpperCase()} · ${levelNames[level]} · one independent run per agent.`;
    grid.innerHTML=agents.map(agent=>`<article class="toc-agent-card" data-agent="${esc(agent.id)}"><h4>${agent.icon?`<img src="${esc(agent.icon)}" alt="" loading="lazy" width="22" height="22">`:''}${esc(agent.name || agent.label || agent.id)}</h4><div class="toc-tier-stage" data-tiers="${shownLevels.length}">${shownLevels.map(key=>`<div class="toc-level-slice" data-level="${key}">${videoMarkup(item.videos?.[agent.id]?.[key],`${agent.name || agent.label || agent.id} ${key.toUpperCase()} proxy for ${item.title}`,`${key.toUpperCase()} · ${levelNames[key]}`)}</div>`).join('')}</div></article>`).join('');
    if(shownLevels.length>1)grid.querySelectorAll('.toc-tier-stage').forEach(stage=>tierComparisons.push(window.P2VDiagonal(stage,{cells:[...stage.querySelectorAll('.toc-level-slice')],labels:shownLevels.map(key=>key.toUpperCase())})));
    bindVideos(grid,proxyAbort); drawTransport(); reconcilePlayback();
  }
  function renderCase() {
    pauseAll();
    const item = cases.find(item => item.id === selected);
    if (!item) return;
    renderInput(item);
    renderGrid();
    strip.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.case === selected)));
    revealSelectedChoice();
  }
  $('#toc-showcase-modalities').addEventListener('click', event => {
    const button = event.target.closest('button[data-modality]');
    if (!button || button.disabled || button.dataset.modality === modality) return;
    modality = button.dataset.modality;
    const rows = filteredCases();
    if (!rows.some(item => item.id === selected)) selected = rows[0]?.id || '';
    $$('#toc-showcase-modalities button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    renderStrip();
    renderCase();
  });
  strip.addEventListener('click', event => {
    const button = event.target.closest('button[data-case]');
    if (!button || button.dataset.case === selected) return;
    selected = button.dataset.case;
    renderCase();
  });
  $('#toc-showcase-levels').addEventListener('click', event => {
    const button = event.target.closest('button[data-level]');
    if (!button || button.dataset.level === level) return;
    level = button.dataset.level;
    $$('#toc-showcase-levels button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    renderGrid();
  });
  playButton.addEventListener('click', () => { userPaused=playing; if (playing) pauseAll(); else playTogether(); });
  $('#toc-showcase-restart').addEventListener('click', () => { userPaused=false; playTogether(true); });
  seekRange.addEventListener('input', () => {
    sharedTime = Number(seekRange.value);
    comparisonVideos().forEach(video => { loadVideo(video); seekVideo(video, sharedTime); });
    drawTransport();
  });
  document.addEventListener('visibilitychange', reconcilePlayback);
  reducedMotion.addEventListener('change', reconcilePlayback);
  // One shared player drives every agent and level, including offscreen cards.
  const sectionObserver = new IntersectionObserver(reconcilePlayback, {threshold:[0,.05,.2]});
  sectionObserver.observe(grid);
  const dialogObserver = new MutationObserver(reconcilePlayback);
  document.querySelectorAll('dialog').forEach(dialog => dialogObserver.observe(dialog, {attributes: true, attributeFilter: ['open']}));
  function refresh() {
    pauseAll();
    const data = window.P2V_TOC_SHOWCASE;
    cases = Array.isArray(data?.cases) ? data.cases : [];
    agents = Array.isArray(data?.agents) ? data.agents : window.P2V_BUNDLE?.previs?.agents || [];
    const ready = cases.length > 0 && agents.length > 0;
    $('#toc-showcase-empty').hidden = ready;
    $('#toc-showcase-browser').hidden = !ready;
    if (!ready) return;
    modality = 'all';
    selected = cases[0].id;
    level = 'all';
    $$('#toc-showcase-modalities button').forEach(button => {
      button.disabled = button.dataset.modality !== 'all' && !cases.some(item => item.modality === button.dataset.modality);
      button.setAttribute('aria-pressed', String(button.dataset.modality === 'all'));
    });
    $$('#toc-showcase-levels button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.level === 'all')));
    renderStrip();
    renderCase();
  }
  window.P2VToCShowcase = {refresh, pause: pauseAll};
  refresh();
})();
