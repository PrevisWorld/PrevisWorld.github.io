/* ==========================================================================
   PrevisWorld v6 — Shared secondary browser controller
   Illustrative deliveries with separate aggregate results · Visual Stage I/II/III Heatmaps & Charts
   ========================================================================== */
(function () {
  'use strict';

  const B = window.P2V_BUNDLE;
  if (!B) return;

  const LEVEL_LABELS = {
    l1: 'L1 · Blockout',
    l2: 'L2 · Structured',
    l3: 'L3 · Detailed'
  };

  const MODEL_COLORS = {
    'Seedance 2.5': 'var(--series-1)',
    'Kling 4.0': 'var(--series-3)',
    'MiniMax H3': 'var(--series-2)',
    'Wan 3.0': 'var(--series-4)',
    'LightX2V H3': 'var(--series-7)',
    'Wan 2.7 VideoEdit': 'var(--series-5)',
    'Six-backend mean': 'var(--text-primary)'
  };

  const V2V_DIMS = [
    { id: 'R1', name: 'Spatial Layout Fidelity (entities, topology, relative scale)' },
    { id: 'R2', name: 'Camera Motion Fidelity (viewpoint path & framing)' },
    { id: 'R3', name: 'Shot Structure Fidelity (shot order & authorized cut timing)' },
    { id: 'R4', name: 'Motion Trajectory Fidelity (root paths, waypoints & endpoints)' },
    { id: 'R5', name: 'Event Fidelity (causal order, contacts & outcomes)' },
    { id: 'R6', name: 'Subject & State Consistency (identity & persistent states)' },
    { id: 'R7', name: '3D Structural Consistency (geometry across views)' },
    { id: 'fidelity', name: 'Proxy Fidelity Mean R̄ (R1–R7)' },
    { id: 'IF', name: 'Instruction Following (prompt actions & outcomes)' },
    { id: 'Q1', name: 'Physical Plausibility (contact, support & inertia)' },
    { id: 'Q2', name: 'Visual & Temporal Quality (contour & exposure stability)' },
    { id: 'realism', name: 'Perceptual Realism Q3 (natural materials, lighting & motion)' },
    { id: 'quality', name: 'Output Quality Mean Q̄ (Q1–Q3)' }
  ];

  const E2E_DIMS = [
    { id: 'V1', name: 'Instruction Following (required subjects, actions & outcomes)' },
    { id: 'V2', name: 'Temporal Consistency (identity, shape & spatial persistence)' },
    { id: 'V3', name: 'Visual Quality (surface form & scene integration)' },
    { id: 'V4', name: 'Physical Plausibility (support, weight & causal contact)' },
    { id: 'V5', name: 'Motion Naturalness (organic coordination & speed transitions)' },
    { id: 'V6', name: 'Expressiveness (performance rhythm & presentation)' },
    { id: 'V7', name: 'Aesthetic Quality (lighting, color & composition)' },
    { id: 'mean', name: 'Shared 7-Dimension Mean (V1–V7)' }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtSec(sec) {
    const v = Number.isFinite(sec) ? Math.max(0, sec) : 0;
    return v.toFixed(1).padStart(4, '0') + 's';
  }

  function safePlay(v) {
    if (!v) return;
    window.P2VMediaPreload?.prioritize([v]);
    if (v.error) v.load();
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }

  function pauseIn(root) {
    if (!root) return;
    root.querySelectorAll('video').forEach((v) => {
      if (!v.paused) v.pause();
    });
  }

  function rubricBarColor(pct) {
    if (pct >= 70) return 'var(--series-6)';
    if (pct >= 40) return 'var(--series-1)';
    return 'var(--series-2)';
  }

  function rubricTextClass(pct) {
    if (pct >= 70) return 'val-good';
    if (pct < 35) return 'val-warn';
    return '';
  }

  // These illustrative deliveries are explicitly unscored in delivery_note.
  // Numeric results remain available in the separate aggregate leaderboard.
  function renderClayEvalFoot() { return ''; }

  function renderTaskContext(c) {
    return '<div class="browser-delivery-note">' + esc(c.delivery_note || '') + '</div>' +
      '<details class="browser-task-context"><summary>Task summary &amp; example requirements</summary>' +
      '<div class="browser-task-detail"><p>' + esc(c.brief) + '</p>' +
      '<p class="browser-context-caption">' + (c.modality==='T2C'?'The agent receives text only; source footage is not an input.':c.modality==='I2C'?'The agent receives text and reference images with specified temporal roles.':'Reference summary for readers. The agent receives the video plus abstraction-level and delivery requirements, without narrative or timestamped scene descriptions.') + '</p>' +
      '<p class="browser-context-caption">Level summaries · Independently specified task requirements</p>' +
      '<div class="browser-level-notes">' + c.levels.map((description, i) =>
        '<div><strong>' + esc(LEVEL_LABELS['l' + (i + 1)]) + '</strong><p>' + esc(description) + '</p></div>'
      ).join('') + '</div>' +
      '<p class="browser-context-caption">Example L3 checkpoints from the task specification, not judgments of these displayed deliveries. Record: <code>' + esc(c.rubric_record_id || '') + '</code>.</p>' +
      '<ol class="browser-checkpoints">' + (c.checkpoints || []).map(cp =>
        '<li><strong>' + esc(cp.id) + ' · ' + esc(cp.title) + '</strong><p>' + esc(cp.criterion) + '</p><small>' + esc(cp.time_scope || '') + '</small></li>'
      ).join('') + '</ol></div></details>';
  }

  function renderNativeScores(c) {
    return '<details class="browser-native-scores"><summary>View the seven score dimensions</summary>' +
      '<div class="table-scroll"><table class="data-table"><thead><tr><th scope="col">Dimension</th><th scope="col">Native</th><th scope="col">Proxy-conditioned</th><th scope="col">Change</th></tr></thead><tbody>' +
      E2E_DIMS.filter(d => d.id !== 'mean').map(d => {
        const before = c.native_scores[d.id], after = c.proxy_scores[d.id], delta = after - before;
        return '<tr><th scope="row">' + esc(d.name.split(' (')[0]) + '</th><td>' + before + '</td><td>' + after + '</td><td>' + (delta > 0 ? '+' : '') + delta + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="browser-context-caption">Selected example · Reported 1–5 scores. These cases do not represent the overall benchmark mean.</p></details>';
  }


  /* ---------- Wipe & Synced Transport ---------- */
  const browserComparisons = [];
  function attachWipe(viewport, divider) {
    divider.remove();
    browserComparisons.push(window.P2VDiagonal(viewport, {cells:[viewport.querySelector('.wipe-left-clip'),viewport.querySelector(':scope > video')],labels:[]}));
    viewport.classList.add('diagonal-comparison-legacy');
    viewport.setAttribute('role', 'group');
    viewport.setAttribute('aria-label', 'Diagonal comparison: 3D proxy on the left, generated video on the right');
  }

  function configureComparison(viewport, initialLayout, onLayout) {
    const card = viewport.closest('.wipe-stage-card');
    const toolbar = document.createElement('div');
    toolbar.className = 'comparison-toolbar';
    toolbar.innerHTML = '<span class="comparison-caption">Diagonal split · Proxy / generated video · synchronized</span>';
    card.prepend(toolbar);
    const scores = viewport.querySelector('.vp-scores');
    if (scores) { scores.classList.add('comparison-scores'); card.append(scores); }
    onLayout('diagonal');
  }

  function browserPairMarkup(record, title) {
    return '<div class="browser-pair-card"><div class="browser-diagonal">' +
      '<div class="media-cell"><video src="' + esc(record.proxy.src) + '" poster="' + esc(record.proxy.poster || '') + '" data-media-duration="' + esc(record.proxy.duration) + '" aria-label="' + esc(title + ' 3D proxy') + '" muted playsinline preload="none" data-media-preload="metadata"></video></div>' +
      '<div class="media-cell"><video src="' + esc(record.output.src) + '" poster="' + esc(record.output.poster || '') + '" data-media-duration="' + esc(record.output.duration) + '" aria-label="' + esc(title + ' generated video') + '" muted playsinline preload="none" data-media-preload="metadata"></video></div></div>' +
      '<div class="transport-bar"><button type="button" class="btn btn-secondary btn-xs pair-play" aria-label="Play or pause ' + esc(title) + '">Play</button>' +
      '<button type="button" class="btn btn-ghost btn-xs pair-restart">Restart</button>' +
      '<input type="range" class="timeline-scrub pair-seek" min="0" max="1000" value="0" aria-label="' + esc(title + ' synchronized timeline') + '">' +
      '<span class="mono pair-time"></span></div></div>';
  }

  function mountBrowserPairs(root) {
    root.querySelectorAll('.browser-pair-card').forEach(card => {
      browserComparisons.push(window.P2VCompare(card.querySelector('.browser-diagonal')));
      const videos = card.querySelectorAll('video');
      bindPair(videos[0], videos[1], card.querySelector('.pair-play'), card.querySelector('.pair-restart'), card.querySelector('.pair-seek'), card.querySelector('.pair-time'));
    });
  }

  function bindPair(vL, vR, playBtn, restartBtn, scrubEl, tcEl) {
    let scrubbing = false;
    const onTime = () => {
      if (!vR.duration || scrubbing) return;
      if (vL.duration && Math.abs((vL.currentTime || 0) - (vR.currentTime || 0)) > 0.18) {
        vL.currentTime = Math.min(vR.currentTime, vL.duration - 0.05);
      }
      if (scrubEl) scrubEl.value = String(Math.round((vR.currentTime / vR.duration) * 1000));
      if (tcEl) tcEl.textContent = fmtSec(vR.currentTime) + ' / ' + fmtSec(vR.duration);
    };
    vR.addEventListener('timeupdate', onTime);
    vR.addEventListener('loadedmetadata', onTime);
    vR.addEventListener('play', () => { if (playBtn) playBtn.textContent = 'Pause'; });
    vR.addEventListener('pause', () => { if (playBtn) playBtn.textContent = 'Play'; try { vL.pause(); } catch (_) {} });

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (vR.paused) { safePlay(vR); safePlay(vL); }
        else { vR.pause(); vL.pause(); }
      });
    }
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        vR.currentTime = 0;
        vL.currentTime = 0;
      });
    }
    if (scrubEl) {
      scrubEl.addEventListener('input', () => {
        scrubbing = true;
        const rightDuration = vR.duration || Number(vR.dataset.mediaDuration);
        const leftDuration = vL.duration || Number(vL.dataset.mediaDuration);
        if (rightDuration) {
          const t = (Number(scrubEl.value) / 1000) * rightDuration;
          vR.currentTime = t;
          if (leftDuration) vL.currentTime = Math.min(t, leftDuration - 0.05);
          if (tcEl) tcEl.textContent = fmtSec(t) + ' / ' + fmtSec(rightDuration);
        }
      });
      scrubEl.addEventListener('change', () => { scrubbing = false; });
    }
  }

  /* ---------- Chrome, Lightbox, Placeholder Pills & Intro Video ---------- */
  function initChromeAndIntro() {
    const html = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const themeLbl = document.getElementById('theme-label');
    const syncLbl = () => {
      if (themeLbl) themeLbl.textContent = html.getAttribute('data-theme') === 'light' ? 'Dark' : 'Light';
    };
    syncLbl();
    themeBtn?.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      try { localStorage.setItem('p2v-v6-explorer-theme', next); } catch (_) {}
      syncLbl();
      renderLeaderboards();
    });

    // Mobile drawer
    const mBtn = document.getElementById('mobile-menu-btn');
    const mDrawer = document.getElementById('mobile-drawer');
    if (mBtn && mDrawer) {
      mBtn.addEventListener('click', () => {
        const open = !mDrawer.hidden;
        mDrawer.hidden = open;
        mBtn.setAttribute('aria-expanded', String(!open));
      });
      mDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          mDrawer.hidden = true;
          mBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Lightbox for high-res figures
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbTitle = document.getElementById('lightbox-title');
    const lbClose = document.getElementById('lightbox-close');
    const lbBack = document.getElementById('lightbox-backdrop');
    let prevFocus = null;

    function openLb(src, title) {
      prevFocus = document.activeElement;
      lbImg.src = src;
      lbImg.alt = title || 'Figure';
      lbTitle.textContent = title || 'Figure';
      lb.hidden = false;
      lbClose.focus();
    }
    function closeLb() {
      if (lb.hidden) return;
      lb.hidden = true;
      lbImg.src = '';
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    }
    lbClose.addEventListener('click', closeLb);
    lbBack.addEventListener('click', closeLb);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lb.hidden) closeLb();
    });

    document.querySelectorAll('[data-zoom-fig]').forEach((el) => {
      if (el.tagName !== 'BUTTON') {
        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'button');
      }
      const trigger = () => openLb(el.getAttribute('data-zoom-fig'), el.getAttribute('data-zoom-title'));
      el.addEventListener('click', trigger);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); }
      });
    });

    // 4 Temporarily-Empty Resource Pills
    const toast = document.getElementById('placeholder-toast');
    let toastTimer = null;
    document.querySelectorAll('.res-pill.is-placeholder').forEach((pill) => {
      pill.addEventListener('click', (e) => {
        e.preventDefault();
        const msg = pill.getAttribute('data-placeholder') || 'Coming soon';
        if (toast) {
          toast.textContent = msg;
          toast.hidden = false;
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
        }
      });
    });

    // Intro Video Controls
    const player = document.getElementById('intro-player');
    const muteBtn = document.getElementById('intro-mute-toggle');
    const playBtn = document.getElementById('intro-play-toggle');
    const chapWrap = document.getElementById('intro-chapters');
    const chapBtns = chapWrap ? Array.from(chapWrap.querySelectorAll('[data-t]')) : [];

    if (player) {
      muteBtn.addEventListener('click', () => {
        player.muted = !player.muted;
        muteBtn.textContent = player.muted ? 'Sound Off' : 'Sound On';
        muteBtn.setAttribute('aria-pressed', String(!player.muted));
      });
      playBtn.addEventListener('click', () => {
        if (player.paused) safePlay(player);
        else player.pause();
      });
      player.addEventListener('play', () => { playBtn.textContent = 'Pause'; });
      player.addEventListener('pause', () => { playBtn.textContent = 'Play'; });

      chapWrap.addEventListener('click', (e) => {
        const b = e.target.closest('[data-t]');
        if (!b) return;
        player.currentTime = Number(b.getAttribute('data-t')) || 0;
      });

      player.addEventListener('timeupdate', () => {
        const t = player.currentTime || 0;
        let activeIdx = 0;
        chapBtns.forEach((b, idx) => {
          if (t >= Number(b.getAttribute('data-t')) - 0.1) activeIdx = idx;
        });
        chapBtns.forEach((b, idx) => b.classList.toggle('active', idx === activeIdx));
      });

      const watchCta = document.getElementById('watch-intro-cta');
      if (watchCta) {
        watchCta.addEventListener('click', () => {
          player.currentTime = 0;
          safePlay(player);
        });
      }
    }
  }

  /* ---------- Section 01: 3D Clay Previs Showcase (with Verified Rubric Pass Rates) ---------- */
  function initClayShowcase() {
    const cases = B.previs.cases;
    const agents = B.previs.agents;
    const upRows = B.leaderboards.upstream.rows;

    const globalScoreByName = {};
    upRows.forEach((r) => { globalScoreByName[r.model] = (r.overall * 100).toFixed(2) + '%'; });

    const state = {
      view: 'matrix',
      mod: 'ALL',
      caseId: 'opera',
      selectedAgents: ['gpt6', 'opus55', 'qwen38max'],
      wallLevel: 'l3',
      wallSortByTask: true,
      singleAgent: 'gpt6',
      speed: 1.0
    };

    const viewTabs = document.getElementById('clay-view-tabs');
    const modFilter = document.getElementById('clay-mod-filter');
    const taskStrip = document.getElementById('clay-task-strip');
    const subControls = document.getElementById('clay-subcontrols');
    const taskBar = document.getElementById('clay-task-bar');
    const mount = document.getElementById('clay-stage-mount');
    const speedSel = document.getElementById('clay-speed');

    function visibleCases() {
      return state.mod === 'ALL' ? cases : cases.filter((c) => c.modality === state.mod);
    }

    function applySpeed() {
      mount.querySelectorAll('video').forEach((v) => { v.playbackRate = state.speed; });
    }



    function render() {
      pauseIn(mount);
      pauseIn(taskBar);
      const vis = visibleCases();
      if (!vis.some((c) => c.id === state.caseId)) state.caseId = vis[0].id;
      const c = cases.find((x) => x.id === state.caseId) || vis[0];

      viewTabs.querySelectorAll('[data-cview]').forEach((b) => {
        const on = b.getAttribute('data-cview') === state.view;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      modFilter.querySelectorAll('[data-cmod]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-cmod') === state.mod);
      });

      taskStrip.innerHTML = vis.map((item) => (
        '<button type="button" role="option" class="task-btn' + (item.id === c.id ? ' active' : '') + '" ' +
          'aria-selected="' + (item.id === c.id) + '" data-ctask="' + esc(item.id) + '">' +
          '<img class="task-preview" src="' + esc(item.videos.gpt6.l1.poster || '') + '" alt="" loading="lazy" />' +
          '<span class="tb-top"><span>' + esc(item.modality) + '</span><span>' + '3 levels' + '</span></span>' +
          '<span class="tb-name">' + esc(item.short_title) + '</span>' +
        '</button>'
      )).join('');

      if (state.view === 'matrix') {
        subControls.innerHTML =
          '<span class="mono" style="font-size:0.75rem;color:var(--text-muted);">Select up to three agents:</span>' +
          '<div class="agent-chips">' + agents.map((ag) => {
            const on = state.selectedAgents.includes(ag.id);
            return (
              '<button type="button" class="agent-chip' + (on ? ' active' : '') + '" aria-pressed="' + on + '" data-toggle-ag="' + esc(ag.id) + '">' +
                '<img src="' + esc(ag.icon) + '" alt="" /><span>' + esc(ag.name) + '</span>' +
              '</button>'
            );
          }).join('') + '</div>';
      } else if (state.view === 'wall') {
        subControls.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">' +
            '<span class="mono" style="font-size:0.75rem;color:var(--text-muted);">Level:</span>' +
            '<div class="seg-group">' + ['l1', 'l2', 'l3'].map((lvl) => (
              '<button type="button" class="seg-btn' + (state.wallLevel === lvl ? ' active' : '') + '" data-wlvl="' + lvl + '">' + esc(LEVEL_LABELS[lvl]) + '</button>'
            )).join('') + '</div>' +
          '</div>' +
          '<div class="seg-group">' +
            '<button type="button" class="seg-btn' + (state.wallSortByTask ? ' active' : '') + '" data-wsort="task">Overall benchmark rank ↓</button>' +
            '<button type="button" class="seg-btn' + (!state.wallSortByTask ? ' active' : '') + '" data-wsort="global">Agent order</button>' +
          '</div>';
      } else {
        subControls.innerHTML =
          '<span class="mono" style="font-size:0.75rem;color:var(--text-muted);">Agent:</span>' +
          '<div class="agent-chips">' + agents.map((ag) => (
            '<button type="button" class="agent-chip' + (state.singleAgent === ag.id ? ' active' : '') + '" data-single-ag="' + esc(ag.id) + '">' +
              '<img src="' + esc(ag.icon) + '" alt="" /><span>' + esc(ag.name) + '</span>' +
            '</button>'
          )).join('') + '</div>';
      }

      const rm = c.reference_media || { kind: 'text' };
      let refThumb = '<span class="pill pill-accent">Text input</span>';
      if (rm.kind === 'image') {
        refThumb = '<span class="mono" style="font-size:0.74rem;color:var(--text-muted);">Reference:</span><img src="' + esc(rm.src) + '" alt="Reference input" />';
      } else if (rm.kind === 'video') {
        refThumb = '<span class="mono" style="font-size:0.74rem;color:var(--text-muted);">Reference:</span><video src="' + esc(rm.src) + '" poster="' + esc(rm.poster || '') + '" muted loop controls playsinline preload="none" data-media-preload="metadata"></video>';
      }
      const briefShort = c.brief.length > 165 ? c.brief.slice(0, 165) + '…' : c.brief;
      taskBar.innerHTML =
        '<div class="tmb-brief"><strong>' + esc(c.title) + ' (' + esc(c.modality) + ')</strong> — ' + esc(briefShort) + '</div>' +
        '<div class="tmb-ref">' + refThumb + '</div>' + renderTaskContext(c);

      if (state.view === 'matrix') {
        const headerHtml =
          '<div class="clay-matrix-header">' +
            '<div></div>' +
            '<div><span class="level-pill level-l1"><span class="dot"></span>L1 · Blockout</span></div>' +
            '<div><span class="level-pill level-l2"><span class="dot"></span>L2 · Structured</span></div>' +
            '<div><span class="level-pill level-l3"><span class="dot"></span>L3 · Detailed</span></div>' +
          '</div>';

        const rowsHtml = state.selectedAgents.map((aid) => {
          const ag = agents.find((a) => a.id === aid) || agents[0];
          const vids = c.videos[ag.id];


          return (
            '<div class="clay-matrix-row">' +
              '<div class="clay-row-agent">' +
                '<div class="cra-top"><img src="' + esc(ag.icon) + '" alt="" /><span>' + esc(ag.name) + '</span></div>' +
                '<div class="cra-meta">' + esc(ag.harness) + '</div>' +
                '<div class="cra-meta">Overall benchmark: ' + esc(globalScoreByName[ag.name] || '') + '</div>' +
              '</div>' +
              ['l1', 'l2', 'l3'].map((lvl) => {
                const v = vids[lvl];
                return (
                  '<article class="vid-card">' +
                    '<div class="vid-head"><span>' + esc(LEVEL_LABELS[lvl]) + '</span><span class="mono">' + fmtSec(v.duration) + '</span></div>' +
                    '<div class="vid-box"><video src="' + esc(v.src) + '" poster="' + esc(v.poster || '') + '" muted loop playsinline preload="none" data-media-preload="metadata" controls></video></div>' +
                    renderClayEvalFoot(v.eval) +
                  '</article>'
                );
              }).join('') +
            '</div>'
          );
        }).join('');

        mount.innerHTML = headerHtml + rowsHtml;
      } else if (state.view === 'wall') {
        const lvl = state.wallLevel;
        const orderedAgents = state.wallSortByTask
          ? agents.slice().sort((a, b) => {
              const ra = upRows.find(r => r.model === a.name)?.overall || 0;
              const rb = upRows.find(r => r.model === b.name)?.overall || 0;
              return rb - ra;
            })
          : agents;

        mount.innerHTML = '<div class="grid-4">' + orderedAgents.map((ag, idx) => {
          const v = c.videos[ag.id][lvl];
          return (
            '<article class="vid-card">' +
              '<div class="vid-head">' +
                '<span style="display:inline-flex;align-items:center;gap:6px;"><span class="mono" style="color:var(--text-muted);">#' + (idx + 1) + '</span><img src="' + esc(ag.icon) + '" width="14" height="14" alt="" />' + esc(ag.name) + '</span>' +
                '<span class="mono">' + lvl.toUpperCase() + '</span>' +
              '</div>' +
              '<div class="vid-box"><video src="' + esc(v.src) + '" poster="' + esc(v.poster || '') + '" muted loop playsinline preload="none" data-media-preload="metadata" controls></video></div>' +
              renderClayEvalFoot(v.eval) +
            '</article>'
          );
        }).join('') + '</div>';
      } else {
        const ag = agents.find((a) => a.id === state.singleAgent) || agents[0];
        const vids = c.videos[ag.id];
        mount.innerHTML = '<div class="grid-3">' + ['l1', 'l2', 'l3'].map((lvl) => {
          const v = vids[lvl];
          return (
            '<article class="vid-card">' +
              '<div class="vid-head">' +
                '<span class="level-pill level-' + lvl + '"><span class="dot"></span>' + esc(LEVEL_LABELS[lvl]) + '</span>' +
                '<span class="mono">' + esc(ag.name) + '</span>' +
              '</div>' +
              '<div class="vid-box"><video src="' + esc(v.src) + '" poster="' + esc(v.poster || '') + '" muted loop playsinline preload="none" data-media-preload="metadata" controls></video></div>' +
              renderClayEvalFoot(v.eval) +
            '</article>'
          );
        }).join('') + '</div>';
      }

      applySpeed();
    }

    viewTabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cview]');
      if (b) { state.view = b.getAttribute('data-cview'); render(); }
    });
    modFilter.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cmod]');
      if (b) { state.mod = b.getAttribute('data-cmod'); render(); }
    });
    taskStrip.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ctask]');
      if (b) { state.caseId = b.getAttribute('data-ctask'); render(); }
    });
    subControls.addEventListener('click', (e) => {
      const tog = e.target.closest('[data-toggle-ag]');
      if (tog) {
        const id = tog.getAttribute('data-toggle-ag');
        const idx = state.selectedAgents.indexOf(id);
        if (idx >= 0) {
          if (state.selectedAgents.length > 1) state.selectedAgents.splice(idx, 1);
        } else {
          if (state.selectedAgents.length >= 3) state.selectedAgents.shift();
          state.selectedAgents.push(id);
        }
        render();
        return;
      }
      const wlvl = e.target.closest('[data-wlvl]');
      if (wlvl) { state.wallLevel = wlvl.getAttribute('data-wlvl'); render(); return; }
      const wsort = e.target.closest('[data-wsort]');
      if (wsort) { state.wallSortByTask = wsort.getAttribute('data-wsort') === 'task'; render(); return; }
      const sag = e.target.closest('[data-single-ag]');
      if (sag) { state.singleAgent = sag.getAttribute('data-single-ag'); render(); }
    });

    document.getElementById('clay-play-all').addEventListener('click', () => {
      const vids = Array.from(mount.querySelectorAll('video'));
      if (!vids.length) return;
      const play = vids[0].paused;
      vids.forEach((v) => { if (play) safePlay(v); else v.pause(); });
    });
    document.getElementById('clay-restart-all').addEventListener('click', () => {
      mount.querySelectorAll('video').forEach((v) => { v.currentTime = 0; });
    });
    speedSel.addEventListener('change', () => {
      state.speed = Number(speedSel.value) || 1.0;
      applySpeed();
    });

    render();
  }

  /* ---------- Section 02: Downstream Clay -> Video & E2E Showcase ---------- */
  function initVideoShowcase() {
    const scenes = B.cinema.scenes;
    const l1Spots = (B.showcases && B.showcases.l1_spotlight) || [];
    const nativeCases = (B.showcases && B.showcases.e2e_native_vs_proxy) || [];
    const e2eAgents = (B.showcases && B.showcases.e2e_code_agents) || [];

    const state = {
      view: 'wipe',
      comparisonLayout: 'wipe',
      sceneId: 'street-dance',
      level: 'l1',
      backend: 'seedance25',
      spotId: l1Spots[0] ? l1Spots[0].id : '',
      nativeId: nativeCases[0] ? nativeCases[0].id : '',
      e2eSceneId: e2eAgents[0] ? e2eAgents[0].id : ''
    };

    const viewTabs = document.getElementById('vid-view-tabs');
    const subEl = document.getElementById('vid-subcontrols');
    const mount = document.getElementById('vid-stage-mount');

    function render() {
      browserComparisons.splice(0).forEach(c=>c.destroy());
      pauseIn(mount);
      viewTabs.querySelectorAll('[data-vview]').forEach((b) => {
        const on = b.getAttribute('data-vview') === state.view;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });

      if (state.view === 'wipe' || state.view === 'matrix6') {
        const sc = scenes.find((s) => s.id === state.sceneId) || scenes[0];
        if (!sc.backends[state.backend]) state.backend = Object.keys(sc.backends)[0];

        const lvlControls = state.view === 'wipe' ? (
          '<div class="seg-group">' + ['l1', 'l2', 'l3'].map((l) => (
            '<button type="button" class="seg-btn' + (state.level === l ? ' active' : '') + '" data-vlvl="' + l + '">' + esc(LEVEL_LABELS[l]) + '</button>'
          )).join('') + '</div>'
        ) : '';

        subEl.innerHTML =
          '<div class="task-strip">' + scenes.map((s) => (
            '<button type="button" class="task-btn' + (s.id === sc.id ? ' active' : '') + '" data-vsc="' + esc(s.id) + '">' +
              '<span class="tb-top"><span>' + esc(s.modality) + '</span><span>' + Object.keys(s.backends).length + ' models</span></span>' +
              '<span class="tb-name">' + esc(s.short_title) + '</span>' +
            '</button>'
          )).join('') + '</div>' +
          '<div class="control-subrow">' +
            lvlControls +
            '<div class="seg-group">' + Object.values(sc.backends).map((b) => (
              '<button type="button" class="seg-btn' + (state.backend === b.id ? ' active' : '') + '" data-vbk="' + esc(b.id) + '">' + esc(b.label) + '</button>'
            )).join('') + '</div>' +
          '</div>';

        const bObj = sc.backends[state.backend];
        if (state.view === 'wipe') {
          const sl = bObj.levels[state.level];
          const scPills = sl.scores ? (
            '<div class="vp-scores">' +
              '<span class="vp-badge" style="position:static;">Fidelity R: ' + sl.scores.R.toFixed(2) + ' / 5</span>' +
              '<span class="vp-badge" style="position:static;">Realism Q3: ' + sl.scores.Q3.toFixed(1) + ' / 5</span>' +
            '</div>'
          ) : '';

          mount.innerHTML =
            '<div class="wipe-stage-card">' +
              '<div class="wipe-viewport" id="v3-wipe-vp">' +
                '<video class="wipe-video" id="v3-vid-out" src="' + esc(sl.output.src) + '" poster="' + esc(sl.output.poster || '') + '" data-media-duration="' + esc(sl.output.duration) + '" muted loop playsinline preload="none" data-media-preload="metadata"></video>' +
                '<div class="wipe-left-clip">' +
                  '<video class="wipe-video" id="v3-vid-prx" src="' + esc(sl.proxy.src) + '" poster="' + esc(sl.proxy.poster || '') + '" data-media-duration="' + esc(sl.proxy.duration) + '" muted loop playsinline preload="none" data-media-preload="metadata"></video>' +
                '</div>' +
                '<div class="vp-badge vp-tl">3D CLAY · ' + esc(LEVEL_LABELS[state.level]) + '</div>' +
                '<div class="vp-badge vp-tr">GENERATED · ' + esc(bObj.label) + '</div>' +
                scPills +
                '<div class="wipe-divider" id="v3-wipe-div" role="slider" tabindex="0" aria-label="Drag to compare clay proxy and generated video" aria-valuemin="5" aria-valuemax="95" aria-valuenow="50">' +
                  '<span class="wipe-handle" aria-hidden="true">⇄</span>' +
                '</div>' +
              '</div>' +
              '<div class="transport-bar">' +
                '<button type="button" class="btn btn-secondary btn-xs" id="v3-play">Play</button>' +
                '<button type="button" class="btn btn-ghost btn-xs" id="v3-restart">Restart</button>' +
                '<input type="range" class="timeline-scrub" id="v3-scrub" min="0" max="1000" value="0" aria-label="Video timeline" />' +
                '<span class="mono" style="font-size:0.76rem;" id="v3-tc">00.0s / ' + fmtSec(sl.output.duration) + '</span>' +
              '</div>' +
            '</div>';

          configureComparison(document.getElementById('v3-wipe-vp'), state.comparisonLayout, layout => { state.comparisonLayout = layout; });
          attachWipe(document.getElementById('v3-wipe-vp'), document.getElementById('v3-wipe-div'), 50);
          bindPair(
            document.getElementById('v3-vid-prx'),
            document.getElementById('v3-vid-out'),
            document.getElementById('v3-play'),
            document.getElementById('v3-restart'),
            document.getElementById('v3-scrub'),
            document.getElementById('v3-tc')
          );
        } else {
          mount.innerHTML = '<div class="level-pair-grid">' + ['l1', 'l2', 'l3'].map(level => {
            const sl = bObj.levels[level];
            const score = sl.scores ? ('R ' + sl.scores.R.toFixed(2) + ' · Q3 ' + sl.scores.Q3.toFixed(1)) : bObj.label;
            return '<section class="level-pair-column"><h3>' + esc(LEVEL_LABELS[level]) + '</h3>' +
              browserPairMarkup(sl, LEVEL_LABELS[level]) + '<p class="browser-pair-caption">' + esc(bObj.label + ' · ' + score) + '</p></section>';
          }).join('') + '</div>';
          mountBrowserPairs(mount);
        }
      } else if (state.view === 'l1reel') {
        const sp = l1Spots.find((x) => x.id === state.spotId) || l1Spots[0];
        subEl.innerHTML = '<div class="task-strip">' + l1Spots.map((x) => (
          '<button type="button" class="task-btn' + (x.id === sp.id ? ' active' : '') + '" data-vspot="' + esc(x.id) + '">' +
            '<span class="tb-top"><span>L1</span><span>R ' + x.scores.R.toFixed(2) + ' · Q3 ' + x.scores.Q3.toFixed(1) + '</span></span>' +
            '<span class="tb-name">' + esc(x.title) + '</span>' +
          '</button>'
        )).join('') + '</div>';

        mount.innerHTML =
          '<div class="wipe-stage-card">' +
            '<div class="wipe-viewport" id="sp3-vp">' +
              '<video class="wipe-video" id="sp3-out" src="' + esc(sp.output.src) + '" poster="' + esc(sp.output.poster || '') + '" data-media-duration="' + esc(sp.output.duration) + '" muted loop playsinline preload="none" data-media-preload="metadata"></video>' +
              '<div class="wipe-left-clip">' +
                '<video class="wipe-video" id="sp3-prx" src="' + esc(sp.proxy.src) + '" poster="' + esc(sp.proxy.poster || '') + '" data-media-duration="' + esc(sp.proxy.duration) + '" muted loop playsinline preload="none" data-media-preload="metadata"></video>' +
              '</div>' +
              '<div class="vp-badge vp-tl">L1 BLOCKOUT (' + esc(sp.agent) + ')</div>' +
              '<div class="vp-badge vp-tr">SEEDANCE 2.5 · R ' + sp.scores.R.toFixed(2) + ' · Q3 ' + sp.scores.Q3.toFixed(1) + '</div>' +
              '<div class="wipe-divider" id="sp3-div" role="slider" tabindex="0" aria-label="L1 Spotlight split curtain" aria-valuemin="5" aria-valuemax="95" aria-valuenow="45">' +
                '<span class="wipe-handle" aria-hidden="true">⇄</span>' +
              '</div>' +
            '</div>' +
            '<div class="transport-bar">' +
              '<button type="button" class="btn btn-secondary btn-xs" id="sp3-play">Play</button>' +
              '<button type="button" class="btn btn-ghost btn-xs" id="sp3-restart">Restart</button>' +
              '<input type="range" class="timeline-scrub" id="sp3-scrub" min="0" max="1000" value="0" aria-label="Spotlight timeline" />' +
              '<span class="mono" style="font-size:0.76rem;" id="sp3-tc">00.0s / ' + fmtSec(sp.output.duration) + '</span>' +
            '</div>' +
          '</div>';

        configureComparison(document.getElementById('sp3-vp'), state.comparisonLayout, layout => { state.comparisonLayout = layout; });
        attachWipe(document.getElementById('sp3-vp'), document.getElementById('sp3-div'), 45);
        bindPair(
          document.getElementById('sp3-prx'),
          document.getElementById('sp3-out'),
          document.getElementById('sp3-play'),
          document.getElementById('sp3-restart'),
          document.getElementById('sp3-scrub'),
          document.getElementById('sp3-tc')
        );
      } else if (state.view === 'native') {
        const nc = nativeCases.find((x) => x.id === state.nativeId) || nativeCases[0];
        subEl.innerHTML = '<div class="task-strip">' + nativeCases.map((x) => {
          const sgn = x.mean_delta >= 0 ? '+' : '';
          const cls = x.mean_delta >= 0 ? 'val-good' : 'val-bad';
          return (
            '<button type="button" class="task-btn' + (x.id === nc.id ? ' active' : '') + '" data-vnat="' + esc(x.id) + '">' +
              '<span class="tb-top"><span>' + esc(x.level) + '</span><span class="' + cls + '">' + sgn + x.mean_delta.toFixed(2) + '</span></span>' +
              '<span class="tb-name">' + esc(x.title) + '</span>' +
            '</button>'
          );
        }).join('') + '</div>';

        const vCls = nc.mean_delta >= 0 ? 'val-good' : 'val-bad';
        mount.innerHTML =
          '<div class="task-mini-bar">' +
            '<div class="tmb-brief"><strong>' + esc(nc.title) + '</strong> · <span class="' + vCls + '"><strong>' + esc('Shared mean Δ ' + (nc.mean_delta > 0 ? '+' : '') + nc.mean_delta.toFixed(2)) + '</strong></span> — ' + esc('Selected example · ' + nc.agent_name + ' → ' + nc.backend) + '</div>' +
            '<span class="mono" style="font-size:0.78rem;">7-Dim E2E: Native ' + nc.native_scores.mean.toFixed(2) + ' → Proxy ' + nc.proxy_scores.mean.toFixed(2) + '</span>' +
          '</div>' +
          '<div class="browser-native-grid">' +
            '<article class="vid-card"><div class="vid-head"><span>Native · text only</span><span class="mono">Mean ' + nc.native_scores.mean.toFixed(2) + '</span></div>' +
            '<div class="vid-box"><video src="' + esc(nc.native_video.src) + '" poster="' + esc(nc.native_video.poster || '') + '" aria-label="Native text-only video" muted loop playsinline preload="none" data-media-preload="metadata" controls></video></div></article>' +
            '<article class="vid-card"><div class="vid-head"><span>' + esc(nc.level + ' proxy / ' + nc.backend) + '</span><span class="mono ' + vCls + '">Mean ' + nc.proxy_scores.mean.toFixed(2) + '</span></div>' +
              browserPairMarkup({proxy:nc.proxy_video, output:nc.conditioned_video}, nc.title) + '</article></div>' + renderNativeScores(nc);
        mountBrowserPairs(mount);
      } else {
        const es = e2eAgents.find((x) => x.id === state.e2eSceneId) || e2eAgents[0];
        subEl.innerHTML = '<div class="task-strip">' + e2eAgents.map((x) => (
          '<button type="button" class="task-btn' + (x.id === es.id ? ' active' : '') + '" data-ve2e="' + esc(x.id) + '">' +
            '<span class="tb-top"><span>' + esc(x.modality) + ' · ' + esc(x.level) + '</span><span>' + x.entries.length + ' agents</span></span>' +
            '<span class="tb-name">' + esc(x.title) + '</span>' +
          '</button>'
        )).join('') + '</div>';

        mount.innerHTML = '<div class="grid-4">' + es.entries.map((ent) => (
          '<article class="vid-card">' +
            '<div class="vid-head">' +
              '<span style="display:inline-flex;align-items:center;gap:6px;"><img src="' + esc(ent.icon) + '" width="14" height="14" alt="" />' + esc(ent.agent_name) + '</span>' +
              '<span class="mono val-good">E2E ' + ent.scores.mean.toFixed(2) + '</span>' +
            '</div>' +
            browserPairMarkup(ent, ent.agent_name) +
          '</article>'
        )).join('') + '</div>';
        mountBrowserPairs(mount);
      }
    }

    viewTabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-vview]');
      if (b) { state.view = b.getAttribute('data-vview'); render(); }
    });
    subEl.addEventListener('click', (e) => {
      const sc = e.target.closest('[data-vsc]');
      if (sc) { state.sceneId = sc.getAttribute('data-vsc'); render(); return; }
      const lvl = e.target.closest('[data-vlvl]');
      if (lvl) { state.level = lvl.getAttribute('data-vlvl'); render(); return; }
      const bk = e.target.closest('[data-vbk]');
      if (bk) { state.backend = bk.getAttribute('data-vbk'); render(); return; }
      const sp = e.target.closest('[data-vspot]');
      if (sp) { state.spotId = sp.getAttribute('data-vspot'); render(); return; }
      const nt = e.target.closest('[data-vnat]');
      if (nt) { state.nativeId = nt.getAttribute('data-vnat'); render(); return; }
      const e2 = e.target.closest('[data-ve2e]');
      if (e2) { state.e2eSceneId = e2.getAttribute('data-ve2e'); render(); }
    });

    document.getElementById('vid-play-all').addEventListener('click', () => {
      const vids = Array.from(mount.querySelectorAll('video'));
      if (!vids.length) return;
      const play = vids[0].paused;
      vids.forEach((v) => { if (play) safePlay(v); else v.pause(); });
    });
    document.getElementById('vid-restart-all').addEventListener('click', () => {
      mount.querySelectorAll('video').forEach((v) => { v.currentTime = 0; });
    });

    render();
  }

  /* ---------- Section 03: Leaderboards & Diagnostics ---------- */
  const lbState = {
    tab: 'stage1',
    subset: 'all',
    sortKey: 'overall',
    sortAsc: false,
    hmMod: 'T2C',
    v2vMetric: 'fidelity',
    v2vSortKey: 'overall',
    v2vSortAsc: false,
    e2eSubset: 'all',
    e2eDim: 'mean',
    e2eSortKey: 'overall',
    e2eSortAsc: false
  };

  const tooltip = document.getElementById('chart-tooltip');
  function showTip(ev, html) {
    if (!tooltip) return;
    tooltip.innerHTML = html;
    tooltip.hidden = false;
    moveTip(ev);
  }
  function moveTip(ev) {
    if (!tooltip || tooltip.hidden) return;
    const w = tooltip.offsetWidth || 220;
    const h = tooltip.offsetHeight || 74;
    let x = ev.clientX + 14;
    let y = ev.clientY + 14;
    if (x + w > window.innerWidth - 8) x = ev.clientX - w - 14;
    if (y + h > window.innerHeight - 8) y = ev.clientY - h - 14;
    tooltip.style.left = Math.max(8, x) + 'px';
    tooltip.style.top = Math.max(8, y) + 'px';
  }
  function hideTip() { if (tooltip) tooltip.hidden = true; }

  // 连续的低饱和色阶；按实际背景亮度选择文字颜色，避免原先 62% 的色彩突变。
  function heatCellStylePct(pct, hueKind) {
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    const t = Math.max(0, Math.min(1, Number(pct) / 100));
    const stops = hueKind === 'teal'
      ? (light ? [[244,248,247],[188,219,211],[95,157,144],[32,86,81]] : [[29,39,44],[51,88,87],[87,145,133],[175,220,205]])
      : (light ? [[247,248,252],[213,218,236],[143,160,198],[65,88,138]] : [[29,35,48],[56,70,97],[104,128,173],[186,205,232]]);
    const position = t * (stops.length - 1);
    const index = Math.min(stops.length - 2, Math.floor(position));
    const u = position - index;
    const rgb = stops[index].map((v, channel) => Math.round(v + (stops[index + 1][channel] - v) * u));
    const linear = rgb.map(v => { const c = v / 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); });
    const luminance = .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2];
    const color = luminance > .179 ? '#000000' : '#ffffff';
    return 'background:rgb(' + rgb.join(',') + ');color:' + color + ';';
  }

  function heatCell1to5(val, hueKind) {
    // Map 2.0 .. 5.0 onto 0 .. 100 for rich contrast across actual model scores
    const pct = ((Number(val) - 2.0) / 3.0) * 100;
    return heatCellStylePct(pct, hueKind);
  }

  function slopeSvg(title, seriesList, yMin, yMax, xLabels) {
    const W = 540, H = 260, padL = 42, padR = 132, padT = 16, padB = 30;
    const pW = W - padL - padR, pH = H - padT - padB;
    const xAt = (i) => padL + (i / (xLabels.length - 1)) * pW;
    const yAt = (v) => padT + (1 - (v - yMin) / (yMax - yMin)) * pH;

    const ticks = [];
    for (let v = yMin; v <= yMax + 0.001; v += 0.5) ticks.push(Number(v.toFixed(1)));

    const grid = ticks.map((tv) => {
      const y = yAt(tv).toFixed(1);
      return '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="var(--line)" stroke-dasharray="3,3" />' +
             '<text x="' + (padL - 8) + '" y="' + (Number(y) + 4) + '" text-anchor="end" fill="var(--text-muted)" font-size="11" class="mono">' + tv.toFixed(1) + '</text>';
    }).join('');

    const xAx = xLabels.map((l, i) => (
      '<text x="' + xAt(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5" font-weight="700">' + esc(l) + '</text>'
    )).join('');

    const ends = seriesList.map((s) => ({
      lbl: s.shortName || s.name,
      val: s.values[s.values.length - 1],
      y: yAt(s.values[s.values.length - 1])
    })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) {
      if (ends[i].y - ends[i - 1].y < 13.5) ends[i].y = ends[i - 1].y + 13.5;
    }
    const maxY = H - padB - 6;
    if (ends.length && ends[ends.length - 1].y > maxY) {
      ends[ends.length - 1].y = maxY;
      for (let i = ends.length - 2; i >= 0; i--) {
        if (ends[i + 1].y - ends[i].y < 13.5) ends[i].y = ends[i + 1].y - 13.5;
      }
    }

    const lines = seriesList.map((s) => {
      const pts = s.values.map((v, i) => xAt(i).toFixed(1) + ',' + yAt(v).toFixed(1)).join(' ');
      const dash = s.dashed ? ' stroke-dasharray="5,4"' : '';
      const dots = s.values.map((v, i) => (
        '<circle cx="' + xAt(i).toFixed(1) + '" cy="' + yAt(v).toFixed(1) + '" r="5" fill="' + s.color + '" stroke="var(--surface-2)" stroke-width="2" ' +
          'data-tip="' + esc('<strong>' + s.name + '</strong><br>' + xLabels[i] + ': <strong>' + v.toFixed(2) + '</strong>') + '" style="cursor:pointer;" />'
      )).join('');
      return '<polyline fill="none" stroke="' + s.color + '" stroke-width="' + (s.bold ? '3' : '2.2') + '"' + dash + ' points="' + pts + '" />' + dots;
    }).join('');

    const lbls = ends.map((e) => (
      '<text x="' + (W - padR + 10) + '" y="' + (e.y + 3.5).toFixed(1) + '" fill="var(--text-primary)" font-size="10.8" font-weight="600">' + esc(e.lbl) + ' ' + e.val.toFixed(2) + '</text>'
    )).join('');

    return '<div class="svg-wrap"><h4>' + esc(title) + '</h4><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(title) + '">' + grid + xAx + lines + lbls + '</svg></div>';
  }

  function divergingDeltaSvg(e2eMod) {
    // Visual forest/bar chart of L1 - Native delta with 95% CI across T2V, I2V, V2V
    const W = 1100, H = 265, padL = 185, padR = 90, padT = 22, padB = 30;
    const pW = W - padL - padR, pH = H - padT - padB;
    const xMin = -1.35, xMax = 0.50;
    const xAt = (v) => padL + ((v - xMin) / (xMax - xMin)) * pW;
    const zeroX = xAt(0);
    const rowH = pH / e2eMod.length;

    const ticks = [-1.2, -0.8, -0.4, 0.0, 0.4];
    const grid = ticks.map((tv) => {
      const x = xAt(tv).toFixed(1);
      const isZ = Math.abs(tv) < 0.001;
      return (
        '<line x1="' + x + '" y1="' + padT + '" x2="' + x + '" y2="' + (H - padB) + '" stroke="' + (isZ ? 'var(--text-secondary)' : 'var(--line)') + '" stroke-width="' + (isZ ? '1.6' : '1') + '" ' + (isZ ? '' : 'stroke-dasharray="3,3"') + ' />' +
        '<text x="' + x + '" y="' + (H - 8) + '" text-anchor="middle" fill="var(--text-muted)" font-size="11" class="mono">' + (tv > 0 ? '+' : '') + tv.toFixed(1) + '</text>'
      );
    }).join('');

    const bars = e2eMod.map((r, i) => {
      const cy = padT + (i + 0.5) * rowH;
      const d = r.delta;
      const col = d >= 0 ? 'var(--series-6)' : 'var(--series-1)';
      const bx = Math.min(zeroX, xAt(d));
      const bw = Math.max(2, Math.abs(xAt(d) - zeroX));
      const ciL = xAt(r.ci[0]);
      const ciR = xAt(r.ci[1]);
      const lbl = r.task + ' · ' + r.model;
      const dTxt = (d >= 0 ? '+' : '') + d.toFixed(2);
      return (
        '<g data-tip="' + esc('<strong>' + lbl + '</strong><br>Native: ' + r.Native.toFixed(2) + ' → L1: ' + r.L1.toFixed(2) + '<br>Δ = <strong>' + dTxt + '</strong> (95% CI [' + r.ci[0].toFixed(2) + ', ' + r.ci[1].toFixed(2) + '])') + '" style="cursor:pointer;">' +
          '<text x="' + (padL - 10) + '" y="' + (cy + 4).toFixed(1) + '" text-anchor="end" fill="var(--text-secondary)" font-size="11.2" font-weight="600">' + esc(lbl) + '</text>' +
          '<rect x="' + bx.toFixed(1) + '" y="' + (cy - 5.5).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="11" rx="3" fill="' + col + '" opacity="0.88" />' +
          '<line x1="' + ciL.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + ciR.toFixed(1) + '" y2="' + cy.toFixed(1) + '" stroke="var(--text-primary)" stroke-width="1.6" />' +
          '<line x1="' + ciL.toFixed(1) + '" y1="' + (cy - 3.5).toFixed(1) + '" x2="' + ciL.toFixed(1) + '" y2="' + (cy + 3.5).toFixed(1) + '" stroke="var(--text-primary)" stroke-width="1.6" />' +
          '<line x1="' + ciR.toFixed(1) + '" y1="' + (cy - 3.5).toFixed(1) + '" x2="' + ciR.toFixed(1) + '" y2="' + (cy + 3.5).toFixed(1) + '" stroke="var(--text-primary)" stroke-width="1.6" />' +
          '<text x="' + (W - padR + 10) + '" y="' + (cy + 4).toFixed(1) + '" fill="var(--text-primary)" font-size="11" class="mono" font-weight="700">' + dTxt + '</text>' +
        '</g>'
      );
    }).join('');

    return (
      '<div class="svg-wrap" style="margin-top:14px;">' +
        '<h4>L1 Blockout vs. Direct Native Score Delta (L1 − Native Δ with 95% Bootstrap CIs)</h4>' +
        '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="L1 minus Native score difference with 95% confidence intervals">' +
          grid + bars +
        '</svg>' +
      '</div>'
    );
  }

  function renderLeaderboards() {
    const mount = document.getElementById('lb-mount');
    if (!mount) return;

    document.querySelectorAll('#lb-tabs [data-lbtab]').forEach((b) => {
      const on = b.getAttribute('data-lbtab') === lbState.tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });

    if (lbState.tab === 'stage1') {
      const up = B.leaderboards.upstream;
      const allTasks = lbState.subset === 'all';
      const columns = allTasks
        ? [['t2c', 'T2C Overall', '1'], ['i2c', 'I2C Overall', '3'], ['v2c', 'V2C Overall', '5'], ['overall', 'All Tasks Overall', '1']]
        : [['L1', 'L1 Blockout', '1'], ['L2', 'L2 Structured', '3'], ['L3', 'L3 Detailed', '5'], ['drop', 'L3 − L1 (pp)'], ['overall', 'Subset Overall', '1']];
      if (!columns.some(([key]) => key === lbState.sortKey)) {
        lbState.sortKey = 'overall';
        lbState.sortAsc = false;
      }
      const rows = up.rows.map((r) => {
        if (allTasks) return {...r, scores: {t2c: r.subsets.t2c.overall, i2c: r.subsets.i2c.overall, v2c: r.subsets.v2c.overall, overall: r.overall}};
        const s = r.subsets[lbState.subset];
        return {...r, scores: {...s.levels, drop: s.levels.L3 - s.levels.L1, overall: s.overall}};
      }).sort((a, b) => (lbState.sortAsc ? 1 : -1) * (a.scores[lbState.sortKey] - b.scores[lbState.sortKey]));
      const best = Object.fromEntries(columns.filter(([key]) => key !== 'drop').map(([key]) => [key, Math.max(...rows.map(r => r.scores[key]))]));
      const aggregation = allTasks
        ? 'Each subset Overall averages its three level scores and is rounded to two decimals. All Tasks Overall weights those published subset Overalls by 105, 50, and 50 tasks.'
        : 'Subset Overall averages L1–L3 and is rounded to two decimals. The L3 minus L1 change is shown in percentage points.';

      const dims = B.leaderboards.ckpt_dimensions;
      const hm = B.leaderboards.ckpt_heatmap[lbState.hmMod];
      const lowSet = new Set(hm.low_sample || []);

      mount.innerHTML =
        '<div class="lb-card">' +
          '<div class="lb-card-head">' +
            '<div><h3>Proxy Rubric Accuracy Across Input Subsets and Levels</h3><p class="lb-card-sub">Table 3 · Rubric pass rates (%) for eight agents on 205 tasks and 615 task–level specifications. ' + aggregation + ' Select a score header to sort.</p></div>' +
            '<div class="seg-group" role="group" aria-label="Filter Table 3 by input subset">' +
              [['all', 'All (205)'], ['t2c', 'T2C (105)'], ['i2c', 'I2C (50)'], ['v2c', 'V2C (50)']].map(([k, l]) => (
                '<button type="button" class="seg-btn' + (lbState.subset === k ? ' active' : '') + '" aria-pressed="' + (lbState.subset === k) + '" data-lbsub="' + k + '">' + l + '</button>'
              )).join('') +
            '</div>' +
          '</div>' +
          '<div class="table-scroll">' +
            '<table class="data-table">' +
              '<thead><tr><th scope="col">Code Agent</th><th scope="col">Harness</th>' + columns.map(([key, label]) => {
                const selected = lbState.sortKey === key;
                const order = selected ? (lbState.sortAsc ? 'ascending' : 'descending') : 'none';
                const arrow = selected ? (lbState.sortAsc ? '↑' : '↓') : '↕';
                return '<th class="sort-th" scope="col" aria-sort="' + order + '" data-sort="' + key + '">' + esc(label) + ' ' + arrow + '</th>';
              }).join('') + '</tr></thead>' +
              '<tbody>' + rows.map((r, i) => (
                '<tr>' +
                  '<td><span style="display:inline-flex;align-items:center;gap:7px;"><span class="mono" style="color:var(--text-muted);">#' + (i + 1) + '</span><img src="' + esc(r.icon) + '" width="16" height="16" alt="" /><strong>' + esc(r.model) + '</strong></span></td>' +
                  '<td>' + esc(r.harness) + '</td>' +
                  columns.map(([key, , color]) => {
                    const value = (r.scores[key] * 100).toFixed(2);
                    if (key === 'drop') return '<td class="val-warn">' + value + ' pp</td>';
                    const tag = r.scores[key] === best[key] ? 'strong' : 'span';
                    return '<td><div class="bar-cell"><' + tag + '>' + value + '%</' + tag + '><div class="bar-track" style="width:52px;"><div class="bar-fill" style="width:' + value + '%;background:var(--series-' + color + ');"></div></div></div></td>';
                  }).join('') +
                '</tr>'
              )).join('') + '</tbody>' +
            '</table>' +
          '</div>' +
          '<p class="lb-card-sub">GPT-6 Astra leads across all tasks, T2C, and V2C. Claude Opus 5.5 leads I2C. Rubric accuracy declines from L1 to L3 for all eight agents in every subset.</p>' +
        '</div>' +
        '<div class="lb-card">' +
          '<div class="lb-card-head">' +
            '<div><h3>19-Dimension Diagnostic Checkpoint Heatmap</h3><p class="lb-card-sub">Hover or focus a cell to inspect Spatial (B-S1..S5), Dynamic (B-D1..D7), and Physical (B-P1..P7) pass rates.</p>' +
              '<div class="heatmap-key" aria-label="Checkpoint pass rate, 0 to 100 percent"><span>Pass rate</span>' + [0, 25, 50, 75, 100].map(v => '<span class="heatmap-swatch" style="' + heatCellStylePct(v, 'blue') + '">' + v + '%</span>').join('') + '</div></div>' +
            '<div class="seg-group">' + ['T2C', 'I2C', 'V2C'].map((m) => (
              '<button type="button" class="seg-btn' + (lbState.hmMod === m ? ' active' : '') + '" data-hm="' + m + '">' + m + '</button>'
            )).join('') + '</div>' +
          '</div>' +
          '<div class="table-scroll">' +
            '<table class="heatmap-table diagnostic-heatmap">' +
              '<thead>' +
                '<tr><th></th><th class="hm-group-th">Overall</th><th class="hm-group-th" colspan="5">Spatial Structure (B-S)</th><th class="hm-group-th" colspan="7">Actions, Timing &amp; Camera (B-D)</th><th class="hm-group-th" colspan="7">Physical Laws (B-P)</th></tr>' +
                '<tr><th>Agent</th>' + dims.map((d) => '<th title="' + esc(d.name) + '">' + esc(d.id) + (lowSet.has(d.id) ? '*' : '') + '</th>').join('') + '</tr>' +
              '</thead>' +
              '<tbody>' + hm.rows.map((row) => (
                '<tr><td class="hm-agent">' + esc(row.agent) + '</td>' + row.vals.map((v, idx) => (
                  '<td class="hm-cell" style="' + heatCellStylePct(v, 'blue') + '" data-tip="' + esc('<strong>' + row.agent + ' · ' + lbState.hmMod + '</strong><br>' + dims[idx].id + ' — ' + dims[idx].name + ': <strong>' + v + '%</strong>') + '">' + v + '</td>'
                )).join('') + '</tr>'
              )).join('') + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';
    } else if (lbState.tab === 'stage2') {
      const v2v = B.leaderboards.v2v;
      const models6 = ['Seedance 2.5', 'Kling 4.0', 'Wan 3.0', 'MiniMax H3', 'LightX2V H3', 'Wan 2.7 VideoEdit'];
      const allModels = models6.concat(['Six-backend mean']);
      const shortN = { 'LightX2V H3': 'LightX2V', 'Wan 2.7 VideoEdit': 'Wan 2.7', 'Six-backend mean': '6-Model Mean' };

      const metricLabels = {
        fidelity: 'Proxy Fidelity R̄ (R1–R7 Mean)',
        realism: 'Perceptual Realism Q3',
        quality: 'Output Quality Q̄ (Q1–Q3 Mean)',
        IF: 'Instruction Following (IF)',
        R1: 'R1 · Spatial Layout Fidelity',
        R2: 'R2 · Camera Motion Fidelity',
        R3: 'R3 · Shot Structure Fidelity',
        R4: 'R4 · Motion Trajectory Fidelity',
        R5: 'R5 · Event Fidelity',
        R6: 'R6 · Subject & State Consistency',
        R7: 'R7 · 3D Consistency',
        Q1: 'Q1 · Physical Plausibility',
        Q2: 'Q2 · Visual & Temporal Quality'
      };

      const mKey = lbState.v2vMetric;
      const buildV2VRow = (m) => {
        const l1 = Number(v2v.find((x) => x.model === m && x.level === 'L1')[mKey]);
        const l2 = Number(v2v.find((x) => x.model === m && x.level === 'L2')[mKey]);
        const l3 = Number(v2v.find((x) => x.model === m && x.level === 'L3')[mKey]);
        return {
          model: m,
          color: MODEL_COLORS[m] || 'var(--series-1)',
          L1: l1,
          L2: l2,
          L3: l3,
          delta: l3 - l1,
          overall: (l1 + l2 + l3) / 3
        };
      };

      const rows = models6.map(buildV2VRow).sort((a, b) => (
        lbState.v2vSortAsc
          ? (a[lbState.v2vSortKey] - b[lbState.v2vSortKey])
          : (b[lbState.v2vSortKey] - a[lbState.v2vSortKey])
      ));
      const meanRef = buildV2VRow('Six-backend mean');

      const fidS = allModels.map((m) => ({
        name: m, shortName: shortN[m] || m, color: MODEL_COLORS[m],
        dashed: m === 'Six-backend mean', bold: m === 'Six-backend mean' || m === 'Seedance 2.5',
        values: ['L1', 'L2', 'L3'].map((l) => v2v.find((x) => x.model === m && x.level === l).fidelity)
      }));
      const reaS = allModels.map((m) => ({
        name: m, shortName: shortN[m] || m, color: MODEL_COLORS[m],
        dashed: m === 'Six-backend mean', bold: m === 'Six-backend mean' || m === 'Seedance 2.5',
        values: ['L1', 'L2', 'L3'].map((l) => v2v.find((x) => x.model === m && x.level === l).realism)
      }));

      const renderV2VTr = (r, rankLabel, isMeanRow) => {
        const dSign = r.delta >= 0 ? '+' : '';
        const dCls = r.delta >= 0 ? 'val-good' : 'val-warn';
        return (
          '<tr' + (isMeanRow ? ' style="background:var(--surface-2);font-weight:700;"' : '') + '>' +
            '<td><span style="display:inline-flex;align-items:center;gap:8px;">' +
              '<span class="mono" style="color:var(--text-muted);min-width:22px;">' + esc(rankLabel) + '</span>' +
              '<span class="legend-swatch" style="background:' + r.color + ';"></span>' +
              '<strong>' + esc(r.model) + '</strong>' +
            '</span></td>' +
            '<td><div class="bar-cell"><span>' + r.L1.toFixed(2) + '</span><div class="bar-track" style="width:56px;"><div class="bar-fill" style="width:' + (r.L1 * 20).toFixed(1) + '%;background:var(--series-1);"></div></div></div></td>' +
            '<td><div class="bar-cell"><span>' + r.L2.toFixed(2) + '</span><div class="bar-track" style="width:56px;"><div class="bar-fill" style="width:' + (r.L2 * 20).toFixed(1) + '%;background:var(--series-3);"></div></div></div></td>' +
            '<td><div class="bar-cell"><span>' + r.L3.toFixed(2) + '</span><div class="bar-track" style="width:56px;"><div class="bar-fill" style="width:' + (r.L3 * 20).toFixed(1) + '%;background:var(--series-5);"></div></div></div></td>' +
            '<td class="' + dCls + '">' + dSign + r.delta.toFixed(2) + '</td>' +
            '<td><div class="bar-cell"><strong>' + r.overall.toFixed(2) + '</strong><div class="bar-track"><div class="bar-fill" style="width:' + (r.overall * 20).toFixed(1) + '%;background:var(--series-1);"></div></div></div></td>' +
          '</tr>'
        );
      };

      const subDimOptions = ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'Q1', 'Q2'];
      const isSubDim = subDimOptions.includes(mKey);

      mount.innerHTML =
        '<div class="lb-card">' +
          '<div class="lb-card-head">' +
            '<div>' +
              '<h3>Stage II Downstream Video Generator Leaderboard (205 Tasks · 1–5 Scale)</h3>' +
              '<p class="lb-card-sub">Active metric: <strong>' + esc(metricLabels[mKey] || mKey) + '</strong> (conditioned on GPT-6 Astra 3D proxies). Click any column header to sort.</p>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
              '<div class="seg-group">' +
                [['fidelity', 'Fidelity R̄'], ['realism', 'Realism Q3'], ['quality', 'Quality Q̄'], ['IF', 'Instruction IF']].map(([k, lbl]) => (
                  '<button type="button" class="seg-btn' + (mKey === k ? ' active' : '') + '" data-v2vm="' + k + '">' + lbl + '</button>'
                )).join('') +
              '</div>' +
              '<select class="select-compact" id="v2v-subdim-select" aria-label="Select specific Stage II sub-dimension">' +
                '<option value=""' + (!isSubDim ? ' selected' : '') + '>Sub-dim (R1–R7, Q1–Q2)…</option>' +
                subDimOptions.map((k) => '<option value="' + k + '"' + (mKey === k ? ' selected' : '') + '>' + esc(metricLabels[k]) + '</option>').join('') +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div class="table-scroll">' +
            '<table class="data-table">' +
              '<thead><tr>' +
                '<th>Video Generator</th>' +
                '<th class="sort-th" data-v2vsort="L1">L1 Blockout ↕</th>' +
                '<th class="sort-th" data-v2vsort="L2">L2 Structured ↕</th>' +
                '<th class="sort-th" data-v2vsort="L3">L3 Detailed ↕</th>' +
                '<th class="sort-th" data-v2vsort="delta">L1→L3 Δ ↕</th>' +
                '<th class="sort-th" data-v2vsort="overall">L1–L3 Mean ↕</th>' +
              '</tr></thead>' +
              '<tbody>' +
                rows.map((r, i) => renderV2VTr(r, '#' + (i + 1), false)).join('') +
                renderV2VTr(meanRef, 'Avg', true) +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +

        '<div class="lb-card">' +
          '<div class="lb-card-head"><div><h3>Control vs. Perceptual Realism Trajectories Across L1 → L2 → L3</h3><p class="lb-card-sub">Six-backend mean proxy fidelity rises from 3.97 to 4.17, while mean perceptual realism falls from 3.95 to 2.96. All six backends show lower realism at L3 than at L1.</p></div></div>' +
          '<div class="chart-legend">' + allModels.map((m) => '<span class="legend-item"><span class="legend-swatch" style="background:' + MODEL_COLORS[m] + ';"></span>' + esc(m) + '</span>').join('') + '</div>' +
          '<div class="dual-charts">' +
            slopeSvg('Proxy Fidelity R̄ (R1–R7 Mean ↑)', fidS, 2.0, 5.0, ['L1 · Blockout', 'L2 · Structured', 'L3 · Detailed']) +
            slopeSvg('Perceptual Realism Q3 (↑)', reaS, 2.0, 5.0, ['L1 · Blockout', 'L2 · Structured', 'L3 · Detailed']) +
          '</div>' +
        '</div>';
    } else {
      const e2e = B.leaderboards.e2e;
      const e2eMod = B.leaderboards.e2e_modality;
      const e2eRef = B.leaderboards.e2e_reference;
      const models4 = ['Seedance 2.5', 'Kling 4.0', 'Wan 3.0', 'MiniMax H3'];

      const subsetTitles = {
        all: 'All 50 Tasks · Shared 7-Dim Evaluation',
        T2V: 'T2V Subset (Text-Sourced Tasks)',
        I2V: 'I2V Subset (Image-Sourced Tasks)',
        V2V: 'V2V Subset (Video-Sourced Tasks)',
        img_ref: 'Original Image-Reference Fidelity (S1–S3 Mean)',
        vid_ref: 'Original Video-Reference Fidelity (S1–S5 Mean)'
      };
      const dimLabels = {
        mean: '7-Dim Mean (V1–V7)',
        V1: 'V1 · Instruction Following',
        V2: 'V2 · Temporal Consistency',
        V3: 'V3 · Visual Quality',
        V4: 'V4 · Physical Plausibility',
        V5: 'V5 · Motion Naturalness',
        V6: 'V6 · Expressiveness',
        V7: 'V7 · Aesthetic Quality'
      };

      const sub = lbState.e2eSubset;
      const dKey = lbState.e2eDim;
      const isRefMode = sub === 'img_ref' || sub === 'vid_ref';

      const rows = models4.map((m) => {
        if (isRefMode) {
          const rKey = sub === 'img_ref' ? 'image_mean' : 'video_mean';
          const l1 = Number(e2eRef.find((x) => x.model === m && x.level === 'L1')[rKey]);
          const l2 = Number(e2eRef.find((x) => x.model === m && x.level === 'L2')[rKey]);
          const l3 = Number(e2eRef.find((x) => x.model === m && x.level === 'L3')[rKey]);
          return {
            model: m, color: MODEL_COLORS[m],
            Native: null, L1: l1, L2: l2, L3: l3,
            delta: l3 - l1, ci: null,
            overall: (l1 + l2 + l3) / 3
          };
        }
        if (sub === 'T2V' || sub === 'I2V' || sub === 'V2V') {
          const mr = e2eMod.find((x) => x.task === sub && x.model === m);
          return {
            model: m, color: MODEL_COLORS[m],
            Native: mr.Native, L1: mr.L1, L2: mr.L2, L3: mr.L3,
            delta: mr.delta, ci: mr.ci,
            overall: (mr.L1 + mr.L2 + mr.L3) / 3
          };
        }
        const nat = Number(e2e.find((x) => x.model === m && x.level === 'Native')[dKey]);
        const l1 = Number(e2e.find((x) => x.model === m && x.level === 'L1')[dKey]);
        const l2 = Number(e2e.find((x) => x.model === m && x.level === 'L2')[dKey]);
        const l3 = Number(e2e.find((x) => x.model === m && x.level === 'L3')[dKey]);
        return {
          model: m, color: MODEL_COLORS[m],
          Native: nat, L1: l1, L2: l2, L3: l3,
          delta: l1 - nat, ci: null,
          overall: (l1 + l2 + l3) / 3
        };
      }).sort((a, b) => {
        const sk = (isRefMode && lbState.e2eSortKey === 'Native') ? 'overall' : lbState.e2eSortKey;
        return lbState.e2eSortAsc ? (a[sk] - b[sk]) : (b[sk] - a[sk]);
      });

      const sharedS = models4.map((m) => ({
        name: m, shortName: m, color: MODEL_COLORS[m], bold: m === 'Seedance 2.5',
        values: ['Native', 'L1', 'L2', 'L3'].map((l) => e2e.find((x) => x.model === m && x.level === l).mean)
      }));
      const refS = models4.map((m) => ({
        name: m, shortName: m, color: MODEL_COLORS[m], bold: m === 'Seedance 2.5',
        values: ['L1', 'L2', 'L3'].map((l) => e2eRef.find((x) => x.model === m && x.level === l).image_mean)
      }));

      const deltaHeader = isRefMode ? 'L1→L3 Δ ↕' : 'L1 − Native Δ ↕';
      const subtitleText = sub === 'all'
        ? (subsetTitles[sub] + ' · ' + dimLabels[dKey])
        : subsetTitles[sub];

      mount.innerHTML =
        '<div class="lb-card">' +
          '<div class="lb-card-head">' +
            '<div>' +
              '<h3>End-to-End Task Fulfillment and Quality (50 Tasks · 1–5 Scale)</h3>' +
              '<p class="lb-card-sub">Active view: <strong>' + esc(subtitleText) + '</strong>. Native: text-only · Source fidelity: reported separately. Click headers to sort.</p>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
              '<div class="seg-group">' +
                [['all', 'All (50)'], ['T2V', 'T2V'], ['I2V', 'I2V'], ['V2V', 'V2V'], ['img_ref', 'Img Ref S̄'], ['vid_ref', 'Vid Ref S̄']].map(([k, lbl]) => (
                  '<button type="button" class="seg-btn' + (sub === k ? ' active' : '') + '" data-e2esub="' + k + '">' + lbl + '</button>'
                )).join('') +
              '</div>' +
              (sub === 'all' ? (
                '<select class="select-compact" id="e2e-dim-select" aria-label="Select End-to-End dimension">' +
                  Object.keys(dimLabels).map((k) => '<option value="' + k + '"' + (dKey === k ? ' selected' : '') + '>' + esc(dimLabels[k]) + '</option>').join('') +
                '</select>'
              ) : '') +
            '</div>' +
          '</div>' +
          '<div class="table-scroll">' +
            '<table class="data-table">' +
              '<thead><tr>' +
                '<th>Video Generator</th>' +
                (isRefMode ? '<th>Direct Native</th>' : '<th class="sort-th" data-e2esort="Native">Direct Native ↕</th>') +
                '<th class="sort-th" data-e2esort="L1">L1 Blockout ↕</th>' +
                '<th class="sort-th" data-e2esort="L2">L2 Structured ↕</th>' +
                '<th class="sort-th" data-e2esort="L3">L3 Detailed ↕</th>' +
                '<th class="sort-th" data-e2esort="delta">' + deltaHeader + '</th>' +
                '<th class="sort-th" data-e2esort="overall">Proxy Mean (L1–L3) ↕</th>' +
              '</tr></thead>' +
              '<tbody>' + rows.map((r, i) => {
                const dSign = r.delta >= 0 ? '+' : '';
                const dCls = r.delta >= 0 ? 'val-good' : 'val-warn';
                const ciSpan = r.ci ? (' <span class="mono" style="color:var(--text-muted);font-size:0.74rem;">[' + r.ci[0].toFixed(2) + ', ' + r.ci[1].toFixed(2) + ']</span>') : '';
                return (
                  '<tr>' +
                    '<td><span style="display:inline-flex;align-items:center;gap:8px;">' +
                      '<span class="mono" style="color:var(--text-muted);min-width:22px;">#' + (i + 1) + '</span>' +
                      '<span class="legend-swatch" style="background:' + r.color + ';"></span>' +
                      '<strong>' + esc(r.model) + '</strong>' +
                    '</span></td>' +
                    (r.Native == null
                      ? '<td style="color:var(--text-muted);">—</td>'
                      : '<td><div class="bar-cell"><span>' + r.Native.toFixed(2) + '</span><div class="bar-track" style="width:52px;"><div class="bar-fill" style="width:' + (r.Native * 20).toFixed(1) + '%;background:var(--series-4);"></div></div></div></td>'
                    ) +
                    '<td><div class="bar-cell"><span>' + r.L1.toFixed(2) + '</span><div class="bar-track" style="width:52px;"><div class="bar-fill" style="width:' + (r.L1 * 20).toFixed(1) + '%;background:var(--series-1);"></div></div></div></td>' +
                    '<td><div class="bar-cell"><span>' + r.L2.toFixed(2) + '</span><div class="bar-track" style="width:52px;"><div class="bar-fill" style="width:' + (r.L2 * 20).toFixed(1) + '%;background:var(--series-3);"></div></div></div></td>' +
                    '<td><div class="bar-cell"><span>' + r.L3.toFixed(2) + '</span><div class="bar-track" style="width:52px;"><div class="bar-fill" style="width:' + (r.L3 * 20).toFixed(1) + '%;background:var(--series-5);"></div></div></div></td>' +
                    '<td class="' + dCls + '">' + dSign + r.delta.toFixed(2) + ciSpan + '</td>' +
                    '<td><div class="bar-cell"><strong>' + r.overall.toFixed(2) + '</strong><div class="bar-track"><div class="bar-fill" style="width:' + (r.overall * 20).toFixed(1) + '%;background:var(--series-1);"></div></div></div></td>' +
                  '</tr>'
                );
              }).join('') + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +

        '<div class="lb-card">' +
          '<div class="lb-card-head"><div><h3>End-to-End Task Quality vs. Source-Reference Preservation</h3><p class="lb-card-sub">L1 leads the proxy tiers on the shared task-fulfillment and quality mean (V1–V7). L3 improves original-reference fidelity, reported separately for image and video sources.</p></div></div>' +
          '<div class="chart-legend">' + models4.map((m) => '<span class="legend-item"><span class="legend-swatch" style="background:' + MODEL_COLORS[m] + ';"></span>' + esc(m) + '</span>').join('') + '</div>' +
          '<div class="dual-charts">' +
            slopeSvg('Shared 7-Dim End-to-End Mean (V1–V7 ↑)', sharedS, 2.5, 4.5, ['Native', 'L1', 'L2', 'L3']) +
            slopeSvg('Original Image-Reference Fidelity (S1–S3 ↑)', refS, 2.5, 4.5, ['L1 · Blockout', 'L2 · Structured', 'L3 · Detailed']) +
          '</div>' +
        '</div>';
    }
  }

  function initLeaderboardsAndCitation() {
    const tabs = document.getElementById('lb-tabs');
    const mount = document.getElementById('lb-mount');

    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lbtab]');
      if (b) { lbState.tab = b.getAttribute('data-lbtab'); renderLeaderboards(); }
    });
    mount.addEventListener('click', (e) => {
      const sb = e.target.closest('[data-lbsub]');
      if (sb) {
        const key = sb.getAttribute('data-lbsub');
        if (lbState.subset === key) return;
        lbState.subset = key;
        renderLeaderboards();
        return;
      }
      const st = e.target.closest('[data-sort]');
      if (st) {
        const k = st.getAttribute('data-sort');
        if (lbState.sortKey === k) lbState.sortAsc = !lbState.sortAsc;
        else { lbState.sortKey = k; lbState.sortAsc = false; }
        renderLeaderboards();
        return;
      }
      const hm = e.target.closest('[data-hm]');
      if (hm) { lbState.hmMod = hm.getAttribute('data-hm'); renderLeaderboards(); return; }

      const v2m = e.target.closest('[data-v2vm]');
      if (v2m) { lbState.v2vMetric = v2m.getAttribute('data-v2vm'); renderLeaderboards(); return; }
      const v2s = e.target.closest('[data-v2vsort]');
      if (v2s) {
        const k = v2s.getAttribute('data-v2vsort');
        if (lbState.v2vSortKey === k) lbState.v2vSortAsc = !lbState.v2vSortAsc;
        else { lbState.v2vSortKey = k; lbState.v2vSortAsc = false; }
        renderLeaderboards();
        return;
      }

      const e2sub = e.target.closest('[data-e2esub]');
      if (e2sub) { lbState.e2eSubset = e2sub.getAttribute('data-e2esub'); renderLeaderboards(); return; }
      const e2s = e.target.closest('[data-e2esort]');
      if (e2s) {
        const k = e2s.getAttribute('data-e2esort');
        if (lbState.e2eSortKey === k) lbState.e2eSortAsc = !lbState.e2eSortAsc;
        else { lbState.e2eSortKey = k; lbState.e2eSortAsc = false; }
        renderLeaderboards();
      }
    });

    mount.addEventListener('change', (e) => {
      if (e.target.id === 'v2v-subdim-select' && e.target.value) {
        lbState.v2vMetric = e.target.value;
        renderLeaderboards();
      } else if (e.target.id === 'e2e-dim-select' && e.target.value) {
        lbState.e2eDim = e.target.value;
        renderLeaderboards();
      }
    });

    mount.addEventListener('pointerover', (e) => {
      const el = e.target.closest('[data-tip]');
      if (el) showTip(e, el.getAttribute('data-tip'));
    });
    mount.addEventListener('pointermove', (e) => { if (e.target.closest('[data-tip]')) moveTip(e); });
    mount.addEventListener('pointerout', (e) => { if (e.target.closest('[data-tip]')) hideTip(); });

    renderLeaderboards();

    const bibCode = document.getElementById('bibtex-code');
    const copyBtn = document.getElementById('copy-bibtex-btn');
    if (bibCode) bibCode.textContent = B.bibtex || '';
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(B.bibtex || '');
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = 'Copy BibTeX'; }, 1800);
        } catch (_) {}
      });
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) pauseIn(target);
      });
    });
    ['intro-video', 'clay-showcase', 'video-showcase'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseIn(document);
  });

  initChromeAndIntro();
  initClayShowcase();
  initVideoShowcase();
  initLeaderboardsAndCitation();
})();
