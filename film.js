(() => {
  'use strict';
  const B = window.P2V_BUNDLE;
  if (!B) return;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clock = value => `${Math.floor(Math.max(0, value) / 60)}:${String(Math.floor(Math.max(0, value) % 60)).padStart(2, '0')}`;
  const levelNames = {l1:'Blockout', l2:'Structured', l3:'Detailed'};
  const formation = B.cinema.scenes.find(scene => scene.id === 'formation');
  const storyRecords = formation.backends.seedance25.levels;

  // Only this editorial reel autoplays. Scientific comparisons remain user-played.
  const reel = $('#hero-reel');
  const reelButton = $('#reel-toggle');
  let reelPausedByUser = reduced.matches;
  let heroVisible = true;
  const updateReelButton = () => {
    const playing = !reel.paused;
    reelButton.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} selected outputs reel`);
    $('.pause-symbol', reelButton).textContent = playing ? 'Ⅱ' : '▶';
  };
  const playReel = () => {
    if (!reel.getAttribute('src')) { reel.src = reel.dataset.src; reel.load(); }
    reel.play().then(updateReelButton).catch(updateReelButton);
  };
  const updateReel = () => {
    if (heroVisible && !reelPausedByUser && !document.hidden && !$('#media-dialog').open) playReel();
    else { reel.pause(); updateReelButton(); }
  };
  reelButton.addEventListener('click', () => { reelPausedByUser = !reel.paused; updateReel(); });
  reel.addEventListener('play', updateReelButton);
  reel.addEventListener('pause', updateReelButton);
  new IntersectionObserver(entries => { heroVisible = entries[0].isIntersecting; updateReel(); }, {threshold:.12}).observe($('#top'));
  document.addEventListener('visibilitychange', updateReel);
  reduced.addEventListener('change', () => { if (reduced.matches) reelPausedByUser = true; updateReel(); });
  updateReelButton();

  const masthead = $('#masthead');
  const menuButton = $('.menu-toggle');
  const nav = $('#main-nav');
  const closeMenu = () => { nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false'); $('.menu-toggle span').textContent = '+'; };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); $('.menu-toggle span').textContent = open ? '−' : '+';
  });
  $$('a', nav).forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuButton.focus(); } });
  const scrollHeader = () => masthead.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', scrollHeader, {passive:true}); scrollHeader();

  // One clock drives both videos. Sources always come from a single matched data record.
  function pairController({proxy, output, button, seek, time}) {
    const abort = new AbortController();
    const on = (el, name, fn) => el.addEventListener(name, fn, {signal:abort.signal});
    const videos = [proxy, output];
    let duration = 25, wantedTime = 0, running = false, generation = 0;
    const draw = () => {
      button.innerHTML = `<span aria-hidden="true">${running ? 'Ⅱ' : '▶'}</span> ${running ? 'Pause both' : 'Play both'}`;
      button.setAttribute('aria-label', running ? 'Pause both comparison videos' : 'Play both comparison videos');
      time.textContent = `${clock(Number(seek.value))} / ${clock(duration)}`;
    };
    const pause = () => { running = false; videos.forEach(v => v.pause()); draw(); };
    const setTime = (video, value) => { if (video.readyState > 0) { try { video.currentTime = Math.min(value, Math.max(0, video.duration - .03)); } catch (_) {} } };
    const seekBoth = value => {
      wantedTime = Math.min(duration, Math.max(0, value)); seek.value = wantedTime;
      videos.forEach(v => { if (v.readyState > 0) setTime(v, wantedTime); else if (v.preload === 'none') { v.preload = 'metadata'; v.load(); } }); draw();
    };
    const setPair = (record, label) => {
      generation++; pause(); wantedTime = 0;
      duration = Math.min(record.proxy.duration || 25, record.output.duration || 25);
      seek.max = duration; seek.value = 0;
      videos.forEach((v, i) => {
        const media = i === 0 ? record.proxy : record.output;
        v.poster = media.poster; v.preload = 'none'; v.src = media.src; v.playbackRate = 1;
        v.setAttribute('aria-label', `${label}, ${i === 0 ? 'agent-built proxy' : 'conditioned video'}`);
        const link = $('a', v); if (link) link.href = media.src;
        v.load();
      }); draw();
    };
    on(button, 'click', async () => {
      if (running) { pause(); return; }
      if (Number(seek.value) >= duration - .1) seekBoth(0);
      running = true; draw(); const currentGeneration = generation;
      const results = await Promise.allSettled(videos.map(v => v.play()));
      if (currentGeneration !== generation) return;
      if (results.some(r => r.status === 'rejected')) {
        pause(); button.setAttribute('aria-label', 'Playback could not start. Try playing both videos again.');
      }
    });
    on(seek, 'input', () => seekBoth(Number(seek.value)));
    videos.forEach(v => {
      on(v, 'loadedmetadata', () => { if (wantedTime > 0) setTime(v, wantedTime); });
      on(v, 'ended', () => { seek.value = duration; pause(); });
      on(v, 'error', pause);
    });
    on(proxy, 'timeupdate', () => {
      if (!running) return;
      wantedTime = Math.min(proxy.currentTime, duration); seek.value = wantedTime;
      if (Math.abs(output.currentTime - proxy.currentTime) > .22 && output.readyState > 1) setTime(output, wantedTime);
      if (proxy.currentTime >= duration - .04) pause(); else draw();
    });
    return {setPair, pause, destroy:() => { pause(); abort.abort(); }};
  }

  // 三个等级同屏展示，六个原始视频使用一个公共时钟。
  const levelOrder = ['l1','l2','l3'];
  const descriptions = {l1:'Layout, trajectories, and camera staging.',l2:'Articulated parts, actions, and contact states.',l3:'Local geometry, fine contact, and deformation.'};
  const levelGrid = $('#levels-grid');
  levelGrid.innerHTML = levelOrder.map(level => {
    const record = storyRecords[level];
    const media = (item,label) => `<div class="media-cell"><span class="media-label">${label}</span><video muted playsinline preload="none" width="960" height="540" poster="${esc(item.poster)}" src="${esc(item.src)}" aria-label="${level.toUpperCase()} ${label}"></video></div>`;
    return `<article class="level-column" data-level-column="${level}"><div class="level-column-title"><h3><span>${level.toUpperCase()}</span> ${levelNames[level]}</h3><button type="button" data-level-expand="${level}" aria-label="Open ${level.toUpperCase()} comparison at full size">↗</button></div><p>${descriptions[level]}</p><div class="level-media" id="level-media-${level}">${media(record.proxy,'3D proxy')}${media(record.output,'Generated video')}</div></article>`;
  }).join('');
  const levelComparisons = levelOrder.map(level => window.P2VCompare($('#level-media-' + level),'paired'));
  $$('[data-levels-view]').forEach(button => button.addEventListener('click', () => {
    levelComparisons.forEach(view => view.setMode(button.dataset.levelsView));
    $$('[data-levels-view]').forEach(b => b.setAttribute('aria-pressed',String(b === button)));
  }));
  const levelVideos = $$('video',levelGrid);
  const levelMaster = levelVideos[0];
  const levelPlay = $('#levels-play'), levelSeek = $('#levels-seek'), levelTime = $('#levels-time');
  let levelRunning = false, levelGeneration = 0, wantedLevelTime = 0;
  let levelDuration = Math.min(...levelOrder.flatMap(level => [storyRecords[level].proxy.duration,storyRecords[level].output.duration]));
  const drawLevels = () => {
    levelPlay.textContent = levelRunning ? 'Ⅱ Pause all' : '▶ Play all';
    levelPlay.setAttribute('aria-label', levelRunning ? 'Pause all six comparison videos' : 'Play all six comparison videos');
    levelSeek.max = levelDuration;
    levelTime.textContent = `${clock(Number(levelSeek.value))} / ${clock(levelDuration)}`;
  };
  const pauseLevels = () => { levelGeneration++; levelRunning = false; levelVideos.forEach(v => v.pause()); drawLevels(); };
  const setLevelTime = (video,t) => { if (video.readyState > 0) video.currentTime = Math.min(t,Math.max(0,video.duration - .03)); };
  const seekLevels = t => {
    wantedLevelTime = Math.max(0,Math.min(t,levelDuration)); levelSeek.value = wantedLevelTime;
    levelVideos.forEach(v => {
      if (v.readyState > 0) setLevelTime(v,wantedLevelTime);
      else if (v.preload === 'none') { v.preload = 'metadata'; v.load(); }
    }); drawLevels();
  };
  const playLevels = async () => {
    if (Number(levelSeek.value) >= levelDuration - .1) seekLevels(0);
    levelRunning = true; const generation = ++levelGeneration; drawLevels();
    const results = await Promise.allSettled(levelVideos.map(v => v.play()));
    if (generation !== levelGeneration) return;
    if (results.some(r => r.status === 'rejected')) { pauseLevels(); levelPlay.setAttribute('aria-label','Playback could not start. Try again.'); }
  };
  levelPlay.addEventListener('click', () => levelRunning ? pauseLevels() : playLevels());
  $('#levels-restart').addEventListener('click', () => { seekLevels(0); playLevels(); });
  levelSeek.addEventListener('input', () => seekLevels(Number(levelSeek.value)));
  levelVideos.forEach(video => {
    video.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(video.duration)) levelDuration = Math.min(levelDuration,video.duration);
      if (wantedLevelTime > 0) setLevelTime(video,wantedLevelTime);
      drawLevels();
    });
    video.addEventListener('ended',pauseLevels);
    video.addEventListener('error',pauseLevels);
  });
  levelMaster.addEventListener('timeupdate', () => {
    if (!levelRunning) return;
    wantedLevelTime = Math.min(levelMaster.currentTime,levelDuration); levelSeek.value = wantedLevelTime;
    levelVideos.slice(1).forEach(v => { if (v.readyState > 1 && Math.abs(v.currentTime - wantedLevelTime) > .18) setLevelTime(v,wantedLevelTime); });
    if (wantedLevelTime >= levelDuration - .04) pauseLevels(); else drawLevels();
  });
  new IntersectionObserver(entries => { if (!entries[0].isIntersecting) pauseLevels(); }).observe(levelGrid);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseLevels(); });
  const story = {pause:pauseLevels};
  drawLevels();

  // The plotted values are supplied benchmark means, not scores assigned to these example clips.
  const chartModels = [...new Set(B.leaderboards.v2v.map(row => row.model))];
  chartModels.filter(name => name !== 'Six-backend mean').forEach(name => { const option = document.createElement('option'); option.value = name; option.textContent = name; $('#chart-backend').append(option); });
  function renderChart(model) {
    const rows = ['L1','L2','L3'].map(level => B.leaderboards.v2v.find(row => row.model === model && row.level === level));
    if (rows.some(row => !row)) return;
    $('#fidelity-range').innerHTML = `${rows[0].fidelity.toFixed(2)} <em>→</em> ${rows[2].fidelity.toFixed(2)}`;
    $('#realism-range').innerHTML = `${rows[0].realism.toFixed(2)} <em>→</em> ${rows[2].realism.toFixed(2)}`;
    const xs = [72,278,484], y = value => 240 - (value - 1) * 47;
    let svg = `<svg viewBox="0 0 560 305" role="img" aria-labelledby="chart-title chart-description"><title id="chart-title">${esc(model)}: fidelity and realism across L1 to L3</title><desc id="chart-description">Scores on a 1 to 5 scale. ${rows.map(r => `${r.level}: fidelity ${r.fidelity.toFixed(2)}, realism ${r.realism.toFixed(2)}`).join('. ')}.</desc>`;
    for (let tick = 1; tick <= 5; tick++) svg += `<line x1="45" y1="${y(tick)}" x2="535" y2="${y(tick)}" stroke="#46503e" stroke-width=".7"/><text x="23" y="${y(tick)+4}" fill="#b6c0ac" font-size="11">${tick}</text>`;
    const paths = [{key:'fidelity',color:'#dec28a',offset:-16},{key:'realism',color:'#92c9bd',offset:22}];
    paths.forEach(({key,color,offset}) => {
      const points = rows.map((row,i) => `${i?'L':'M'} ${xs[i]} ${y(row[key])}`).join(' ');
      svg += `<path class="data-path" d="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      rows.forEach((row,i) => { svg += `<circle cx="${xs[i]}" cy="${y(row[key])}" r="4.2" fill="${color}" stroke="#141613" stroke-width="2"/><text x="${xs[i]}" y="${y(row[key])+offset}" text-anchor="middle" fill="${color}" font-size="13">${row[key].toFixed(2)}</text>`; });
    });
    rows.forEach((row,i) => { svg += `<text x="${xs[i]}" y="268" text-anchor="middle" fill="#eeefe6" font-size="12">${row.level}</text><text x="${xs[i]}" y="287" text-anchor="middle" fill="#a9b29f" font-size="10">${levelNames[row.level.toLowerCase()]}</text>`; });
    $('#tradeoff-chart').innerHTML = svg + '</svg>';
  }
  renderChart('Six-backend mean');
  $('#chart-backend').addEventListener('change', event => renderChart(event.target.value));

  const selectedShots = [
    {id:'downhill-skiing',category:'Camera motion',description:'A blockout slope and gate layout accompany a first-person downhill shot.'},
    {id:'robotic-welding',category:'Articulated machinery',description:'A minimal industrial scene accompanies coordinated robotic-arm motion.'},
    {id:'forest-chase',category:'Tracking motion',description:'A spatial blockout accompanies a moving camera through a forest scene.'},
    {id:'liquid-and-light',category:'Fluid & refraction',description:'A simple proxy accompanies a generated scene of liquid, glass, and light.'}
  ].map(item => ({...B.showcases.l1_spotlight.find(s => s.id === item.id),...item}));
  const shotGrid = $('#shot-grid');
  let collection = 'levels';
  let galleryEntries = [];
  const previewVideos = new Set();
  function stopPreviews() { previewVideos.forEach(v => v.pause()); }
  function renderGallery() {
    stopPreviews(); previewVideos.clear(); shotGrid.replaceChildren();
    galleryEntries = collection === 'levels' ? B.cinema.scenes : selectedShots;
    galleryEntries.forEach((entry, index) => {
      const record = entry.backends ? entry.backends.seedance25.levels.l1 : entry;
      const button = document.createElement('button'); button.type = 'button'; button.className = 'shot-card';
      button.dataset.case = entry.id; button.setAttribute('aria-haspopup','dialog');
      button.setAttribute('aria-label', `Inspect ${entry.short_title || entry.title}: proxy and generated video`);
      button.innerHTML = `<div class="shot-image paired-preview">
        <video muted playsinline loop preload="none" poster="${esc(record.output.poster)}" data-src="${esc(record.output.src)}" aria-hidden="true"></video>
        <video class="preview-proxy" muted playsinline loop preload="none" poster="${esc(record.proxy.poster)}" data-src="${esc(record.proxy.src)}" aria-hidden="true"></video>
        <span class="preview-label preview-left">Proxy</span><span class="preview-label preview-right">Generated</span>
        <span class="shot-play" aria-hidden="true">↗</span></div>
        <span class="shot-caption"><span class="shot-title">${esc(entry.short_title || entry.title)}</span><span class="shot-type">${esc(entry.modality || entry.category)} · ${entry.backends ? 'L1–L3' : 'L1'}</span></span>`;
      const videos = $$('video',button); videos.forEach(v => previewVideos.add(v));
      const play = () => {
        if (reduced.matches || $('#media-dialog').open) return;
        videos.forEach(v => { if (!v.getAttribute('src')) v.src = v.dataset.src; v.play().catch(() => {}); });
      };
      const pause = () => videos.forEach(v => v.pause());
      button.addEventListener('pointerenter',play); button.addEventListener('pointerleave',pause);
      button.addEventListener('focus',play); button.addEventListener('blur',pause);
      videos[0].addEventListener('timeupdate',() => {
        if (videos[1].readyState > 1 && Math.abs(videos[1].currentTime - videos[0].currentTime) > .15) videos[1].currentTime = Math.min(videos[0].currentTime, videos[1].duration - .03);
      });
      button.addEventListener('click', () => openGalleryCase(index)); shotGrid.append(button);
    });
    shotGrid.scrollLeft = 0;
  }
  $$('[data-collection]').forEach(button => button.addEventListener('click', () => {
    collection = button.dataset.collection;
    $$('[data-collection]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    renderGallery();
  }));
  const scrollGallery = direction => shotGrid.scrollBy({left:direction * shotGrid.clientWidth * .85,behavior:reduced.matches ? 'instant' : 'smooth'});
  $('#gallery-prev').addEventListener('click',() => scrollGallery(-1));
  $('#gallery-next').addEventListener('click',() => scrollGallery(1));
  new IntersectionObserver(entries => { if (!entries[0].isIntersecting) stopPreviews(); }).observe(shotGrid);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopPreviews(); });
  renderGallery();

  const dialog = $('#media-dialog');
  let dialogPair = null;
  let dialogCompare = null;
  let galleryIndex = 0;
  let galleryLevel = 'l1';
  let galleryBackend = 'seedance25';
  let galleryMode = 'split';
  const workspace = document.createElement('div'); workspace.className = 'case-workspace';
  const main = document.createElement('div'); main.className = 'case-main';
  const side = document.createElement('aside'); side.className = 'case-sidebar'; side.id = 'case-sidebar';
  $('#dialog-media').before(workspace); main.append($('#dialog-media'),$('#dialog-controls'));
  workspace.append(main,side);
  const releaseDialog = () => {
    if (dialogPair) { dialogPair.destroy(); dialogPair = null; }
    if (dialogCompare) { dialogCompare.destroy(); dialogCompare = null; }
    $$('video',dialog).forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
  };
  let dialogOrigin = null;
  const videoMarkup = (media, label) => `<div class="media-cell"><span class="media-label">${esc(label)}</span><video playsinline muted preload="none" width="${media.width || 960}" height="${media.height || 540}" poster="${esc(media.poster)}" aria-label="${esc(label)}"><a href="${esc(media.src)}">Open this video</a></video></div>`;
  function beginDialog(title, kicker, description) {
    story.pause(); reel.pause(); stopPreviews(); releaseDialog();
    if (!dialog.open) dialogOrigin = document.activeElement;
    side.replaceChildren(); workspace.classList.remove('figure-workspace');
    $('#dialog-title').textContent = title; $('#dialog-kicker').textContent = kicker; $('#dialog-description').textContent = description;
    $('#dialog-media').replaceChildren(); $('#dialog-controls').replaceChildren(); $('#dialog-note').textContent = '';
    document.body.classList.add('dialog-open');
  }
  function openGalleryCase(index, preserveSelection = false) {
    galleryIndex = (index + galleryEntries.length) % galleryEntries.length;
    const entry = galleryEntries[galleryIndex];
    if (!preserveSelection) { galleryLevel = 'l1'; galleryBackend = 'seedance25'; }
    const backend = entry.backends ? (entry.backends[galleryBackend] || Object.values(entry.backends)[0]) : null;
    if (backend) galleryBackend = backend.id;
    const record = backend ? backend.levels[galleryLevel] : entry;
    const description = entry.summary || entry.description || entry.blurb || '';
    beginDialog(entry.title, `${entry.modality || 'L1 spotlight'} · Case ${galleryIndex + 1} / ${galleryEntries.length}`, description);
    $('#dialog-media').className = 'dialog-media';
    $('#dialog-media').innerHTML = videoMarkup(record.proxy,'Agent-built proxy') + videoMarkup(record.output,'Conditioned video');
    $('#dialog-controls').className = 'pair-controls';
    $('#dialog-controls').innerHTML = '<button type="button" id="dialog-play"><span aria-hidden="true">▶</span> Play both</button><label class="sr-only" for="dialog-seek">Seek both comparison videos</label><input id="dialog-seek" type="range" min="0" max="25" step="0.05" value="0"><output id="dialog-time" for="dialog-seek">0:00 / 0:25</output>';
    const videos = $$('#dialog-media video');
    dialogPair = pairController({proxy:videos[0],output:videos[1],button:$('#dialog-play'),seek:$('#dialog-seek'),time:$('#dialog-time')});
    dialogPair.setPair(record,entry.title);
    dialogCompare = window.P2VCompare($('#dialog-media'),galleryMode);
    const choices = (heading,items,selected,attr) => `<div class="case-control"><h3>${heading}</h3><div role="group" aria-label="${heading}">${items.map(([value,label]) => `<button type="button" ${attr}="${esc(value)}" aria-pressed="${selected === value}">${esc(label)}</button>`).join('')}</div></div>`;
    side.innerHTML = '<p class="case-side-label">Compare this case</p>' +
      choices('View',[['split','Split'],['lens','Lens'],['paired','Side by side']],galleryMode,'data-case-mode') +
      (backend ? choices('Proxy level',[['l1','L1 · Blockout'],['l2','L2 · Structured'],['l3','L3 · Detailed']],galleryLevel,'data-case-level') +
      choices('Video model',Object.values(entry.backends).map(b => [b.id,b.label]),galleryBackend,'data-case-backend') : '<div class="case-control"><h3>Configuration</h3><p>L1 · Blockout<br>' + esc(entry.agent) + '<br>' + esc(entry.backend) + '</p></div>') +
      '<p class="case-view-hint">Drag the divider to compare. In Lens view, move over a region to inspect the proxy. Arrow keys also work.</p>' +
      '<div class="case-navigation"><button type="button" data-case-step="-1" aria-label="Previous case">← Previous</button><button type="button" data-case-step="1" aria-label="Next case">Next →</button></div>';
    $('#dialog-note').textContent = `Original speed · Proxy ${record.proxy.duration.toFixed(2)} s · Output ${record.output.duration.toFixed(2)} s. Paired playback stops at the shorter duration. These are illustrative cases, not aggregate results.`;
    if (!dialog.open) dialog.showModal();
  }
  $$('[data-level-expand]').forEach(button => button.addEventListener('click', () => {
    if (collection !== 'levels') {
      collection = 'levels';
      $$('[data-collection]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.collection === collection)));
      renderGallery();
    }
    galleryLevel = button.dataset.levelExpand; galleryBackend = 'seedance25'; galleryMode = 'split';
    openGalleryCase(galleryEntries.findIndex(entry => entry.id === 'formation'),true);
  }));
  side.addEventListener('click',event => {
    const button = event.target.closest('button'); if (!button) return;
    if (button.dataset.caseMode) {
      galleryMode = button.dataset.caseMode; dialogCompare.setMode(galleryMode);
      $$('[data-case-mode]',side).forEach(b => b.setAttribute('aria-pressed',String(b === button)));
    } else if (button.dataset.caseLevel || button.dataset.caseBackend) {
      if (button.dataset.caseLevel) galleryLevel = button.dataset.caseLevel;
      if (button.dataset.caseBackend) galleryBackend = button.dataset.caseBackend;
      const attr = button.dataset.caseLevel ? 'data-case-level' : 'data-case-backend';
      const value = button.getAttribute(attr);
      openGalleryCase(galleryIndex,true); side.querySelector(`[${attr}="${CSS.escape(value)}"]`)?.focus({preventScroll:true});
    } else if (button.dataset.caseStep) {
      const step = button.dataset.caseStep; openGalleryCase(galleryIndex + Number(step));
      side.querySelector(`[data-case-step="${step}"]`)?.focus({preventScroll:true});
    }
  });
  $$('[data-paper-figure]').forEach(button => button.addEventListener('click',() => {
    beginDialog(button.dataset.figureTitle,'Technical report figure','');
    workspace.classList.add('figure-workspace');
    $('#dialog-media').className = 'dialog-media figure-view';
    $('#dialog-media').innerHTML = `<img src="${esc(button.dataset.paperFigure)}" alt="${esc(button.dataset.figureTitle)}">`;
    $('#dialog-controls').className = ''; dialog.showModal();
  }));
  $('#view-reference').addEventListener('click', () => {
    beginDialog('Eight dancers', 'Source video · V2C', 'The source reference for the three independently requested previsualization levels.');
    workspace.classList.add('figure-workspace');
    $('#dialog-media').className = 'dialog-media single';
    $('#dialog-media').innerHTML = videoMarkup(formation.source_ref,'Original reference');
    const video = $('#dialog-media video'); video.controls = true; video.src = formation.source_ref.src;
    $('#dialog-controls').className = '';
    $('#dialog-note').textContent = 'Original reference video · User-controlled playback';
    dialog.showModal();
  });
  $('.dialog-close').addEventListener('click', () => dialog.close());
  // Keep the modal's Tab loop inside the document rather than visiting browser chrome.
  // Internal native-video controls retain their ordinary keyboard behavior.
  document.addEventListener('keydown', event => {
    if (!dialog.open || event.key !== 'Tab') return;
    const focusable = $$('a[href], button, input:not([type="hidden"]), select, textarea, video[controls], [tabindex]:not([tabindex="-1"])', dialog)
      .filter(element => !element.disabled && !element.closest('[hidden], [inert]') && element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (!first) return;
    const active = document.activeElement;
    if (!dialog.contains(active) || active === dialog || (event.shiftKey && active === first) || (!event.shiftKey && active === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }, true);
  dialog.addEventListener('click', event => { const r = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close(); });
  dialog.addEventListener('close', () => {
    releaseDialog();
    document.body.classList.remove('dialog-open'); updateReel();
    if (dialogOrigin && document.contains(dialogOrigin)) dialogOrigin.focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && dialogPair) dialogPair.pause(); });

  $('#bibtex').textContent = B.bibtex;
  $('#copy-citation').addEventListener('click', async () => {
    let success = false;
    try { await navigator.clipboard.writeText(B.bibtex); success = true; }
    catch (_) {
      const field = document.createElement('textarea'); field.value = B.bibtex; field.style.cssText = 'position:fixed;left:-10000px;top:0'; document.body.append(field); field.select();
      try { success = document.execCommand('copy'); } catch (_) {} field.remove(); $('#copy-citation').focus();
    }
    $('#copy-citation').textContent = success ? 'Copied' : 'Select and copy below';
    $('#copy-status').textContent = success ? 'Citation copied to clipboard.' : 'Automatic copy is unavailable. Select the BibTeX citation to copy it.';
    if (!success) $('#bibtex').focus();
  });

  // 首屏入场仅作轻量增强；三等级对照不再绑定滚动。
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-copy', {y:22,opacity:0,duration:1,ease:'power2.out',clearProps:'transform,opacity'});
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh(), {once:true});
  }
})();
