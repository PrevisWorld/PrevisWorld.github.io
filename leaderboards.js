(() => {
  'use strict';
  const data = window.P2V_BUNDLE.leaderboards;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const videoIcons = {'Seedance 2.5':'bytedance-color.svg','Kling 4.0':'kling-color.svg','MiniMax H3':'minimax-color.svg','Wan 3.0':'wan_logo.png','Wan 2.7 VideoEdit':'wan_logo.png','LightX2V H3':'lightx2v_logo.png'};
  const modelIcon = r => r.icon || (videoIcons[r.model] ? 'assets/icons/'+videoIcons[r.model] : '');
  const agentName = r => `<span class="rank-model">${modelIcon(r) ? `<img src="${esc(modelIcon(r))}" alt="">` : ''}${esc(r.model)}</span>`;
  // Rank displayed paper values, so equal rounded scores receive equal ranks.
  const rounded = n => Number(n.toFixed(2));
  function table(target, caption, rows, columns, sort, onSort, scale) {
    const ranked = [...rows].sort((a,b) => sort.direction * (rounded(a[sort.key])-rounded(b[sort.key])) || a.model.localeCompare(b.model));
    const best = Object.fromEntries(columns.map(c => [c.key, Math.max(...rows.map(r => rounded(r[c.key])))]));
    let rank = 0;
    $(target).innerHTML = `<table class="score-table"><caption class="sr-only">${esc(caption)}</caption><thead><tr><th scope="col" class="rank-number">#</th><th scope="col">Model</th>${columns.map(c => `<th scope="col" aria-sort="${c.key === sort.key ? (sort.direction === -1 ? 'descending' : 'ascending') : 'none'}"><button data-sort="${c.key}" aria-label="Sort by ${esc(c.label)}">${esc(c.label)} <span aria-hidden="true">${c.key === sort.key ? (sort.direction === -1 ? '↓' : '↑') : '↕'}</span></button></th>`).join('')}</tr></thead><tbody>${ranked.map((r,i) => {
      if (!i || rounded(r[sort.key]) !== rounded(ranked[i-1][sort.key])) rank = i+1;
      return `<tr><td class="rank-number">${rank}</td><th scope="row">${agentName(r)}</th>${columns.map(c => `<td class="${c.key === sort.key ? 'rank-sorted' : ''} ${rounded(r[c.key]) === best[c.key] ? 'column-best' : ''}"><span class="score-cell"><i aria-hidden="true" style="width:${Math.max(0,Math.min(100,r[c.key]/scale*100))}%"></i><span>${r[c.key].toFixed(2)}</span></span></td>`).join('')}</tr>`;
    }).join('')}</tbody></table>`;
    $(target).onclick = e => {
      const button = e.target.closest('button[data-sort]');
      if (!button) return;
      const key = button.dataset.sort;
      sort.direction = key === sort.key ? -sort.direction : -1;
      sort.key = key;
      onSort();
      $(target).querySelector(`[data-sort="${key}"]`).focus({preventScroll:true});
    };
  }
  function selectButton(root, button) {
    root.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  }
  let subset = 'all';
  const tocSort = {key:'overall', direction:-1};
  function renderToc() {
    const columns = subset === 'all'
      ? [{key:'overall',label:'Overall (%)'},{key:'t2c',label:'T2C'},{key:'i2c',label:'I2C'},{key:'v2c',label:'V2C'}]
      : [{key:'overall',label:'Overall (%)'},...['L1','L2','L3'].map(key=>({key,label:key}))];
    const query = $('#toc-search').value.trim().toLowerCase();
    const scores = data.upstream.rows.map(r => ({
      model:r.model,icon:r.icon,
      ...(subset === 'all'
        ? {overall:r.overall*100,...Object.fromEntries(['t2c','i2c','v2c'].map(k=>[k,r.subsets[k].overall*100]))}
        : {overall:r.subsets[subset].overall*100,...Object.fromEntries(Object.entries(r.subsets[subset].levels).map(([k,v])=>[k,v*100]))})
    }));
    const [first, second] = [...scores].sort((a, b) => b.overall - a.overall);
    const lead = `${first.model} leads at ${first.overall.toFixed(2)}%`;
    const context = {
      all: `${lead}, followed by ${second.model} at ${second.overall.toFixed(2)}%. Every agent scores lowest on V2C.`,
      t2c: `105 text tasks · ${lead}. Every agent’s pass rate decreases from L1 to L2 to L3.`,
      i2c: `50 image tasks · ${lead} across the three levels.`,
      v2c: `50 video tasks · ${lead}. Reproducing reference motion, timing, and camera behavior remains difficult.`
    };
    $('#toc-context').textContent = context[subset];
    const rows = scores.filter(r => r.model.toLowerCase().includes(query));
    table('#toc-table',`${subset.toUpperCase()} proxy rubric pass rate (%)`,rows,columns,tocSort,renderToc,100);
    $('#toc-empty').hidden = rows.length !== 0;
  }
  $('#toc-subsets').addEventListener('click', e => {
    const b=e.target.closest('button[data-subset]');if(!b)return;
    subset=b.dataset.subset;tocSort.key='overall';tocSort.direction=-1;
    selectButton($('#toc-subsets'),b);renderToc();
  });
  $('#toc-search').addEventListener('input',renderToc);
  renderToc();

  let v2vLevel='L3';
  const v2vSort={key:'fidelity',direction:-1};
  function renderV2v() {
    table('#v2v-table',`${v2vLevel} video model scores out of 5`,data.v2v.filter(r=>r.level===v2vLevel&&r.model!=='Six-backend mean'),[
      {key:'fidelity',label:'Proxy fidelity'},{key:'IF',label:'Instruction'},{key:'realism',label:'Realism'},{key:'quality',label:'Quality'}
    ],v2vSort,renderV2v,5);
  }
  $('#v2v-board-level').addEventListener('click', e=>{
    const b=e.target.closest('button[data-level]');if(!b)return;
    v2vLevel=b.dataset.level;selectButton($('#v2v-board-level'),b);renderV2v();
  });
  renderV2v();

  const e2eSort={key:'L1',direction:-1};
  function renderE2e() {
    const levels=['Native','L1','L2','L3'];
    const rows=[...new Set(data.e2e.map(r=>r.model))].map(model=>({model,...Object.fromEntries(levels.map(l=>[l,data.e2e.find(r=>r.model===model&&r.level===l).mean]))}));
    table('#e2e-table','End-to-end seven-dimension mean out of 5',rows,levels.map(key=>({key,label:key})),e2eSort,renderE2e,5);
  }
  renderE2e();
})();
